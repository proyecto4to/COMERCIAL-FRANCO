/** Informes: tablero, ventas agrupadas, libro IVA ventas, cuentas por cobrar, stock valorizado y caja. */
import type { FastifyInstance } from 'fastify';
import { z } from 'zod';
import { zInformeVentas, zRangoFechas, type Tablero } from '@franco/contratos';
import { fechaLocal, sumarDias } from '@franco/dominio';
import type { Pool } from '../db.ts';
import { ErrorApi } from '../errores.ts';
import { requiere } from '../seguridad.ts';
import { resumenDeTurno } from './caja.ts';
import { SQL_NUMERO_FORMATEADO, SQL_SERIE } from './ventas.ts';

const MAX_DIAS = 3700; // ~10 años: suficiente para todo el histórico sin consultas desbocadas

function rango(q: unknown) {
  const r = zRangoFechas.parse(q);
  if ((Date.parse(r.hasta) - Date.parse(r.desde)) / 86_400_000 > MAX_DIAS) throw new ErrorApi(422, 'rango', 'El rango de fechas es demasiado amplio');
  return r;
}

const AGRUPACIONES: Record<string, { clave: string; etiqueta: string; desde: string; importe: string; cantidad: string }> = {
  dia: { clave: "to_char(v.fecha, 'YYYY-MM-DD')", etiqueta: "to_char(v.fecha, 'YYYY-MM-DD')", desde: 'app.v_ventas v', importe: 'v.total_vigente', cantidad: 'count(*)' },
  mes: { clave: "to_char(v.fecha, 'YYYY-MM')", etiqueta: "to_char(v.fecha, 'YYYY-MM')", desde: 'app.v_ventas v', importe: 'v.total_vigente', cantidad: 'count(*)' },
  vendedor: { clave: 'v.vendedor_id', etiqueta: "COALESCE(min(ve.nombre), 'Vendedor ' || v.vendedor_id)", desde: 'app.v_ventas v LEFT JOIN app.vendedores ve ON ve.id = v.vendedor_id', importe: 'v.total_vigente', cantidad: 'count(*)' },
  cliente: { clave: 'v.cliente_id', etiqueta: "COALESCE(min(c.nombre), 'Cliente ' || v.cliente_id)", desde: 'app.v_ventas v LEFT JOIN app.clientes c ON c.id = v.cliente_id', importe: 'v.total_vigente', cantidad: 'count(*)' },
  producto: { clave: 'i.producto_id', etiqueta: "COALESCE(min(p.descripcion), 'Producto ' || i.producto_id)",
    desde: 'app.ventas v JOIN app.venta_items i ON i.venta_id = v.id LEFT JOIN app.productos p ON p.id = i.producto_id', importe: 'CASE WHEN v.punto_expedicion_id IS NULL THEN i.cantidad * i.precio_unitario ELSE round(i.cantidad * i.precio_unitario) END', cantidad: 'sum(i.cantidad)' },
  rubro: { clave: 'p.rubro_id', etiqueta: "COALESCE(min(r.nombre), 'Sin rubro')",
    desde: 'app.ventas v JOIN app.venta_items i ON i.venta_id = v.id LEFT JOIN app.productos p ON p.id = i.producto_id LEFT JOIN app.rubros r ON r.id = p.rubro_id',
    importe: 'CASE WHEN v.punto_expedicion_id IS NULL THEN i.cantidad * i.precio_unitario ELSE round(i.cantidad * i.precio_unitario) END', cantidad: 'sum(i.cantidad)' },
};

export async function rutasInformes(app: FastifyInstance, { pool }: { pool: Pool }) {
  app.get('/api/informes/tablero', { preHandler: requiere() }, async (req): Promise<Tablero> => {
    const hoy = fechaLocal();
    const mes = hoy.slice(0, 8) + '01';
    const k = (await pool.query(`SELECT
        (SELECT COALESCE(sum(total_vigente), 0) FROM app.v_ventas WHERE fecha >= $1::date AND fecha < $1::date + 1) AS "ventasHoy",
        (SELECT count(*)::int FROM app.ventas WHERE fecha >= $1::date AND fecha < $1::date + 1 AND estado <> 'anulada') AS "cantidadVentasHoy",
        (SELECT COALESCE(sum(total_vigente), 0) FROM app.v_ventas WHERE fecha >= $2::date AND fecha < $1::date + 1) AS "ventasMes",
        (SELECT COALESCE(sum(monto_efectivo), 0) FROM app.cobros WHERE NOT anulado AND fecha >= $2::date AND fecha < $1::date + 1) AS "cobrosMes",
        (SELECT COALESCE(sum(saldo), 0) FROM app.v_saldos_venta WHERE saldo > 0) AS "saldoPorCobrar",
        (SELECT count(*)::int FROM app.cuotas cu JOIN app.ventas v ON v.id = cu.venta_id WHERE v.estado = 'pendiente' AND cu.estado = 'pendiente' AND cu.vencimiento < $1::date) AS "cuotasVencidas",
        (SELECT count(*)::int FROM app.productos WHERE activo AND stock_minimo IS NOT NULL AND stock_actual < stock_minimo) AS "productosBajoMinimo",
        EXISTS (SELECT 1 FROM app.turnos_caja WHERE usuario_id = $3 AND estado = 'abierto') AS "turnoAbierto"`, [hoy, mes, req.usuario!.id])).rows[0];
    const ultimasVentas = (await pool.query(`SELECT v.id, v.numero, ${SQL_NUMERO_FORMATEADO} AS "numeroFormateado", v.fecha, COALESCE(c.nombre, '(cliente ' || v.cliente_id || ')') AS cliente,
        v.condicion, v.estado, v.total, ${SQL_SERIE} AS "serieHistorica"
      FROM app.ventas v LEFT JOIN app.clientes c ON c.id = v.cliente_id LEFT JOIN app.puntos_expedicion pe ON pe.id = v.punto_expedicion_id ORDER BY v.fecha DESC, v.id DESC LIMIT 10`)).rows;
    const ventasPorDia = (await pool.query(`SELECT d::date::text AS fecha, COALESCE((SELECT sum(total_vigente) FROM app.v_ventas WHERE fecha >= d AND fecha < d + interval '1 day'), 0) AS total
      FROM generate_series($1::date, $2::date, interval '1 day') d ORDER BY d`, [sumarDias(hoy, -29), hoy])).rows;
    return { ...k, ultimasVentas, ventasPorDia };
  });

  app.get('/api/informes/ventas', { preHandler: requiere('informes.ver') }, async (req) => {
    const f = zInformeVentas.parse(req.query);
    rango(f);
    const a = AGRUPACIONES[f.agrupar];
    const filas = (await pool.query(`SELECT ${a.clave} AS clave, ${a.etiqueta} AS etiqueta, ${a.cantidad} AS cantidad, round(sum(${a.importe})) AS importe
      FROM ${a.desde} WHERE v.fecha >= $1::date AND v.fecha < $2::date + 1 AND v.estado <> 'anulada'
      GROUP BY ${a.clave} ORDER BY ${['dia', 'mes'].includes(f.agrupar) ? 'clave' : 'importe DESC'} LIMIT 1000`, [f.desde, f.hasta])).rows;
    return { agrupar: f.agrupar, filas, total: filas.reduce((s, x) => s + Number(x.importe), 0) };
  });

  // Libro IVA ventas: precios IVA incluido; IVA 10 % = gravado/11 y 5 % = gravado/21 por comprobante (regla del sistema anterior).
  app.get('/api/informes/iva', { preHandler: requiere('informes.ver') }, async (req) => {
    const r = rango(req.query);
    const filas = (await pool.query(`SELECT v.id, to_char(v.fecha, 'YYYY-MM-DD') AS fecha, ${SQL_NUMERO_FORMATEADO} AS numero, COALESCE(c.nombre, '(cliente ' || v.cliente_id || ')') AS cliente, c.ruc,
        round(g.g10) AS gravado10, round(g.g10 / 11) AS iva10, round(g.g5) AS gravado5, round(g.g5 / 21) AS iva5, round(g.ex) AS exento, round(g.g10 + g.g5 + g.ex) AS total
      FROM app.ventas v LEFT JOIN app.clientes c ON c.id = v.cliente_id LEFT JOIN app.puntos_expedicion pe ON pe.id = v.punto_expedicion_id
      CROSS JOIN LATERAL (SELECT COALESCE(sum(CASE WHEN v.punto_expedicion_id IS NULL THEN i.cantidad * i.precio_unitario ELSE round(i.cantidad * i.precio_unitario) END) FILTER (WHERE im.tasa = 10), 0) AS g10,
                                 COALESCE(sum(CASE WHEN v.punto_expedicion_id IS NULL THEN i.cantidad * i.precio_unitario ELSE round(i.cantidad * i.precio_unitario) END) FILTER (WHERE im.tasa = 5), 0) AS g5,
                                 COALESCE(sum(CASE WHEN v.punto_expedicion_id IS NULL THEN i.cantidad * i.precio_unitario ELSE round(i.cantidad * i.precio_unitario) END) FILTER (WHERE COALESCE(im.tasa, 0) = 0), 0) AS ex
                          FROM app.venta_items i LEFT JOIN app.impuestos im ON im.id = i.impuesto_id WHERE i.venta_id = v.id) g
      WHERE v.fecha >= $1::date AND v.fecha < $2::date + 1 AND v.estado <> 'anulada' ORDER BY v.fecha, v.id`, [r.desde, r.hasta])).rows;
    const suma = (k: string) => filas.reduce((s, x) => s + Number(x[k]), 0);
    return { filas, totales: { gravado10: suma('gravado10'), iva10: suma('iva10'), gravado5: suma('gravado5'), iva5: suma('iva5'), exento: suma('exento'), total: suma('total') } };
  });

  app.get('/api/informes/cuentas-por-cobrar', { preHandler: requiere('informes.ver', 'cobranzas.ver') }, async () => {
    const hoy = fechaLocal();
    const filas = (await pool.query(`SELECT c.id, c.nombre AS cliente, c.ruc, c.telefono, round(sum(s.saldo)) AS saldo,
        round(sum(s.saldo) FILTER (WHERE $1::date - s.fecha::date <= 30)) AS "hasta30",
        round(sum(s.saldo) FILTER (WHERE $1::date - s.fecha::date BETWEEN 31 AND 60)) AS "de31a60",
        round(sum(s.saldo) FILTER (WHERE $1::date - s.fecha::date BETWEEN 61 AND 90)) AS "de61a90",
        round(sum(s.saldo) FILTER (WHERE $1::date - s.fecha::date > 90)) AS "mas90"
      FROM app.v_saldos_venta s JOIN app.clientes c ON c.id = s.cliente_id GROUP BY c.id HAVING sum(s.saldo) > 0 ORDER BY sum(s.saldo) DESC`, [hoy])).rows;
    const aFavor = (await pool.query(`SELECT count(*)::int AS ventas, COALESCE(round(sum(saldo)), 0) AS importe FROM app.v_saldos_venta WHERE saldo < 0`)).rows[0];
    return { fecha: hoy, filas, total: filas.reduce((s, x) => s + Number(x.saldo), 0), saldosAFavor: aFavor };
  });

  app.get('/api/informes/stock', { preHandler: requiere('informes.ver', 'productos.ver') }, async (req) => {
    const f = z.object({ rubroId: z.coerce.number().int().positive().optional(), soloBajoMinimo: z.enum(['si', 'no']).default('no') }).parse(req.query);
    const filas = (await pool.query(`SELECT p.id, p.codigo_barras AS "codigoBarras", p.descripcion, r.nombre AS rubro, p.stock_actual AS stock, p.stock_minimo AS "stockMinimo",
        p.precio_compra AS costo, round(p.stock_actual * COALESCE(p.precio_compra, 0)) AS valorizado, p.precio_venta AS "precioVenta"
      FROM app.productos p LEFT JOIN app.rubros r ON r.id = p.rubro_id
      WHERE p.activo AND ($1::int IS NULL OR p.rubro_id = $1) AND ($2 = 'no' OR p.stock_actual < COALESCE(p.stock_minimo, 0)) ORDER BY p.descripcion`, [f.rubroId ?? null, f.soloBajoMinimo])).rows;
    return { filas, totalValorizado: filas.reduce((s, x) => s + Math.max(0, Number(x.valorizado)), 0), negativos: filas.filter((x) => Number(x.stock) < 0).length };
  });

  app.get('/api/informes/caja', { preHandler: requiere('informes.ver', 'caja.supervisar') }, async (req) => {
    const r = rango(req.query);
    const turnos = (await pool.query(`SELECT t.id, t.numero, t.apertura, t.cierre, COALESCE(u.nombre, 'usuario ' || t.usuario_id) AS usuario, t.estado,
        t.monto_declarado AS "montoDeclarado", t.diferencia FROM app.turnos_caja t LEFT JOIN app.usuarios u ON u.id = t.usuario_id
      WHERE t.apertura >= $1::date AND t.apertura < $2::date + 1 ORDER BY t.apertura`, [r.desde, r.hasta])).rows;
    const filas = await Promise.all(turnos.map(async (t) => ({ ...t, ...(await resumenDeTurno(pool, t.id)) })));
    const egresosPorTipo = (await pool.query(`SELECT COALESCE(t.nombre, 'Sin tipo') AS tipo, round(sum(COALESCE(e.monto_exento, 0) + COALESCE(e.monto_gravado5, 0) + COALESCE(e.monto_gravado10, 0))) AS total
      FROM app.egresos e LEFT JOIN app.tipos_egreso t ON t.id = e.tipo_egreso_id WHERE NOT e.anulado AND e.fecha >= $1::date AND e.fecha < $2::date + 1 GROUP BY 1 ORDER BY 2 DESC`, [r.desde, r.hasta])).rows;
    return { turnos: filas, egresosPorTipo };
  });
}
