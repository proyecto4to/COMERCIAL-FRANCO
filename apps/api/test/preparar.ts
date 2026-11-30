/**
 * Prepara la base AISLADA de pruebas (franco_prueba): recrea los esquemas con las mismas migraciones de producción
 * y carga datos mínimos ficticios. Nunca toca la base migrada `franco`.
 */
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import pg from 'pg';
import { hashClave } from '../src/seguridad.ts';

export const BASE_PRUEBAS = 'franco_prueba';
export const CLAVES = { admin: 'clave-admin-prueba-1', cajero: 'clave-cajero-prueba-1', nuevo: 'clave-temporal-1234' };

export function entornoPruebas(): NodeJS.ProcessEnv {
  const raiz = join(import.meta.dirname, '..', '..', '..');
  try { process.loadEnvFile(join(raiz, '.env')); } catch { /* las variables pueden venir del entorno de CI */ }
  return { ...process.env, PGDATABASE: BASE_PRUEBAS, REGISTRO: '0' };
}

export function poolDueno(env: NodeJS.ProcessEnv): pg.Pool {
  if (env.PGDATABASE !== BASE_PRUEBAS) throw new Error('Las pruebas solo pueden usar la base franco_prueba');
  return new pg.Pool({ host: env.PGHOST, port: Number(env.PGPORT), database: BASE_PRUEBAS, user: env.OWNER_DB_USER, password: env.OWNER_DB_PASSWORD, max: 2 });
}

export async function prepararBase(env: NodeJS.ProcessEnv): Promise<void> {
  const pool = poolDueno(env);
  const c = await pool.connect();
  try {
    await c.query('DROP SCHEMA IF EXISTS app, migracion, origen CASCADE');
    const dir = join(import.meta.dirname, '..', '..', '..', 'db', 'sql');
    for (const f of readdirSync(dir).filter((x) => /^\d{4}_.*\.sql$/.test(x)).sort()) await c.query(readFileSync(join(dir, f), 'utf8'));
    const [hAdmin, hCajero, hNuevo] = await Promise.all([hashClave(CLAVES.admin), hashClave(CLAVES.cajero), hashClave(CLAVES.nuevo)]);
    await c.query(`
      SET timezone = 'America/Asuncion';
      INSERT INTO app.impuestos (id, nombre, tipo, tasa) VALUES (1, '10% GR.', 'gravado', 10), (2, 'EXENTAS', 'exento', 0), (3, '5% GR.', 'gravado', 5);
      INSERT INTO app.condiciones_venta (id, nombre, tipo, dias) VALUES (1, 'Contado', 'contado', 0), (2, 'Crédito a 30 días', 'credito', 30);
      INSERT INTO app.vendedores (id, nombre) VALUES (0, 'Sin vendedor');
      INSERT INTO app.clientes (id, nombre, ruc, suspendido) VALUES (0, 'Consumidor final', NULL, false), (1, 'Cliente de prueba', '1234567-9', false), (2, 'Cliente suspendido', NULL, true);
      INSERT INTO app.productos (id, codigo_barras, descripcion, precio_venta, precio_compra, precio_venta_minimo, impuesto_id, stock_minimo, activo) VALUES
        (1, '7840000000011', 'Producto diez por ciento', 15000, 10000, 12000, 1, 5, true),
        (2, '7840000000028', 'Producto cinco por ciento', 21000, 15000, NULL, 3, NULL, true),
        (3, '7840000000035', 'Producto exento', 5000, 3000, NULL, 2, NULL, true),
        (4, NULL, 'Producto inactivo', 1000, 500, NULL, 1, NULL, false);
      INSERT INTO app.movimientos_stock (producto_id, tipo, cantidad, observacion) VALUES (1, 'saldo_inicial_migracion', 100, 'prueba'), (2, 'saldo_inicial_migracion', 50, 'prueba'), (3, 'saldo_inicial_migracion', 10, 'prueba');
      INSERT INTO app.proveedores (id, nombre, ruc) VALUES (1, 'Proveedor de prueba', '80000000-1');
      INSERT INTO app.beneficiarios_egreso (id, nombre, ruc) VALUES (1, 'Empresa de energía', '0');
      INSERT INTO app.tipos_egreso (id, nombre) VALUES (1, 'Energía eléctrica');
      INSERT INTO app.motivos_ajuste (id, nombre, signo) VALUES (1, 'Recuento', 1), (1001, 'Rotura', -1);
      INSERT INTO app.timbrados (id, numero, descripcion, vigente_desde, valido_hasta, numero_desde, numero_hasta) VALUES (1, '12345678', '12345678', '2026-01-01', '2099-12-31', 1, 9999999);
      UPDATE app.puntos_expedicion SET activo = true, timbrado_id = 1, proximo_numero = 1;
      INSERT INTO app.empresa (id, razon_social, items_por_factura, copias_factura) VALUES (1, 'Comercio de prueba', 20, 1);
    `);
    await c.query(`INSERT INTO app.usuarios (id, usuario, nombre, password_hash, debe_cambiar_clave) VALUES
        (1, 'admin', 'Administración', $1, false), (2, 'cajero', 'Caja uno', $2, false), (3, 'nuevo', 'Usuario nuevo', $3, true)`, [hAdmin, hCajero, hNuevo]);
    await c.query(`INSERT INTO app.usuario_roles (usuario_id, rol_id) SELECT 1, id FROM app.roles WHERE codigo = 'administrador'
      UNION ALL SELECT 2, id FROM app.roles WHERE codigo = 'cajero' UNION ALL SELECT 3, id FROM app.roles WHERE codigo = 'consulta'`);
    for (const t of ['clientes', 'productos', 'usuarios', 'proveedores', 'timbrados', 'motivos_ajuste', 'beneficiarios_egreso', 'tipos_egreso']) {
      await c.query(`SELECT setval(pg_get_serial_sequence('app.${t}', 'id'), (SELECT max(id) FROM app.${t}) + 1, false)`);
    }
  } finally {
    c.release();
    await pool.end();
  }
}
