/**
 * Migrador de esquema: aplica en orden los archivos db/sql/NNNN_*.sql con el rol dueño (franco_owner).
 * Registra cada archivo con su SHA-256 en migracion.esquema_versiones y se niega a continuar si un archivo
 * ya aplicado cambió (las migraciones aplicadas son inmutables: los cambios van en un archivo nuevo).
 *
 * Uso: node --env-file=.env db/migrar.ts
 */
import { createHash } from 'node:crypto';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import pg from 'pg';

const dir = join(import.meta.dirname, 'sql');
const cliente = new pg.Client({
  host: process.env.PGHOST, port: Number(process.env.PGPORT), database: process.env.PGDATABASE,
  user: process.env.OWNER_DB_USER, password: process.env.OWNER_DB_PASSWORD,
});

await cliente.connect();
try {
  await cliente.query(`CREATE SCHEMA IF NOT EXISTS migracion;
    CREATE TABLE IF NOT EXISTS migracion.esquema_versiones (
      archivo text PRIMARY KEY, sha256 text NOT NULL, aplicado timestamptz NOT NULL DEFAULT now())`);
  const aplicadas = new Map<string, string>(
    (await cliente.query('SELECT archivo, sha256 FROM migracion.esquema_versiones')).rows.map((r) => [r.archivo, r.sha256]));
  const archivos = readdirSync(dir).filter((f) => /^\d{4}_.+\.sql$/.test(f)).sort();
  let nuevas = 0;
  for (const archivo of archivos) {
    const sql = readFileSync(join(dir, archivo), 'utf8');
    const sha = createHash('sha256').update(sql).digest('hex');
    const previo = aplicadas.get(archivo);
    if (previo) {
      if (previo !== sha) throw new Error(`${archivo} cambió después de aplicarse (sha ${previo.slice(0, 12)} → ${sha.slice(0, 12)}). Crear una migración nueva.`);
      continue;
    }
    await cliente.query('BEGIN');
    try {
      await cliente.query(sql);
      await cliente.query('INSERT INTO migracion.esquema_versiones (archivo, sha256) VALUES ($1, $2)', [archivo, sha]);
      await cliente.query('COMMIT');
      nuevas++;
      console.log(`aplicada ${archivo}`);
    } catch (e) {
      await cliente.query('ROLLBACK');
      throw new Error(`falló ${archivo}: ${(e as Error).message}`);
    }
  }
  console.log(nuevas ? `${nuevas} migración(es) aplicada(s)` : 'esquema al día');
} finally {
  await cliente.end();
}
