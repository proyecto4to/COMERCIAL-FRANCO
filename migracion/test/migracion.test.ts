/**
 * Pruebas de la migración.
 *  - Unitarias: normalización canónica, hash de claves y generación de SQL/predicados de la capa B.
 *  - Verificación (solo lectura) sobre la base migrada `franco`: cobertura del mapeo, reconciliación y controles.
 *    Se omiten si no hay base migrada disponible (por ejemplo, en CI sin el respaldo).
 */
import { join } from 'node:path';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import pg from 'pg';
import { canonico, hashClave, hashFila, NULO, verificarClave } from '../src/normalizar.ts';
import { EXCLUIDAS, MAPEOS, predicado, sqlCarga, validarMapeo } from '../src/capa_b.ts';

describe('normalización canónica (misma regla en SQL Server y PostgreSQL)', () => {
  it('distingue nulo de texto vacío y representa binarios en hexadecimal', () => {
    expect(canonico(null)).toBe(NULO);
    expect(canonico('')).toBe('');
    expect(canonico(Buffer.from([0xde, 0xad]))).toBe('dead');
    expect(canonico(0.1)).toBe('0.1');
  });
  it('rechaza objetos Date para evitar corrimientos de zona horaria', () => {
    expect(() => canonico(new Date())).toThrow();
  });
  it('produce huellas distintas para filas distintas y estables para filas iguales', () => {
    expect(hashFila(['a', 1, null])).toBe(hashFila(['a', 1, null]));
    expect(hashFila(['a', 1, null])).not.toBe(hashFila(['a', 1, '']));
  });
  it('guarda claves como scrypt con sal y las verifica sin texto plano', () => {
    const h = hashClave('clave de prueba');
    expect(h).toMatch(/^scrypt\$32768\$8\$1\$/);
    expect(hashClave('clave de prueba')).not.toBe(h); // sal aleatoria
    expect(verificarClave('clave de prueba', h)).toBe(true);
    expect(verificarClave('otra', h)).toBe(false);
  });
});

describe('mapeo declarativo de la capa B', () => {
  const tipos = new Map<string, string>([
    ['origen.t.cod', 'character'], ['origen.t.monto', 'double precision'], ['origen.t.ref', 'integer'], ['origen.t.texto', 'character varying'],
    ['app.d.estado', 'text'], ['app.d.monto', 'numeric'], ['app.d.ref_id', 'integer'], ['app.d.texto', 'text'], ['app.d.id', 'integer'],
  ]);
  const m = { entidad: 'Prueba', origen: 't', destino: 'd', clave: 'id_t', cols: [
    { d: 'estado', o: 'cod', codigos: { S: 'cobrada', N: 'pendiente' } },
    { d: 'monto', o: 'monto' },
    { d: 'ref_id', o: 'ref', ceroANulo: true },
    { d: 'texto', o: 'texto' },
  ] };
  it('genera la carga con traducción de códigos, 0 → NULL y flotante → numeric exacto', () => {
    const sql = sqlCarga(m, tipos);
    expect(sql).toContain("CASE o.cod WHEN 'S' THEN 'cobrada' WHEN 'N' THEN 'pendiente' END");
    expect(sql).toContain('(o.monto)::text::numeric');
    expect(sql).toContain('NULLIF(o.ref, 0)');
  });
  it('verifica ida y vuelta con códigos invertidos, flotantes exactos y texto binario', () => {
    expect(predicado(m, m.cols[0], tipos)).toContain("CASE d.estado WHEN 'cobrada' THEN 'S' WHEN 'pendiente' THEN 'N' END");
    expect(predicado(m, m.cols[1], tipos)).toBe('(d.monto)::float8 IS NOT DISTINCT FROM (o.monto)::float8');
    expect(predicado(m, m.cols[2], tipos)).toBe('(d.ref_id)::numeric IS NOT DISTINCT FROM (NULLIF(o.ref, 0))::numeric');
    expect(predicado(m, m.cols[3], tipos)).toContain('COLLATE "C"');
  });
  it('declara traducciones de códigos biyectivas y destinos únicos por tabla de origen', () => {
    for (const mp of MAPEOS) for (const c of mp.cols) {
      if (c.codigos) expect(new Set(Object.values(c.codigos).map(String)).size).toBe(Object.keys(c.codigos).length);
    }
    const origenes = MAPEOS.map((x) => x.origen);
    expect(new Set(origenes).size).toBe(origenes.length);
    for (const t of Object.keys(EXCLUIDAS)) expect(origenes).not.toContain(t);
  });
});

// ------------------------------------------------------------------ verificación sobre la base migrada (solo lectura)
let pool: pg.Pool | null = null;
beforeAll(async () => {
  try { process.loadEnvFile(join(import.meta.dirname, '..', '..', '.env')); } catch { return; }
  const p = new pg.Pool({ host: process.env.PGHOST, port: Number(process.env.PGPORT), database: 'franco', user: process.env.OWNER_DB_USER, password: process.env.OWNER_DB_PASSWORD, max: 2 });
  try {
    const r = await p.query(`SELECT count(*)::int AS n FROM migracion.reconciliacion`);
    if (r.rows[0].n > 0) pool = p; else await p.end();
  } catch { await p.end(); }
});
afterAll(async () => { await pool?.end(); });

describe('base migrada: reconciliación verificable', () => {
  it('el mapeo cubre todas las tablas y columnas del origen', async (ctx) => {
    if (!pool) return ctx.skip();
    await expect(validarMapeo(pool)).resolves.toBeInstanceOf(Map);
  });
  it('la capa A coincide fila por fila con el origen (61 tablas)', async (ctx) => {
    if (!pool) return ctx.skip();
    const r = (await pool.query(`SELECT count(*)::int AS total, count(*) FILTER (WHERE estado = 'verificado' AND hash_origen = hash_destino)::int AS ok
      FROM migracion.puntos_control WHERE etapa = 'capa-a'`)).rows[0];
    expect(r.total).toBe(61);
    expect(r.ok).toBe(61);
  });
  it('todas las entidades de la capa B están reconciliadas y ninguna fila quedó afuera', async (ctx) => {
    if (!pool) return ctx.skip();
    const r = (await pool.query(`SELECT count(*)::int AS total, count(*) FILTER (WHERE estado = 'error')::int AS errores,
        COALESCE(sum(filas_rechazadas), 0)::int AS rechazadas FROM migracion.reconciliacion WHERE entidad_destino <> '(excluida de la capa B)'`)).rows[0];
    expect(r.total).toBe(MAPEOS.length);
    expect(r.errores).toBe(0);
    expect(r.rechazadas).toBe(0);
  });
  it('los controles de negocio no tienen diferencias sin explicar', async (ctx) => {
    if (!pool) return ctx.skip();
    const r = (await pool.query(`SELECT count(*)::int AS total, count(*) FILTER (WHERE estado <> 'verificado')::int AS mal FROM migracion.puntos_control WHERE etapa = 'capa-b-negocio'`)).rows[0];
    expect(r.total).toBeGreaterThanOrEqual(8);
    expect(r.mal).toBe(0);
  });
  it('cada transformación con pérdida de forma quedó registrada (0 → NULL reversible)', async (ctx) => {
    if (!pool) return ctx.skip();
    const ventasCero = (await pool.query(`SELECT count(*)::int AS n FROM origen.t_facturacliente WHERE idarqueo = 0`)).rows[0].n;
    const anotadas = (await pool.query(`SELECT count(*)::int AS n FROM migracion.anomalias WHERE tipo = 'b.cero_a_nulo' AND entidad = 'ventas' AND registro_id IS NOT NULL`)).rows[0].n;
    expect(anotadas).toBe(ventasCero);
  });
});
