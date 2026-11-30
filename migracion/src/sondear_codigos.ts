/** Diagnóstico para la capa B: dominios de códigos, ceros usados como «sin valor», rangos de ids y numeración (solo conteos). */
import { poolDestino } from './entorno.ts';

const pool = poolDestino();
const salida: string[] = [];
const q = async (titulo: string, sql: string) => {
  const r = await pool.query(sql);
  salida.push(`--- ${titulo}: ${r.rows.map((f) => JSON.stringify(f)).join(' ')}`);
};
const dominios: [string, string][] = [
  ['t_facturacliente', 'tipofactura'], ['t_facturacliente', 'tipoestado'], ['t_facturacliente', 'tiposeleccion'], ['t_facturacliente', 'tipoimpresion'], ['t_facturacliente', 'tipocaja'],
  ['t_facturaclientecuota', 'tipoestado'], ['t_facturaproveedor', 'tipofactura'], ['t_facturaproveedor', 'tipoestado'],
  ['t_pagocliente', 'tipoestado'], ['t_pagocliente', 'tipoimpresion'], ['t_otroegreso', 'tipoestado'], ['t_arqueo', 'tipoestado'],
  ['t_presupuesto', 'tipoestado'], ['t_notacreditocliente', 'tipoestado'], ['t_notacreditoproveedor', 'tipoestado'], ['t_pagoproveedorcheque', 'tipoestado'],
  ['m_producto', 'tipoestado'], ['m_vendedor', 'tipoestado'], ['m_cliente', 'tiposuspendido'], ['m_impuesto', 'tipoimpuesto'], ['m_condicionventa', 'tipofactura'],
  ['t_facturaclientedetalle', 'tipoentrada'], ['s_usuario', 'tipo'], ['s_formulario', 'tipomodulo'], ['s_formulario', 'visible'], ['s_permiso', 'tipopermiso'],
  ['s_parametro', 'utilizamultimoneda'], ['s_parametro', 'utilizarepartidor'], ['s_parametro', 'factrapida'], ['s_parametro', 'factbarrprve'], ['s_parametro', 'estafechahora'],
];
for (const [t, c] of dominios) {
  await q(`${t}.${c}`, `SELECT ${c}::text COLLATE "C" AS v, count(*)::int AS n FROM origen.${t} GROUP BY 1 ORDER BY 1`);
}
const ceros: [string, string][] = [
  ['t_facturacliente', 'idarqueo'], ['t_facturacliente', 'idrepartidor'], ['t_facturacliente', 'idvendedor'], ['t_facturacliente', 'idtimbrado'], ['t_facturacliente', 'idcotizacion'],
  ['t_facturacliente', 'nronotaremision'], ['t_facturacliente', 'cantidadcuota'], ['t_pagoclientefactura', 'idfacturaclientecuota'], ['t_otroegreso', 'idarqueo'],
  ['t_pagoproveedor', 'idarqueo'], ['m_cliente', 'idcadena'], ['m_cliente', 'idzonaventa'], ['m_cliente', 'idrepartidor'], ['m_cliente', 'idvendedor'], ['m_cliente', 'idciudad'],
  ['m_cliente', 'idtipocliente'], ['m_producto', 'idmarca'], ['m_producto', 'idtipoproducto'], ['m_producto', 'idtipoenvase'], ['m_producto', 'idunidadmedida'],
  ['t_facturaclientedetalle', 'idadministrador'], ['t_facturaclientedetalle', 'idnotaremisiondetalle'], ['t_ajustepositivo', 'idtipoajustepositivo'], ['t_ajustenegativo', 'idtipoajustenegativo'],
  ['t_otroegreso', 'idproveedoregreso'], ['t_otroegreso', 'idtipoegreso'], ['m_vendedor', 'idciudad'], ['m_tipoegreso', 'idtipogrupoegreso'],
];
for (const [t, c] of ceros) {
  await q(`${t}.${c} (nulo/cero/otro)`, `SELECT count(*) FILTER (WHERE ${c} IS NULL)::int AS nulo, count(*) FILTER (WHERE ${c} = 0)::int AS cero, count(*) FILTER (WHERE ${c} <> 0)::int AS otro, count(DISTINCT ${c})::int AS distintos FROM origen.${t}`);
}
await q('ids máximos para desplazamientos', `SELECT (SELECT max(idajustepositivo) FROM origen.t_ajustepositivo) AS ajpos, (SELECT max(idajustenegativo) FROM origen.t_ajustenegativo) AS ajneg,
  (SELECT max(idajustepositivodetalle) FROM origen.t_ajustepositivodetalle) AS ajposdet, (SELECT max(idajustenegativodetalle) FROM origen.t_ajustenegativodetalle) AS ajnegdet,
  (SELECT max(idtipoajustepositivo) FROM origen.m_tipoajustepositivo) AS tpos, (SELECT max(idtipoajustenegativo) FROM origen.m_tipoajustenegativo) AS tneg`);
await q('numeración de facturas', `SELECT count(*) FILTER (WHERE nrofacturacliente <= 0)::int AS no_positivos, count(*) FILTER (WHERE nrofacturacliente >= 1000000)::int AS desde_millon,
  max(nrofacturacliente) FILTER (WHERE nrofacturacliente < 1000000) AS max_normal, (SELECT count(*)::int FROM (SELECT tipocaja, nrofacturacliente FROM origen.t_facturacliente GROUP BY 1, 2 HAVING count(*) > 1) x) AS numeros_repetidos
  FROM origen.t_facturacliente`);
await q('facturas de la última fecha', `SELECT max(fecha) AS ultima, (SELECT nrofacturacliente FROM origen.t_facturacliente ORDER BY fecha DESC, idfacturacliente DESC LIMIT 1) AS ultimo_numero FROM origen.t_facturacliente`);
await q('stock', `SELECT count(*) FILTER (WHERE cantidadactual IS NULL)::int AS nulo, count(*) FILTER (WHERE cantidadactual < 0)::int AS negativo, count(*) FILTER (WHERE cantidadactual = 0)::int AS cero,
  count(*) FILTER (WHERE cantidadactual <> trunc(cantidadactual))::int AS fraccion FROM origen.m_producto`);
await q('usuarios', `SELECT count(*) FILTER (WHERE descripcion IS NULL OR trim(descripcion) = '')::int AS sin_nombre, count(*) FILTER (WHERE claveseguridad IS NULL)::int AS sin_clave,
  count(*) FILTER (WHERE claveseguridad LIKE 'scrypt$%')::int AS con_hash FROM origen.s_usuario`);
await q('cantidades con más de 6 decimales', `SELECT 'venta' t, count(*) FILTER (WHERE cantidad::numeric(18,6)::float8 <> cantidad)::int n FROM origen.t_facturaclientedetalle
  UNION ALL SELECT 'compra', count(*) FILTER (WHERE cantidad::numeric(18,6)::float8 <> cantidad)::int FROM origen.t_facturaproveedordetalle
  UNION ALL SELECT 'presupuesto', count(*) FILTER (WHERE cantidad::numeric(18,6)::float8 <> cantidad)::int FROM origen.t_presupuestodetalle
  UNION ALL SELECT 'stock', count(*) FILTER (WHERE cantidadactual::numeric(18,6)::float8 <> cantidadactual)::int FROM origen.m_producto`);
await q('columnas de v_facturacliente', `SELECT string_agg(column_name, ',' ORDER BY ordinal_position) AS c FROM information_schema.columns WHERE table_schema = 'origen' AND table_name = 'v_facturacliente'`);
await q('columnas de v_facturaproveedor', `SELECT string_agg(column_name, ',' ORDER BY ordinal_position) AS c FROM information_schema.columns WHERE table_schema = 'origen' AND table_name = 'v_facturaproveedor'`);
console.log(salida.join('\n'));
await pool.end();
