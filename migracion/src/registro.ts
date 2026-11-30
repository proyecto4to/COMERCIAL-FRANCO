/** Registro de ejecuciones y puntos de control del motor (esquema migracion). Sin datos personales: solo conteos y huellas. */
import type pg from 'pg';

export async function iniciarEjecucion(pool: pg.Pool, etapa: string, origen: string): Promise<number> {
  const r = await pool.query('INSERT INTO migracion.ejecuciones (etapa, origen) VALUES ($1, $2) RETURNING id', [etapa, origen]);
  return Number(r.rows[0].id);
}

export async function finalizarEjecucion(pool: pg.Pool, id: number, estado: 'ok' | 'error', detalle: unknown): Promise<void> {
  await pool.query('UPDATE migracion.ejecuciones SET fin = now(), estado = $2, detalle = $3 WHERE id = $1', [id, estado, JSON.stringify(detalle)]);
}

export interface Punto {
  etapa: string; objeto: string; estado: 'pendiente' | 'cargado' | 'verificado' | 'error';
  filas_origen?: number; filas_destino?: number; lotes?: number; hash_origen?: string; hash_destino?: string; mensaje?: string;
}

export async function registrarPunto(pool: pg.Pool | pg.PoolClient, ejecucion: number, p: Punto): Promise<void> {
  await pool.query(`
    INSERT INTO migracion.puntos_control (etapa, objeto, estado, filas_origen, filas_destino, lotes, hash_origen, hash_destino, mensaje, ejecucion_id)
    VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10)
    ON CONFLICT (etapa, objeto) DO UPDATE SET estado = EXCLUDED.estado,
      filas_origen = COALESCE(EXCLUDED.filas_origen, migracion.puntos_control.filas_origen),
      filas_destino = COALESCE(EXCLUDED.filas_destino, migracion.puntos_control.filas_destino),
      lotes = COALESCE(EXCLUDED.lotes, migracion.puntos_control.lotes),
      hash_origen = COALESCE(EXCLUDED.hash_origen, migracion.puntos_control.hash_origen),
      hash_destino = COALESCE(EXCLUDED.hash_destino, migracion.puntos_control.hash_destino),
      mensaje = EXCLUDED.mensaje, actualizado = now(), ejecucion_id = EXCLUDED.ejecucion_id`,
    [p.etapa, p.objeto, p.estado, p.filas_origen ?? null, p.filas_destino ?? null, p.lotes ?? null, p.hash_origen ?? null, p.hash_destino ?? null, p.mensaje ?? null, ejecucion]);
}

export async function estadoPunto(pool: pg.Pool, etapa: string, objeto: string): Promise<string | null> {
  const r = await pool.query('SELECT estado FROM migracion.puntos_control WHERE etapa = $1 AND objeto = $2', [etapa, objeto]);
  return r.rows[0]?.estado ?? null;
}

/** Reintenta operaciones ante errores transitorios (conexión, bloqueo), con espera exponencial. */
export async function conReintentos<T>(fn: () => Promise<T>, intentos = 3, esperaMs = 500): Promise<T> {
  let ultimo: unknown;
  for (let i = 0; i < intentos; i++) {
    try { return await fn(); } catch (e) {
      ultimo = e;
      const msg = String((e as Error)?.message ?? e);
      if (!/(ECONNRESET|ETIMEDOUT|deadlock|could not serialize|Communication link|TCP Provider)/i.test(msg)) throw e;
      await new Promise((r) => setTimeout(r, esperaMs * 2 ** i));
    }
  }
  throw ultimo;
}

export const log = (evento: string, datos: Record<string, unknown> = {}) =>
  console.log(JSON.stringify({ t: new Date().toISOString(), evento, ...datos }));
