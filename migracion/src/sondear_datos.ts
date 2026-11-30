/** Diagnóstico de la capa A para diseñar transformaciones de la capa B (solo SELECT; sin datos personales en la salida). */
import { poolDestino } from './entorno.ts';

const pool = poolDestino();
const q = async (titulo: string, sql: string) => {
  const r = await pool.query(sql);
  console.log(`--- ${titulo}`);
  for (const f of r.rows) console.log('   ', JSON.stringify(f));
};
await q('impuestos', `SELECT idimpuesto, descripcion, tipoimpuesto, porcrecargo FROM origen.m_impuesto ORDER BY 1`);
await q('condiciones', `SELECT idcondicionventa, descripcion, tipofactura, cantidaddias, porcaumento, fechavenc IS NOT NULL AS tiene_venc FROM origen.m_condicionventa`);
await q('tipos cliente', `SELECT idtipocliente, descripcion, aumentar FROM origen.m_tipocliente`);
await q('ventas.idarqueo', `SELECT CASE WHEN idarqueo IS NULL THEN 'null' WHEN idarqueo = 0 THEN 'cero' ELSE 'valor' END k, count(*) FROM origen.t_facturacliente GROUP BY 1`);
await q('ventas sin arqueo existente', `SELECT count(*) FROM origen.t_facturacliente f WHERE idarqueo > 0 AND NOT EXISTS (SELECT 1 FROM origen.t_arqueo a WHERE a.idarqueo = f.idarqueo)`);
await q('ventas.idrepartidor/idvendedor/idtimbrado/idcotizacion', `SELECT count(*) FILTER (WHERE idrepartidor = 0) rep0, count(*) FILTER (WHERE idrepartidor IS NULL) repnull, count(*) FILTER (WHERE idvendedor = 0) vend0,
  count(*) FILTER (WHERE idtimbrado IS NOT NULL AND idtimbrado <> 0) timb, count(*) FILTER (WHERE idcotizacion IS NOT NULL AND idcotizacion <> 0) cot, count(*) FILTER (WHERE idcliente NOT IN (SELECT idcliente FROM origen.m_cliente)) cli_huerf FROM origen.t_facturacliente`);
await q('vendedores', `SELECT idvendedor, tipoestado FROM origen.m_vendedor ORDER BY 1`);
await q('pagos.idfacturaclientecuota', `SELECT CASE WHEN idfacturaclientecuota = 0 THEN 'cero' WHEN EXISTS (SELECT 1 FROM origen.t_facturaclientecuota c WHERE c.idfacturaclientecuota = p.idfacturaclientecuota) THEN 'existe' ELSE 'huerfana' END k, count(*) FROM origen.t_pagoclientefactura p GROUP BY 1`);
await q('egresos idarqueo / nrocomprobante', `SELECT count(*) FILTER (WHERE idarqueo = 0) cero, count(*) FILTER (WHERE idarqueo IS NULL) nulo, max(nrocomprobante) maxnro, count(*) FILTER (WHERE nrocomprobante <> trunc(nrocomprobante)) con_decimales FROM origen.t_otroegreso`);
await q('productos.idimpuesto no entero', `SELECT count(*) FILTER (WHERE idimpuesto <> trunc(idimpuesto)) no_entero, count(*) FILTER (WHERE idimpuesto IS NULL) nulo, count(*) FILTER (WHERE idimpuesto NOT IN (1,2,3)) fuera FROM origen.m_producto`);
await q('decimales en importes (más de 4)', `SELECT 'detalle.preciounitario' c, count(*) FILTER (WHERE abs(preciounitario - round(preciounitario::numeric, 4)::float8) > 1e-9) FROM origen.t_facturaclientedetalle
  UNION ALL SELECT 'detalle.cantidad', count(*) FILTER (WHERE abs(cantidad - round(cantidad::numeric, 3)::float8) > 1e-9) FROM origen.t_facturaclientedetalle
  UNION ALL SELECT 'detalle.preciocompra', count(*) FILTER (WHERE abs(preciocompra - round(preciocompra::numeric, 4)::float8) > 1e-9) FROM origen.t_facturaclientedetalle
  UNION ALL SELECT 'producto.precios', count(*) FILTER (WHERE abs(precioventa - round(precioventa::numeric, 4)::float8) > 1e-9 OR abs(preciocompra - round(preciocompra::numeric, 4)::float8) > 1e-9) FROM origen.m_producto
  UNION ALL SELECT 'producto.cantidadactual', count(*) FILTER (WHERE abs(cantidadactual - round(cantidadactual::numeric, 3)::float8) > 1e-9) FROM origen.m_producto
  UNION ALL SELECT 'compra.detalle', count(*) FILTER (WHERE abs(preciounitario - round(preciounitario::numeric, 4)::float8) > 1e-9 OR abs(cantidad - round(cantidad::numeric, 3)::float8) > 1e-9) FROM origen.t_facturaproveedordetalle
  UNION ALL SELECT 'cuotas', count(*) FILTER (WHERE abs(montocuota - round(montocuota::numeric, 4)::float8) > 1e-9 OR abs(saldocuota - round(saldocuota::numeric, 4)::float8) > 1e-9) FROM origen.t_facturaclientecuota
  UNION ALL SELECT 'pagos', count(*) FILTER (WHERE abs(importe - round(importe::numeric, 4)::float8) > 1e-9) FROM origen.t_pagoclientefactura`);
await q('máximos (rango de numeric)', `SELECT max(abs(preciounitario)) pu, max(abs(cantidad)) cant FROM origen.t_facturaproveedordetalle`);
await q('usuarios (solo ids y largo del nombre)', `SELECT idusuario, length(descripcion) largo, tipo, idadm FROM origen.s_usuario ORDER BY 1`);
await q('proveedor.idciudad', `SELECT count(*) FILTER (WHERE idciudad IS NULL) nulos, count(DISTINCT idciudad) distintos FROM origen.m_proveedor`);
await q('cuotas huérfanas / ventas inexistentes', `SELECT count(*) FROM origen.t_facturaclientecuota c WHERE NOT EXISTS (SELECT 1 FROM origen.t_facturacliente f WHERE f.idfacturacliente = c.idfacturacliente)`);
await q('detalle huérfano (venta inexistente)', `SELECT count(*) FROM origen.t_facturaclientedetalle d WHERE NOT EXISTS (SELECT 1 FROM origen.t_facturacliente f WHERE f.idfacturacliente = d.idfacturacliente)`);
await q('detalle con producto inexistente', `SELECT count(*) FROM origen.t_facturaclientedetalle d WHERE NOT EXISTS (SELECT 1 FROM origen.m_producto p WHERE p.idproducto = d.idproducto)`);
await q('arqueo.idusuarioarqueo inexistente', `SELECT count(*) FROM origen.t_arqueo a WHERE NOT EXISTS (SELECT 1 FROM origen.s_usuario u WHERE u.idusuario = a.idusuarioarqueo)`);
await q('nros de factura por caja', `SELECT tipocaja, min(nrofacturacliente), max(nrofacturacliente), count(*) FROM origen.t_facturacliente GROUP BY 1`);
await q('parámetros', `SELECT moneda, iva, cantidaditemfact, montocompra, factdecimal, cantdecimal, factcantimpr, idtimbrado FROM origen.s_parametro`);
await pool.end();
