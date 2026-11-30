/**
 * Conexiones del motor de migración.
 * - Origen: SQL Server (copia de PUNTOV) con autenticación de Windows vía ODBC 17. SOLO LECTURA: el envoltorio
 *   rechaza cualquier sentencia que no sea SELECT/WITH, así que el motor no puede escribir en el origen.
 * - Destino: PostgreSQL 18 con el rol dueño (franco_owner).
 */
import { createRequire } from 'node:module';
import pg from 'pg';

const require = createRequire(import.meta.url);
// msnodesqlv8 es CommonJS con módulo nativo; se carga con require para evitar fricción de tipos.
const sql: any = require('msnodesqlv8');

// float8/float4 como número JS (idéntico al double de SQL Server); numeric queda como texto (sin pérdida).
pg.types.setTypeParser(701, (v: string) => Number.parseFloat(v));
pg.types.setTypeParser(700, (v: string) => Number.parseFloat(v));

export function poolDestino(): pg.Pool {
  return new pg.Pool({
    host: process.env.PGHOST, port: Number(process.env.PGPORT), database: process.env.PGDATABASE,
    user: process.env.OWNER_DB_USER, password: process.env.OWNER_DB_PASSWORD, max: 4,
    application_name: 'franco-migracion',
  });
}

export interface Origen {
  descripcion: string;
  consultar<T = Record<string, any>>(q: string): Promise<T[]>;
  cerrar(): Promise<void>;
}

export async function abrirOrigen(): Promise<Origen> {
  const cs = process.env.ORIGEN_ODBC;
  if (!cs) throw new Error('Falta ORIGEN_ODBC en .env');
  const conn: any = await new Promise((res, rej) => sql.open(cs, (e: unknown, c: unknown) => (e ? rej(e) : res(c))));
  const servidor = /Server=([^;]*)/i.exec(cs)?.[1] ?? '?';
  const base = /Database=([^;]*)/i.exec(cs)?.[1] ?? '?';
  return {
    descripcion: `SQL Server ${servidor} / ${base} (solo lectura)`,
    consultar<T>(q: string): Promise<T[]> {
      // Guarda de solo lectura (revisión, hallazgo 6): además de empezar con SELECT o WITH, la sentencia no puede
      // tener otra sentencia detrás (;) ni palabras de escritura fuera de los literales de texto
      // (WITH … DELETE, SELECT … INTO, EXEC…). La protección de fondo es conectar con un usuario de solo lectura.
      const sinLiterales = q.replace(/'(?:[^']|'')*'/g, "''").replace(/--[^\n]*/g, ' ').replace(/\/\*[\s\S]*?\*\//g, ' ');
      const escritura = /\b(INSERT|UPDATE|DELETE|MERGE|DROP|ALTER|CREATE|TRUNCATE|EXEC|EXECUTE|INTO|GRANT|REVOKE|DENY|DBCC|BACKUP|RESTORE|SHUTDOWN|KILL|RECONFIGURE|OPENROWSET|OPENQUERY|BULK)\b/i;
      if (!/^\s*(SELECT|WITH)\b/i.test(sinLiterales) || /;\s*\S/.test(sinLiterales) || escritura.test(sinLiterales)) {
        return Promise.reject(new Error('Origen de SOLO LECTURA: se rechazó una sentencia que no es una consulta pura'));
      }
      return new Promise((res, rej) => conn.query(q, (e: unknown, filas: T[]) => (e ? rej(e) : res(filas))));
    },
    cerrar: () => new Promise((res) => conn.close(() => res())),
  };
}

/** Comillas dobles para identificadores PostgreSQL (siempre en minúsculas en la capa A). */
export const id = (s: string) => `"${s.replace(/"/g, '""')}"`;
/** Corchetes para identificadores SQL Server. */
export const sid = (s: string) => `[${s.replace(/]/g, ']]')}]`;
