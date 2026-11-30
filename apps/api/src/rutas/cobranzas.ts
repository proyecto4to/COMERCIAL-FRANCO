/** Cuentas por cobrar, recibos (cobros) con imputación a cuotas e intereses, y anulación de recibos. */
import type { FastifyInstance } from 'fastify';
import { z } from 'zod';
import { zAnulacion, zBusqueda, zCobro, zPaginacion, type CuentaCliente } from '@franco/contratos';
import { fechaLocal, imputarPago, interesesCuota } from '@franco/dominio';
import { enTransaccion, paginar, siguienteNumero, type Pool } from '../db.ts';
import { ErrorApi, noEncontrado } from '../errores.ts';
import { auditar, requiere } from '../seguridad.ts';
import { zParamId } from './maestros.ts';
import { turnoAbierto } from './ventas.ts';

export async function rutasCobranzas(app: FastifyInstance, { pool }: { pool: Pool }) {
  app.get('/api/cobranzas/deudores', { preHandler: requiere('cobranzas.ver') }, async (req) => {
    const f = zBusqueda.parse(req.query);
    return paginar(pool, `SELECT c.id, c.nombre, c.ruc, c.telefono, sum(s.saldo) AS saldo, count(*)::int AS "ventasPendientes", min(s.fecha) AS "masAntigua",
        (SELECT count(*)::int FROM app.cuotas cu JOIN app.ventas v ON v.id = cu.venta_id WHERE v.cliente_id = c.id AND v.estado = 'pendiente' AND cu.estado = 'pendiente'
           AND cu.vencimiento < LOCALTIMESTAMP::date) AS "cuotasVencidas"
      FROM app.v_saldos_venta s JOIN app.clientes c ON c.id = s.cliente_id
      WHERE $1::text IS NULL OR lower(c.nombre) LIKE '%' || lower($1) || '%' OR c.ruc LIKE $1 || '%'
      GROUP BY c.id HAVING sum(s.saldo) > 0`, [f.q ?? null], 'saldo DESC, id', f);
  });

  app.get('/api/clientes/:id/cuenta', { preHandler: requiere('cobranzas.ver', 'clientes.ver') }, async (req): Promise<CuentaCliente> => {
    const { id } = zParamId.parse(req.params);
    const hoy = fechaLocal();
    const ventasPendientes = (await pool.query(`SELECT s.venta_id AS id, v.numero, v.fecha, s.total, s.cobrado, s.saldo
      FROM app.v_saldos_venta s JOIN app.ventas v ON v.id = s.venta_id WHERE s.cliente_id = $1 ORDER BY v.fecha, v.id`, [id])).rows;
    const cuotas = (await pool.query(`SELECT cu.id, cu.venta_id AS "ventaId", v.numero AS "ventaNumero", cu.numero, cu.vencimiento::date::text AS vencimiento, cu.monto, cu.saldo
      FROM app.cuotas cu JOIN app.ventas v ON v.id = cu.venta_id WHERE v.cliente_id = $1 AND v.estado = 'pendiente' AND cu.estado = 'pendiente' AND cu.saldo > 0
      ORDER BY cu.vencimiento, cu.id`, [id])).rows.map((c) => {
      const i = interesesCuota({ monto: c.monto, vencimiento: c.vencimiento }, hoy);
      return { ...c, diasAtraso: i.diasAtraso, moratorio: i.moratorio, punitorio: i.punitorio };
    });
    return { ventasPendientes, cuotas, saldoTotal: ventasPendientes.reduce((a, v) => a + Number(v.saldo), 0) };
  });

  app.get('/api/cobros', { preHandler: requiere('cobranzas.ver') }, async (req) => {
    const f = zPaginacion.extend({ desde: z.iso.date().optional(), hasta: z.iso.date().optional(), clienteId: z.coerce.number().int().nonnegative().optional() }).parse(req.query);
    return paginar(pool, `SELECT co.id, co.numero_recibo AS "numeroRecibo", co.fecha, COALESCE(c.nombre, '(cliente ' || co.cliente_id || ')') AS cliente,
        co.monto_efectivo AS importe, co.anulado, co.descripcion
      FROM app.cobros co LEFT JOIN app.clientes c ON c.id = co.cliente_id
      WHERE ($1::date IS NULL OR co.fecha >= $1::date) AND ($2::date IS NULL OR co.fecha < $2::date + 1) AND ($3::int IS NULL OR co.cliente_id = $3)`,
      [f.desde ?? null, f.hasta ?? null, f.clienteId ?? null], 'fecha DESC, id DESC', f);
  });

  app.get('/api/cobros/:id', { preHandler: requiere('cobranzas.ver') }, async (req) => {
    const { id } = zParamId.parse(req.params);
    const co = (await pool.query(`SELECT co.id, co.numero_recibo AS "numeroRecibo", co.fecha, co.cliente_id AS "clienteId", COALESCE(c.nombre, '(cliente ' || co.cliente_id || ')') AS cliente,
        c.ruc, co.monto_efectivo AS importe, co.anulado, co.descripcion, u.nombre AS cajero,
        (SELECT json_build_object('razonSocial', e.razon_social, 'ruc', e.ruc, 'direccion', e.direccion, 'telefono', e.telefono) FROM app.empresa e WHERE e.id = 1) AS empresa
      FROM app.cobros co LEFT JOIN app.clientes c ON c.id = co.cliente_id LEFT JOIN app.usuarios u ON u.id = co.creado_por WHERE co.id = $1`, [id])).rows[0];
    if (!co) throw noEncontrado('El recibo');
    co.aplicaciones = (await pool.query(`SELECT a.id, a.venta_id AS "ventaId", v.numero AS "ventaNumero", a.cuota_id AS "cuotaId", cu.numero AS "cuotaNumero", a.importe,
        a.interes_moratorio AS "interesMoratorio", a.interes_punitorio AS "interesPunitorio"
      FROM app.cobro_aplicaciones a LEFT JOIN app.ventas v ON v.id = a.venta_id LEFT JOIN app.cuotas cu ON cu.id = a.cuota_id WHERE a.cobro_id = $1 ORDER BY a.id`, [id])).rows;
    return co;
  });

  app.post('/api/cobros', { preHandler: requiere('cobranzas.cobrar') }, async (req, reply) => {
    const e = zCobro.parse(req.body);
    const r = await enTransaccion(pool, async (c) => {
      const turno = await turnoAbierto(c, req.usuario!.id);
      const numero = await siguienteNumero(c, 'recibo', 'SELECT COALESCE(max(numero_recibo), 0) FROM app.cobros');
      const total = e.aplicaciones.reduce((a, x) => a + x.importe + x.interesMoratorio + x.interesPunitorio, 0);
      const cobro = (await c.query(`INSERT INTO app.cobros (numero_recibo, cliente_id, fecha, monto_efectivo, monto_credito, monto_acreditar, monto_debitar, anulado, impreso,
          descripcion, turno_caja_id, creado_por, creado_en) VALUES ($1, $2, LOCALTIMESTAMP(3), $3, 0, 0, 0, false, false, $4, $5, $6, LOCALTIMESTAMP(3)) RETURNING id`,
        [numero, e.clienteId, total, e.descripcion ?? null, turno, req.usuario!.id])).rows[0];
      for (const a of e.aplicaciones) {
        const v = (await c.query('SELECT id, cliente_id, estado FROM app.ventas WHERE id = $1 FOR UPDATE', [a.ventaId])).rows[0];
        if (!v || v.cliente_id !== e.clienteId) throw new ErrorApi(422, 'venta', `La venta ${a.ventaId} no es de este cliente`);
        if (v.estado !== 'pendiente') throw new ErrorApi(409, 'venta_no_pendiente', `La venta ${a.ventaId} no tiene saldo pendiente`);
        const saldo = Number((await c.query('SELECT saldo FROM app.v_saldos_venta WHERE venta_id = $1', [a.ventaId])).rows[0]?.saldo ?? 0);
        if (a.importe > saldo) throw new ErrorApi(422, 'importe', `El importe supera el saldo de la venta ${a.ventaId} (${saldo})`);
        // Imputación: a la cuota indicada o, si no se indica, a las cuotas pendientes de la más antigua a la más nueva.
        const cuotas = (await c.query(`SELECT id, saldo, vencimiento::date::text AS vencimiento FROM app.cuotas WHERE venta_id = $1 AND estado = 'pendiente' AND saldo > 0
          AND ($2::int IS NULL OR id = $2) ORDER BY vencimiento, id FOR UPDATE`, [a.ventaId, a.cuotaId ?? null])).rows.map((x) => ({ ...x, saldo: Number(x.saldo) }));
        if (a.cuotaId && !cuotas.length) throw new ErrorApi(422, 'cuota', 'La cuota no existe o ya está pagada');
        const { imputaciones, sobrante } = cuotas.length ? imputarPago(cuotas, a.importe) : { imputaciones: [], sobrante: a.importe };
        if (a.cuotaId && sobrante > 0) throw new ErrorApi(422, 'importe', 'El importe supera el saldo de la cuota');
        const filas = [...imputaciones.map((i) => ({ cuota: i.id as number | null, importe: i.importe })), ...(sobrante > 0 ? [{ cuota: null, importe: sobrante }] : [])];
        for (const [n, f] of filas.entries()) {
          await c.query(`INSERT INTO app.cobro_aplicaciones (cobro_id, venta_id, cuota_id, importe, interes_moratorio, interes_punitorio, creado_por, creado_en)
            VALUES ($1, $2, $3, $4, $5, $6, $7, LOCALTIMESTAMP(3))`, [cobro.id, a.ventaId, f.cuota, f.importe, n === 0 ? a.interesMoratorio : 0, n === 0 ? a.interesPunitorio : 0, req.usuario!.id]);
          if (f.cuota) await c.query(`UPDATE app.cuotas SET saldo = saldo - $2, pago_parcial = pago_parcial + $2, estado = CASE WHEN saldo - $2 <= 0 THEN 'pagada' ELSE 'pendiente' END WHERE id = $1`, [f.cuota, f.importe]);
        }
        const restante = Number((await c.query('SELECT saldo FROM app.v_saldos_venta WHERE venta_id = $1', [a.ventaId])).rows[0]?.saldo ?? 0);
        if (restante <= 0) await c.query(`UPDATE app.ventas SET estado = 'cobrada', fecha_cancelacion = LOCALTIMESTAMP(3) WHERE id = $1`, [a.ventaId]);
      }
      await auditar(c, req, 'cobro_creado', 'cobros', cobro.id, { numero, total, ventas: e.aplicaciones.map((a) => a.ventaId) });
      return { id: cobro.id as number, numeroRecibo: numero, total };
    });
    return reply.status(201).send(r);
  });

  app.post('/api/cobros/:id/anular', { preHandler: requiere('ventas.anular') }, async (req, reply) => {
    const { id } = zParamId.parse(req.params);
    const { motivo } = zAnulacion.parse(req.body);
    await enTransaccion(pool, async (c) => {
      const co = (await c.query(`SELECT co.id, co.anulado, t.estado AS turno FROM app.cobros co LEFT JOIN app.turnos_caja t ON t.id = co.turno_caja_id
        WHERE co.id = $1 FOR UPDATE OF co`, [id])).rows[0];
      if (!co) throw noEncontrado('El recibo');
      if (co.anulado) throw new ErrorApi(409, 'ya_anulado', 'El recibo ya está anulado');
      if (co.turno !== 'abierto') {
        throw new ErrorApi(409, 'periodo_cerrado', 'El recibo pertenece a un turno de caja ya cerrado (o al sistema anterior) y no se puede anular. Registre la devolución como egreso del turno actual');
      }
      await c.query('UPDATE app.cobros SET anulado = true WHERE id = $1', [id]);
      const aps = (await c.query('SELECT venta_id, cuota_id, importe FROM app.cobro_aplicaciones WHERE cobro_id = $1', [id])).rows;
      for (const a of aps) {
        if (a.cuota_id) await c.query(`UPDATE app.cuotas SET saldo = saldo + $2, pago_parcial = GREATEST(pago_parcial - $2, 0), estado = 'pendiente' WHERE id = $1`, [a.cuota_id, a.importe]);
      }
      for (const ventaId of new Set(aps.map((a) => a.venta_id))) {
        await c.query(`UPDATE app.ventas SET estado = 'pendiente', fecha_cancelacion = NULL WHERE id = $1 AND estado = 'cobrada' AND condicion = 'credito'`, [ventaId]);
      }
      await auditar(c, req, 'cobro_anulado', 'cobros', id, { motivo });
    });
    return reply.status(204).send();
  });
}
