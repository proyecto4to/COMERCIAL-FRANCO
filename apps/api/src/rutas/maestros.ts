/** Clientes, proveedores y productos (incluye movimientos de stock y cambio de precios en lote). */
import type { FastifyInstance, FastifyRequest } from 'fastify';
import { z } from 'zod';
import { zBusqueda, zCambioPrecios, zCliente, zPaginacion, zProducto, zProveedor, type Cliente } from '@franco/contratos';
import { revisarRuc } from '@franco/dominio';
import { enTransaccion, paginar, type Pool } from '../db.ts';
import { ErrorApi, noEncontrado } from '../errores.ts';
import { auditar, requiere, tienePermiso } from '../seguridad.ts';

export const zParamId = z.object({ id: z.coerce.number().int().nonnegative().max(2_147_483_647) });
const like = (q?: string) => (q ? `%${q.toLowerCase().replace(/[\\%_]/g, (m) => '\\' + m)}%` : null);

const SELECT_CLIENTE = `SELECT c.id, c.nombre, c.ruc, c.telefono, c.suspendido,
    COALESCE((SELECT sum(s.saldo) FROM app.v_saldos_venta s WHERE s.cliente_id = c.id), 0) AS saldo,
    c.direccion, c.ciudad_id AS "ciudadId", c.tipo_cliente_id AS "tipoClienteId", c.vendedor_id AS "vendedorId", c.limite_credito AS "limiteCredito",
    c.observaciones, c.codeudor_nombre AS "codeudorNombre", c.codeudor_telefono AS "codeudorTelefono", c.codeudor_direccion AS "codeudorDireccion",
    c.referencia1, c.referencia2, c.suspendido_obs AS "suspendidoObs"
  FROM app.clientes c`;

const SELECT_PRODUCTO = `SELECT p.id, p.codigo_barras AS "codigoBarras", p.descripcion, p.precio_venta AS "precioVenta", p.precio_venta_minimo AS "precioVentaMinimo",
    p.stock_actual AS stock, p.stock_minimo AS "stockMinimo", i.tasa, p.impuesto_id AS "impuestoId", p.activo, m.nombre AS marca, r.nombre AS rubro,
    p.precio_compra AS "precioCompra", p.marca_id AS "marcaId", p.rubro_id AS "rubroId"
  FROM app.productos p LEFT JOIN app.impuestos i ON i.id = p.impuesto_id LEFT JOIN app.marcas m ON m.id = p.marca_id LEFT JOIN app.rubros r ON r.id = p.rubro_id`;

export async function rutasMaestros(app: FastifyInstance, { pool }: { pool: Pool }) {
  // ---------------------------------------------------------------- clientes
  app.get('/api/clientes', { preHandler: requiere('clientes.ver') }, async (req) => {
    const f = zBusqueda.parse(req.query);
    return paginar(pool, `SELECT id, nombre, ruc, telefono, suspendido, saldo FROM (${SELECT_CLIENTE}
      WHERE $1::text IS NULL OR lower(c.nombre) LIKE $1 OR c.ruc LIKE $2 || '%' OR c.id::text = $2) t`, [like(f.q), f.q ?? null], 'nombre, id', f);
  });

  app.get('/api/clientes/:id', { preHandler: requiere('clientes.ver') }, async (req): Promise<Cliente> => {
    const { id } = zParamId.parse(req.params);
    const c = (await pool.query(`${SELECT_CLIENTE} WHERE c.id = $1`, [id])).rows[0];
    if (!c) throw noEncontrado('El cliente');
    return { ...c, estadoRuc: revisarRuc(c.ruc) };
  });

  const datosCliente = (req: FastifyRequest) => {
    const e = zCliente.parse(req.body);
    const params = [e.nombre, e.ruc ?? null, e.direccion ?? null, e.telefono ?? null, e.ciudadId ?? null, e.tipoClienteId ?? null, e.vendedorId ?? null,
      e.limiteCredito ?? null, e.observaciones ?? null, e.codeudorNombre ?? null, e.codeudorTelefono ?? null, e.codeudorDireccion ?? null,
      e.referencia1 ?? null, e.referencia2 ?? null, e.suspendido, e.suspendidoObs ?? null, req.usuario!.id];
    return { e, params };
  };

  app.post('/api/clientes', { preHandler: requiere('clientes.editar') }, async (req, reply) => {
    const { e, params } = datosCliente(req);
    // Suspender o dar crédito es una decisión de crédito, no de caja (revisión, hallazgo 1).
    if ((e.suspendido || (e.limiteCredito ?? 0) > 0) && !tienePermiso(req, 'clientes.credito')) {
      throw new ErrorApi(403, 'sin_permiso', 'Suspender clientes o fijar un límite de crédito requiere el permiso de crédito');
    }
    const id = await enTransaccion(pool, async (c) => {
      const r = await c.query(`INSERT INTO app.clientes (nombre, ruc, direccion, telefono, ciudad_id, tipo_cliente_id, vendedor_id, limite_credito, observaciones,
          codeudor_nombre, codeudor_telefono, codeudor_direccion, referencia1, referencia2, suspendido, suspendido_obs, creado_por, creado_en)
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, COALESCE($15, false), $16, $17, LOCALTIMESTAMP(3)) RETURNING id`, params);
      await auditar(c, req, 'cliente_creado', 'clientes', r.rows[0].id, { nombre: e.nombre });
      return r.rows[0].id as number;
    });
    return reply.status(201).send({ id, estadoRuc: revisarRuc(e.ruc) });
  });

  app.put('/api/clientes/:id', { preHandler: requiere('clientes.editar') }, async (req, reply) => {
    const { id } = zParamId.parse(req.params);
    const { e, params } = datosCliente(req);
    await enTransaccion(pool, async (c) => {
      const antes = (await c.query('SELECT suspendido, limite_credito FROM app.clientes WHERE id = $1 FOR UPDATE', [id])).rows[0];
      if (!antes) throw noEncontrado('El cliente');
      const cambiaSuspension = e.suspendido !== undefined && e.suspendido !== antes.suspendido;
      const cambiaLimite = e.limiteCredito !== undefined && Number(e.limiteCredito) !== Number(antes.limite_credito ?? 0);
      if ((cambiaSuspension || cambiaLimite) && !tienePermiso(req, 'clientes.credito')) {
        throw new ErrorApi(403, 'sin_permiso', 'Cambiar la suspensión o el límite de crédito requiere el permiso de crédito');
      }
      // Sin valor, se conserva lo que había (un formulario que no envía el campo no levanta una suspensión).
      await c.query(`UPDATE app.clientes SET nombre = $1, ruc = $2, direccion = $3, telefono = $4, ciudad_id = $5, tipo_cliente_id = $6, vendedor_id = $7,
          limite_credito = COALESCE($8, limite_credito), observaciones = $9, codeudor_nombre = $10, codeudor_telefono = $11, codeudor_direccion = $12, referencia1 = $13,
          referencia2 = $14, suspendido = COALESCE($15, suspendido), suspendido_obs = $16 WHERE id = $17`,
        // Sin el último parámetro (creado_por): en una edición no se usa y PostgreSQL no podría deducir su tipo.
        [...params.slice(0, 16), id]);
      await auditar(c, req, 'cliente_editado', 'clientes', id, {
        ...(cambiaSuspension ? { suspendido: { antes: antes.suspendido, despues: e.suspendido } } : {}),
        ...(cambiaLimite ? { limiteCredito: { antes: antes.limite_credito, despues: e.limiteCredito } } : {}),
      });
    });
    return reply.status(204).send();
  });

  // ---------------------------------------------------------------- proveedores
  app.get('/api/proveedores', { preHandler: requiere('compras.ver') }, async (req) => {
    const f = zBusqueda.parse(req.query);
    return paginar(pool, `SELECT id, nombre, ruc, telefono, direccion, email, contacto FROM app.proveedores
      WHERE $1::text IS NULL OR lower(nombre) LIKE $1 OR ruc LIKE $2 || '%'`, [like(f.q), f.q ?? null], 'nombre, id', f);
  });

  app.post('/api/proveedores', { preHandler: requiere('compras.registrar') }, async (req, reply) => {
    const e = zProveedor.parse(req.body);
    const id = await enTransaccion(pool, async (c) => {
      const r = await c.query(`INSERT INTO app.proveedores (nombre, ruc, direccion, telefono, email, contacto, creado_por, creado_en)
        VALUES ($1, $2, $3, $4, $5, $6, $7, LOCALTIMESTAMP(3)) RETURNING id`, [e.nombre, e.ruc, e.direccion ?? null, e.telefono ?? null, e.email || null, e.contacto ?? null, req.usuario!.id]);
      await auditar(c, req, 'proveedor_creado', 'proveedores', r.rows[0].id, { nombre: e.nombre });
      return r.rows[0].id as number;
    });
    return reply.status(201).send({ id });
  });

  app.put('/api/proveedores/:id', { preHandler: requiere('compras.registrar') }, async (req, reply) => {
    const { id } = zParamId.parse(req.params);
    const e = zProveedor.parse(req.body);
    await enTransaccion(pool, async (c) => {
      const r = await c.query(`UPDATE app.proveedores SET nombre = $1, ruc = $2, direccion = $3, telefono = $4, email = $5, contacto = $6 WHERE id = $7`,
        [e.nombre, e.ruc, e.direccion ?? null, e.telefono ?? null, e.email || null, e.contacto ?? null, id]);
      if (!r.rowCount) throw noEncontrado('El proveedor');
      await auditar(c, req, 'proveedor_editado', 'proveedores', id);
    });
    return reply.status(204).send();
  });

  // ---------------------------------------------------------------- productos
  app.get('/api/productos', { preHandler: requiere('productos.ver') }, async (req) => {
    // Se aceptan si/no y true/false (la web y otras integraciones usan cualquiera de las dos formas).
    const siNo = (x: string) => (x === 'true' ? 'si' : x === 'false' ? 'no' : x);
    const f = zBusqueda.extend({ activos: z.enum(['si', 'no', 'todos', 'true', 'false']).default('si').transform(siNo),
      bajoMinimo: z.enum(['si', 'no', 'true', 'false']).default('no').transform(siNo),
      rubroId: z.coerce.number().int().positive().optional(), marcaId: z.coerce.number().int().positive().optional() }).parse(req.query);
    // El código de barras exacto va primero: así funciona el lector de barras + Enter.
    const r = await paginar<Record<string, unknown>>(pool, `SELECT q.*, (q."codigoBarras" = $2) AS _exacto FROM (${SELECT_PRODUCTO}
      WHERE ($1::text IS NULL OR lower(p.descripcion) LIKE $1 OR p.codigo_barras = $2 OR p.id::text = $2)
        AND ($3 = 'todos' OR p.activo = ($3 = 'si')) AND ($4 = 'no' OR p.stock_actual < COALESCE(p.stock_minimo, 0))
        AND ($5::int IS NULL OR p.rubro_id = $5) AND ($6::int IS NULL OR p.marca_id = $6)) q`,
      [like(f.q), f.q ?? null, f.activos, f.bajoMinimo, f.rubroId ?? null, f.marcaId ?? null], '_exacto DESC NULLS LAST, descripcion, id', f);
    return { ...r, filas: r.filas.map(({ _exacto, ...x }) => x) };
  });

  app.get('/api/productos/:id', { preHandler: requiere('productos.ver') }, async (req) => {
    const { id } = zParamId.parse(req.params);
    const p = (await pool.query(`${SELECT_PRODUCTO} WHERE p.id = $1`, [id])).rows[0];
    if (!p) throw noEncontrado('El producto');
    return p;
  });

  const paramsProducto = (e: ReturnType<typeof zProducto.parse>) => [e.codigoBarras || null, e.descripcion, e.precioVenta, e.precioCompra, e.precioVentaMinimo ?? null,
    e.impuestoId, e.marcaId ?? null, e.rubroId ?? null, e.stockMinimo ?? null, e.activo];

  app.post('/api/productos', { preHandler: requiere('productos.editar') }, async (req, reply) => {
    const e = zProducto.parse(req.body);
    const id = await enTransaccion(pool, async (c) => {
      const r = await c.query(`INSERT INTO app.productos (codigo_barras, descripcion, precio_venta, precio_compra, precio_venta_minimo, impuesto_id, marca_id, rubro_id,
          stock_minimo, activo, estado_legado, creado_por, creado_en) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, NULL, $11, LOCALTIMESTAMP(3)) RETURNING id`,
        [...paramsProducto(e), req.usuario!.id]);
      await auditar(c, req, 'producto_creado', 'productos', r.rows[0].id, { descripcion: e.descripcion, precioVenta: e.precioVenta });
      return r.rows[0].id as number;
    });
    return reply.status(201).send({ id });
  });

  app.put('/api/productos/:id', { preHandler: requiere('productos.editar') }, async (req, reply) => {
    const { id } = zParamId.parse(req.params);
    const e = zProducto.parse(req.body);
    await enTransaccion(pool, async (c) => {
      const antes = (await c.query('SELECT precio_venta, precio_compra, precio_venta_minimo FROM app.productos WHERE id = $1 FOR UPDATE', [id])).rows[0];
      if (!antes) throw noEncontrado('El producto');
      const cambiaPrecio = antes.precio_venta !== e.precioVenta || antes.precio_venta_minimo !== (e.precioVentaMinimo ?? null);
      if (cambiaPrecio && !req.usuario!.permisos.includes('productos.precios')) throw new ErrorApi(403, 'sin_permiso', 'Cambiar precios requiere el permiso de precios');
      await c.query(`UPDATE app.productos SET codigo_barras = $1, descripcion = $2, precio_venta = $3, precio_compra = $4, precio_venta_minimo = $5, impuesto_id = $6,
          marca_id = $7, rubro_id = $8, stock_minimo = $9, activo = $10 WHERE id = $11`, [...paramsProducto(e), id]);
      await auditar(c, req, 'producto_editado', 'productos', id, cambiaPrecio ? { precioAnterior: antes.precio_venta, precioNuevo: e.precioVenta } : {});
    });
    return reply.status(204).send();
  });

  app.get('/api/productos/:id/movimientos', { preHandler: requiere('productos.ver') }, async (req) => {
    const { id } = zParamId.parse(req.params);
    const f = zPaginacion.parse(req.query);
    return paginar(pool, `SELECT m.id, m.fecha, m.tipo, m.cantidad, m.documento_tipo AS "documentoTipo", m.documento_id AS "documentoId", u.usuario, m.observacion
      FROM app.movimientos_stock m LEFT JOIN app.usuarios u ON u.id = m.usuario_id WHERE m.producto_id = $1`, [id], 'fecha DESC, id DESC', f);
  });

  app.post('/api/productos/precios', { preHandler: requiere('productos.precios') }, async (req) => {
    const e = zCambioPrecios.parse(req.body);
    const factor = 1 + e.porcentaje / 100;
    const nuevo = (col: string) => `GREATEST(round(${col} * ${factor} / ${e.redondearA}) * ${e.redondearA}, 0)`;
    const sets = [e.aplicarA !== 'minimo' ? `precio_venta = ${nuevo('precio_venta')}` : null, e.aplicarA !== 'venta' ? `precio_venta_minimo = ${nuevo('precio_venta_minimo')}` : null].filter(Boolean).join(', ');
    return enTransaccion(pool, async (c) => {
      const r = await c.query(`UPDATE app.productos SET ${sets} WHERE activo AND ($1::int IS NULL OR rubro_id = $1) AND ($2::int IS NULL OR marca_id = $2)
        AND ($3::int[] IS NULL OR id = ANY($3))`, [e.rubroId ?? null, e.marcaId ?? null, e.productoIds?.length ? e.productoIds : null]);
      await auditar(c, req, 'precios_actualizados', 'productos', null, { ...e, actualizados: r.rowCount });
      return { actualizados: r.rowCount ?? 0 };
    });
  });
}
