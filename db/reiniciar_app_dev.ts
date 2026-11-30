/**
 * SOLO DESARROLLO: borra el esquema app (capa B) y lo deja listo para volver a aplicar las migraciones 0002+.
 * No toca el esquema origen (capa A) ni el control de migración, salvo los registros de versión de app.
 * Se niega a actuar si la base tiene actividad real (sesiones o auditoría propia de la aplicación).
 *   node --env-file=.env db/reiniciar_app_dev.ts --confirmar
 */
import pg from 'pg';

if (!process.argv.includes('--confirmar')) {
  console.error('Uso: node --env-file=.env db/reiniciar_app_dev.ts --confirmar   (borra el esquema app)');
  process.exit(2);
}
const cliente = new pg.Client({
  host: process.env.PGHOST, port: Number(process.env.PGPORT), database: process.env.PGDATABASE,
  user: process.env.OWNER_DB_USER, password: process.env.OWNER_DB_PASSWORD,
});
await cliente.connect();
try {
  const existe = (await cliente.query(`SELECT to_regclass('app.sesiones') AS s, to_regclass('app.auditoria') AS a`)).rows[0];
  if (existe.s) {
    const s = (await cliente.query('SELECT count(*)::int AS n FROM app.sesiones')).rows[0].n;
    const a = existe.a ? (await cliente.query(`SELECT count(*)::int AS n FROM app.auditoria WHERE accion <> 'borrado_legado'`)).rows[0].n : 0;
    if (s > 0 || a > 0) throw new Error(`La base tiene actividad real (${s} sesiones, ${a} eventos de auditoría). No se reinicia.`);
  }
  await cliente.query('BEGIN');
  await cliente.query('DROP SCHEMA IF EXISTS app CASCADE');
  await cliente.query('CREATE SCHEMA app AUTHORIZATION franco_owner');
  await cliente.query('REVOKE ALL ON SCHEMA app FROM PUBLIC');
  await cliente.query('GRANT USAGE ON SCHEMA app TO franco_app');
  await cliente.query('ALTER DEFAULT PRIVILEGES FOR ROLE franco_owner IN SCHEMA app GRANT SELECT, INSERT, UPDATE ON TABLES TO franco_app');
  await cliente.query('ALTER DEFAULT PRIVILEGES FOR ROLE franco_owner IN SCHEMA app GRANT USAGE, SELECT ON SEQUENCES TO franco_app');
  await cliente.query('ALTER DEFAULT PRIVILEGES FOR ROLE franco_owner IN SCHEMA app GRANT EXECUTE ON FUNCTIONS TO franco_app');
  await cliente.query(`DELETE FROM migracion.esquema_versiones WHERE archivo >= '0002'`);
  await cliente.query(`DELETE FROM migracion.puntos_control WHERE etapa IN ('capa-b', 'reconciliar')`);
  await cliente.query('COMMIT');
  console.log('Esquema app reiniciado. Ejecute: npm run db:migrar');
} catch (e) {
  await cliente.query('ROLLBACK').catch(() => {});
  console.error((e as Error).message);
  process.exitCode = 1;
} finally {
  await cliente.end();
}
