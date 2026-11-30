/**
 * Vistas de la capa A: traducción T-SQL → PostgreSQL y prueba de equivalencia semántica contra SQL Server.
 * La traducción es mecánica y documentada; los casos que no cubre se resuelven con AJUSTES explícitos por vista.
 * Se usa el NOMBRE DEL OBJETO (no el del encabezado guardado, que en 11 vistas renombradas es otro).
 */
import type pg from 'pg';
import type { Vista } from './catalogo.ts';
import { id, sid, type Origen } from './entorno.ts';

/** Separa por comas de nivel superior (respeta paréntesis y literales). */
function dividirTopLevel(s: string, sep = ','): string[] {
  const partes: string[] = []; let nivel = 0, enLit = false, ini = 0;
  for (let i = 0; i < s.length; i++) {
    const ch = s[i];
    if (ch === "'") { if (enLit && s[i + 1] === "'") { i++; continue; } enLit = !enLit; continue; }
    if (enLit) continue;
    if (ch === '(') nivel++; else if (ch === ')') nivel--;
    else if (ch === sep && nivel === 0) { partes.push(s.slice(ini, i)); ini = i + 1; }
  }
  partes.push(s.slice(ini));
  return partes;
}

/** Reemplaza llamadas f(args) con un traductor que recibe los argumentos ya separados. */
function reemplazarFuncion(sql: string, nombre: string, traducir: (args: string[]) => string): string {
  const re = new RegExp(`\\b${nombre}\\s*\\(`, 'i');
  for (let guard = 0; guard < 500; guard++) {
    const m = re.exec(sql);
    if (!m) break;
    const ini = m.index, abre = ini + m[0].length - 1;
    let nivel = 0, fin = -1, enLit = false;
    for (let i = abre; i < sql.length; i++) {
      const ch = sql[i];
      if (ch === "'") { if (enLit && sql[i + 1] === "'") { i++; continue; } enLit = !enLit; continue; }
      if (enLit) continue;
      if (ch === '(') nivel++; else if (ch === ')') { nivel--; if (nivel === 0) { fin = i; break; } }
    }
    if (fin < 0) break;
    const args = dividirTopLevel(sql.slice(abre + 1, fin)).map((a) => a.trim());
    sql = sql.slice(0, ini) + traducir(args) + sql.slice(fin + 1);
  }
  return sql;
}

const UNIDAD_FECHA: Record<string, string> = { day: 'day', dd: 'day', d: 'day', month: 'month', mm: 'month', m: 'month', year: 'year', yy: 'year', yyyy: 'year' };

/** Convierte `alias = expr` y `expr AS 'alias'` en `expr AS alias` en cada lista SELECT. */
function aliasAsignacion(sql: string): string {
  const salida: string[] = [];
  const re = /\bSELECT\b/gi;
  let pos = 0, m: RegExpExecArray | null;
  while ((m = re.exec(sql))) {
    const ini = m.index + m[0].length;
    // Buscar el FROM del mismo nivel de paréntesis.
    let nivel = 0, enLit = false, fin = -1;
    for (let i = ini; i < sql.length; i++) {
      const ch = sql[i];
      if (ch === "'") { if (enLit && sql[i + 1] === "'") { i++; continue; } enLit = !enLit; continue; }
      if (enLit) continue;
      if (ch === '(') nivel++;
      else if (ch === ')') { if (nivel === 0) { fin = i; break; } nivel--; }
      else if (nivel === 0 && /^FROM\b/i.test(sql.slice(i, i + 5)) && /\W/.test(sql[i - 1] ?? ' ')) { fin = i; break; }
    }
    if (fin < 0) fin = sql.length;
    const lista = sql.slice(ini, fin);
    const items = dividirTopLevel(lista).map((it) => {
      const a = /^(\s*(?:DISTINCT\s+)?)(?:'([^']+)'|"([^"]+)"|([A-Za-z_][A-Za-z0-9_]*))\s*=(?!=)\s*([\s\S]+?)(\s*)$/i.exec(it);
      // Se conserva el espacio final del elemento: si no, el FROM siguiente quedaría pegado al alias.
      if (a && !/^\s*(?:DISTINCT\s+)?[A-Za-z_][A-Za-z0-9_]*\s*\./.test(it)) return `${a[1]}(${a[5]}) AS ${a[2] ?? a[3] ?? a[4]}${a[6] || ' '}`;
      return it.replace(/\bAS\s+'([^']+)'/i, 'AS $1');
    });
    salida.push(sql.slice(pos, ini), items.join(','));
    pos = fin;
    re.lastIndex = fin;
  }
  salida.push(sql.slice(pos));
  return salida.join('');
}

export function traducirVista(v: Vista): string {
  let s = v.definicion.replace(/\/\*[\s\S]*?\*\//g, ' ').replace(/--[^\n]*/g, ' ');
  s = s.replace(/^\s*CREATE\s+VIEW\s+[^\s(]+(\s*\([^)]*\))?\s+AS\s+/i, '');
  s = s.replace(/\[?dbo\]?\./gi, '');
  s = s.replace(/\[([^\]]+)\]/g, (_m, n: string) => (/^[A-Za-z_][A-Za-z0-9_]*$/.test(n) ? n : `"${n.toLowerCase()}"`));
  s = s.replace(/\bTOP\s*\(?\s*100\s*\)?\s*PERCENT\b/gi, '');
  // Prefijo Unicode N'...': solo si la N no está dentro de un literal (no tocar 'N', el código de estado).
  s = s.replace(/(^|[^\w'])N'/g, "$1'");
  s = s.replace(/\bGETDATE\s*\(\s*\)/gi, 'LOCALTIMESTAMP');
  s = reemplazarFuncion(s, 'ISNULL', (a) => `COALESCE(${a[0]}, ${a[1]})`);
  s = reemplazarFuncion(s, 'DATEDIFF', (a) => {
    const u = UNIDAD_FECHA[a[0].toLowerCase()];
    if (u === 'day') return `(CAST(${a[2]} AS date) - CAST(${a[1]} AS date))`;
    if (u === 'month') return `((EXTRACT(YEAR FROM ${a[2]}) - EXTRACT(YEAR FROM ${a[1]})) * 12 + EXTRACT(MONTH FROM ${a[2]}) - EXTRACT(MONTH FROM ${a[1]}))::int`;
    if (u === 'year') return `(EXTRACT(YEAR FROM ${a[2]}) - EXTRACT(YEAR FROM ${a[1]}))::int`;
    throw new Error(`DATEDIFF(${a[0]}) sin traducción`);
  });
  for (const f of ['YEAR', 'MONTH', 'DAY']) s = reemplazarFuncion(s, f, (a) => `EXTRACT(${f} FROM ${a[0]})::int`);
  s = reemplazarFuncion(s, 'LEN', (a) => `char_length(rtrim(${a[0]}))`);
  s = reemplazarFuncion(s, 'CONVERT', (a) => `CAST(${a[1]} AS ${a[0]})`);
  s = s.replace(/\bnvarchar\b/gi, 'varchar').replace(/\bnchar\b/gi, 'char').replace(/\bdatetime\b/gi, 'timestamp');
  // Concatenación de texto: `+` junto a un literal de texto.
  for (let k = 0; k < 4; k++) s = s.replace(/('(?:[^']|'')*')\s*\+/g, '$1 ||').replace(/\+\s*('(?:[^']|'')*')/g, '|| $1');
  s = aliasAsignacion(s);
  return s.trim().replace(/;\s*$/, '');
}

/** Ajustes explícitos para construcciones que la traducción mecánica no resuelve (se documentan en el informe). */
export const AJUSTES: Record<string, (sql: string) => string> = {
  // SQL Server resuelve la 4.ª columna del UNION como int por precedencia de tipos (varchar → int implícito).
  // PostgreSQL exige el cast explícito; el comportamiento es el mismo (si hubiera bancos, ambos fallarían igual).
  v_pagoclientecompleto: (s) => s.replace(/SELECT\s+\*\s+FROM\s+V_PagoClienteCQ/i,
    'SELECT Tipo, IdPagoClienteCheque, IdPagoCliente, CAST(Descripcion AS integer), FechaVenc, MontoCheque FROM V_PagoClienteCQ'),
};

export function ordenarPorDependencia(vistas: { nombre: string; sql: string }[]): { nombre: string; sql: string }[] {
  const nombres = new Set(vistas.map((v) => v.nombre.toLowerCase()));
  const deps = new Map(vistas.map((v) => [v.nombre.toLowerCase(),
    [...new Set((v.sql.match(/\b[vV]_[A-Za-z0-9_]+/g) ?? []).map((x) => x.toLowerCase()))].filter((x) => nombres.has(x) && x !== v.nombre.toLowerCase())]));
  const orden: string[] = [], visit = new Set<string>(), enCurso = new Set<string>();
  const dfs = (n: string) => {
    if (visit.has(n)) return;
    if (enCurso.has(n)) throw new Error(`Dependencia circular en vistas: ${n}`);
    enCurso.add(n);
    for (const d of deps.get(n) ?? []) dfs(d);
    enCurso.delete(n); visit.add(n); orden.push(n);
  };
  for (const v of vistas) dfs(v.nombre.toLowerCase());
  const porNombre = new Map(vistas.map((v) => [v.nombre.toLowerCase(), v]));
  return orden.map((n) => porNombre.get(n)!);
}

export interface EquivalenciaVista { vista: string; filas_origen: number; filas_destino: number; columnas: number; diferencias: string[] }

const NUMERICOS = new Set(['integer', 'bigint', 'smallint', 'numeric', 'double precision', 'real']);

/** Compara filas, no nulos por columna y sumas de columnas numéricas entre SQL Server y PostgreSQL. */
export async function compararVista(o: Origen, pool: pg.Pool, nombre: string): Promise<EquivalenciaVista> {
  const cols = (await pool.query(`SELECT column_name, data_type FROM information_schema.columns WHERE table_schema = 'origen' AND table_name = $1 ORDER BY ordinal_position`, [nombre.toLowerCase()])).rows;
  const colsO = (await o.consultar<{ name: string }>(`SELECT c.name FROM sys.columns c WHERE c.object_id = OBJECT_ID('dbo.${nombre.replace(/'/g, "''")}') ORDER BY c.column_id`)).map((r) => r.name);
  const mapa = new Map(colsO.map((c) => [c.toLowerCase(), c]));
  const difs: string[] = [];
  const exprO: string[] = ['COUNT(*) AS n'], exprD: string[] = ['count(*) AS n'];
  cols.forEach((c, i) => {
    const co = mapa.get(c.column_name);
    if (!co) { difs.push(`columna sin par en el origen: ${c.column_name}`); return; }
    exprO.push(`COUNT(${sid(co)}) AS nn${i}`); exprD.push(`count(${id(c.column_name)}) AS nn${i}`);
    if (NUMERICOS.has(c.data_type)) { exprO.push(`SUM(CAST(${sid(co)} AS float)) AS s${i}`); exprD.push(`sum(${id(c.column_name)}::float8) AS s${i}`); }
  });
  if (colsO.length !== cols.length) difs.push(`cantidad de columnas: origen ${colsO.length}, destino ${cols.length}`);
  const ro = (await o.consultar(`SELECT ${exprO.join(', ')} FROM dbo.${sid(nombre)}`))[0];
  const rd = (await pool.query(`SELECT ${exprD.join(', ')} FROM origen.${id(nombre.toLowerCase())}`)).rows[0];
  const n = (x: unknown) => (x === null || x === undefined ? null : Number(x));
  for (const k of Object.keys(rd)) {
    const a = n(ro[k]), b = n(rd[k]);
    if (a === null && b === null) continue;
    if (a === null || b === null) { difs.push(`${k}: origen ${a} / destino ${b}`); continue; }
    const tol = k.startsWith('s') ? Math.max(1e-6, Math.abs(a) * 1e-12) : 0;
    if (Math.abs(a - b) > tol) difs.push(`${k === 'n' ? 'filas' : k}: origen ${a} / destino ${b}`);
  }
  return { vista: nombre, filas_origen: Number(ro.n), filas_destino: Number(rd.n), columnas: cols.length, diferencias: difs };
}
