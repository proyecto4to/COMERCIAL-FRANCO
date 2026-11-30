/**
 * Servidor de Franco Gestión: API + aplicación web en la red local.
 *   npm run api   (lee .env; con TLS_CERT y TLS_KEY sirve por HTTPS)
 */
import { construirApp } from './app.ts';
import { leerConfig } from './config.ts';
import { crearPool } from './db.ts';

const cfg = leerConfig();
const pool = crearPool(cfg.db);
const app = await construirApp(cfg, pool);

let cerrando = false;
async function cerrar(senal: string) {
  if (cerrando) return;
  cerrando = true;
  app.log.info({ senal }, 'cerrando el servidor');
  await app.close();
  await pool.end();
  process.exit(0);
}
process.on('SIGINT', () => void cerrar('SIGINT'));
process.on('SIGTERM', () => void cerrar('SIGTERM'));

try {
  await app.listen({ host: cfg.host, port: cfg.port });
  app.log.info({ web: Boolean(cfg.dirWeb), https: Boolean(cfg.tls) }, 'Franco Gestión en marcha');
} catch (e) {
  app.log.error(e);
  await pool.end();
  process.exit(1);
}
