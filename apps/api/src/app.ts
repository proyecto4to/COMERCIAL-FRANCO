/** Construcción de la aplicación Fastify (se usa en el servidor y en las pruebas con app.inject). */
import { timingSafeEqual } from 'node:crypto';
import Fastify, { type FastifyInstance } from 'fastify';
import cookie from '@fastify/cookie';
import helmet from '@fastify/helmet';
import rateLimit from '@fastify/rate-limit';
import fastifyStatic from '@fastify/static';
import type { Config } from './config.ts';
import type { Pool } from './db.ts';
import { manejarError } from './errores.ts';
import { registrarSeguridad } from './seguridad.ts';
import { rutasAdmin } from './rutas/admin.ts';
import { rutasAuth } from './rutas/auth.ts';
import { rutasCaja } from './rutas/caja.ts';
import { rutasCatalogos } from './rutas/catalogos.ts';
import { rutasCobranzas } from './rutas/cobranzas.ts';
import { rutasCompras } from './rutas/compras.ts';
import { rutasInformes } from './rutas/informes.ts';
import { rutasMaestros } from './rutas/maestros.ts';
import { rutasVentas } from './rutas/ventas.ts';

export const VERSION = '1.0.0';

export async function construirApp(cfg: Config, pool: Pool): Promise<FastifyInstance> {
  const app = Fastify({
    logger: cfg.registro ? { level: 'info', redact: ['req.headers.cookie', 'req.headers.authorization', 'res.headers["set-cookie"]'] } : false,
    bodyLimit: 1_048_576,
    trustProxy: false,
    https: cfg.tls ?? undefined,
  } as never) as unknown as FastifyInstance;

  app.setErrorHandler(manejarError);
  // Barrera opcional para demos publicadas: sin la clave correcta no se entrega ni la página ni la API.
  if (cfg.accesoBasico) {
    const esperado = Buffer.from(`Basic ${Buffer.from(cfg.accesoBasico).toString('base64')}`);
    app.addHook('onRequest', async (req, reply) => {
      const dado = Buffer.from(req.headers.authorization ?? '');
      if (dado.length !== esperado.length || !timingSafeEqual(dado, esperado)) {
        return reply.status(401).header('WWW-Authenticate', 'Basic realm="Franco Gestion (demo)", charset="UTF-8"').send('Acceso restringido');
      }
    });
  }
  await app.register(helmet, {
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"], scriptSrc: ["'self'"], styleSrc: ["'self'", "'unsafe-inline'"], imgSrc: ["'self'", 'data:'], fontSrc: ["'self'"],
        connectSrc: ["'self'"], objectSrc: ["'none'"], baseUri: ["'self'"], formAction: ["'self'"], frameAncestors: ["'none'"],
        upgradeInsecureRequests: cfg.tls ? [] : null,
      },
    },
    strictTransportSecurity: cfg.tls ? { maxAge: 15_552_000 } : false,
    crossOriginEmbedderPolicy: false,
  });
  await app.register(rateLimit, { global: true, max: 600, timeWindow: '1 minute' });
  await app.register(cookie);
  registrarSeguridad(app, pool);

  app.get('/api/salud', async () => {
    await pool.query('SELECT 1');
    return { ok: true, version: VERSION, base: 'ok', hora: new Date().toISOString() };
  });
  const opciones = { pool, cookieSegura: cfg.cookieSegura };
  for (const rutas of [rutasAuth, rutasCatalogos, rutasMaestros, rutasVentas, rutasCobranzas, rutasCaja, rutasCompras, rutasInformes, rutasAdmin]) {
    await app.register(rutas, opciones);
  }

  // La API responde 404 en JSON; cualquier otra ruta GET sirve la aplicación web (navegación del lado del cliente).
  if (cfg.dirWeb) await app.register(fastifyStatic, { root: cfg.dirWeb, wildcard: false, maxAge: '1h', immutable: false });
  app.setNotFoundHandler((req, reply) => {
    if (req.url.startsWith('/api/') || req.method !== 'GET' || !cfg.dirWeb) {
      return reply.status(404).send({ error: { codigo: 'no_encontrado', mensaje: 'Ruta inexistente' } });
    }
    return reply.header('Cache-Control', 'no-cache').sendFile('index.html');
  });
  return app;
}
