/**
 * Administración desde la consola del servidor (para el primer acceso o si nadie recuerda su clave).
 *   node --env-file=.env apps/api/src/cli-admin.ts restablecer <usuario>
 *   node --env-file=.env apps/api/src/cli-admin.ts crear <usuario> "<nombre>" <rol>
 *   node --env-file=.env apps/api/src/cli-admin.ts listar
 * La clave temporal se muestra UNA sola vez en pantalla y no se guarda en ningún archivo ni registro.
 */
import { leerConfig } from './config.ts';
import { crearPool, enTransaccion } from './db.ts';
import { claveTemporal, hashClave } from './seguridad.ts';

const [cmd, usuario, nombre, rol] = process.argv.slice(2);
const pool = crearPool(leerConfig().db);
const registrar = (c: { query: typeof pool.query }, accion: string, id: number) =>
  c.query(`INSERT INTO app.auditoria (usuario_id, accion, entidad, entidad_id, datos) VALUES (NULL, $1, 'usuarios', $2, '{"origen": "consola del servidor"}')`, [accion, String(id)]);

try {
  if (cmd === 'listar') {
    const r = await pool.query(`SELECT u.usuario, u.activo, u.debe_cambiar_clave, array_to_string(array(SELECT r.codigo FROM app.usuario_roles ur JOIN app.roles r ON r.id = ur.rol_id
      WHERE ur.usuario_id = u.id), ', ') AS roles FROM app.usuarios u ORDER BY u.usuario`);
    console.table(r.rows);
  } else if (cmd === 'restablecer' && usuario) {
    const clave = claveTemporal();
    const hash = await hashClave(clave);
    const r = await enTransaccion(pool, async (c) => {
      const u = (await c.query(`UPDATE app.usuarios SET password_hash = $2, debe_cambiar_clave = true, intentos_fallidos = 0, bloqueado_hasta = NULL
        WHERE usuario = $1 RETURNING id, activo`, [usuario, hash])).rows[0];
      if (!u) return null;
      await c.query('UPDATE app.sesiones SET revocada = true WHERE usuario_id = $1', [u.id]);
      await registrar(c, 'clave_restablecida', u.id);
      return u as { id: number; activo: boolean };
    });
    if (!r) { console.error(`No existe el usuario «${usuario}». Use: listar`); process.exitCode = 1; }
    else console.log(`Clave temporal de «${usuario}» (cámbiela al ingresar): ${clave}${r.activo ? '' : '\nLa cuenta sigue INACTIVA: para habilitarla use «reactivar».'}`);
  } else if (cmd === 'reactivar' && usuario) {
    const id = await enTransaccion(pool, async (c) => {
      const u = (await c.query('UPDATE app.usuarios SET activo = true WHERE usuario = $1 AND NOT activo RETURNING id', [usuario])).rows[0];
      if (u) await registrar(c, 'usuario_reactivado', u.id);
      return u?.id as number | undefined;
    });
    console.log(id ? `Usuario «${usuario}» reactivado.` : `«${usuario}» no existe o ya estaba activo.`);
  } else if (cmd === 'crear' && usuario && nombre && rol) {
    const clave = claveTemporal();
    const hash = await hashClave(clave);
    await enTransaccion(pool, async (c) => {
      const u = (await c.query(`INSERT INTO app.usuarios (usuario, nombre, password_hash, debe_cambiar_clave, activo, creado_en) VALUES ($1, $2, $3, true, true, LOCALTIMESTAMP(3)) RETURNING id`,
        [usuario, nombre, hash])).rows[0];
      const ro = (await c.query('SELECT id FROM app.roles WHERE codigo = $1', [rol])).rows[0];
      if (!ro) throw new Error(`No existe el rol «${rol}» (administrador, cajero, consulta)`);
      await c.query('INSERT INTO app.usuario_roles (usuario_id, rol_id) VALUES ($1, $2)', [u.id, ro.id]);
      await registrar(c, 'usuario_creado', u.id);
    });
    console.log(`Usuario «${usuario}» creado. Clave temporal (cámbiela al ingresar): ${clave}`);
  } else {
    console.log('Uso: cli-admin.ts listar | restablecer <usuario> | reactivar <usuario> | crear <usuario> "<nombre>" <rol>');
    process.exitCode = 2;
  }
} catch (e) {
  console.error((e as Error).message);
  process.exitCode = 1;
} finally {
  await pool.end();
}
