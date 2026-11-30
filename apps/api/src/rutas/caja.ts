/** Caja: turno (arqueo) del usuario, cierre con conteo por denominaciones, egresos e historial de turnos. */
import type { FastifyInstance } from 'fastify';
import { z } from 'zod';
import { zAnulacion, zAperturaTurno, zCierreTurno, zEgreso, zPaginacion, type Turno } from '@franco/contratos';
import { diferenciaCierre, resumirTurno, totalConteo, type Conteo, type ResumenTurno } from '@franco/dominio';
import { enTransaccion, paginar, siguienteNumero, type Consultable, type Pool } from '../db.ts';
import { ErrorApi, noEncontrado } from '../errores.ts';
import { auditar, requiere, tienePermiso } from '../seguridad.ts';
import { zParamId } from './maestros.ts';
import { turnoAbierto } from './ventas.ts';

export async function resumenDeTurno(db: Consultable, turnoId: number): Promise<ResumenTurno> {
  // Un turno cerrado se informa con la copia guardada al cerrarlo: no cambia después (revisión, hallazgo 2).
  const copia = (await db.query(`SELECT resumen_cierre FROM app.turnos_caja WHERE id = $1 AND estado = 'cerrado'`, [turnoId])).rows[0]?.resumen_cierre;
  if (copia) return copia as ResumenTurno;
  const r = (await db.query(`SELECT t.monto_apertura AS apertura,
      (SELECT COALESCE(sum(total), 0) FROM app.ventas WHERE turno_caja_id = t.id AND condicion = 'contado' AND estado <> 'anulada') AS "ventasContado",
      (SELECT COALESCE(sum(monto_efectivo), 0) FROM app.cobros WHERE turno_caja_id = t.id AND NOT anulado) AS "cobrosEfectivo",
      (SELECT COALESCE(sum(COALESCE(monto_exento, 0) + COALESCE(monto_gravado5, 0) + COALESCE(monto_gravado10, 0)), 0) FROM app.egresos WHERE turno_caja_id = t.id AND NOT anulado) AS egresos,
      (SELECT COALESCE(sum(monto_efectivo), 0) FROM app.pagos_proveedor WHERE turno_caja_id = t.id) AS "pagosProveedorEfectivo"
    FROM app.turnos_caja t WHERE t.id = $1`, [turnoId])).rows[0];
  return resumirTurno(r);
}

const SELECT_TURNO = `SELECT t.id, t.numero, t.apertura, t.cierre, COALESCE(u.nombre, 'usuario ' || t.usuario_id) AS usuario, t.monto_apertura AS "montoApertura", t.estado,
    t.monto_declarado AS "montoDeclarado", t.diferencia FROM app.turnos_caja t LEFT JOIN app.usuarios u ON u.id = t.usuario_id`;

export async function rutasCaja(app: FastifyInstance, { pool }: { pool: Pool }) {
  app.get('/api/caja/turno', { preHandler: requiere('caja.operar') }, async (req): Promise<{ turno: Turno | null }> => {
    const t = (await pool.query(`${SELECT_TURNO} WHERE t.usuario_id = $1 AND t.estado = 'abierto'`, [req.usuario!.id])).rows[0];
    return { turno: t ? { ...t, resumen: await resumenDeTurno(pool, t.id) } : null };
  });

  app.post('/api/caja/turno/abrir', { preHandler: requiere('caja.operar') }, async (req, reply) => {
    const { montoApertura } = zAperturaTurno.parse(req.body);
    const r = await enTransaccion(pool, async (c) => {
      const ya = (await c.query(`SELECT 1 FROM app.turnos_caja WHERE usuario_id = $1 AND estado = 'abierto'`, [req.usuario!.id])).rowCount;
      if (ya) throw new ErrorApi(409, 'turno_abierto', 'Ya tiene un turno abierto: ciérrelo antes de abrir otro');
      const numero = await siguienteNumero(c, 'turno', 'SELECT COALESCE(max(numero), 0) FROM app.turnos_caja');
      const t = (await c.query(`INSERT INTO app.turnos_caja (numero, apertura, usuario_id, monto_apertura, estado, creado_por, creado_en)
        VALUES ($1, LOCALTIMESTAMP(3), $2, $3, 'abierto', $2, LOCALTIMESTAMP(3)) RETURNING id`, [numero, req.usuario!.id, montoApertura])).rows[0];
      await auditar(c, req, 'turno_abierto', 'turnos_caja', t.id, { numero, montoApertura });
      return { id: t.id as number, numero };
    });
    return reply.status(201).send(r);
  });

  app.post('/api/caja/turno/cerrar', { preHandler: requiere('caja.operar') }, async (req) => {
    const e = zCierreTurno.parse(req.body);
    const conteo = Object.fromEntries(Object.entries(e.conteo).map(([k, v]) => [Number(k), v])) as Conteo;
    const declarado = totalConteo(conteo);
    return enTransaccion(pool, async (c) => {
      // Bloqueo exclusivo y estado comprobado después de obtenerlo: un doble cierre responde 409 (revisión, hallazgo 3).
      const t = (await c.query(`SELECT id FROM app.turnos_caja WHERE usuario_id = $1 AND estado = 'abierto' FOR UPDATE`, [req.usuario!.id])).rows[0];
      if (!t) throw new ErrorApi(409, 'turno_cerrado', 'No hay un turno abierto para cerrar');
      const id = t.id as number;
      const resumen = await resumenDeTurno(c, id);
      const diferencia = diferenciaCierre(resumen.esperadoEnCaja, declarado);
      await c.query(`UPDATE app.turnos_caja SET cierre = LOCALTIMESTAMP(3), estado = 'cerrado', monto_declarado = $2, conteo = $3, diferencia = $4,
          observaciones = COALESCE($5, observaciones), resumen_cierre = $6 WHERE id = $1 AND estado = 'abierto'`,
        [id, declarado, JSON.stringify(conteo), diferencia, e.observaciones ?? null, JSON.stringify(resumen)]);
      await auditar(c, req, 'turno_cerrado', 'turnos_caja', id, { declarado, esperado: resumen.esperadoEnCaja, diferencia });
      return { id, resumen, declarado, diferencia };
    });
  });

  app.get('/api/caja/turnos', { preHandler: requiere('caja.operar', 'caja.supervisar') }, async (req) => {
    const f = zPaginacion.extend({ desde: z.iso.date().optional(), hasta: z.iso.date().optional(), estado: z.enum(['abierto', 'cerrado']).optional() }).parse(req.query);
    // Sin permiso de supervisión, cada usuario ve solo sus turnos.
    const soloPropios = tienePermiso(req, 'caja.supervisar') ? null : req.usuario!.id;
    const r = await paginar<Record<string, unknown> & { id: number }>(pool, `${SELECT_TURNO}
      WHERE ($1::date IS NULL OR t.apertura >= $1::date) AND ($2::date IS NULL OR t.apertura < $2::date + 1) AND ($3::int IS NULL OR t.usuario_id = $3)
        AND ($4::text IS NULL OR t.estado = $4)`,
      [f.desde ?? null, f.hasta ?? null, soloPropios, f.estado ?? null], 'apertura DESC, id DESC', f);
    const filas = await Promise.all(r.filas.map(async (t) => ({ ...t, ...(await resumenDeTurno(pool, t.id)) })));
    return { ...r, filas };
  });

  // Cierre administrativo: un supervisor cierra el turno de otro usuario sin conteo (p. ej. los 3 turnos que quedaron
  // abiertos en el sistema anterior, o un cajero que se retiró sin cerrar). Queda en la auditoría con el motivo.
  app.post('/api/caja/turnos/:id/cerrar', { preHandler: requiere('caja.supervisar') }, async (req) => {
    const { id } = zParamId.parse(req.params);
    const { motivo } = zAnulacion.parse(req.body);
    return enTransaccion(pool, async (c) => {
      const t = (await c.query('SELECT id, estado, usuario_id FROM app.turnos_caja WHERE id = $1 FOR UPDATE', [id])).rows[0];
      if (!t) throw noEncontrado('El turno');
      if (t.estado !== 'abierto') throw new ErrorApi(409, 'turno_cerrado', 'El turno ya está cerrado');
      const resumen = await resumenDeTurno(c, id);
      await c.query(`UPDATE app.turnos_caja SET cierre = LOCALTIMESTAMP(3), estado = 'cerrado', observaciones = concat_ws(' · ', observaciones, $2::text), resumen_cierre = $3
        WHERE id = $1 AND estado = 'abierto'`, [id, `Cierre administrativo (${req.usuario!.usuario}): ${motivo}`, JSON.stringify(resumen)]);
      await auditar(c, req, 'turno_cerrado_administrativo', 'turnos_caja', id, { motivo, usuarioDelTurno: t.usuario_id, esperadoEnCaja: resumen.esperadoEnCaja });
      return { id, resumen };
    });
  });

  app.get('/api/caja/egresos', { preHandler: requiere('caja.operar', 'caja.supervisar') }, async (req) => {
    const f = zPaginacion.extend({ desde: z.iso.date().optional(), hasta: z.iso.date().optional() }).parse(req.query);
    return paginar(pool, `SELECT e.id, e.fecha, e.numero_comprobante AS "numeroComprobante", b.nombre AS beneficiario, t.nombre AS tipo,
        COALESCE(e.monto_exento, 0) + COALESCE(e.monto_gravado5, 0) + COALESCE(e.monto_gravado10, 0) AS total, e.anulado, e.observaciones
      FROM app.egresos e LEFT JOIN app.beneficiarios_egreso b ON b.id = e.beneficiario_id LEFT JOIN app.tipos_egreso t ON t.id = e.tipo_egreso_id
      WHERE ($1::date IS NULL OR e.fecha >= $1::date) AND ($2::date IS NULL OR e.fecha < $2::date + 1) AND ($3::int IS NULL OR e.creado_por = $3)`,
      // Sin permiso de supervisión, cada cajero ve solo los egresos que registró (revisión, hallazgo 13).
      [f.desde ?? null, f.hasta ?? null, tienePermiso(req, 'caja.supervisar') ? null : req.usuario!.id], 'fecha DESC, id DESC', f);
  });

  app.post('/api/caja/egresos', { preHandler: requiere('caja.operar') }, async (req, reply) => {
    const e = zEgreso.parse(req.body);
    const r = await enTransaccion(pool, async (c) => {
      const turno = await turnoAbierto(c, req.usuario!.id);
      const eg = (await c.query(`INSERT INTO app.egresos (numero_comprobante, fecha, beneficiario_id, tipo_egreso_id, monto_exento, monto_gravado5, monto_gravado10, observaciones,
          anulado, turno_caja_id, creado_por, creado_en) VALUES ($1, LOCALTIMESTAMP(3), $2, $3, $4, $5, $6, $7, false, $8, $9, LOCALTIMESTAMP(3)) RETURNING id`,
        [e.numeroComprobante ?? null, e.beneficiarioId, e.tipoEgresoId, e.montoExento, e.montoGravado5, e.montoGravado10, e.observaciones ?? null, turno, req.usuario!.id])).rows[0];
      const total = e.montoExento + e.montoGravado5 + e.montoGravado10;
      await auditar(c, req, 'egreso_creado', 'egresos', eg.id, { total, tipoEgresoId: e.tipoEgresoId });
      return { id: eg.id as number, total };
    });
    return reply.status(201).send(r);
  });
}
