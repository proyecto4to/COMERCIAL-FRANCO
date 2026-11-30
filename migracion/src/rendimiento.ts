/**
 * Línea base de rendimiento: sistema anterior (SQL Server, consultas de sus vistas, SOLO LECTURA) frente al sistema
 * nuevo (API completa de punta a punta: HTTP + validación + permisos + SQL + JSON) sobre los mismos datos migrados.
 * Además mide la facturación (escritura) en la base aislada de pruebas.
 *   node --env-file=.env migracion/src/rendimiento.ts
 * Para leer como usuario sin conocer ni tocar claves, crea una sesión técnica temporal y la elimina al terminar.
 */
import { randomBytes, createHash } from 'node:crypto';
import { mkdirSync, writeFileSync } from 'node:fs';
import { cpus, totalmem } from 'node:os';
import { join } from 'node:path';
import { construirApp } from '../../apps/api/src/app.ts';
import { leerConfig } from '../../apps/api/src/config.ts';
import { crearPool } from '../../apps/api/src/db.ts';
import { CLAVES, entornoPruebas, prepararBase } from '../../apps/api/test/preparar.ts';
import { abrirOrigen, poolDestino } from './entorno.ts';

const N = 15;
const percentil = (xs: number[], p: number) => { const s = [...xs].sort((a, b) => a - b); return s[Math.min(s.length - 1, Math.ceil((p / 100) * s.length) - 1)]; };
async function medir(fn: () => Promise<unknown>, n = N): Promise<{ p50: number; p95: number }> {
  await fn(); // calentamiento (cachés, planes)
  const t: number[] = [];
  for (let i = 0; i < n; i++) { const t0 = performance.now(); await fn(); t.push(performance.now() - t0); }
  return { p50: Math.round(percentil(t, 50) * 10) / 10, p95: Math.round(percentil(t, 95) * 10) / 10 };
}

const resultados: { operacion: string; anterior: { p50: number; p95: number } | null; nuevo: { p50: number; p95: number }; nota?: string }[] = [];

/** El SQL Server Express local sufre la falta de RAM del equipo (error 802): se reintenta y, si no se puede, se anota. */
async function medirAnterior(fn: () => Promise<unknown>): Promise<{ r: { p50: number; p95: number } | null; nota?: string }> {
  for (let intento = 1; intento <= 3; intento++) {
    try { return { r: await medir(fn) }; } catch (e) {
      if (intento === 3) return { r: null, nota: `sin medición del sistema anterior: ${String((e as Error).message).replace(/\[Microsoft\][^\]]*\]\[[^\]]*\]\[SQL Server\]/g, '').slice(0, 120)}` };
      await new Promise((ok) => setTimeout(ok, 3000));
    }
  }
  return { r: null };
}

// ------------------------------------------------------------------ lectura: anterior vs nuevo sobre los mismos datos
const o = await abrirOrigen();
const duenoFranco = poolDestino();
const cfg = { ...leerConfig(process.env), registro: false, dirWeb: null };
const pool = crearPool(cfg.db);
const app = await construirApp(cfg, pool);
const token = randomBytes(32).toString('base64url');
const admin = (await duenoFranco.query(`SELECT u.id FROM app.usuarios u JOIN app.usuario_roles ur ON ur.usuario_id = u.id JOIN app.roles r ON r.id = ur.rol_id
  WHERE u.activo AND r.codigo = 'administrador' ORDER BY u.id LIMIT 1`)).rows[0];
const ventaMuestra = (await duenoFranco.query(`SELECT venta_id FROM app.venta_items GROUP BY venta_id HAVING count(*) BETWEEN 3 AND 6 ORDER BY venta_id DESC LIMIT 1`)).rows[0].venta_id;
const debeCambiar = (await duenoFranco.query('SELECT debe_cambiar_clave FROM app.usuarios WHERE id = $1', [admin.id])).rows[0].debe_cambiar_clave;
try {
  await duenoFranco.query(`INSERT INTO app.sesiones (token_hash, usuario_id, expira, ip, agente) VALUES ($1, $2, now() + interval '1 hour', '127.0.0.1', 'medicion de rendimiento')`,
    [createHash('sha256').update(token).digest('hex'), admin.id]);
  // La sesión técnica no cambia la clave: se levanta el aviso de cambio obligatorio solo durante la medición.
  await duenoFranco.query('UPDATE app.usuarios SET debe_cambiar_clave = false WHERE id = $1', [admin.id]);
  const get = (url: string) => async () => {
    const r = await app.inject({ method: 'GET', url, cookies: { fg_sesion: token } });
    if (r.statusCode !== 200) throw new Error(`${url} → ${r.statusCode} ${r.body.slice(0, 200)}`);
    return r;
  };
  const casos: [string, string, string][] = [
    ['Ventas de un mes agrupadas por día', `SELECT CONVERT(varchar(10), Fecha, 120) AS d, SUM(TotalGral) AS t FROM V_FacturaCliente WHERE Fecha >= '2022-05-01' AND Fecha < '2022-06-01' GROUP BY CONVERT(varchar(10), Fecha, 120)`,
      '/api/informes/ventas?desde=2022-05-01&hasta=2022-05-31&agrupar=dia'],
    ['Libro IVA ventas de un mes', `SELECT * FROM V_FacturaClienteIVA105 WHERE Fecha >= '2022-05-01' AND Fecha < '2022-06-01'`, '/api/informes/iva?desde=2022-05-01&hasta=2022-05-31'],
    ['Ventas de un año agrupadas por producto', `SELECT d.IdProducto, SUM(d.Cantidad * d.PrecioUnitario) AS t FROM T_FacturaClienteDetalle d JOIN T_FacturaCliente f ON f.IdFacturaCliente = d.IdFacturaCliente
      WHERE f.Fecha >= '2021-01-01' AND f.Fecha < '2022-01-01' AND f.TipoEstado <> 'A' GROUP BY d.IdProducto`, '/api/informes/ventas?desde=2021-01-01&hasta=2021-12-31&agrupar=producto'],
    ['Búsqueda de producto por descripción', `SELECT TOP 50 * FROM M_Producto WHERE Descripcion LIKE '%CABLE%' ORDER BY Descripcion`, '/api/productos?q=cable&porPagina=50'],
    ['Cuentas por cobrar por cliente', `SELECT IdCliente, SUM(Saldo) AS s FROM V_FacturaClientePago GROUP BY IdCliente`, '/api/informes/cuentas-por-cobrar'],
    ['Detalle de una factura', `SELECT * FROM T_FacturaClienteDetalle WHERE IdFacturaCliente = ${ventaMuestra}`, `/api/ventas/${ventaMuestra}`],
    ['Tablero de inicio (8 indicadores + 30 días)', '', '/api/informes/tablero'],
    ['Listado de ventas (página de 50)', `SELECT TOP 50 * FROM V_FacturaCliente ORDER BY Fecha DESC`, '/api/ventas?porPagina=50'],
  ];
  for (const [nombre, sqlAnterior, url] of casos) {
    const { r: anterior, nota } = sqlAnterior ? await medirAnterior(() => o.consultar(sqlAnterior)) : { r: null, nota: 'el sistema anterior no tiene una pantalla equivalente' };
    const nuevo = await medir(get(url));
    resultados.push({ operacion: nombre, anterior, nuevo, ...(nota ? { nota } : {}) });
    console.log(nombre, anterior, nuevo, nota ?? '');
  }
} finally {
  await duenoFranco.query('DELETE FROM app.sesiones WHERE agente = $1', ['medicion de rendimiento']);
  await duenoFranco.query('UPDATE app.usuarios SET debe_cambiar_clave = $2 WHERE id = $1', [admin.id, debeCambiar]);
  await app.close(); await pool.end(); await duenoFranco.end(); await o.cerrar();
}

// ------------------------------------------------------------------ escritura: facturación en la base de pruebas
const envP = entornoPruebas();
await prepararBase(envP);
const cfgP = { ...leerConfig(envP), registro: false, dirWeb: null };
const poolP = crearPool(cfgP.db);
const appP = await construirApp(cfgP, poolP);
try {
  const login = await appP.inject({ method: 'POST', url: '/api/auth/ingresar', headers: { 'x-requested-with': 'fetch' }, payload: { usuario: 'cajero', clave: CLAVES.cajero } });
  const cookie = { fg_sesion: login.cookies.find((c) => c.name === 'fg_sesion')!.value };
  const post = (url: string, payload: unknown) => appP.inject({ method: 'POST', url, payload: payload as never, cookies: cookie, headers: { 'x-requested-with': 'fetch' } });
  await post('/api/caja/turno/abrir', { montoApertura: 100000 });
  const venta = { clienteId: 1, condicionVentaId: 1, puntoExpedicionId: 1,
    items: [{ productoId: 1, cantidad: 1, precioUnitario: 15000 }, { productoId: 2, cantidad: 2, precioUnitario: 21000 }, { productoId: 3, cantidad: 1.5, precioUnitario: 5000 }] };
  const nuevo = await medir(async () => { const r = await post('/api/ventas', venta); if (r.statusCode !== 201) throw new Error(r.body); }, 50);
  resultados.push({ operacion: 'Facturar una venta de contado de 3 líneas (escritura completa)', anterior: null, nuevo });
  const t0 = performance.now();
  const rs = await Promise.all(Array.from({ length: 20 }, () => post('/api/ventas', venta)));
  const ms = performance.now() - t0;
  if (!rs.every((r) => r.statusCode === 201)) throw new Error('falló la ráfaga concurrente');
  resultados.push({ operacion: 'Ráfaga de 20 ventas simultáneas (tiempo total)', anterior: null, nuevo: { p50: Math.round(ms), p95: Math.round(ms) } });
  const ing = await medir(async () => { await appP.inject({ method: 'POST', url: '/api/auth/ingresar', headers: { 'x-requested-with': 'fetch' }, payload: { usuario: 'admin', clave: CLAVES.admin }, remoteAddress: `10.1.${Math.floor(Math.random() * 250)}.${Math.floor(Math.random() * 250)}` }); }, 10);
  resultados.push({ operacion: 'Inicio de sesión (scrypt N=2^15, costo deliberado)', anterior: null, nuevo: ing });
} finally {
  await appP.close(); await poolP.end();
}

const equipo = { cpu: cpus()[0]?.model ?? 'desconocido', nucleos: cpus().length, memoriaGb: Math.round(totalmem() / 1e9 * 10) / 10, node: process.version };
const dir = join(import.meta.dirname, '..', 'informes');
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, 'rendimiento.json'), JSON.stringify({ fecha: new Date().toISOString(), repeticiones: N, equipo, resultados }, null, 2));
console.log(JSON.stringify({ equipo, resultados }));
