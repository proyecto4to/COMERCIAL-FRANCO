/**
 * Informes de la migración en Markdown (sin datos personales: solo conteos, identificadores técnicos y reglas).
 *   MATRIZ_RECONCILIACION.md · ANOMALIAS.md · MAPEO_CAPA_A_B.md
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import type pg from 'pg';
import { EXCLUIDAS, MAPEOS, type ResultadoControl, type ResultadoEntidad } from './capa_b.ts';

const n = (x: unknown) => (x === null || x === undefined ? '—' : Number(x).toLocaleString('es-PY'));
const celda = (s: unknown) => String(s ?? '').replace(/\|/g, '\\|').replace(/\r?\n/g, ' ');
const fila = (xs: unknown[]) => `| ${xs.map(celda).join(' | ')} |`;
const DESCRIPCION: Record<string, string> = {
  'b.cero_a_nulo': 'El origen tenía 0 («sin valor») donde el modelo nuevo usa NULL; cada registro queda anotado para poder revertirlo.',
  'b.nulo_original': 'Registros que ya eran NULL en el origen, en una columna cuyos demás NULL provienen de un 0 («sin valor»): permite revertir la transformación.',
  'b.fecha_fuera_de_rango': 'Fecha de documento anterior a 2011 o posterior al respaldo (11/06/2022): probable error de tipeo o del reloj del equipo.',
  'b.cantidad_atipica': 'Línea con 10.000 unidades o más: probable error de carga (un código o un precio escrito como cantidad). Decisión D-05.',
  'b.stock_negativo': 'Producto con stock negativo en el sistema anterior.',
  'b.turno_abierto_heredado': 'Turno de caja que quedó abierto en el sistema anterior: debe cerrarse en el corte.',
  'b.cobro_sin_lineas': 'Venta pendiente sin líneas pero con cobros: el sistema anterior le daba saldo nulo (no sumaba); el nuevo muestra el saldo a favor. Decisión D-08.',
  'b.saldo_recibo_anulado': 'Venta pendiente con importes de recibos anulados: el sistema anterior los descontaba del saldo; el nuevo no. Decisión D-08.',
  'b.usuario_inactivado':'Cuenta del proveedor del sistema anterior («Servicio Tecnico»): inactiva hasta que el negocio decida (D-01).',
};
const ESTADO: Record<string, string> = { ok: '✅ exacta', ok_con_diferencias_explicadas: '✅ exacta (con transformación registrada)', error: '❌ con diferencias', verificado: '✅', cargado: '⚠️', pendiente: '…' };

export async function generarInformes(pool: pg.Pool, dir: string, entidades: ResultadoEntidad[], controles: ResultadoControl[], ejecucion: number): Promise<string[]> {
  mkdirSync(dir, { recursive: true });
  const ahora = new Date().toLocaleString('es-PY', { timeZone: 'America/Asuncion' });
  const capaA = (await pool.query(`SELECT objeto, estado, filas_origen, filas_destino, hash_origen = hash_destino AS hash_igual, actualizado FROM migracion.puntos_control WHERE etapa = 'capa-a' ORDER BY objeto`)).rows;
  const vistas = (await pool.query(`SELECT objeto, estado, filas_origen, filas_destino, mensaje FROM migracion.puntos_control WHERE etapa = 'vistas' ORDER BY objeto`)).rows;
  const fks = (await pool.query(`SELECT c.conrelid::regclass::text AS tabla, c.conname AS nombre, c.convalidated AS valida FROM pg_constraint c
    WHERE c.contype = 'f' AND c.connamespace = 'app'::regnamespace ORDER BY 1, 2`)).rows;
  const anomaliasFk = new Map((await pool.query(`SELECT detalle FROM migracion.anomalias WHERE tipo = 'b.fk_no_valida'`)).rows.map((r) => [String(r.detalle).split(':')[0], r.detalle]));
  const resumenAnomalias = (await pool.query(`SELECT tipo, entidad, count(*)::int AS n, min(detalle) AS ejemplo, min(tratamiento) AS tratamiento,
      count(*) FILTER (WHERE registro_id IS NOT NULL)::int AS por_registro FROM migracion.anomalias GROUP BY 1, 2 ORDER BY 1, 2`)).rows;

  const capaAOk = capaA.filter((r) => r.estado === 'verificado' && r.hash_igual).length;
  const vistasOk = vistas.filter((r) => r.estado === 'verificado' && !String(r.mensaje ?? '').startsWith('excluida')).length;
  const vistasExcluidas = vistas.filter((r) => String(r.mensaje ?? '').startsWith('excluida'));
  const bOk = entidades.filter((e) => e.estado !== 'error').length;
  const bExpl = entidades.filter((e) => e.estado === 'ok_con_diferencias_explicadas').length;
  const ctrlOk = controles.filter((x) => x.diferentes === 0).length;
  const fkNoValidas = fks.filter((f) => !f.valida);
  const filasOrigen = capaA.reduce((a, r) => a + Number(r.filas_origen ?? 0), 0);
  const filasA = capaA.reduce((a, r) => a + Number(r.filas_destino ?? 0), 0);

  // ---------------------------------------------------------------- matriz
  const m: string[] = [];
  m.push('# Matriz de reconciliación de la migración', '', `Generado: ${ahora} · ejecución ${ejecucion}. Fuente: \`migracion.puntos_control\`, \`migracion.reconciliacion\` y \`migracion.anomalias\` en la base \`franco\`.`, '');
  m.push('## Veredicto', '');
  m.push(`- **Capa A (réplica fiel del origen):** ${capaAOk} de ${capaA.length} tablas idénticas por huella SHA-256 fila por fila · ${n(filasA)} de ${n(filasOrigen)} filas.`);
  m.push(`- **Vistas:** ${vistasOk} equivalentes (filas, no nulos y sumas por columna) · ${vistasExcluidas.length} excluidas porque ya fallan en el SQL Server de origen.`);
  m.push(`- **Capa B (modelo nuevo):** ${bOk} de ${entidades.length} entidades reconciliadas ida y vuelta${bExpl ? ` (${bExpl} con una transformación 0 → NULL registrada y reversible)` : ''}${entidades.length - bOk ? ` · **${entidades.length - bOk} con diferencias**` : ''}.`);
  m.push(`- **Controles de negocio:** ${ctrlOk} de ${controles.length} sin diferencias.`);
  m.push(`- **Integridad referencial:** ${fks.length - fkNoValidas.length} FK validadas · ${fkNoValidas.length} NOT VALID por datos heredados (registradas como anomalías; controlan todo dato nuevo).`);
  m.push(`- **Tablas excluidas de la capa B:** ${Object.keys(EXCLUIDAS).length} (${Object.keys(EXCLUIDAS).join(', ')}): siguen completas en la capa A.`, '');
  m.push('## Por tabla del origen', '', fila(['Tabla origen', 'Filas origen', 'Capa A', 'Destino capa B', 'Filas destino', 'Reconciliadas', 'Estado capa B']), fila(['---', '---:', '---', '---', '---:', '---:', '---']));
  const recon = (await pool.query(`SELECT entidad_origen, entidad_destino, filas_origen, filas_cargadas, filas_reconciliadas, estado, diferencias FROM migracion.reconciliacion ORDER BY 1, 2`)).rows;
  for (const a of capaA) {
    const r = recon.filter((x) => x.entidad_origen.toLowerCase() === String(a.objeto).toLowerCase());
    const capaATexto = a.estado === 'verificado' && a.hash_igual ? '✅ idéntica' : '❌';
    if (!r.length) m.push(fila([a.objeto, n(a.filas_origen), capaATexto, '—', '—', '—', '—']));
    for (const x of r) {
      const excluida = String(x.entidad_destino).startsWith('(excluida');
      m.push(fila([a.objeto, n(a.filas_origen), capaATexto, x.entidad_destino, excluida ? '—' : n(x.filas_cargadas), excluida ? '—' : n(x.filas_reconciliadas),
        excluida ? '➖ excluida con justificación' : ESTADO[x.estado] ?? x.estado]));
    }
  }
  m.push('', '## Capa B: detalle por entidad', '', fila(['Entidad', 'Origen → destino', 'Filas', 'Emparejadas', 'Columnas verificadas', 'Transformaciones', 'Diferencias']), fila(['---', '---', '---:', '---:', '---:', '---', '---']));
  for (const e of entidades) {
    m.push(fila([e.entidad, `${e.origen} → ${e.destino}`, n(e.filas_origen), n(e.emparejadas), e.columnas_verificadas, e.transformaciones.length ? e.transformaciones.map((t) => t.split(':')[0]).join(', ') : '—',
      e.diferencias.length ? e.diferencias.map((d) => `${d.columna}: ${n(d.filas)}`).join('; ') : (e.faltantes || e.sobrantes ? `faltan ${e.faltantes}, sobran ${e.sobrantes}` : 'ninguna')]));
  }
  m.push('', '## Controles de negocio', '', fila(['Control', 'Revisadas', 'Diferencias', 'Detalle']), fila(['---', '---:', '---:', '---']));
  for (const x of controles) m.push(fila([x.control, n(x.revisadas), x.diferentes ? `❌ ${n(x.diferentes)}` : '✅ 0', x.detalle]));
  m.push('', '## Integridad referencial (capa B)', '', fila(['Tabla', 'FK', 'Estado', 'Detalle']), fila(['---', '---', '---', '---']));
  for (const f of fks) m.push(fila([f.tabla, f.nombre, f.valida ? '✅ validada' : '⚠️ NOT VALID', f.valida ? '' : anomaliasFk.get(f.nombre) ?? '']));
  m.push('', '## Vistas del origen', '', fila(['Vista', 'Filas origen', 'Filas destino', 'Estado']), fila(['---', '---:', '---:', '---']));
  for (const v of vistas) m.push(fila([v.objeto, n(v.filas_origen), n(v.filas_destino), String(v.mensaje ?? '').startsWith('excluida') ? `⚠️ ${v.mensaje}` : ESTADO[v.estado] ?? v.estado]));
  m.push('', '## Cómo se verificó', '',
    '- **Capa A:** huella SHA-256 de cada fila con normalización idéntica en SQL Server y PostgreSQL (fechas a milisegundos, binarios en hexadecimal, flotantes con su representación exacta más corta), comparada por rangos de clave o como multiconjunto.',
    '- **Capa B:** cada valor del destino se reconvierte al formato del origen (códigos invertidos, montos a flotante, texto en intercalación binaria) y se compara fila por fila con el original. Las columnas nuevas o derivadas se verifican con su regla.',
    '- **Controles de negocio:** totales de facturas contra las vistas del sistema anterior, stock contra `CantidadActual`, saldos de cuotas, cobros y egresos.',
    '- **Reproducir:** `npm run migracion:reconciliar` vuelve a verificar la capa B y regenera estos informes.');
  writeFileSync(join(dir, 'MATRIZ_RECONCILIACION.md'), m.join('\n') + '\n');

  // ---------------------------------------------------------------- anomalías
  const porRegistro = resumenAnomalias.filter((r) => r.por_registro > 0);
  const agregadas = (await pool.query(`SELECT tipo, entidad, detalle, tratamiento FROM migracion.anomalias WHERE registro_id IS NULL ORDER BY tipo, entidad, detalle`)).rows;
  const a: string[] = ['# Registro de anomalías de los datos heredados', '', `Generado el ${ahora}`, '',
    'Ninguna anomalía se corrigió en silencio: cada una figura aquí con su tratamiento. El detalle por registro (solo identificadores técnicos) está en la tabla `migracion.anomalias`.', '',
    '## Anomalías anotadas registro por registro', '', fila(['Tipo', 'Entidad', 'Registros', 'Tratamiento', 'Descripción']), fila(['---', '---', '---:', '---', '---'])];
  for (const r of porRegistro) a.push(fila([r.tipo, r.entidad, n(r.por_registro), r.tratamiento, DESCRIPCION[r.tipo] ?? r.ejemplo]));
  a.push('', '## Anomalías y transformaciones agregadas', '', fila(['Tipo', 'Entidad', 'Tratamiento', 'Detalle']), fila(['---', '---', '---', '---']));
  for (const r of agregadas) a.push(fila([r.tipo, r.entidad, r.tratamiento, r.detalle]));
  a.push('', '```sql', '-- Detalle de un tipo de anomalía', "SELECT entidad, registro_id, detalle, tratamiento FROM migracion.anomalias WHERE tipo = 'b.fecha_fuera_de_rango' ORDER BY entidad, registro_id::bigint;", '```');
  writeFileSync(join(dir, 'ANOMALIAS.md'), a.join('\n') + '\n');

  // ---------------------------------------------------------------- mapeo
  const tipos = new Map((await pool.query(`SELECT table_schema || '.' || table_name || '.' || column_name AS k,
      CASE WHEN domain_name IS NOT NULL THEN domain_name ELSE data_type END AS t FROM information_schema.columns WHERE table_schema IN ('origen', 'app')`)).rows.map((r) => [r.k, r.t]));
  const p: string[] = ['# Mapeo capa A → capa B (columna por columna)', '', `Generado: ${ahora} a partir de \`migracion/src/capa_b.ts\` (fuente única: el mismo mapeo que ejecuta la carga).`,
    'Capa A = esquema `origen` (réplica fiel de PUNTOV). Capa B = esquema `app` (modelo que usa la aplicación nueva).', ''];
  for (const [t, motivo] of Object.entries(EXCLUIDAS)) p.push(`- **${t}**: excluida de la capa B. ${motivo}`);
  for (const mp of MAPEOS) {
    p.push('', `## ${mp.entidad}: \`origen.${mp.origen}\` → \`app.${mp.destino}\``, '');
    const notas: string[] = [];
    if (mp.desplazamiento) notas.push(`id destino = id origen + ${n(mp.desplazamiento)} (tablas unificadas)`);
    if (mp.discriminador) notas.push(`filas identificadas por \`${mp.discriminador.replace(/^d\./, '')}\``);
    if (mp.fijas) notas.push(`valores fijos: ${Object.entries(mp.fijas).map(([k, v]) => `${k} = ${v}`).join(', ')}`);
    if (mp.multiconjunto) notas.push('sin clave en el origen: se verifica como multiconjunto');
    if (notas.length) p.push(`> ${notas.join(' · ')}`, '');
    p.push(fila(['Columna origen', 'Tipo origen', 'Columna destino', 'Tipo destino', 'Regla']), fila(['---', '---', '---', '---', '---']));
    if (mp.clave) p.push(fila([mp.clave, tipos.get(`origen.${mp.origen}.${mp.clave}`), 'id', tipos.get(`app.${mp.destino}.id`), mp.desplazamiento ? `+ ${n(mp.desplazamiento)}` : 'clave conservada']));
    for (const col of mp.cols) {
      const os = [col.o, ...(col.oo ?? [])].filter(Boolean) as string[];
      const regla = col.regla ?? (col.codigos ? Object.entries(col.codigos).map(([k, v]) => `${k} → ${v}`).join(', ') : col.ceroANulo ? '0 («sin valor») → NULL' : 'copia');
      p.push(fila([os.join(', ') || '(nueva)', os.map((o) => tipos.get(`origen.${mp.origen}.${o}`)).join(', ') || '—', col.d, tipos.get(`app.${mp.destino}.${col.d}`), regla]));
    }
  }
  writeFileSync(join(dir, 'MAPEO_CAPA_A_B.md'), p.join('\n') + '\n');
  return ['MATRIZ_RECONCILIACION.md', 'ANOMALIAS.md', 'MAPEO_CAPA_A_B.md'];
}
