/** Ingreso, salida, sesión actual y cambio de clave. */
import type { FastifyInstance } from 'fastify';
import { zCambioClave, zIngreso } from '@franco/contratos';
import { enTransaccion, type Pool } from '../db.ts';
import { ErrorApi } from '../errores.ts';
import {
  COOKIE, auditar, cargarUsuarioSesion, crearSesion, fijarCookie, hashClave, obtenerHashFicticio, revocarSesion, revocarSesionesDe, verificarClave,
} from '../seguridad.ts';

const MAX_INTENTOS = 5;
const BLOQUEO_MINUTOS = 15;

export async function rutasAuth(app: FastifyInstance, { pool, cookieSegura }: { pool: Pool; cookieSegura: boolean }) {
  app.post('/api/auth/ingresar', { config: { rateLimit: { max: 10, timeWindow: '1 minute' } } }, async (req, reply) => {
    const { usuario, clave } = zIngreso.parse(req.body);
    const u = (await pool.query(`SELECT id, password_hash, activo FROM app.usuarios WHERE usuario = $1`, [usuario])).rows[0];
    // El intento se reserva ANTES de verificar con un UPDATE atómico: pedidos en paralelo no superan el máximo.
    // Si el bloqueo anterior ya venció, el contador vuelve a empezar (revisión, hallazgo 7).
    const intento = u ? (await pool.query(`UPDATE app.usuarios SET
        intentos_fallidos = CASE WHEN bloqueado_hasta IS NOT NULL AND bloqueado_hasta <= now() THEN 1 ELSE intentos_fallidos + 1 END,
        bloqueado_hasta = CASE WHEN bloqueado_hasta IS NOT NULL AND bloqueado_hasta <= now() THEN NULL ELSE bloqueado_hasta END
      WHERE id = $1 AND (bloqueado_hasta IS NULL OR bloqueado_hasta <= now()) RETURNING intentos_fallidos`, [u.id])).rows[0] : undefined;
    const bloqueado = Boolean(u) && (!intento || intento.intentos_fallidos > MAX_INTENTOS);
    // Se verifica siempre una clave (real o ficticia) para que el tiempo de respuesta no revele si el usuario existe.
    const ok = await verificarClave(clave, u?.password_hash ?? (await obtenerHashFicticio()));
    if (!u || !u.activo || bloqueado || !ok) {
      if (u && intento && intento.intentos_fallidos >= MAX_INTENTOS) {
        await pool.query(`UPDATE app.usuarios SET bloqueado_hasta = now() + make_interval(mins => $2) WHERE id = $1 AND bloqueado_hasta IS NULL`, [u.id, BLOQUEO_MINUTOS]);
      }
      if (u) await auditar(pool, req, 'ingreso_fallido', 'usuarios', u.id, { motivo: !u.activo ? 'inactivo' : bloqueado ? 'bloqueado' : 'clave' });
      throw new ErrorApi(401, 'credenciales', 'Usuario o clave incorrectos, o cuenta bloqueada temporalmente');
    }
    const token = await enTransaccion(pool, async (c) => {
      await c.query('UPDATE app.usuarios SET intentos_fallidos = 0, bloqueado_hasta = NULL WHERE id = $1', [u.id]);
      const t = await crearSesion(c, u.id, req);
      req.usuario = await cargarUsuarioSesion(c, u.id);
      await auditar(c, req, 'ingreso', 'usuarios', u.id);
      return t;
    });
    fijarCookie(reply, token, cookieSegura);
    return { usuario: req.usuario };
  });

  app.post('/api/auth/salir', async (req, reply) => {
    if (req.tokenSesion) {
      await revocarSesion(pool, req.tokenSesion);
      await auditar(pool, req, 'salida', 'usuarios', req.usuario?.id ?? null);
    }
    reply.clearCookie(COOKIE, { path: '/' });
    return reply.status(204).send();
  });

  app.get('/api/auth/yo', async (req) => {
    if (!req.usuario) throw new ErrorApi(401, 'no_autenticado', 'Inicie sesión para continuar');
    return { usuario: req.usuario };
  });

  app.post('/api/auth/cambiar-clave', { config: { rateLimit: { max: 10, timeWindow: '1 minute' } } }, async (req, reply) => {
    if (!req.usuario) throw new ErrorApi(401, 'no_autenticado', 'Inicie sesión para continuar');
    const { actual, nueva } = zCambioClave.parse(req.body);
    const u = (await pool.query('SELECT password_hash, usuario FROM app.usuarios WHERE id = $1', [req.usuario.id])).rows[0];
    if (!(await verificarClave(actual, u.password_hash))) throw new ErrorApi(422, 'clave_actual', 'La clave actual no es correcta');
    if (nueva.toLowerCase().includes(u.usuario)) throw new ErrorApi(422, 'clave_debil', 'La clave no puede contener el nombre de usuario');
    const hash = await hashClave(nueva);
    await enTransaccion(pool, async (c) => {
      await c.query('UPDATE app.usuarios SET password_hash = $2, debe_cambiar_clave = false, actualizado_en = now() WHERE id = $1', [req.usuario!.id, hash]);
      await revocarSesionesDe(c, req.usuario!.id, req.tokenSesion ?? undefined);
      await auditar(c, req, 'cambio_clave', 'usuarios', req.usuario!.id);
    });
    return reply.status(204).send();
  });
}
