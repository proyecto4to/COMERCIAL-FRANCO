/** Diagnóstico: columnas y filas de cada tabla de la capa A (solo metadatos; sin datos). */
import { poolDestino } from './entorno.ts';

const pool = poolDestino();
const r = await pool.query(`
  SELECT c.table_name AS t,
         (SELECT filas_destino FROM migracion.puntos_control p WHERE p.etapa = 'capa-a' AND lower(p.objeto) = c.table_name) AS n,
         string_agg(c.column_name || ':' || CASE c.data_type
             WHEN 'character varying' THEN 'vc' || coalesce(c.character_maximum_length::text, '')
             WHEN 'character' THEN 'ch' || c.character_maximum_length
             WHEN 'integer' THEN 'int' WHEN 'smallint' THEN 'i2' WHEN 'bigint' THEN 'i8'
             WHEN 'double precision' THEN 'f8' WHEN 'real' THEN 'f4'
             WHEN 'timestamp without time zone' THEN 'ts'
             WHEN 'numeric' THEN 'num' || coalesce(c.numeric_precision::text, '') || '.' || coalesce(c.numeric_scale::text, '')
             WHEN 'text' THEN 'txt' WHEN 'bytea' THEN 'bin' WHEN 'boolean' THEN 'bool' ELSE c.data_type END
           || CASE WHEN c.is_nullable = 'NO' THEN '!' ELSE '' END, ' ' ORDER BY c.ordinal_position) AS cols
  FROM information_schema.columns c
  JOIN pg_tables pt ON pt.schemaname = 'origen' AND pt.tablename = c.table_name
  WHERE c.table_schema = 'origen'
  GROUP BY c.table_name ORDER BY 1`);
for (const f of r.rows) console.log(`${f.t} (${f.n}): ${f.cols}`);
await pool.end();
