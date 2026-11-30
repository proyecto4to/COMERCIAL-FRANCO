/** Configuración de la API a partir de variables de entorno (archivo .env que genera ops/postgres-local.ps1). */
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

export interface Config {
  db: { host: string; port: number; database: string; user: string; password: string };
  host: string;
  port: number;
  cookieSegura: boolean;
  dirWeb: string | null;
  tls: { cert: Buffer; key: Buffer } | null;
  registro: boolean;
  /** «usuario:clave» opcional: barrera HTTP Basic delante de todo (para mostrar una demo fuera de la red local). */
  accesoBasico: string | null;
}

function requerida(env: NodeJS.ProcessEnv, nombre: string): string {
  const v = env[nombre];
  if (!v) throw new Error(`Falta la variable de entorno ${nombre} (ver .env.example)`);
  return v;
}

export function leerConfig(env: NodeJS.ProcessEnv = process.env): Config {
  const dirWeb = join(import.meta.dirname, '..', '..', 'web', 'dist');
  const tls = env.TLS_CERT && env.TLS_KEY ? { cert: readFileSync(env.TLS_CERT), key: readFileSync(env.TLS_KEY) } : null;
  return {
    db: {
      host: env.PGHOST ?? '127.0.0.1',
      port: Number(env.PGPORT ?? 55432),
      database: requerida(env, 'PGDATABASE'),
      user: requerida(env, 'APP_DB_USER'),
      password: requerida(env, 'APP_DB_PASSWORD'),
    },
    host: env.HOST ?? '127.0.0.1',
    port: Number(env.PORT ?? 8080),
    // Con HTTPS la cookie de sesión viaja solo cifrada. En HTTP (LAN sin certificado) no puede ser Secure.
    cookieSegura: Boolean(tls) || env.COOKIE_SEGURA === '1',
    dirWeb: existsSync(join(dirWeb, 'index.html')) ? dirWeb : null,
    tls,
    registro: env.REGISTRO !== '0',
    accesoBasico: env.ACCESO_BASICO && env.ACCESO_BASICO.includes(':') ? env.ACCESO_BASICO : null,
  };
}
