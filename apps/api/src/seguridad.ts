/**
 * Seguridad: claves con scrypt (mismo formato que la migración), sesiones del lado del servidor,
 * protección CSRF, control de permisos y auditoría de solo inserción.
 */
import { createHash, randomBytes, scrypt as scryptCb, timingSafeEqual } from 'node:crypto';
import type { FastifyInstance, FastifyReply, FastifyRequest } from 'fastify';
import type { Permiso, UsuarioSesion } from '@franco/contratos';
import type { Consultable, Pool } from './db.ts';
import { ErrorApi } from './errores.ts';

declare module 'fastify' {
  interface FastifyRequest { usuario: UsuarioSesion | null; tokenSesion: string | null }
}

// ------------------------------------------------------------------ claves
const N = 2 ** 15, R = 8, P = 1, LARGO = 32;

function scrypt(clave: string, sal: Buffer, largo: number, n: number, r: number, p: number): Promise<Buffer> {
  return new Promise((ok, mal) => scryptCb(clave.normalize('NFC'), sal, largo, { N: n, r, p, maxmem: 128 * n * r * 2 }, (e, h) => (e ? mal(e) : ok(h))));
}

export async function hashClave(clave: string): Promise<string> {
  const sal = randomBytes(16);
  const h = await scrypt(clave, sal, LARGO, N, R, P);
  return `scrypt$${N}$${R}$${P}$${sal.toString('base64')}$${h.toString('base64')}`;
}

export async function verificarClave(clave: string, guardado: string): Promise<boolean> {
  const [alg, n, r, p, sal, h] = guardado.split('$');
  if (alg !== 'scrypt' || !sal || !h) return false;
  const esperado = Buffer.from(h, 'base64');
  const calculado = await scrypt(clave, Buffer.from(sal, 'base64'), esperado.length, Number(n), Number(r), Number(p));
  return calculado.length === esperado.length && timingSafeEqual(calculado, esperado);
}

/** Hash de una clave aleatoria: se verifica contra él cuando el usuario no existe, para no revelarlo por el tiempo de respuesta. */
let hashFicticio: Promise<string> | null = null;
export const obtenerHashFicticio = () => (hashFicticio ??= hashClave(randomBytes(24).toString('base64')));

export function claveTemporal(): string {
  return randomBytes(12).toString('base64url'); // 16 caracteres
}

// ------------------------------------------------------------------ sesiones
export const COOKIE = 'fg_sesion';
export const DURACION_HORAS = 12;
export const INACTIVIDAD_MINUTOS = 120;
const sha256 = (s: string) => createHash('sha256').update(s).digest('hex');

export async function crearSesion(db: Consultable, usuarioId: number, req: FastifyRequest): Promise<string> {
  const token = randomBytes(32).toString('base64url');
  await db.query(`INSERT INTO app.sesiones (token_hash, usuario_id, expira, ip, agente) VALUES ($1, $2, now() + make_interval(hours => $3), $4, $5)`,
    [sha256(token), usuarioId, DURACION_HORAS, req.ip, String(req.headers['user-agent'] ?? '').slice(0, 200)]);
  return token;
}

export async function revocarSesion(db: Consultable, token: string): Promise<void> {
  await db.query('UPDATE app.sesiones SET revocada = true WHERE token_hash = $1', [sha256(token)]);
}

export async function revocarSesionesDe(db: Consultable, usuarioId: number, salvoToken?: string): Promise<void> {
  await db.query('UPDATE app.sesiones SET revocada = true WHERE usuario_id = $1 AND token_hash IS DISTINCT FROM $2', [usuarioId, salvoToken ? sha256(salvoToken) : null]);
}

export async function cargarUsuarioSesion(db: Consultable, usuarioId: number): Promise<UsuarioSesion | null> {
  const r = await db.query(`SELECT u.id, u.usuario, u.nombre, u.debe_cambiar_clave,
      array(SELECT r.codigo FROM app.usuario_roles ur JOIN app.roles r ON r.id = ur.rol_id WHERE ur.usuario_id = u.id ORDER BY 1) AS roles,
      array(SELECT DISTINCT rp.permiso FROM app.usuario_roles ur JOIN app.rol_permisos rp ON rp.rol_id = ur.rol_id WHERE ur.usuario_id = u.id ORDER BY 1) AS permisos
    FROM app.usuarios u WHERE u.id = $1 AND u.activo`, [usuarioId]);
  const u = r.rows[0];
  return u ? { id: u.id, usuario: u.usuario, nombre: u.nombre, roles: u.roles, permisos: u.permisos, debeCambiarClave: u.debe_cambiar_clave } : null;
}

export function fijarCookie(reply: FastifyReply, token: string, segura: boolean): void {
  reply.setCookie(COOKIE, token, { httpOnly: true, sameSite: 'strict', secure: segura, path: '/', maxAge: DURACION_HORAS * 3600 });
}

/** Registra los ganchos de autenticación y CSRF en /api. */
export function registrarSeguridad(app: FastifyInstance, pool: Pool): void {
  app.decorateRequest('usuario', null);
  app.decorateRequest('tokenSesion', null);
  app.addHook('onRequest', async (req) => {
    if (!req.url.startsWith('/api/')) return;
    // CSRF: toda operación que modifica exige una cabecera que un formulario de otro sitio no puede enviar,
    // y, si el navegador informa el origen, que coincida con este servidor. La cookie además es SameSite=Strict.
    if (!['GET', 'HEAD', 'OPTIONS'].includes(req.method)) {
      if (req.headers['x-requested-with'] !== 'fetch') throw new ErrorApi(403, 'csrf', 'Solicitud rechazada por seguridad (falta la cabecera de la aplicación)');
      const origen = req.headers.origin;
      if (origen) {
        let host = '';
        try { host = new URL(origen).host; } catch { /* origen inválido */ }
        // Detrás de un túnel o proxy (p. ej. el reenvío de puertos de VS Code) el nombre público llega en X-Forwarded-Host.
        // Sigue siendo seguro: un sitio ajeno no puede enviar la cabecera X-Requested-With con la cookie de la sesión.
        const permitidos = [req.headers.host, req.headers['x-forwarded-host']].flatMap((h) => String(h ?? '').split(',')).map((h) => h.trim()).filter(Boolean);
        if (!permitidos.includes(host)) throw new ErrorApi(403, 'csrf', 'Solicitud rechazada por seguridad (origen distinto)');
      }
    }
    const token = req.cookies?.[COOKIE];
    if (!token) return;
    const r = await pool.query(`SELECT s.usuario_id, s.ultima_actividad < now() - interval '1 minute' AS refrescar FROM app.sesiones s
      WHERE s.token_hash = $1 AND NOT s.revocada AND s.expira > now() AND s.ultima_actividad > now() - make_interval(mins => $2)`, [sha256(token), INACTIVIDAD_MINUTOS]);
    const s = r.rows[0];
    if (!s) return;
    const usuario = await cargarUsuarioSesion(pool, s.usuario_id);
    if (!usuario) return;
    if (s.refrescar) await pool.query('UPDATE app.sesiones SET ultima_actividad = now() WHERE token_hash = $1', [sha256(token)]);
    req.usuario = usuario;
    req.tokenSesion = token;
  });
}

/** preHandler: exige sesión, clave al día y (si se indican) alguno de los permisos. */
export function requiere(...permisos: Permiso[]) {
  return async (req: FastifyRequest) => {
    if (!req.usuario) throw new ErrorApi(401, 'no_autenticado', 'Inicie sesión para continuar');
    if (req.usuario.debeCambiarClave) throw new ErrorApi(403, 'cambio_clave_requerido', 'Debe cambiar su clave antes de continuar');
    if (permisos.length && !permisos.some((p) => req.usuario!.permisos.includes(p))) throw new ErrorApi(403, 'sin_permiso', 'No tiene permiso para esta operación');
  };
}

export const tienePermiso = (req: FastifyRequest, p: Permiso) => Boolean(req.usuario?.permisos.includes(p));

/** Auditoría de solo inserción (la tabla rechaza UPDATE, DELETE y TRUNCATE). No guarda claves ni tokens. */
export async function auditar(db: Consultable, req: FastifyRequest, accion: string, entidad: string | null, entidadId: string | number | null, datos: Record<string, unknown> = {}): Promise<void> {
  await db.query('INSERT INTO app.auditoria (usuario_id, accion, entidad, entidad_id, datos, ip) VALUES ($1, $2, $3, $4, $5, $6)',
    [req.usuario?.id ?? null, accion, entidad, entidadId === null ? null : String(entidadId), JSON.stringify(datos), req.ip]);
}
