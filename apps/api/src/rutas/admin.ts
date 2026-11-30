/** Administración: usuarios y roles, auditoría, empresa, timbrados, puntos de expedición y estado de la migración. */
import type { FastifyInstance } from 'fastify';
import { zEmpresa, zFiltroAuditoria, zPuntoExpedicion, zRestablecerClave, zTimbrado, zUsuarioEdicion, zUsuarioNuevo } from '@franco/contratos';
import { fechaLocal } from '@franco/dominio';
import { enTransaccion, paginar, type Cliente, type Pool } from '../db.ts';
import { ErrorApi, noEncontrado } from '../errores.ts';
import { auditar, hashClave, requiere, revocarSesionesDe } from '../seguridad.ts';
import { zParamId } from './maestros.ts';

async function asignarRoles(c: Cliente, usuarioId: number, roles: string[]) {
  const ids = (await c.query('SELECT id, codigo FROM app.roles WHERE codigo = ANY($1)', [roles])).rows;
  if (ids.length !== new Set(roles).size) throw new ErrorApi(422, 'roles', 'Algún rol no existe');
  // Única tabla de vínculos que la aplicación puede borrar (0006): el cambio queda en la auditoría.
  await c.query('DELETE FROM app.usuario_roles WHERE usuario_id = $1 AND NOT (rol_id = ANY($2))', [usuarioId, ids.map((r) => r.id)]);
  for (const r of ids) await c.query('INSERT INTO app.usuario_roles (usuario_id, rol_id) VALUES ($1, $2) ON CONFLICT DO NOTHING', [usuarioId, r.id]);
}

export async function rutasAdmin(app: FastifyInstance, { pool }: { pool: Pool }) {
  app.get('/api/admin/usuarios', { preHandler: requiere('admin.usuarios') }, async () => {
    return (await pool.query(`SELECT u.id, u.usuario, u.nombre, u.activo, u.debe_cambiar_clave AS "debeCambiarClave", u.bloqueado_hasta > now() AS bloqueado,
        array(SELECT r.codigo FROM app.usuario_roles ur JOIN app.roles r ON r.id = ur.rol_id WHERE ur.usuario_id = u.id ORDER BY 1) AS roles,
        (SELECT max(creada) FROM app.sesiones s WHERE s.usuario_id = u.id) AS "ultimoIngreso"
      FROM app.usuarios u ORDER BY u.activo DESC, u.nombre`)).rows;
  });

  app.post('/api/admin/usuarios', { preHandler: requiere('admin.usuarios') }, async (req, reply) => {
    const e = zUsuarioNuevo.parse(req.body);
    const hash = await hashClave(e.claveTemporal);
    const id = await enTransaccion(pool, async (c) => {
      const u = (await c.query(`INSERT INTO app.usuarios (usuario, nombre, password_hash, debe_cambiar_clave, activo, creado_en) VALUES ($1, $2, $3, true, true, LOCALTIMESTAMP(3)) RETURNING id`,
        [e.usuario, e.nombre, hash])).rows[0];
      await asignarRoles(c, u.id, e.roles);
      await auditar(c, req, 'usuario_creado', 'usuarios', u.id, { usuario: e.usuario, roles: e.roles });
      return u.id as number;
    });
    return reply.status(201).send({ id });
  });

  app.put('/api/admin/usuarios/:id', { preHandler: requiere('admin.usuarios') }, async (req, reply) => {
    const { id } = zParamId.parse(req.params);
    const e = zUsuarioEdicion.parse(req.body);
    if (id === req.usuario!.id && (!e.activo || !e.roles.includes('administrador'))) {
      throw new ErrorApi(409, 'autobloqueo', 'No puede desactivarse ni quitarse el rol de administrador a sí mismo');
    }
    await enTransaccion(pool, async (c) => {
      const r = await c.query('UPDATE app.usuarios SET nombre = $2, activo = $3, actualizado_en = now() WHERE id = $1', [id, e.nombre, e.activo]);
      if (!r.rowCount) throw noEncontrado('El usuario');
      await asignarRoles(c, id, e.roles);
      if (!e.activo) await revocarSesionesDe(c, id);
      await auditar(c, req, 'usuario_editado', 'usuarios', id, { roles: e.roles, activo: e.activo });
    });
    return reply.status(204).send();
  });

  app.post('/api/admin/usuarios/:id/restablecer-clave', { preHandler: requiere('admin.usuarios') }, async (req, reply) => {
    const { id } = zParamId.parse(req.params);
    const { claveTemporal } = zRestablecerClave.parse(req.body);
    const hash = await hashClave(claveTemporal);
    await enTransaccion(pool, async (c) => {
      const r = await c.query(`UPDATE app.usuarios SET password_hash = $2, debe_cambiar_clave = true, intentos_fallidos = 0, bloqueado_hasta = NULL, actualizado_en = now() WHERE id = $1`, [id, hash]);
      if (!r.rowCount) throw noEncontrado('El usuario');
      await revocarSesionesDe(c, id);
      await auditar(c, req, 'clave_restablecida', 'usuarios', id);
    });
    return reply.status(204).send();
  });

  app.get('/api/admin/roles', { preHandler: requiere('admin.usuarios') }, async () => {
    return (await pool.query(`SELECT r.id, r.codigo, r.nombre, r.descripcion, array(SELECT permiso FROM app.rol_permisos rp WHERE rp.rol_id = r.id ORDER BY 1) AS permisos
      FROM app.roles r ORDER BY r.id`)).rows;
  });

  app.get('/api/admin/auditoria', { preHandler: requiere('admin.auditoria') }, async (req) => {
    const f = zFiltroAuditoria.parse(req.query);
    return paginar(pool, `SELECT a.id, a.ocurrido_en AS "ocurridoEn", COALESCE(u.usuario, a.usuario_id::text) AS usuario, a.accion, a.entidad, a.entidad_id AS "entidadId", a.datos, a.ip
      FROM app.auditoria a LEFT JOIN app.usuarios u ON u.id = a.usuario_id
      WHERE ($1::date IS NULL OR a.ocurrido_en >= $1::date) AND ($2::date IS NULL OR a.ocurrido_en < $2::date + 1) AND ($3::text IS NULL OR a.entidad = $3)
        AND ($4::int IS NULL OR a.usuario_id = $4)`, [f.desde ?? null, f.hasta ?? null, f.entidad ?? null, f.usuarioId ?? null], '"ocurridoEn" DESC, id DESC', f);
  });

  app.get('/api/admin/empresa', { preHandler: requiere('admin.empresa') }, async () => {
    return (await pool.query(`SELECT razon_social AS "razonSocial", ruc, telefono, direccion, items_por_factura AS "itemsPorFactura", copias_factura AS "copiasFactura"
      FROM app.empresa WHERE id = 1`)).rows[0] ?? null;
  });

  app.put('/api/admin/empresa', { preHandler: requiere('admin.empresa') }, async (req, reply) => {
    const e = zEmpresa.parse(req.body);
    await enTransaccion(pool, async (c) => {
      await c.query(`INSERT INTO app.empresa (id, razon_social, ruc, telefono, direccion, items_por_factura, copias_factura) VALUES (1, $1, $2, $3, $4, $5, $6)
        ON CONFLICT (id) DO UPDATE SET razon_social = $1, ruc = $2, telefono = $3, direccion = $4, items_por_factura = $5, copias_factura = $6`,
        [e.razonSocial, e.ruc ?? null, e.telefono ?? null, e.direccion ?? null, e.itemsPorFactura, e.copiasFactura]);
      await auditar(c, req, 'empresa_editada', 'empresa', 1, { itemsPorFactura: e.itemsPorFactura, copiasFactura: e.copiasFactura });
    });
    return reply.status(204).send();
  });

  app.get('/api/admin/timbrados', { preHandler: requiere('admin.empresa') }, async () => {
    return (await pool.query(`SELECT id, numero, vigente_desde AS "vigenteDesde", valido_hasta::date::text AS "vigenteHasta", numero_desde AS "numeroDesde", numero_hasta AS "numeroHasta",
        (valido_hasta::date >= $1::date AND COALESCE(vigente_desde, '0001-01-01') <= $1::date) AS vigente FROM app.timbrados ORDER BY valido_hasta DESC NULLS LAST, id DESC`, [fechaLocal()])).rows;
  });

  app.post('/api/admin/timbrados', { preHandler: requiere('admin.empresa') }, async (req, reply) => {
    const e = zTimbrado.parse(req.body);
    const id = await enTransaccion(pool, async (c) => {
      const t = (await c.query(`INSERT INTO app.timbrados (numero, descripcion, vigente_desde, valido_hasta, numero_desde, numero_hasta, creado_por, creado_en)
        VALUES ($1, $1, $2, $3::date, $4, $5, $6, LOCALTIMESTAMP(3)) RETURNING id`, [e.numero, e.vigenteDesde, e.vigenteHasta, e.numeroDesde, e.numeroHasta, req.usuario!.id])).rows[0];
      await auditar(c, req, 'timbrado_creado', 'timbrados', t.id, { numero: e.numero, vigenteHasta: e.vigenteHasta });
      return t.id as number;
    });
    return reply.status(201).send({ id });
  });

  app.get('/api/admin/puntos-expedicion', { preHandler: requiere('admin.empresa') }, async () => {
    return (await pool.query(`SELECT pe.id, pe.establecimiento, pe.punto, pe.descripcion, pe.proximo_numero AS "proximoNumero", pe.timbrado_id AS "timbradoId", t.numero AS timbrado, pe.activo
      FROM app.puntos_expedicion pe LEFT JOIN app.timbrados t ON t.id = pe.timbrado_id ORDER BY pe.establecimiento, pe.punto`)).rows;
  });

  app.post('/api/admin/puntos-expedicion', { preHandler: requiere('admin.empresa') }, async (req, reply) => {
    const e = zPuntoExpedicion.parse(req.body);
    if (e.activo && !e.timbradoId) throw new ErrorApi(422, 'timbrado', 'Para activar el punto de expedición asigne un timbrado vigente');
    const id = await enTransaccion(pool, async (c) => {
      if (e.timbradoId) {
        const t = (await c.query(`SELECT valido_hasta::date >= $2::date AS vigente FROM app.timbrados WHERE id = $1`, [e.timbradoId, fechaLocal()])).rows[0];
        if (!t) throw new ErrorApi(422, 'timbrado', 'El timbrado no existe');
        if (e.activo && !t.vigente) throw new ErrorApi(422, 'timbrado', 'El timbrado está vencido');
      }
      const r = await c.query(`INSERT INTO app.puntos_expedicion (establecimiento, punto, descripcion, proximo_numero, timbrado_id, activo) VALUES ($1, $2, $3, $4, $5, $6) RETURNING id`,
        [e.establecimiento, e.punto, e.descripcion, e.proximoNumero, e.timbradoId ?? null, e.activo]);
      await auditar(c, req, 'punto_expedicion_creado', 'puntos_expedicion', r.rows[0].id, { ...e });
      return r.rows[0].id as number;
    });
    return reply.status(201).send({ id });
  });

  app.put('/api/admin/puntos-expedicion/:id', { preHandler: requiere('admin.empresa') }, async (req, reply) => {
    const { id } = zParamId.parse(req.params);
    const e = zPuntoExpedicion.parse(req.body);
    if (e.activo && !e.timbradoId) throw new ErrorApi(422, 'timbrado', 'Para activar el punto de expedición asigne un timbrado vigente');
    await enTransaccion(pool, async (c) => {
      if (e.timbradoId) {
        const t = (await c.query(`SELECT valido_hasta::date >= $2::date AS vigente FROM app.timbrados WHERE id = $1`, [e.timbradoId, fechaLocal()])).rows[0];
        if (!t) throw new ErrorApi(422, 'timbrado', 'El timbrado no existe');
        if (e.activo && !t.vigente) throw new ErrorApi(422, 'timbrado', 'El timbrado está vencido');
      }
      // Un punto que ya emitió facturas conserva sus códigos y no puede volver a numerar hacia atrás (revisión, hallazgo 4).
      const actual = (await c.query(`SELECT establecimiento, punto, (SELECT max(numero) FROM app.ventas v WHERE v.punto_expedicion_id = pe.id) AS ultimo
        FROM app.puntos_expedicion pe WHERE pe.id = $1 FOR UPDATE`, [id])).rows[0];
      if (!actual) throw noEncontrado('El punto de expedición');
      if (actual.ultimo !== null && (actual.establecimiento !== e.establecimiento || actual.punto !== e.punto)) {
        throw new ErrorApi(409, 'punto_con_facturas', 'El punto ya emitió facturas: sus códigos no se pueden cambiar. Cree un punto de expedición nuevo');
      }
      if (actual.ultimo !== null && e.proximoNumero <= Number(actual.ultimo)) {
        throw new ErrorApi(409, 'numero_usado', `El próximo número debe ser mayor que el último emitido (${actual.ultimo})`);
      }
      const r = await c.query(`UPDATE app.puntos_expedicion SET establecimiento = $2, punto = $3, descripcion = $4, proximo_numero = $5, timbrado_id = $6, activo = $7 WHERE id = $1`,
        [id, e.establecimiento, e.punto, e.descripcion, e.proximoNumero, e.timbradoId ?? null, e.activo]);
      if (!r.rowCount) throw noEncontrado('El punto de expedición');
      await auditar(c, req, 'punto_expedicion_editado', 'puntos_expedicion', id, { ...e });
    });
    return reply.status(204).send();
  });

  app.get('/api/admin/migracion', { preHandler: requiere('admin.auditoria') }, async () => {
    const reconciliacion = (await pool.query(`SELECT entidad_origen AS "entidadOrigen", entidad_destino AS "entidadDestino", filas_origen AS "filasOrigen", filas_cargadas AS "filasCargadas",
        filas_reconciliadas AS "filasReconciliadas", estado, diferencias, registrado FROM app.v_migracion_reconciliacion ORDER BY 1, 2`)).rows;
    const anomalias = (await pool.query(`SELECT tipo, entidad, casos, tratamiento FROM app.v_migracion_anomalias ORDER BY tipo, entidad`)).rows;
    return { reconciliacion, anomalias, resumen: { entidades: reconciliacion.length, exactas: reconciliacion.filter((r) => r.estado !== 'error').length } };
  });
}
