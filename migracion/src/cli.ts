/**
 * CLI del motor de migración.
 *   node --env-file=.env migracion/src/cli.ts capa-a [--recrear] [--forzar]
 *   node --env-file=.env migracion/src/cli.ts vistas
 *   node --env-file=.env migracion/src/cli.ts capa-b
 *   node --env-file=.env migracion/src/cli.ts reconciliar
 *   node --env-file=.env migracion/src/cli.ts todo
 * El origen se abre SOLO en lectura. Toda escritura ocurre en el PostgreSQL de destino.
 */
import { join } from 'node:path';
import { leerCatalogo } from './catalogo.ts';
import { abrirOrigen, id, poolDestino, sid } from './entorno.ts';
import { cargarTabla, generarDdl, guardarDdl, registrarInventario, verificarTabla, type ResultadoVerificacion } from './capa_a.ts';
import { finalizarEjecucion, iniciarEjecucion, log, registrarPunto } from './registro.ts';

const args = new Set(process.argv.slice(3));
const comando = process.argv[2] ?? 'ayuda';
const DIR_GENERADO = join(import.meta.dirname, '..', 'generado');
const DIR_INFORMES = join(import.meta.dirname, '..', 'informes');

async function capaA(): Promise<ResultadoVerificacion[]> {
  const o = await abrirOrigen();
  const pool = poolDestino();
  const ej = await iniciarEjecucion(pool, 'capa-a', o.descripcion);
  try {
    const cat = await leerCatalogo(o);
    const ddl = generarDdl(cat);
    guardarDdl(DIR_GENERADO, ddl);
    await registrarInventario(pool, cat);
    const existentes = (await pool.query(`SELECT count(*)::int AS n FROM pg_tables WHERE schemaname = 'origen'`)).rows[0].n;
    if (args.has('--recrear') || existentes === 0) {
      const cli = await pool.connect();
      try {
        await cli.query('BEGIN');
        for (const r of (await cli.query(`SELECT tablename FROM pg_tables WHERE schemaname = 'origen'`)).rows) {
          await cli.query(`DROP TABLE origen.${id(r.tablename)} CASCADE`);
        }
        await cli.query(`DELETE FROM migracion.puntos_control WHERE etapa IN ('capa-a', 'capa-a-restricciones')`);
        await cli.query(ddl.tablas);
        await cli.query('COMMIT');
        log('estructura_creada', { tablas: cat.tablas.length });
      } catch (e) { await cli.query('ROLLBACK'); throw e; } finally { cli.release(); }
    }
    const puntos = new Map((await pool.query(`SELECT objeto, estado, filas_destino FROM migracion.puntos_control WHERE etapa = 'capa-a'`)).rows.map((r) => [r.objeto, r]));
    const restriccionesAplicadas = (await pool.query(`SELECT 1 FROM migracion.puntos_control WHERE etapa = 'capa-a-restricciones' AND objeto = 'todas' AND estado = 'cargado'`)).rowCount === 1;
    const aCargar = cat.tablas.filter((t) => {
      const p = puntos.get(t.nombre);
      return args.has('--forzar') || !p || !['cargado', 'verificado'].includes(p.estado) || Number(p.filas_destino) !== t.filas;
    });
    if (aCargar.length && restriccionesAplicadas) {
      // Para recargar con TRUNCATE hay que quitar primero las FK (se vuelven a crear al final).
      for (const f of cat.fks) await pool.query(`ALTER TABLE origen.${id(f.tabla.toLowerCase())} DROP CONSTRAINT IF EXISTS ${id(`${f.tabla.toLowerCase()}__${f.nombre.toLowerCase()}`.slice(0, 63))}`);
      await pool.query(`DELETE FROM migracion.puntos_control WHERE etapa = 'capa-a-restricciones'`);
    }
    log('plan_capa_a', { tablas: cat.tablas.length, a_cargar: aCargar.length, reanudadas: cat.tablas.length - aCargar.length });
    for (const t of aCargar) await cargarTabla(o, pool, t, ej);
    if (aCargar.length || !restriccionesAplicadas) {
      const cli = await pool.connect();
      try {
        await cli.query('BEGIN');
        // Las restricciones se recrean completas: primero se quitan las que existan (idempotencia).
        for (const r of (await cli.query(`SELECT conrelid::regclass::text AS t, conname FROM pg_constraint c JOIN pg_namespace n ON n.oid = c.connamespace WHERE n.nspname = 'origen' AND contype IN ('p','u','f') ORDER BY contype = 'f' DESC`)).rows) {
          await cli.query(`ALTER TABLE ${r.t} DROP CONSTRAINT IF EXISTS ${id(r.conname)}`);
        }
        for (const r of (await cli.query(`SELECT indexname FROM pg_indexes WHERE schemaname = 'origen'`)).rows) await cli.query(`DROP INDEX IF EXISTS origen.${id(r.indexname)}`);
        await cli.query(ddl.restricciones);
        await registrarPunto(cli, ej, { etapa: 'capa-a-restricciones', objeto: 'todas', estado: 'cargado', mensaje: `${cat.indices.length} índices/claves y ${cat.fks.length} FK` });
        await cli.query('COMMIT');
        log('restricciones_creadas', { indices: cat.indices.length, fks: cat.fks.length });
      } catch (e) { await cli.query('ROLLBACK'); throw e; } finally { cli.release(); }
    }
    const resultados: ResultadoVerificacion[] = [];
    for (const t of cat.tablas) {
      const r = await verificarTabla(o, pool, t);
      resultados.push(r);
      await registrarPunto(pool, ej, { etapa: 'capa-a', objeto: t.nombre, estado: r.coincide ? 'verificado' : 'error', filas_origen: r.filas_origen,
        filas_destino: r.filas_destino, hash_origen: r.hash_origen, hash_destino: r.hash_destino, mensaje: r.diferencias.join('; ') || null as any });
    }
    const errores = resultados.filter((r) => !r.coincide);
    await finalizarEjecucion(pool, ej, errores.length ? 'error' : 'ok', { tablas: resultados.length, errores: errores.map((e) => e.tabla) });
    log('capa_a_verificada', { tablas: resultados.length, identicas: resultados.length - errores.length, con_diferencias: errores.map((e) => e.tabla) });
    return resultados;
  } catch (e) {
    await finalizarEjecucion(pool, ej, 'error', { error: String((e as Error).message) });
    throw e;
  } finally {
    await o.cerrar();
    await pool.end();
  }
}

async function vistas(): Promise<void> {
  const { traducirVista, AJUSTES, ordenarPorDependencia, compararVista } = await import('./vistas.ts');
  const { writeFileSync, mkdirSync } = await import('node:fs');
  const o = await abrirOrigen();
  const pool = poolDestino();
  const ej = await iniciarEjecucion(pool, 'vistas', o.descripcion);
  try {
    const cat = await leerCatalogo(o);
    // Vistas que ya fallan en el propio SQL Server de origen: no hay nada que replicar; se excluyen con evidencia.
    const rotas = new Map<string, string>();
    for (const v of cat.vistas) {
      try { await o.consultar(`SELECT TOP (0) * FROM dbo.${sid(v.nombre)}`); }
      catch (e) { rotas.set(v.nombre, String((e as Error).message).replace(/\[Microsoft\][^\]]*\]\[[^\]]*\]\[SQL Server\]/g, '')); }
    }
    const traducidas = cat.vistas.filter((v) => !rotas.has(v.nombre)).map((v) => {
      const base = traducirVista(v);
      const ajuste = AJUSTES[v.nombre.toLowerCase()];
      return { nombre: v.nombre, sql: ajuste ? ajuste(base) : base, ajustada: Boolean(ajuste) };
    });
    const ordenadas = ordenarPorDependencia(traducidas);
    for (const r of (await pool.query(`SELECT viewname FROM pg_views WHERE schemaname = 'origen'`)).rows) await pool.query(`DROP VIEW IF EXISTS origen.${id(r.viewname)} CASCADE`);
    const fallos: { vista: string; error: string }[] = [];
    const ddl: string[] = ['-- Capa A · vistas traducidas de T-SQL (generado por migracion/src/vistas.ts)', ''];
    for (const v of ordenadas) {
      const sql = `CREATE VIEW origen.${id(v.nombre.toLowerCase())} AS\n${v.sql};`;
      ddl.push(sql, '');
      try {
        await pool.query('SET search_path TO origen');
        await pool.query(sql);
      } catch (e) { fallos.push({ vista: v.nombre, error: (e as Error).message }); }
      finally { await pool.query('RESET search_path'); }
    }
    mkdirSync(DIR_GENERADO, { recursive: true });
    writeFileSync(join(DIR_GENERADO, 'capa_a_vistas.sql'), ddl.join('\n'));
    const resultados = [];
    for (const v of ordenadas) {
      if (fallos.some((f) => f.vista === v.nombre)) continue;
      const r = await compararVista(o, pool, v.nombre);
      resultados.push(r);
      await registrarPunto(pool, ej, { etapa: 'vistas', objeto: v.nombre, estado: r.diferencias.length ? 'error' : 'verificado', filas_origen: r.filas_origen, filas_destino: r.filas_destino, mensaje: r.diferencias.join('; ') || undefined });
    }
    for (const f of fallos) await registrarPunto(pool, ej, { etapa: 'vistas', objeto: f.vista, estado: 'error', mensaje: `no se pudo crear: ${f.error}` });
    for (const v of cat.vistas) {
      const rota = rotas.get(v.nombre);
      await pool.query(`INSERT INTO migracion.objetos_origen VALUES ($1, $2, 'vista', $3, $4) ON CONFLICT (objeto_original) DO UPDATE SET incluido = EXCLUDED.incluido, justificacion = EXCLUDED.justificacion`,
        [v.nombre, rota ? '-' : `origen.${v.nombre.toLowerCase()}`, !rota, rota ? `Vista inválida en el origen: SQL Server no puede consultarla («${rota.trim()}»). No hay resultados que replicar.` : null]);
      if (rota) await registrarPunto(pool, ej, { etapa: 'vistas', objeto: v.nombre, estado: 'verificado', mensaje: `excluida: rota en el origen (${rota.trim()})` });
    }
    const conDif = resultados.filter((r) => r.diferencias.length);
    await finalizarEjecucion(pool, ej, fallos.length || conDif.length ? 'error' : 'ok', { vistas: cat.vistas.length, creadas: cat.vistas.length - fallos.length, equivalentes: resultados.length - conDif.length });
    log('vistas', { total: cat.vistas.length, rotas_en_origen: [...rotas.keys()], creadas: cat.vistas.length - rotas.size - fallos.length, equivalentes: resultados.length - conDif.length,
      fallos: fallos.map((f) => `${f.vista}: ${f.error}`), con_diferencias: conDif.map((r) => `${r.vista}: ${r.diferencias.slice(0, 3).join(' | ')}`) });
  } finally {
    await o.cerrar();
    await pool.end();
  }
}

/** Capa B: carga transformada (una transacción) + verificación + informes. No necesita el SQL Server: lee la capa A. */
async function capaB(): Promise<void> {
  const { cargarCapaB } = await import('./capa_b.ts');
  const pool = poolDestino();
  const ej = await iniciarEjecucion(pool, 'capa-b', 'capa A (esquema origen)');
  try {
    const carga = await cargarCapaB(pool, DIR_GENERADO);
    await finalizarEjecucion(pool, ej, 'ok', { segundos: carga.segundos, filas: [...carga.insertadas.values()].reduce((a, b) => a + b, 0),
      fks_no_validas: carga.fks.filter((f) => !f.valida).map((f) => f.nombre) });
    await verificarYInformar(pool, carga.insertadas);
  } catch (e) {
    await finalizarEjecucion(pool, ej, 'error', { error: String((e as Error).message) });
    throw e;
  } finally {
    await pool.end();
  }
}

async function verificarYInformar(pool: ReturnType<typeof poolDestino>, insertadas?: Map<string, number>): Promise<void> {
  const { verificarCapaB, controlesNegocio } = await import('./capa_b.ts');
  const { generarInformes } = await import('./informes.ts');
  const ej = await iniciarEjecucion(pool, 'reconciliar', 'capa A ↔ capa B');
  try {
    const entidades = await verificarCapaB(pool, ej, insertadas);
    const controles = await controlesNegocio(pool, ej);
    const archivos = await generarInformes(pool, DIR_INFORMES, entidades, controles, ej);
    const errores = entidades.filter((e) => e.estado === 'error');
    const ctrlMal = controles.filter((c) => c.diferentes > 0);
    await finalizarEjecucion(pool, ej, errores.length || ctrlMal.length ? 'error' : 'ok', { entidades: entidades.length, errores: errores.map((e) => e.entidad), controles_con_diferencias: ctrlMal.map((c) => c.control) });
    log('reconciliacion', { entidades: entidades.length, exactas: entidades.length - errores.length,
      con_diferencias: errores.map((e) => `${e.entidad}: ${e.diferencias.map((d) => `${d.columna}=${d.filas}`).join(', ')}${e.faltantes ? ` faltan ${e.faltantes}` : ''}${e.sobrantes ? ` sobran ${e.sobrantes}` : ''}`),
      controles: controles.map((c) => `${c.diferentes ? '✗' : '✓'} ${c.control}: ${c.detalle}`), informes: archivos });
  } catch (e) {
    await finalizarEjecucion(pool, ej, 'error', { error: String((e as Error).message) });
    throw e;
  }
}

async function reconciliar(): Promise<void> {
  const pool = poolDestino();
  try { await verificarYInformar(pool); } finally { await pool.end(); }
}

const comandos: Record<string, () => Promise<unknown>> = {
  'capa-a': capaA,
  vistas,
  'capa-b': capaB,
  reconciliar,
  todo: async () => { await capaA(); await vistas(); await capaB(); },
  ayuda: async () => console.log('Comandos: capa-a [--recrear] [--forzar] | vistas | capa-b | reconciliar | todo'),
};

const fn = comandos[comando];
if (!fn) { console.error(`Comando desconocido: ${comando}`); process.exit(2); }
try {
  await fn();
} catch (e) {
  log('error', { mensaje: (e as Error).message, donde: (e as Error).stack?.split('\n').slice(1, 4).map((s) => s.trim()) });
  process.exitCode = 1;
}
