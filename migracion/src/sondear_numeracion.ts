/** Diagnóstico: series de numeración de facturas, fechas fuera de rango y catálogos con id 0 (solo conteos y códigos). */
import { poolDestino } from './entorno.ts';

const pool = poolDestino();
const salida: string[] = [];
const q = async (titulo: string, sql: string) => {
  const r = await pool.query(sql);
  salida.push(`--- ${titulo}:\n${r.rows.map((f) => '    ' + JSON.stringify(f)).join('\n')}`);
};
await q('series de número por año', `SELECT extract(year FROM fecha)::int AS anio,
    count(*) FILTER (WHERE nrofacturacliente <= 0)::int AS no_positivo, count(*) FILTER (WHERE nrofacturacliente BETWEEN 1 AND 999999)::int AS normal,
    count(*) FILTER (WHERE nrofacturacliente >= 1000000)::int AS millon, min(nrofacturacliente) AS minimo, max(nrofacturacliente) AS maximo
  FROM origen.t_facturacliente WHERE fecha < '2100-01-01' GROUP BY 1 ORDER BY 1`);
await q('serie según tipo e impresión', `SELECT CASE WHEN nrofacturacliente <= 0 THEN 'no_positivo' WHEN nrofacturacliente >= 1000000 THEN 'millon' ELSE 'normal' END AS serie,
    tipofactura::text, tipoimpresion::text, count(*)::int AS n FROM origen.t_facturacliente GROUP BY 1, 2, 3 ORDER BY 1, 2, 3`);
await q('serie de millón: forma del número', `SELECT nrofacturacliente / 1000000 AS prefijo, count(*)::int AS n, min(nrofacturacliente % 1000000) AS min_resto, max(nrofacturacliente % 1000000) AS max_resto
  FROM origen.t_facturacliente WHERE nrofacturacliente >= 1000000 GROUP BY 1 ORDER BY 1`);
await q('últimas 3 facturas por serie (número y fecha)', `SELECT serie, nrofacturacliente, fecha FROM (SELECT CASE WHEN nrofacturacliente <= 0 THEN 'no_positivo' WHEN nrofacturacliente >= 1000000 THEN 'millon' ELSE 'normal' END AS serie,
    nrofacturacliente, fecha, row_number() OVER (PARTITION BY CASE WHEN nrofacturacliente <= 0 THEN 0 WHEN nrofacturacliente >= 1000000 THEN 2 ELSE 1 END ORDER BY idfacturacliente DESC) AS r
  FROM origen.t_facturacliente) x WHERE r <= 3 ORDER BY 1, 2`);
const fechas: [string, string][] = [['t_facturacliente', 'fecha'], ['t_facturacliente', 'fechavenc'], ['t_facturacliente', 'fechacanc'], ['t_facturaclientecuota', 'fecha'], ['t_facturaproveedor', 'fecha'],
  ['t_pagocliente', 'fecha'], ['t_pagoproveedor', 'fecha'], ['t_otroegreso', 'fecha'], ['t_arqueo', 'fechahoraapertura'], ['t_arqueo', 'fechahoracierre'], ['t_presupuesto', 'fecha'],
  ['t_ajustepositivo', 'fecha'], ['t_ajustenegativo', 'fecha'], ['m_cliente', 'creditofecha'], ['m_vendedor', 'fechanac'], ['s_registroborrado', 'fechahora']];
for (const [t, c] of fechas) {
  await q(`${t}.${c} fuera de 2000–2022`, `SELECT count(*) FILTER (WHERE ${c} < '2000-01-01')::int AS antes, count(*) FILTER (WHERE ${c} >= '2023-01-01')::int AS despues,
    min(${c}) FILTER (WHERE ${c} >= '2000-01-01') AS minimo_valido, max(${c}) FILTER (WHERE ${c} < '2023-01-01') AS maximo_valido FROM origen.${t}`);
}
await q('catálogos con id 0', `SELECT (SELECT count(*) FROM origen.m_marca WHERE idmarca = 0)::int AS marca0, (SELECT count(*) FROM origen.m_tipoproducto WHERE idtipoproducto = 0)::int AS rubro0,
  (SELECT count(*) FROM origen.t_arqueo WHERE idarqueo = 0)::int AS arqueo0, (SELECT count(*) FROM origen.m_vendedor WHERE idvendedor = 0)::int AS vendedor0,
  (SELECT count(*) FROM origen.t_facturaclientecuota WHERE idfacturaclientecuota = 0)::int AS cuota0, (SELECT count(*) FROM origen.s_usuario WHERE idusuario = 0)::int AS usuario0`);
await q('cantidades de venta con más de 6 decimales', `SELECT idfacturaclientedetalle AS id, cantidad::text AS cantidad FROM origen.t_facturaclientedetalle WHERE cantidad::numeric(18,6)::float8 <> cantidad`);
console.log(salida.join('\n'));
await pool.end();
