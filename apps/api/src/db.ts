/** Acceso a PostgreSQL con el rol franco_app (solo DML sobre el esquema app). */
import pg from 'pg';
import type { Pagina } from '@franco/contratos';

// numeric e int8 → number: los importes del negocio están muy por debajo de 2^53.
pg.types.setTypeParser(1700, (v) => Number(v));
pg.types.setTypeParser(20, (v) => Number(v));
// timestamp sin zona: es hora local del comercio y se entrega tal cual (sin convertir con la zona del servidor).
pg.types.setTypeParser(1114, (v) => v.replace(' ', 'T'));
pg.types.setTypeParser(1082, (v) => v);

export type Pool = pg.Pool;
export type Cliente = pg.PoolClient;
export type Consultable = pg.Pool | pg.PoolClient;

export function crearPool(cfg: { host: string; port: number; database: string; user: string; password: string }): pg.Pool {
  return new pg.Pool({ ...cfg, max: 10, idleTimeoutMillis: 30_000, options: '-c timezone=America/Asuncion -c statement_timeout=20000' });
}

export async function enTransaccion<T>(pool: pg.Pool, fn: (c: pg.PoolClient) => Promise<T>): Promise<T> {
  const c = await pool.connect();
  try {
    await c.query('BEGIN');
    const r = await fn(c);
    await c.query('COMMIT');
    return r;
  } catch (e) {
    await c.query('ROLLBACK').catch(() => {});
    throw e;
  } finally {
    c.release();
  }
}

/**
 * Pagina una consulta. `orden` lo define siempre el código (nunca el usuario).
 * El total va en una consulta aparte: con count(*) OVER () PostgreSQL tendría que materializar todas las filas
 * y no podría usar el índice para cortar la página (medido: 199 ms → ver docs/rendimiento.md).
 */
export async function paginar<T = Record<string, unknown>>(db: Consultable, sql: string, params: unknown[], orden: string, p: { pagina: number; porPagina: number }): Promise<Pagina<T>> {
  const pagina = db.query(`SELECT x.* FROM (${sql}) x ORDER BY ${orden} LIMIT ${p.porPagina} OFFSET ${(p.pagina - 1) * p.porPagina}`, params);
  const conteo = db.query(`SELECT count(*) AS n FROM (${sql}) x`, params);
  const [r, c] = await Promise.all([pagina, conteo]);
  return { filas: r.rows as T[], total: Number(c.rows[0].n), pagina: p.pagina, porPagina: p.porPagina };
}

/**
 * Próximo número de un contador (recibos, presupuestos, ajustes, turnos).
 * La primera vez parte del máximo histórico; luego avanza con bloqueo de fila (sin repetidos entre cajas).
 */
export async function siguienteNumero(c: Consultable, clave: string, sqlMaximo: string): Promise<number> {
  const r = await c.query(`INSERT INTO app.contadores (clave, valor) VALUES ($1, (${sqlMaximo}) + 1)
    ON CONFLICT (clave) DO UPDATE SET valor = app.contadores.valor + 1 RETURNING valor`, [clave]);
  return Number(r.rows[0].valor);
}
