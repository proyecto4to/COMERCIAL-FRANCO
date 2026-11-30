/**
 * Lectura del catálogo de SQL Server (solo SELECT sobre vistas de sistema) y mapeo de tipos a PostgreSQL.
 */
import type { Origen } from './entorno.ts';

export interface Columna {
  tabla: string; columna_id: number; columna: string; tipo: string; max_length: number; precision: number; scale: number;
  is_nullable: boolean; is_identity: boolean; is_computed: boolean; defecto: string | null; seed: number | null;
}
export interface Tabla { nombre: string; filas: number; columnas: Columna[]; pk: string[]; sistema: boolean }
export interface Indice { tabla: string; nombre: string; unico: boolean; pk: boolean; restriccion_unica: boolean; columnas: { nombre: string; desc: boolean }[] }
export interface ClaveForanea { nombre: string; tabla: string; columnas: string[]; tabla_ref: string; columnas_ref: string[]; deshabilitada: boolean; no_confiable: boolean; al_borrar: string; al_actualizar: string }
export interface Vista { nombre: string; definicion: string }
export interface Catalogo { tablas: Tabla[]; indices: Indice[]; fks: ClaveForanea[]; vistas: Vista[]; procedimientos: string[]; triggers: string[]; checks: { tabla: string; nombre: string; definicion: string }[] }

const ES_TABLA = `(t.is_ms_shipped = 0 OR t.name = 'dtproperties')`;

export async function leerCatalogo(o: Origen): Promise<Catalogo> {
  const tablas = await o.consultar<{ nombre: string; filas: number; sistema: boolean }>(`
    SELECT t.name AS nombre, t.is_ms_shipped AS sistema,
      (SELECT SUM(p.rows) FROM sys.partitions p WHERE p.object_id = t.object_id AND p.index_id IN (0, 1)) AS filas
    FROM sys.tables t WHERE ${ES_TABLA} ORDER BY t.name`);
  const columnas = await o.consultar<Columna>(`
    SELECT t.name AS tabla, c.column_id AS columna_id, c.name AS columna, ty.name AS tipo, c.max_length, c.precision, c.scale,
      c.is_nullable, c.is_identity, c.is_computed, dc.definition AS defecto, CAST(ic.seed_value AS bigint) AS seed
    FROM sys.columns c JOIN sys.tables t ON t.object_id = c.object_id
    JOIN sys.types ty ON ty.user_type_id = c.user_type_id
    LEFT JOIN sys.default_constraints dc ON dc.parent_object_id = c.object_id AND dc.parent_column_id = c.column_id
    LEFT JOIN sys.identity_columns ic ON ic.object_id = c.object_id AND ic.column_id = c.column_id
    WHERE ${ES_TABLA} ORDER BY t.name, c.column_id`);
  const idx = await o.consultar<{ tabla: string; indice: string; is_primary_key: boolean; is_unique: boolean; is_unique_constraint: boolean; columna: string; desc: boolean; incluida: boolean }>(`
    SELECT t.name AS tabla, i.name AS indice, i.is_primary_key, i.is_unique, i.is_unique_constraint,
      c.name AS columna, ic.is_descending_key AS [desc], ic.is_included_column AS incluida
    FROM sys.indexes i JOIN sys.tables t ON t.object_id = i.object_id
    JOIN sys.index_columns ic ON ic.object_id = i.object_id AND ic.index_id = i.index_id
    JOIN sys.columns c ON c.object_id = ic.object_id AND c.column_id = ic.column_id
    WHERE i.type > 0 AND ${ES_TABLA} ORDER BY t.name, i.name, ic.key_ordinal, ic.index_column_id`);
  const fkRows = await o.consultar<{ fk: string; tabla: string; columna: string; tabla_ref: string; columna_ref: string; is_disabled: boolean; is_not_trusted: boolean; al_borrar: string; al_actualizar: string }>(`
    SELECT fk.name AS fk, tp.name AS tabla, cp.name AS columna, tr.name AS tabla_ref, cr.name AS columna_ref,
      fk.is_disabled, fk.is_not_trusted, fk.delete_referential_action_desc AS al_borrar, fk.update_referential_action_desc AS al_actualizar
    FROM sys.foreign_keys fk JOIN sys.foreign_key_columns fkc ON fkc.constraint_object_id = fk.object_id
    JOIN sys.tables tp ON tp.object_id = fkc.parent_object_id JOIN sys.columns cp ON cp.object_id = fkc.parent_object_id AND cp.column_id = fkc.parent_column_id
    JOIN sys.tables tr ON tr.object_id = fkc.referenced_object_id JOIN sys.columns cr ON cr.object_id = fkc.referenced_object_id AND cr.column_id = fkc.referenced_column_id
    ORDER BY fk.name, fkc.constraint_column_id`);
  const vistas = await o.consultar<Vista>(`
    SELECT v.name AS nombre, m.definition AS definicion FROM sys.views v JOIN sys.sql_modules m ON m.object_id = v.object_id
    WHERE v.is_ms_shipped = 0 ORDER BY v.name`);
  const procedimientos = (await o.consultar<{ name: string }>(`SELECT name FROM sys.procedures ORDER BY name`)).map((r) => r.name);
  const triggers = (await o.consultar<{ name: string }>(`SELECT name FROM sys.triggers WHERE parent_class = 1`)).map((r) => r.name);
  const checks = await o.consultar<{ tabla: string; nombre: string; definicion: string }>(`
    SELECT OBJECT_NAME(parent_object_id) AS tabla, name AS nombre, definition AS definicion FROM sys.check_constraints`);

  const indices = new Map<string, Indice>();
  for (const r of idx) {
    if (r.incluida) continue; // columnas INCLUDE: no afectan la semántica; se documentan como no replicadas si existieran
    const k = `${r.tabla}.${r.indice}`;
    if (!indices.has(k)) indices.set(k, { tabla: r.tabla, nombre: r.indice, unico: r.is_unique, pk: r.is_primary_key, restriccion_unica: r.is_unique_constraint, columnas: [] });
    indices.get(k)!.columnas.push({ nombre: r.columna, desc: r.desc });
  }
  const fks = new Map<string, ClaveForanea>();
  for (const r of fkRows) {
    if (!fks.has(r.fk)) fks.set(r.fk, { nombre: r.fk, tabla: r.tabla, columnas: [], tabla_ref: r.tabla_ref, columnas_ref: [], deshabilitada: r.is_disabled, no_confiable: r.is_not_trusted, al_borrar: r.al_borrar, al_actualizar: r.al_actualizar });
    fks.get(r.fk)!.columnas.push(r.columna);
    fks.get(r.fk)!.columnas_ref.push(r.columna_ref);
  }
  return {
    tablas: tablas.map((t) => ({
      nombre: t.nombre, filas: Number(t.filas ?? 0), sistema: t.sistema,
      columnas: columnas.filter((c) => c.tabla === t.nombre),
      pk: [...indices.values()].find((i) => i.tabla === t.nombre && i.pk)?.columnas.map((c) => c.nombre) ?? [],
    })),
    indices: [...indices.values()], fks: [...fks.values()], vistas, procedimientos, triggers, checks,
  };
}

/** Tipo PostgreSQL equivalente (capa A: fidelidad de dominio de valores y longitudes). */
export function tipoPg(c: Columna): string {
  switch (c.tipo) {
    case 'int': return 'integer';
    case 'smallint': case 'tinyint': return 'smallint';
    case 'bigint': return 'bigint';
    case 'bit': return 'boolean';
    case 'float': return c.precision <= 24 ? 'real' : 'double precision';
    case 'real': return 'real';
    case 'decimal': case 'numeric': return `numeric(${c.precision},${c.scale})`;
    case 'money': return 'numeric(19,4)';
    case 'smallmoney': return 'numeric(10,4)';
    case 'datetime': return 'timestamp(3)';
    case 'datetime2': return `timestamp(${Math.min(c.scale, 6)})`;
    case 'smalldatetime': return 'timestamp(0)';
    case 'date': return 'date';
    case 'char': return `char(${c.max_length})`;
    case 'nchar': return `char(${c.max_length / 2})`;
    case 'varchar': return c.max_length === -1 ? 'text' : `varchar(${c.max_length})`;
    case 'nvarchar': return c.max_length === -1 ? 'text' : `varchar(${c.max_length / 2})`;
    case 'text': case 'ntext': return 'text';
    case 'image': case 'varbinary': case 'binary': return 'bytea';
    case 'uniqueidentifier': return 'uuid';
    default: throw new Error(`Tipo SQL Server sin mapeo: ${c.tipo} (${c.tabla}.${c.columna})`);
  }
}

export const esTexto = (c: Columna) => ['char', 'nchar', 'varchar', 'nvarchar', 'text', 'ntext'].includes(c.tipo);
export const esFecha = (c: Columna) => ['datetime', 'datetime2', 'smalldatetime', 'date'].includes(c.tipo);
export const esBinario = (c: Columna) => ['image', 'varbinary', 'binary'].includes(c.tipo);

/** Traduce un DEFAULT de SQL Server. Devuelve null si no hay o si no es traducible (queda registrado). */
export function defectoPg(def: string | null): { pg: string | null; traducido: boolean } {
  if (!def) return { pg: null, traducido: true };
  let d = def.trim();
  const envuelto = (s: string) => {
    if (!s.startsWith('(') || !s.endsWith(')')) return false;
    let n = 0;
    for (let i = 0; i < s.length; i++) {
      if (s[i] === '(') n++;
      else if (s[i] === ')') { n--; if (n === 0 && i < s.length - 1) return false; }
    }
    return true;
  };
  while (envuelto(d)) d = d.slice(1, -1).trim();
  if (/^getdate\(\)$/i.test(d)) return { pg: 'LOCALTIMESTAMP(3)', traducido: true };
  if (/^N?'(?:[^']|'')*'$/.test(d)) return { pg: d.replace(/^N/, ''), traducido: true };
  if (/^-?\d+(\.\d+)?$/.test(d)) return { pg: d, traducido: true };
  return { pg: null, traducido: false };
}
