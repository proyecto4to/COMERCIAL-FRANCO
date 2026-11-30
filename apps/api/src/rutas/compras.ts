/** Compras a proveedores, pagos a proveedores y ajustes de stock. */
import type { FastifyInstance } from 'fastify';
import { z } from 'zod';
import { zAjuste, zAnulacion, zCompra, zPagoProveedor, zPaginacion } from '@franco/contratos';
import { totalesVenta } from '@franco/dominio';
import { enTransaccion, paginar, siguienteNumero, type Pool } from '../db.ts';
import { ErrorApi, noEncontrado } from '../errores.ts';
import { auditar, requiere } from '../seguridad.ts';
import { zParamId } from './maestros.ts';
import { cargarProductos, registrarMovimientos, turnoAbierto } from './ventas.ts';

const zFiltroFechas = zPaginacion.extend({ desde: z.iso.date().optional(), hasta: z.iso.date().optional(), proveedorId: z.coerce.number().int().positive().optional() });

export async function rutasCompras(app: FastifyInstance, { pool }: { pool: Pool }) {
  app.get('/api/compras', { preHandler: requiere('compras.ver') }, async (req) => {
    const f = zFiltroFechas.extend({ estado: z.enum(['pagada', 'pendiente', 'anulada']).optional() }).parse(req.query);
    return paginar(pool, `SELECT co.id, co.numero, co.fecha, COALESCE(p.nombre, '(proveedor ' || co.proveedor_id || ')') AS proveedor, co.condicion, co.estado, co.total,
        co.total - COALESCE((SELECT sum(a.importe) FROM app.pago_proveedor_aplicaciones a WHERE a.compra_id = co.id), 0) AS saldo
      FROM app.compras co LEFT JOIN app.proveedores p ON p.id = co.proveedor_id
      WHERE ($1::date IS NULL OR co.fecha >= $1::date) AND ($2::date IS NULL OR co.fecha < $2::date + 1) AND ($3::int IS NULL OR co.proveedor_id = $3)
        AND ($4::text IS NULL OR co.estado = $4)`,
      [f.desde ?? null, f.hasta ?? null, f.proveedorId ?? null, f.estado ?? null], 'fecha DESC, id DESC', f);
  });

  app.get('/api/compras/:id', { preHandler: requiere('compras.ver') }, async (req) => {
    const { id } = zParamId.parse(req.params);
    const co = (await pool.query(`SELECT co.id, co.numero, co.fecha, co.proveedor_id AS "proveedorId", p.nombre AS proveedor, co.condicion, co.estado, co.total, co.observaciones
      FROM app.compras co LEFT JOIN app.proveedores p ON p.id = co.proveedor_id WHERE co.id = $1`, [id])).rows[0];
    if (!co) throw noEncontrado('La compra');
    co.items = (await pool.query(`SELECT i.id, i.producto_id AS "productoId", COALESCE(pr.descripcion, '(producto ' || i.producto_id || ')') AS descripcion, i.cantidad,
        i.precio_unitario AS "precioUnitario", round(i.cantidad * i.precio_unitario) AS importe FROM app.compra_items i LEFT JOIN app.productos pr ON pr.id = i.producto_id
      WHERE i.compra_id = $1 ORDER BY i.id`, [id])).rows;
    return co;
  });

  app.post('/api/compras', { preHandler: requiere('compras.registrar') }, async (req, reply) => {
    const e = zCompra.parse(req.body);
    const r = await enTransaccion(pool, async (c) => {
      const prov = (await c.query('SELECT id FROM app.proveedores WHERE id = $1', [e.proveedorId])).rowCount;
      if (!prov) throw new ErrorApi(422, 'proveedor', 'El proveedor no existe');
      const prods = await cargarProductos(c, [...new Set(e.items.map((i) => i.productoId))]);
      const total = totalesVenta(e.items.map((i) => ({ ...i, tasa: prods.get(i.productoId)!.tasa }))).total;
      const co = (await c.query(`INSERT INTO app.compras (numero, condicion, fecha, proveedor_id, condicion_venta_id, estado, observaciones, total, creado_por, creado_en)
        VALUES ($1, $2, $3::date, $4, $5, $6, $7, $8, $9, LOCALTIMESTAMP(3)) RETURNING id`,
        [e.numero, e.condicion, e.fecha, e.proveedorId, e.condicionVentaId, e.condicion === 'contado' ? 'pagada' : 'pendiente', e.observaciones ?? null, total, req.usuario!.id])).rows[0];
      await c.query(`INSERT INTO app.compra_items (compra_id, cantidad, producto_id, precio_unitario, impuesto_id, creado_por, creado_en)
        SELECT $1, x.c, x.p, x.pu, pr.impuesto_id, $2, LOCALTIMESTAMP(3) FROM unnest($3::int[], $4::numeric[], $5::numeric[]) WITH ORDINALITY AS x(p, c, pu, n)
        JOIN app.productos pr ON pr.id = x.p ORDER BY x.n`, [co.id, req.usuario!.id, e.items.map((i) => i.productoId), e.items.map((i) => i.cantidad), e.items.map((i) => i.precioUnitario)]);
      await registrarMovimientos(c, 'compra', e.items, 'compra', co.id, req.usuario!.id);
      if (e.actualizarPrecioCompra) {
        await c.query(`UPDATE app.productos p SET precio_compra = x.pu FROM (SELECT DISTINCT ON (p) p, pu FROM unnest($1::int[], $2::numeric[]) WITH ORDINALITY AS t(p, pu, n) ORDER BY p, n DESC) x
          WHERE p.id = x.p`, [e.items.map((i) => i.productoId), e.items.map((i) => i.precioUnitario)]);
      }
      await auditar(c, req, 'compra_registrada', 'compras', co.id, { numero: e.numero, total, lineas: e.items.length, actualizoCosto: e.actualizarPrecioCompra });
      return { id: co.id as number, total };
    });
    return reply.status(201).send(r);
  });

  // Anulación de una compra cargada por error: devuelve el stock con un movimiento «anulacion_compra».
  // No se anula si tiene pagos aplicados. El costo del producto no se revierte (puede haber cambiado después).
  app.post('/api/compras/:id/anular', { preHandler: requiere('ventas.anular') }, async (req, reply) => {
    const { id } = zParamId.parse(req.params);
    const { motivo } = zAnulacion.parse(req.body);
    const avisos = await enTransaccion(pool, async (c) => {
      const co = (await c.query('SELECT id, estado FROM app.compras WHERE id = $1 FOR UPDATE', [id])).rows[0];
      if (!co) throw noEncontrado('La compra');
      if (co.estado === 'anulada') throw new ErrorApi(409, 'ya_anulada', 'La compra ya está anulada');
      const pagos = (await c.query('SELECT count(*)::int AS n FROM app.pago_proveedor_aplicaciones WHERE compra_id = $1', [id])).rows[0].n;
      if (pagos) throw new ErrorApi(409, 'no_anulable', 'La compra tiene pagos aplicados: no se puede anular');
      await c.query(`UPDATE app.compras SET estado = 'anulada', observaciones = concat_ws(' · ', observaciones, $2::text) WHERE id = $1`, [id, `Anulada: ${motivo}`]);
      const lineas = (await c.query('SELECT producto_id AS "productoId", cantidad FROM app.compra_items WHERE compra_id = $1 AND cantidad > 0', [id])).rows;
      let negativos: string[] = [];
      if (lineas.length) {
        const movs = await registrarMovimientos(c, 'anulacion_compra', lineas, 'compra', id, req.usuario!.id);
        negativos = (await c.query(`SELECT descripcion FROM app.productos WHERE id = ANY($1) AND stock_actual < 0`, [movs.map((m) => m.productoId)])).rows
          .map((p) => `El stock de «${p.descripcion}» queda negativo`);
      }
      await auditar(c, req, 'compra_anulada', 'compras', id, { motivo, estadoAnterior: co.estado, lineas: lineas.length });
      return negativos;
    });
    return reply.status(200).send({ id, avisos });
  });

  // ---------------------------------------------------------------- pagos a proveedores
  app.get('/api/pagos-proveedor', { preHandler: requiere('compras.ver') }, async (req) => {
    const f = zFiltroFechas.parse(req.query);
    return paginar(pool, `SELECT pp.id, pp.numero_recibo AS "numeroRecibo", pp.fecha, COALESCE(p.nombre, '(proveedor ' || pp.proveedor_id || ')') AS proveedor,
        COALESCE(pp.monto_efectivo, 0) + COALESCE(pp.monto_credito, 0) AS importe
      FROM app.pagos_proveedor pp LEFT JOIN app.proveedores p ON p.id = pp.proveedor_id
      WHERE ($1::date IS NULL OR pp.fecha >= $1::date) AND ($2::date IS NULL OR pp.fecha < $2::date + 1) AND ($3::int IS NULL OR pp.proveedor_id = $3)`,
      [f.desde ?? null, f.hasta ?? null, f.proveedorId ?? null], 'fecha DESC, id DESC', f);
  });

  app.post('/api/pagos-proveedor', { preHandler: requiere('compras.registrar') }, async (req, reply) => {
    const e = zPagoProveedor.parse(req.body);
    const r = await enTransaccion(pool, async (c) => {
      const turno = await turnoAbierto(c, req.usuario!.id);
      const numero = await siguienteNumero(c, 'pago_proveedor', 'SELECT COALESCE(max(numero_recibo), 0) FROM app.pagos_proveedor');
      const total = e.aplicaciones.reduce((a, x) => a + x.importe, 0);
      const pp = (await c.query(`INSERT INTO app.pagos_proveedor (numero_recibo, proveedor_id, fecha, monto_efectivo, monto_credito, monto_acreditar, monto_debitar, turno_caja_id, creado_por, creado_en)
        VALUES ($1, $2, LOCALTIMESTAMP(3), $3, 0, 0, 0, $4, $5, LOCALTIMESTAMP(3)) RETURNING id`, [numero, e.proveedorId, total, turno, req.usuario!.id])).rows[0];
      for (const a of e.aplicaciones) {
        const co = (await c.query(`SELECT id, proveedor_id, estado, total - COALESCE((SELECT sum(importe) FROM app.pago_proveedor_aplicaciones WHERE compra_id = $1), 0) AS saldo
          FROM app.compras WHERE id = $1 FOR UPDATE`, [a.compraId])).rows[0];
        if (!co || co.proveedor_id !== e.proveedorId) throw new ErrorApi(422, 'compra', `La compra ${a.compraId} no es de este proveedor`);
        if (co.estado !== 'pendiente') throw new ErrorApi(409, 'compra_no_pendiente', `La compra ${a.compraId} no tiene saldo pendiente`);
        if (a.importe > Number(co.saldo)) throw new ErrorApi(422, 'importe', `El importe supera el saldo de la compra ${a.compraId}`);
        await c.query(`INSERT INTO app.pago_proveedor_aplicaciones (pago_id, compra_id, importe, creado_por, creado_en) VALUES ($1, $2, $3, $4, LOCALTIMESTAMP(3))`,
          [pp.id, a.compraId, a.importe, req.usuario!.id]);
        if (a.importe >= Number(co.saldo)) await c.query(`UPDATE app.compras SET estado = 'pagada', fecha_cancelacion = LOCALTIMESTAMP(3) WHERE id = $1`, [a.compraId]);
      }
      await auditar(c, req, 'pago_proveedor_creado', 'pagos_proveedor', pp.id, { numero, total });
      return { id: pp.id as number, numeroRecibo: numero, total };
    });
    return reply.status(201).send(r);
  });

  // ---------------------------------------------------------------- ajustes de stock
  app.get('/api/ajustes', { preHandler: requiere('productos.ver') }, async (req) => {
    const f = zFiltroFechas.parse(req.query);
    return paginar(pool, `SELECT a.id, a.signo, a.numero, a.fecha, m.nombre AS motivo, a.descripcion,
        (SELECT count(*)::int FROM app.ajuste_items i WHERE i.ajuste_id = a.id) AS lineas
      FROM app.ajustes_stock a LEFT JOIN app.motivos_ajuste m ON m.id = a.motivo_id
      WHERE ($1::date IS NULL OR a.fecha >= $1::date) AND ($2::date IS NULL OR a.fecha < $2::date + 1)`, [f.desde ?? null, f.hasta ?? null], 'fecha DESC, id DESC', f);
  });

  app.post('/api/ajustes', { preHandler: requiere('stock.ajustar') }, async (req, reply) => {
    const e = zAjuste.parse(req.body);
    const r = await enTransaccion(pool, async (c) => {
      if (e.motivoId) {
        const m = (await c.query('SELECT signo FROM app.motivos_ajuste WHERE id = $1', [e.motivoId])).rows[0];
        if (!m) throw new ErrorApi(422, 'motivo', 'El motivo no existe');
        if (m.signo !== e.signo) throw new ErrorApi(422, 'motivo', 'El motivo no corresponde al tipo de ajuste');
      }
      await cargarProductos(c, [...new Set(e.items.map((i) => i.productoId))]);
      const clave = e.signo === 1 ? 'ajuste_positivo' : 'ajuste_negativo';
      const numero = await siguienteNumero(c, clave, `SELECT COALESCE(max(numero), 0) FROM app.ajustes_stock WHERE signo = ${e.signo}`);
      const a = (await c.query(`INSERT INTO app.ajustes_stock (signo, numero, fecha, motivo_id, descripcion, creado_por, creado_en)
        VALUES ($1, $2, LOCALTIMESTAMP(3), $3, $4, $5, LOCALTIMESTAMP(3)) RETURNING id`, [e.signo, numero, e.motivoId ?? null, e.descripcion, req.usuario!.id])).rows[0];
      await c.query(`INSERT INTO app.ajuste_items (ajuste_id, cantidad, producto_id, precio_unitario, impuesto_id, creado_por, creado_en)
        SELECT $1, x.c, x.p, pr.precio_compra, pr.impuesto_id, $2, LOCALTIMESTAMP(3) FROM unnest($3::int[], $4::numeric[]) WITH ORDINALITY AS x(p, c, n)
        JOIN app.productos pr ON pr.id = x.p ORDER BY x.n`, [a.id, req.usuario!.id, e.items.map((i) => i.productoId), e.items.map((i) => i.cantidad)]);
      await registrarMovimientos(c, e.signo === 1 ? 'ajuste_positivo' : 'ajuste_negativo', e.items, 'ajuste', a.id, req.usuario!.id);
      await auditar(c, req, 'ajuste_registrado', 'ajustes_stock', a.id, { signo: e.signo, numero, lineas: e.items.length, descripcion: e.descripcion });
      return { id: a.id as number, numero };
    });
    return reply.status(201).send(r);
  });
}
