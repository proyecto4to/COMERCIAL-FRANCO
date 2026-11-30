/** Ventas (facturación, detalle, anulación) y presupuestos (alta y conversión en venta). */
import type { FastifyInstance, FastifyRequest } from 'fastify';
import { z } from 'zod';
import { zAnulacion, zConversionPresupuesto, zPaginacion, zPresupuesto, zVenta, type VentaDetalle, type VentaEntrada } from '@franco/contratos';
import {
  avisosStockNegativo, describirNumeroHistorico, fechaLocal, formatearNumero, generarPlan, importeLinea, liquidarIva, movimientosDe, puedeAnular, sumarDias,
  totalesVenta, validarTimbrado, validarVenta, type CuotaPlan, type Tasa,
} from '@franco/dominio';
import { enTransaccion, paginar, siguienteNumero, type Cliente, type Pool } from '../db.ts';
import { ErrorApi, noEncontrado } from '../errores.ts';
import { auditar, requiere, tienePermiso } from '../seguridad.ts';
import { zParamId } from './maestros.ts';

/** Número para mostrar: formato fiscal en las ventas nuevas; tal cual (con su serie) en las históricas. */
export const SQL_NUMERO_FORMATEADO = `CASE WHEN v.punto_expedicion_id IS NOT NULL
    THEN COALESCE(v.establecimiento, pe.establecimiento) || '-' || COALESCE(v.caja, pe.punto) || '-' || lpad(v.numero::text, 7, '0') ELSE v.numero::text END`;
export const SQL_SERIE = `CASE WHEN v.punto_expedicion_id IS NOT NULL THEN NULL WHEN v.numero <= 0 THEN 'negativa' WHEN v.numero >= 1000000 THEN 'millon' ELSE 'normal' END`;

export async function turnoAbierto(c: Cliente | Pool, usuarioId: number): Promise<number> {
  // FOR SHARE: el cierre del turno (FOR UPDATE) espera a las operaciones en curso, y las que llegan después ven el turno
  // cerrado; ninguna venta, cobro o egreso queda grabado en un turno ya cerrado (revisión, hallazgo 3).
  const t = (await c.query(`SELECT id FROM app.turnos_caja WHERE usuario_id = $1 AND estado = 'abierto' FOR SHARE`, [usuarioId])).rows[0];
  if (!t) throw new ErrorApi(409, 'turno_cerrado', 'Abra un turno de caja antes de operar');
  return t.id;
}

interface ProductoVenta { id: number; descripcion: string; activo: boolean; precio_venta: number; precio_compra: number; precio_venta_minimo: number | null; stock_actual: number; tasa: Tasa; impuesto_id: number }

export async function cargarProductos(c: Cliente, ids: number[]): Promise<Map<number, ProductoVenta>> {
  const r = await c.query(`SELECT p.id, p.descripcion, p.activo, p.precio_venta, p.precio_compra, p.precio_venta_minimo, p.stock_actual, i.tasa::int AS tasa, p.impuesto_id
    FROM app.productos p JOIN app.impuestos i ON i.id = p.impuesto_id WHERE p.id = ANY($1)`, [ids]);
  const m = new Map<number, ProductoVenta>(r.rows.map((p) => [p.id, p]));
  for (const id of ids) {
    const p = m.get(id);
    if (!p) throw new ErrorApi(422, 'producto', `El producto ${id} no existe`);
    if (!p.activo) throw new ErrorApi(422, 'producto_inactivo', `El producto «${p.descripcion}» está inactivo`);
  }
  return m;
}

export async function registrarMovimientos(c: Cliente, tipo: Parameters<typeof movimientosDe>[0], lineas: { productoId: number; cantidad: number }[], documentoTipo: string, documentoId: number, usuarioId: number) {
  const movs = movimientosDe(tipo, lineas);
  await c.query(`INSERT INTO app.movimientos_stock (producto_id, tipo, cantidad, documento_tipo, documento_id, usuario_id)
    SELECT x.p, $1, x.c, $2, $3, $4 FROM unnest($5::int[], $6::numeric[]) AS x(p, c)`, [tipo, documentoTipo, documentoId, usuarioId, movs.map((m) => m.productoId), movs.map((m) => m.cantidad)]);
  return movs;
}

/** Crea una venta completa dentro de la transacción recibida. Lo usan la facturación y la conversión de presupuestos. */
export async function crearVenta(c: Cliente, req: FastifyRequest, e: VentaEntrada) {
  const u = req.usuario!;
  const turno = await turnoAbierto(c, u.id);
  const cond = (await c.query('SELECT id, tipo, dias FROM app.condiciones_venta WHERE id = $1', [e.condicionVentaId])).rows[0];
  if (!cond?.tipo) throw new ErrorApi(422, 'condicion', 'La condición de venta no existe o no tiene tipo');
  const cliente = (await c.query('SELECT id, suspendido, limite_credito FROM app.clientes WHERE id = $1', [e.clienteId])).rows[0];
  if (!cliente) throw new ErrorApi(422, 'cliente', 'El cliente no existe');
  if (cliente.suspendido && cond.tipo === 'credito') throw new ErrorApi(409, 'cliente_suspendido', 'El cliente está suspendido para ventas a crédito');
  const prods = await cargarProductos(c, [...new Set(e.items.map((i) => i.productoId))]);
  const lineas = e.items.map((i) => {
    const p = prods.get(i.productoId)!;
    return { productoId: i.productoId, cantidad: i.cantidad, precioUnitario: i.precioUnitario, precioMinimo: p.precio_venta_minimo, tasa: p.tasa };
  });
  const empresa = (await c.query('SELECT items_por_factura FROM app.empresa WHERE id = 1')).rows[0];
  const problemas = validarVenta(lineas, { itemsPorFactura: empresa?.items_por_factura ?? undefined, puedeAutorizarPrecio: tienePermiso(req, 'productos.precios') });
  if (problemas.length) throw new ErrorApi(422, 'venta_invalida', problemas[0].mensaje, problemas);
  const tot = totalesVenta(lineas);
  // Límite de crédito (0 o vacío = sin límite): saldo pendiente + esta venta no puede superarlo (revisión, hallazgo 1).
  const limite = Number(cliente.limite_credito ?? 0);
  if (cond.tipo === 'credito' && limite > 0 && !tienePermiso(req, 'clientes.credito')) {
    const saldo = Number((await c.query('SELECT COALESCE(sum(saldo), 0) AS s FROM app.v_saldos_venta WHERE cliente_id = $1', [e.clienteId])).rows[0].s);
    if (saldo + tot.total > limite) throw new ErrorApi(409, 'limite_credito', `La venta supera el límite de crédito del cliente: saldo ${saldo} + venta ${tot.total} > límite ${limite}`);
  }

  // Numeración atómica: el UPDATE bloquea la fila del punto de expedición hasta el fin de la transacción.
  const pe = (await c.query(`UPDATE app.puntos_expedicion SET proximo_numero = proximo_numero + 1 WHERE id = $1 AND activo
    RETURNING proximo_numero - 1 AS numero, establecimiento, punto, timbrado_id`, [e.puntoExpedicionId])).rows[0];
  if (!pe) throw new ErrorApi(409, 'punto_inactivo', 'El punto de expedición no existe o está inactivo (configure el timbrado en Administración)');
  const t = pe.timbrado_id ? (await c.query('SELECT numero, vigente_desde, valido_hasta, numero_desde, numero_hasta FROM app.timbrados WHERE id = $1', [pe.timbrado_id])).rows[0] : null;
  const hoy = fechaLocal();
  const errorTimbrado = validarTimbrado(t ? { numero: t.numero ?? '', vigenteDesde: t.vigente_desde ?? '0000-01-01', vigenteHasta: String(t.valido_hasta ?? '').slice(0, 10),
    numeroDesde: t.numero_desde ?? 1, numeroHasta: t.numero_hasta ?? 9_999_999 } : null, hoy, pe.numero);
  if (errorTimbrado) throw new ErrorApi(409, 'timbrado', errorTimbrado);

  let plan: CuotaPlan[] = [];
  if (cond.tipo === 'credito') {
    const cuotas = e.cuotas ?? { cantidad: 1, primerVencimiento: sumarDias(hoy, cond.dias ?? 30) };
    if (cuotas.primerVencimiento < hoy) throw new ErrorApi(422, 'cuotas', 'El primer vencimiento no puede ser anterior a hoy');
    plan = generarPlan({ total: tot.total, cantidad: cuotas.cantidad, primerVencimiento: cuotas.primerVencimiento });
  }
  const estado = cond.tipo === 'contado' ? 'cobrada' : 'pendiente';
  const v = (await c.query(`INSERT INTO app.ventas (numero, condicion, fecha, cliente_id, condicion_venta_id, vendedor_id, estado, fecha_cancelacion, observaciones, impresa,
      cantidad_cuotas, caja, turno_caja_id, punto_expedicion_id, timbrado_id, total, creado_por, creado_en, establecimiento)
    VALUES ($1, $2, LOCALTIMESTAMP(3), $3, $4, $5, $6, CASE WHEN $6 = 'cobrada' THEN LOCALTIMESTAMP(3) END, $7, false, $8, $9, $10, $11, $12, $13, $14, LOCALTIMESTAMP(3), $15) RETURNING id`,
    [pe.numero, cond.tipo, e.clienteId, e.condicionVentaId, e.vendedorId ?? 0, estado, e.observaciones ?? null, plan.length, pe.punto, turno, e.puntoExpedicionId,
      pe.timbrado_id, tot.total, u.id, pe.establecimiento])).rows[0];
  await c.query(`INSERT INTO app.venta_items (venta_id, producto_id, cantidad, impuesto_id, precio_unitario, precio_lista, costo_unitario, autorizado_por, tipo_entrada_legado, creado_por, creado_en)
    SELECT $1, x.p, x.c, pr.impuesto_id, x.pu, pr.precio_venta, pr.precio_compra,
           CASE WHEN pr.precio_venta_minimo IS NOT NULL AND x.pu < pr.precio_venta_minimo THEN $2::int END, NULL, $2, LOCALTIMESTAMP(3)
    FROM unnest($3::int[], $4::numeric[], $5::numeric[]) WITH ORDINALITY AS x(p, c, pu, n) JOIN app.productos pr ON pr.id = x.p ORDER BY x.n`,
    [v.id, u.id, e.items.map((i) => i.productoId), e.items.map((i) => i.cantidad), e.items.map((i) => i.precioUnitario)]);
  if (plan.length) {
    await c.query(`INSERT INTO app.cuotas (venta_id, numero, vencimiento, monto, saldo, pago_parcial, estado, creado_por, creado_en)
      SELECT $1, x.n, x.v::timestamp, x.m, x.m, 0, 'pendiente', $2, LOCALTIMESTAMP(3) FROM unnest($3::int[], $4::date[], $5::numeric[]) AS x(n, v, m)`,
      [v.id, u.id, plan.map((p) => p.numero), plan.map((p) => p.vencimiento), plan.map((p) => p.monto)]);
  }
  const movs = await registrarMovimientos(c, 'venta', e.items, 'venta', v.id, u.id);
  const avisos = avisosStockNegativo(new Map([...prods].map(([id, p]) => [id, Number(p.stock_actual)])), movs)
    .map((id) => `El stock de «${prods.get(id)!.descripcion}» queda negativo`);
  await auditar(c, req, 'venta_creada', 'ventas', v.id, { numero: pe.numero, total: tot.total, condicion: cond.tipo, lineas: e.items.length, cuotas: plan.length });
  return { id: v.id as number, numero: pe.numero as number, numeroFormateado: formatearNumero(pe.establecimiento, pe.punto, pe.numero), total: tot.total, avisos };
}

const zFiltroVentas = zPaginacion.extend({
  desde: z.iso.date().optional(), hasta: z.iso.date().optional(), estado: z.enum(['cobrada', 'pendiente', 'anulada']).optional(),
  clienteId: z.coerce.number().int().nonnegative().optional(), q: z.string().trim().max(60).optional(),
});

export async function rutasVentas(app: FastifyInstance, { pool }: { pool: Pool }) {
  app.get('/api/ventas', { preHandler: requiere('ventas.ver') }, async (req) => {
    const f = zFiltroVentas.parse(req.query);
    return paginar(pool, `SELECT v.id, v.numero, ${SQL_NUMERO_FORMATEADO} AS "numeroFormateado", v.fecha, COALESCE(c.nombre, '(cliente ' || v.cliente_id || ')') AS cliente,
        v.condicion, v.estado, v.total, ${SQL_SERIE} AS "serieHistorica"
      FROM app.ventas v LEFT JOIN app.clientes c ON c.id = v.cliente_id LEFT JOIN app.puntos_expedicion pe ON pe.id = v.punto_expedicion_id
      WHERE ($1::date IS NULL OR v.fecha >= $1::date) AND ($2::date IS NULL OR v.fecha < $2::date + 1) AND ($3::text IS NULL OR v.estado = $3)
        AND ($4::int IS NULL OR v.cliente_id = $4) AND ($5::text IS NULL OR lower(c.nombre) LIKE '%' || lower($5) || '%' OR v.numero::text = $5)`,
      [f.desde ?? null, f.hasta ?? null, f.estado ?? null, f.clienteId ?? null, f.q ?? null], 'fecha DESC, id DESC', f);
  });

  app.get('/api/ventas/:id', { preHandler: requiere('ventas.ver') }, async (req): Promise<VentaDetalle> => {
    const { id } = zParamId.parse(req.params);
    const v = (await pool.query(`SELECT v.id, v.numero, ${SQL_NUMERO_FORMATEADO} AS "numeroFormateado", v.fecha, COALESCE(c.nombre, '(cliente ' || v.cliente_id || ')') AS cliente,
        v.cliente_id AS "clienteId", c.ruc, ve.nombre AS vendedor, v.condicion, v.estado, v.total, ${SQL_SERIE} AS "serieHistorica", v.observaciones,
        v.motivo_anulacion AS "motivoAnulacion",
        CASE WHEN t.id IS NULL THEN NULL ELSE json_build_object('numero', t.numero, 'vigenteDesde', t.vigente_desde, 'vigenteHasta', t.valido_hasta::date) END AS timbrado,
        (SELECT json_build_object('razonSocial', e.razon_social, 'ruc', e.ruc, 'direccion', e.direccion, 'telefono', e.telefono) FROM app.empresa e WHERE e.id = 1) AS empresa
      FROM app.ventas v LEFT JOIN app.clientes c ON c.id = v.cliente_id LEFT JOIN app.vendedores ve ON ve.id = v.vendedor_id
      LEFT JOIN app.puntos_expedicion pe ON pe.id = v.punto_expedicion_id LEFT JOIN app.timbrados t ON t.id = v.timbrado_id WHERE v.id = $1`, [id])).rows[0];
    if (!v) throw noEncontrado('La venta');
    const items = (await pool.query(`SELECT i.id, i.producto_id AS "productoId", COALESCE(p.descripcion, '(producto ' || i.producto_id || ')') AS descripcion, i.cantidad,
        i.precio_unitario AS "precioUnitario", COALESCE(im.tasa, 0)::int AS tasa
      FROM app.venta_items i LEFT JOIN app.productos p ON p.id = i.producto_id LEFT JOIN app.impuestos im ON im.id = i.impuesto_id WHERE i.venta_id = $1 ORDER BY i.id`, [id])).rows
      .map((i) => ({ ...i, importe: Number.isInteger(i.precioUnitario) && Math.abs(Math.round(i.cantidad * 1000) - i.cantidad * 1000) < 1e-6 ? importeLinea(i.cantidad, i.precioUnitario) : Math.round(i.cantidad * i.precioUnitario) }));
    const cuotas = (await pool.query(`SELECT id, numero, vencimiento::date::text AS vencimiento, monto, saldo, estado FROM app.cuotas WHERE venta_id = $1 ORDER BY numero, id`, [id])).rows;
    const iva = liquidarIva(items.map((i) => ({ importe: i.importe, tasa: ([0, 5, 10].includes(i.tasa) ? i.tasa : 0) as Tasa })));
    return { ...v, numeroFormateado: v.serieHistorica ? describirNumeroHistorico(v.numero) : v.numeroFormateado, items, cuotas,
      iva: { gravado10: iva.gravado10, gravado5: iva.gravado5, exento: iva.exento, iva10: iva.iva10, iva5: iva.iva5, ivaTotal: iva.ivaTotal } };
  });

  app.post('/api/ventas', { preHandler: requiere('ventas.crear') }, async (req, reply) => {
    const e = zVenta.parse(req.body);
    const r = await enTransaccion(pool, (c) => crearVenta(c, req, e));
    return reply.status(201).send(r);
  });

  app.post('/api/ventas/:id/anular', { preHandler: requiere('ventas.anular') }, async (req, reply) => {
    const { id } = zParamId.parse(req.params);
    const { motivo } = zAnulacion.parse(req.body);
    await enTransaccion(pool, async (c) => {
      const v = (await c.query(`SELECT v.id, v.estado, v.condicion, t.estado AS turno FROM app.ventas v LEFT JOIN app.turnos_caja t ON t.id = v.turno_caja_id
        WHERE v.id = $1 FOR UPDATE OF v`, [id])).rows[0];
      if (!v) throw noEncontrado('La venta');
      // Solo mientras su turno siga abierto: un turno cerrado y un período ya declarado no cambian (revisión, hallazgo 2).
      if (v.estado !== 'anulada' && v.turno !== 'abierto') {
        throw new ErrorApi(409, 'periodo_cerrado', 'La venta pertenece a un turno de caja ya cerrado (o al sistema anterior) y no se puede anular. Corresponde una nota de crédito (decisión D-07) o un reintegro registrado como egreso del turno actual');
      }
      const cobros = (await c.query(`SELECT count(*)::int AS n FROM app.cobro_aplicaciones a JOIN app.cobros co ON co.id = a.cobro_id WHERE a.venta_id = $1 AND NOT co.anulado`, [id])).rows[0].n;
      const p = puedeAnular(v, cobros);
      if (!p.ok) throw new ErrorApi(409, 'no_anulable', p.motivo!);
      await c.query(`UPDATE app.ventas SET estado = 'anulada', motivo_anulacion = $2, anulada_por = $3, anulada_en = now() WHERE id = $1`, [id, motivo, req.usuario!.id]);
      await c.query(`UPDATE app.cuotas SET estado = 'anulada' WHERE venta_id = $1 AND estado = 'pendiente'`, [id]);
      const lineas = (await c.query('SELECT producto_id AS "productoId", cantidad FROM app.venta_items WHERE venta_id = $1 AND cantidad > 0', [id])).rows;
      if (lineas.length) await registrarMovimientos(c, 'anulacion_venta', lineas, 'venta', id, req.usuario!.id);
      await auditar(c, req, 'venta_anulada', 'ventas', id, { motivo, estadoAnterior: v.estado });
    });
    return reply.status(204).send();
  });

  // ---------------------------------------------------------------- presupuestos
  app.get('/api/presupuestos', { preHandler: requiere('presupuestos.gestionar') }, async (req) => {
    const f = zPaginacion.extend({ q: z.string().trim().max(60).optional() }).parse(req.query);
    return paginar(pool, `SELECT pr.id, pr.numero, pr.fecha, COALESCE(c.nombre, '(cliente ' || pr.cliente_id || ')') AS cliente, pr.venta_id AS "ventaId",
        (SELECT COALESCE(sum(i.cantidad * i.precio_unitario), 0) FROM app.presupuesto_items i WHERE i.presupuesto_id = pr.id) AS total, pr.estado_legado AS "estadoLegado"
      FROM app.presupuestos pr LEFT JOIN app.clientes c ON c.id = pr.cliente_id
      WHERE $1::text IS NULL OR lower(c.nombre) LIKE '%' || lower($1) || '%' OR pr.numero::text = $1`, [f.q ?? null], 'fecha DESC, id DESC', f);
  });

  app.get('/api/presupuestos/:id', { preHandler: requiere('presupuestos.gestionar') }, async (req) => {
    const { id } = zParamId.parse(req.params);
    const p = (await pool.query(`SELECT pr.id, pr.numero, pr.fecha, pr.cliente_id AS "clienteId", COALESCE(c.nombre, '(cliente ' || pr.cliente_id || ')') AS cliente,
        pr.vendedor_id AS "vendedorId", pr.observaciones, pr.venta_id AS "ventaId" FROM app.presupuestos pr LEFT JOIN app.clientes c ON c.id = pr.cliente_id WHERE pr.id = $1`, [id])).rows[0];
    if (!p) throw noEncontrado('El presupuesto');
    p.items = (await pool.query(`SELECT i.id, i.producto_id AS "productoId", COALESCE(pd.descripcion, '(producto ' || i.producto_id || ')') AS descripcion, i.cantidad,
        i.precio_unitario AS "precioUnitario", round(i.cantidad * i.precio_unitario) AS importe FROM app.presupuesto_items i LEFT JOIN app.productos pd ON pd.id = i.producto_id
      WHERE i.presupuesto_id = $1 ORDER BY i.id`, [id])).rows;
    return p;
  });

  app.post('/api/presupuestos', { preHandler: requiere('presupuestos.gestionar') }, async (req, reply) => {
    const e = zPresupuesto.parse(req.body);
    const r = await enTransaccion(pool, async (c) => {
      const prods = await cargarProductos(c, [...new Set(e.items.map((i) => i.productoId))]);
      const numero = await siguienteNumero(c, 'presupuesto', 'SELECT COALESCE(max(numero), 0) FROM app.presupuestos');
      const p = (await c.query(`INSERT INTO app.presupuestos (numero, fecha, cliente_id, vendedor_id, observaciones, creado_por, creado_en)
        VALUES ($1, LOCALTIMESTAMP(3), $2, $3, $4, $5, LOCALTIMESTAMP(3)) RETURNING id`, [numero, e.clienteId, e.vendedorId, e.observaciones ?? null, req.usuario!.id])).rows[0];
      await c.query(`INSERT INTO app.presupuesto_items (presupuesto_id, cantidad, producto_id, impuesto_id, precio_unitario, precio_lista, costo_unitario, creado_por, creado_en)
        SELECT $1, x.c, x.p, pr.impuesto_id, x.pu, pr.precio_venta, pr.precio_compra, $2, LOCALTIMESTAMP(3)
        FROM unnest($3::int[], $4::numeric[], $5::numeric[]) WITH ORDINALITY AS x(p, c, pu, n) JOIN app.productos pr ON pr.id = x.p ORDER BY x.n`,
        [p.id, req.usuario!.id, e.items.map((i) => i.productoId), e.items.map((i) => i.cantidad), e.items.map((i) => i.precioUnitario)]);
      const total = totalesVenta(e.items.map((i) => ({ ...i, tasa: prods.get(i.productoId)!.tasa }))).total;
      await auditar(c, req, 'presupuesto_creado', 'presupuestos', p.id, { numero, total });
      return { id: p.id as number, numero, total };
    });
    return reply.status(201).send(r);
  });

  app.post('/api/presupuestos/:id/convertir', { preHandler: requiere('presupuestos.gestionar') }, async (req, reply) => {
    if (!tienePermiso(req, 'ventas.crear')) throw new ErrorApi(403, 'sin_permiso', 'Convertir en venta requiere permiso para facturar');
    const { id } = zParamId.parse(req.params);
    const e = zConversionPresupuesto.parse(req.body);
    const r = await enTransaccion(pool, async (c) => {
      const p = (await c.query('SELECT id, cliente_id, vendedor_id, venta_id, observaciones FROM app.presupuestos WHERE id = $1 FOR UPDATE', [id])).rows[0];
      if (!p) throw noEncontrado('El presupuesto');
      if (p.venta_id) throw new ErrorApi(409, 'ya_convertido', 'El presupuesto ya se convirtió en venta');
      const items = (await c.query('SELECT producto_id AS "productoId", cantidad, precio_unitario AS "precioUnitario" FROM app.presupuesto_items WHERE presupuesto_id = $1 ORDER BY id', [id])).rows;
      const venta = await crearVenta(c, req, zVenta.parse({ clienteId: p.cliente_id, vendedorId: p.vendedor_id, condicionVentaId: e.condicionVentaId,
        puntoExpedicionId: e.puntoExpedicionId, cuotas: e.cuotas, items, observaciones: p.observaciones ?? undefined }));
      await c.query('UPDATE app.presupuestos SET venta_id = $2 WHERE id = $1', [id, venta.id]);
      await auditar(c, req, 'presupuesto_convertido', 'presupuestos', id, { ventaId: venta.id });
      return venta;
    });
    return reply.status(201).send(r);
  });
}
