/**
 * Pruebas de integración de la API contra PostgreSQL real (base aislada franco_prueba).
 * Cubren seguridad (CSRF, bloqueo, cambio de clave, permisos, inyección), flujos de negocio y la integridad de la auditoría.
 */
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import type { FastifyInstance, LightMyRequestResponse } from 'fastify';
import type pg from 'pg';
import { construirApp } from '../src/app.ts';
import { leerConfig } from '../src/config.ts';
import { crearPool } from '../src/db.ts';
import { CLAVES, entornoPruebas, poolDueno, prepararBase } from './preparar.ts';

const env = entornoPruebas();
let app: FastifyInstance;
let pool: pg.Pool;
let dueno: pg.Pool;
const sesiones: Record<string, string> = {};

type Metodo = 'GET' | 'POST' | 'PUT';
async function pedir(quien: string | null, metodo: Metodo, url: string, payload?: unknown, extra: { sinCabecera?: boolean; ip?: string } = {}): Promise<LightMyRequestResponse> {
  return app.inject({
    method: metodo, url, payload: payload as never, remoteAddress: extra.ip ?? '127.0.0.1',
    headers: metodo === 'GET' || extra.sinCabecera ? {} : { 'x-requested-with': 'fetch' },
    cookies: quien && sesiones[quien] ? { fg_sesion: sesiones[quien] } : {},
  });
}
const json = (r: LightMyRequestResponse) => r.json() as Record<string, any>;

async function ingresar(usuario: string, clave: string, ip = '127.0.0.1') {
  const r = await pedir(null, 'POST', '/api/auth/ingresar', { usuario, clave }, { ip });
  if (r.statusCode === 200) sesiones[usuario] = r.cookies.find((c) => c.name === 'fg_sesion')!.value;
  return r;
}

beforeAll(async () => {
  await prepararBase(env);
  const cfg = { ...leerConfig(env), registro: false, dirWeb: null };
  pool = crearPool(cfg.db);
  dueno = poolDueno(env);
  app = await construirApp(cfg, pool);
}, 60_000);

afterAll(async () => {
  await app?.close();
  await pool?.end();
  await dueno?.end();
});

describe('salud y seguridad de transporte', () => {
  it('con ACCESO_BASICO pide usuario y clave antes de entregar nada', async () => {
    const demo = await construirApp({ ...leerConfig(env), registro: false, dirWeb: null, accesoBasico: 'franco:clave-demo-123' }, pool);
    const sin = await demo.inject({ method: 'GET', url: '/api/salud' });
    expect(sin.statusCode).toBe(401);
    expect(sin.headers['www-authenticate']).toContain('Basic');
    expect((await demo.inject({ method: 'GET', url: '/api/salud', headers: { authorization: 'Basic ' + Buffer.from('franco:otra').toString('base64') } })).statusCode).toBe(401);
    expect((await demo.inject({ method: 'GET', url: '/api/salud', headers: { authorization: 'Basic ' + Buffer.from('franco:clave-demo-123').toString('base64') } })).statusCode).toBe(200);
    await demo.close();
  });
  it('responde la salud y envía cabeceras de seguridad', async () => {
    const r = await pedir(null, 'GET', '/api/salud');
    expect(r.statusCode).toBe(200);
    expect(json(r).ok).toBe(true);
    expect(r.headers['content-security-policy']).toContain("default-src 'self'");
    expect(r.headers['x-content-type-options']).toBe('nosniff');
  });
  it('rechaza operaciones sin la cabecera anti-CSRF y con origen ajeno', async () => {
    expect((await pedir(null, 'POST', '/api/auth/ingresar', { usuario: 'admin', clave: CLAVES.admin }, { sinCabecera: true })).statusCode).toBe(403);
    const r = await app.inject({ method: 'POST', url: '/api/auth/ingresar', payload: { usuario: 'admin', clave: CLAVES.admin },
      headers: { 'x-requested-with': 'fetch', origin: 'https://sitio-malicioso.example' } });
    expect(json(r).error.codigo).toBe('csrf');
  });
  it('acepta el origen público que informa un túnel en X-Forwarded-Host', async () => {
    const r = await app.inject({ method: 'POST', url: '/api/auth/salir', headers: { 'x-requested-with': 'fetch', origin: 'https://demo-8080.ejemplo.dev', 'x-forwarded-host': 'demo-8080.ejemplo.dev' } });
    expect(r.statusCode).toBe(204);
  });
  it('devuelve 404 en JSON para rutas inexistentes', async () => {
    const r = await pedir(null, 'GET', '/api/no-existe');
    expect(r.statusCode).toBe(404);
    expect(json(r).error.codigo).toBe('no_encontrado');
  });
});

describe('autenticación', () => {
  it('no revela si el usuario existe', async () => {
    const a = await ingresar('no-existe', 'cualquier-clave');
    const b = await ingresar('admin', 'clave-incorrecta');
    expect(a.statusCode).toBe(401);
    expect(json(a).error.mensaje).toBe(json(b).error.mensaje);
  });
  it('inicia sesión con cookie HttpOnly y SameSite=Strict', async () => {
    const r = await ingresar('admin', CLAVES.admin);
    expect(r.statusCode).toBe(200);
    const cookie = r.cookies.find((c) => c.name === 'fg_sesion')!;
    expect(cookie.httpOnly).toBe(true);
    expect(cookie.sameSite).toBe('Strict');
    expect(json(r).usuario.permisos).toContain('admin.usuarios');
    expect(json(await pedir('admin', 'GET', '/api/auth/yo')).usuario.usuario).toBe('admin');
  });
  it('exige iniciar sesión', async () => {
    expect((await pedir(null, 'GET', '/api/catalogos')).statusCode).toBe(401);
  });
  it('obliga a cambiar la clave temporal antes de operar', async () => {
    expect((await ingresar('nuevo', CLAVES.nuevo)).statusCode).toBe(200);
    const bloqueado = await pedir('nuevo', 'GET', '/api/catalogos');
    expect(json(bloqueado).error.codigo).toBe('cambio_clave_requerido');
    expect((await pedir('nuevo', 'POST', '/api/auth/cambiar-clave', { actual: CLAVES.nuevo, nueva: 'corta' })).statusCode).toBe(400);
    expect((await pedir('nuevo', 'POST', '/api/auth/cambiar-clave', { actual: CLAVES.nuevo, nueva: 'una-clave-nueva-larga' })).statusCode).toBe(204);
    expect((await pedir('nuevo', 'GET', '/api/catalogos')).statusCode).toBe(200);
  });
  it('bloquea la cuenta tras 5 intentos fallidos', async () => {
    for (let i = 0; i < 5; i++) await ingresar('cajero', 'mala-clave-' + i, '10.0.0.2');
    expect((await ingresar('cajero', CLAVES.cajero, '10.0.0.3')).statusCode).toBe(401);
    await dueno.query(`UPDATE app.usuarios SET bloqueado_hasta = NULL, intentos_fallidos = 0 WHERE usuario = 'cajero'`);
    expect((await ingresar('cajero', CLAVES.cajero, '10.0.0.3')).statusCode).toBe(200);
  });
  it('limita la frecuencia de intentos de ingreso por dirección', async () => {
    let ultimo = 0;
    for (let i = 0; i < 12; i++) ultimo = (await ingresar('no-existe', 'x', '10.9.9.9')).statusCode;
    expect(ultimo).toBe(429);
  });
  it('aplica permisos por rol', async () => {
    expect(json(await pedir('cajero', 'GET', '/api/admin/usuarios')).error.codigo).toBe('sin_permiso');
    expect((await pedir('admin', 'GET', '/api/admin/usuarios')).statusCode).toBe(200);
  });
});

describe('ventas, caja y cobranzas', () => {
  let ventaCredito = 0;
  it('no permite vender sin turno abierto', async () => {
    const r = await pedir('cajero', 'POST', '/api/ventas', { clienteId: 1, condicionVentaId: 1, puntoExpedicionId: 1, items: [{ productoId: 1, cantidad: 1, precioUnitario: 15000 }] });
    expect(json(r).error.codigo).toBe('turno_cerrado');
  });
  it('abre un solo turno por usuario', async () => {
    expect((await pedir('cajero', 'POST', '/api/caja/turno/abrir', { montoApertura: 500000 })).statusCode).toBe(201);
    expect((await pedir('cajero', 'POST', '/api/caja/turno/abrir', { montoApertura: 1 })).statusCode).toBe(409);
    expect((await pedir('admin', 'POST', '/api/caja/turno/abrir', { montoApertura: 0 })).statusCode).toBe(201);
  });
  it('factura de contado con IVA, numeración fiscal, stock y auditoría', async () => {
    const r = await pedir('cajero', 'POST', '/api/ventas', { clienteId: 1, condicionVentaId: 1, puntoExpedicionId: 1,
      items: [{ productoId: 1, cantidad: 2, precioUnitario: 15000 }, { productoId: 2, cantidad: 1, precioUnitario: 21000 }, { productoId: 3, cantidad: 1.5, precioUnitario: 5000 }] });
    expect(r.statusCode).toBe(201);
    const v = json(r);
    expect(v.numeroFormateado).toBe('001-001-0000001');
    expect(v.total).toBe(58500);
    const d = json(await pedir('cajero', 'GET', `/api/ventas/${v.id}`));
    expect(d.estado).toBe('cobrada');
    expect(d.iva).toMatchObject({ gravado10: 30000, iva10: 2727, gravado5: 21000, iva5: 1000, exento: 7500 });
    const p = json(await pedir('cajero', 'GET', '/api/productos/1'));
    expect(p.stock).toBe(98);
    const a = (await dueno.query(`SELECT count(*)::int AS n FROM app.auditoria WHERE accion = 'venta_creada' AND entidad_id = $1`, [String(v.id)])).rows[0].n;
    expect(a).toBe(1);
  });
  it('rechaza precio bajo el mínimo sin autorización y lo registra cuando la hay', async () => {
    const venta = { clienteId: 1, condicionVentaId: 1, puntoExpedicionId: 1, items: [{ productoId: 1, cantidad: 1, precioUnitario: 11000 }] };
    expect(json(await pedir('cajero', 'POST', '/api/ventas', venta)).error.codigo).toBe('venta_invalida');
    const r = await pedir('admin', 'POST', '/api/ventas', venta);
    expect(r.statusCode).toBe(201);
    const autorizado = (await dueno.query('SELECT autorizado_por FROM app.venta_items WHERE venta_id = $1', [json(r).id])).rows[0].autorizado_por;
    expect(autorizado).toBe(1);
  });
  it('rechaza productos inactivos, clientes suspendidos a crédito y datos inválidos', async () => {
    expect(json(await pedir('cajero', 'POST', '/api/ventas', { clienteId: 1, condicionVentaId: 1, puntoExpedicionId: 1, items: [{ productoId: 4, cantidad: 1, precioUnitario: 1000 }] })).error.codigo).toBe('producto_inactivo');
    expect(json(await pedir('cajero', 'POST', '/api/ventas', { clienteId: 2, condicionVentaId: 2, puntoExpedicionId: 1, items: [{ productoId: 1, cantidad: 1, precioUnitario: 15000 }] })).error.codigo).toBe('cliente_suspendido');
    const r = await pedir('cajero', 'POST', '/api/ventas', { clienteId: 1, condicionVentaId: 1, puntoExpedicionId: 1, items: [{ productoId: 1, cantidad: 1.2345, precioUnitario: 15000 }] });
    expect(json(r).error.codigo).toBe('validacion');
  });
  it('venta a crédito con plan de cuotas y cuenta del cliente', async () => {
    const hoy = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Asuncion' }).format(new Date());
    const r = await pedir('cajero', 'POST', '/api/ventas', { clienteId: 1, condicionVentaId: 2, puntoExpedicionId: 1, cuotas: { cantidad: 3, primerVencimiento: hoy },
      items: [{ productoId: 1, cantidad: 2, precioUnitario: 15000 }] });
    expect(r.statusCode).toBe(201);
    ventaCredito = json(r).id;
    const d = json(await pedir('cajero', 'GET', `/api/ventas/${ventaCredito}`));
    expect(d.estado).toBe('pendiente');
    expect(d.cuotas.map((c: { monto: number }) => c.monto)).toEqual([10000, 10000, 10000]);
    const cuenta = json(await pedir('cajero', 'GET', '/api/clientes/1/cuenta'));
    expect(cuenta.saldoTotal).toBe(30000);
    expect(cuenta.cuotas).toHaveLength(3);
  });
  it('cobra en parte, cobra el resto y anula el recibo devolviendo el saldo', async () => {
    const parcial = await pedir('cajero', 'POST', '/api/cobros', { clienteId: 1, aplicaciones: [{ ventaId: ventaCredito, importe: 15000 }] });
    expect(parcial.statusCode).toBe(201);
    let cuotas = json(await pedir('cajero', 'GET', `/api/ventas/${ventaCredito}`)).cuotas;
    expect(cuotas.map((c: { saldo: number }) => c.saldo)).toEqual([0, 5000, 10000]);
    expect(json(await pedir('cajero', 'POST', '/api/cobros', { clienteId: 1, aplicaciones: [{ ventaId: ventaCredito, importe: 99999 }] })).error.codigo).toBe('importe');
    const resto = await pedir('cajero', 'POST', '/api/cobros', { clienteId: 1, aplicaciones: [{ ventaId: ventaCredito, importe: 15000 }] });
    expect(json(await pedir('cajero', 'GET', `/api/ventas/${ventaCredito}`)).estado).toBe('cobrada');
    expect(json(await pedir('cajero', 'POST', `/api/ventas/${ventaCredito}/anular`, { motivo: 'prueba' })).error.codigo).toBe('sin_permiso');
    expect((await pedir('admin', 'POST', `/api/cobros/${json(resto).id}/anular`, { motivo: 'Error de imputación' })).statusCode).toBe(204);
    const v = json(await pedir('cajero', 'GET', `/api/ventas/${ventaCredito}`));
    expect(v.estado).toBe('pendiente');
    cuotas = v.cuotas;
    expect(cuotas.map((c: { saldo: number }) => c.saldo)).toEqual([0, 5000, 10000]);
    expect(json(await pedir('admin', 'POST', `/api/ventas/${ventaCredito}/anular`, { motivo: 'prueba' })).error.codigo).toBe('no_anulable');
  });
  it('anula una venta de contado y devuelve el stock', async () => {
    const r = json(await pedir('cajero', 'POST', '/api/ventas', { clienteId: 0, condicionVentaId: 1, puntoExpedicionId: 1, items: [{ productoId: 3, cantidad: 2, precioUnitario: 5000 }] }));
    const antes = json(await pedir('cajero', 'GET', '/api/productos/3')).stock;
    expect((await pedir('admin', 'POST', `/api/ventas/${r.id}/anular`, { motivo: 'Cliente desistió' })).statusCode).toBe(204);
    expect(json(await pedir('cajero', 'GET', '/api/productos/3')).stock).toBe(antes + 2);
    expect(json(await pedir('cajero', 'GET', `/api/ventas/${r.id}`)).estado).toBe('anulada');
  });
  it('numera sin repetir con ventas simultáneas', async () => {
    const venta = { clienteId: 1, condicionVentaId: 1, puntoExpedicionId: 1, items: [{ productoId: 3, cantidad: 1, precioUnitario: 5000 }] };
    const rs = await Promise.all(Array.from({ length: 6 }, (_, i) => pedir(i % 2 ? 'cajero' : 'admin', 'POST', '/api/ventas', venta)));
    expect(rs.every((r) => r.statusCode === 201)).toBe(true);
    const numeros = rs.map((r) => json(r).numero).sort((a, b) => a - b);
    expect(new Set(numeros).size).toBe(6);
    expect(numeros[5] - numeros[0]).toBe(5);
  });
  it('registra un egreso y cierra el turno con conteo y diferencia', async () => {
    expect((await pedir('cajero', 'POST', '/api/caja/egresos', { beneficiarioId: 1, tipoEgresoId: 1, montoGravado10: 50000 })).statusCode).toBe(201);
    const t = json(await pedir('cajero', 'GET', '/api/caja/turno')).turno;
    const esperado = t.resumen.esperadoEnCaja;
    expect(esperado).toBe(t.resumen.apertura + t.resumen.ventasContado + t.resumen.cobrosEfectivo - t.resumen.egresos - t.resumen.pagosProveedorEfectivo);
    const r = json(await pedir('cajero', 'POST', '/api/caja/turno/cerrar', { conteo: { '100000': 5, '50000': 1 } }));
    expect(r.declarado).toBe(550000);
    expect(r.diferencia).toBe(550000 - esperado);
    expect(json(await pedir('cajero', 'GET', '/api/caja/turno')).turno).toBeNull();
  });
  it('rechaza facturar con timbrado vencido', async () => {
    await dueno.query(`UPDATE app.timbrados SET valido_hasta = '2020-01-01' WHERE id = 1`);
    const r = await pedir('admin', 'POST', '/api/ventas', { clienteId: 1, condicionVentaId: 1, puntoExpedicionId: 1, items: [{ productoId: 3, cantidad: 1, precioUnitario: 5000 }] });
    expect(json(r).error.codigo).toBe('timbrado');
    await dueno.query(`UPDATE app.timbrados SET valido_hasta = '2099-12-31' WHERE id = 1`);
  });
});

describe('compras, stock y presupuestos', () => {
  it('registra una compra: suma stock y actualiza el costo', async () => {
    const antes = json(await pedir('admin', 'GET', '/api/productos/2')).stock;
    const r = await pedir('admin', 'POST', '/api/compras', { proveedorId: 1, numero: 4321, fecha: '2026-11-01', condicion: 'credito', condicionVentaId: 2,
      items: [{ productoId: 2, cantidad: 10, precioUnitario: 16000 }] });
    expect(r.statusCode).toBe(201);
    const p = json(await pedir('admin', 'GET', '/api/productos/2'));
    expect(p.stock).toBe(antes + 10);
    expect(p.precioCompra).toBe(16000);
  });
  it('paga la compra a crédito desde la caja', async () => {
    const compra = json(await pedir('admin', 'GET', '/api/compras')).filas[0];
    const r = await pedir('admin', 'POST', '/api/pagos-proveedor', { proveedorId: 1, aplicaciones: [{ compraId: compra.id, importe: compra.total }] });
    expect(r.statusCode).toBe(201);
    expect(json(await pedir('admin', 'GET', `/api/compras/${compra.id}`)).estado).toBe('pagada');
  });
  it('ajusta stock en negativo con motivo coherente', async () => {
    expect(json(await pedir('admin', 'POST', '/api/ajustes', { signo: -1, motivoId: 1, descripcion: 'Rotura', items: [{ productoId: 1, cantidad: 1 }] })).error.codigo).toBe('motivo');
    const antes = json(await pedir('admin', 'GET', '/api/productos/1')).stock;
    expect((await pedir('admin', 'POST', '/api/ajustes', { signo: -1, motivoId: 1001, descripcion: 'Rotura en depósito', items: [{ productoId: 1, cantidad: 3 }] })).statusCode).toBe(201);
    expect(json(await pedir('admin', 'GET', '/api/productos/1')).stock).toBe(antes - 3);
    const movs = json(await pedir('admin', 'GET', '/api/productos/1/movimientos'));
    expect(movs.filas[0].tipo).toBe('ajuste_negativo');
  });
  it('convierte un presupuesto en venta una sola vez', async () => {
    const p = json(await pedir('admin', 'POST', '/api/presupuestos', { clienteId: 1, vendedorId: 0, items: [{ productoId: 2, cantidad: 2, precioUnitario: 21000 }] }));
    expect(p.total).toBe(42000);
    const v = await pedir('admin', 'POST', `/api/presupuestos/${p.id}/convertir`, { condicionVentaId: 1, puntoExpedicionId: 1 });
    expect(v.statusCode).toBe(201);
    expect(json(v).total).toBe(42000);
    expect(json(await pedir('admin', 'POST', `/api/presupuestos/${p.id}/convertir`, { condicionVentaId: 1, puntoExpedicionId: 1 })).error.codigo).toBe('ya_convertido');
  });
});

describe('informes, administración e integridad', () => {
  it('genera tablero, ventas por producto, libro IVA y cuentas por cobrar coherentes', async () => {
    const hoy = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Asuncion' }).format(new Date());
    const tab = json(await pedir('admin', 'GET', '/api/informes/tablero'));
    expect(tab.ventasHoy).toBeGreaterThan(0);
    expect(tab.ventasPorDia).toHaveLength(30);
    const porProducto = json(await pedir('admin', 'GET', `/api/informes/ventas?desde=${hoy}&hasta=${hoy}&agrupar=producto`));
    expect(porProducto.filas.length).toBeGreaterThan(0);
    const iva = json(await pedir('admin', 'GET', `/api/informes/iva?desde=${hoy}&hasta=${hoy}`));
    const porDia = json(await pedir('admin', 'GET', `/api/informes/ventas?desde=${hoy}&hasta=${hoy}&agrupar=dia`));
    expect(iva.totales.total).toBe(porDia.total);
    const cxc = json(await pedir('admin', 'GET', '/api/informes/cuentas-por-cobrar'));
    expect(cxc.total).toBe(15000);
    expect(json(await pedir('admin', 'GET', '/api/informes/iva?desde=2026-12-01&hasta=2026-01-01')).error.codigo).toBe('validacion');
  });
  it('resiste inyección SQL en las búsquedas', async () => {
    const r = await pedir('admin', 'GET', `/api/clientes?q=${encodeURIComponent("'; DROP TABLE app.clientes; --")}`);
    expect(r.statusCode).toBe(200);
    expect(json(r).total).toBe(0);
    expect(json(await pedir('admin', 'GET', '/api/clientes')).total).toBeGreaterThan(0);
  });
  it('administra usuarios: alta con clave temporal, restablecimiento y protección contra autobloqueo', async () => {
    const r = await pedir('admin', 'POST', '/api/admin/usuarios', { usuario: 'caja.dos', nombre: 'Caja dos', roles: ['cajero'], claveTemporal: 'temporal-segura-1' });
    expect(r.statusCode).toBe(201);
    expect(json(await ingresar('caja.dos', 'temporal-segura-1')).usuario.debeCambiarClave).toBe(true);
    expect((await pedir('admin', 'PUT', '/api/admin/usuarios/1', { nombre: 'Administración', roles: ['cajero'], activo: true })).statusCode).toBe(409);
    expect((await pedir('admin', 'POST', `/api/admin/usuarios/${json(r).id}/restablecer-clave`, { claveTemporal: 'otra-temporal-123' })).statusCode).toBe(204);
    expect((await pedir('caja.dos', 'GET', '/api/auth/yo')).statusCode).toBe(401); // la sesión anterior quedó revocada
  });
  it('la auditoría registra las operaciones y no se puede modificar ni borrar', async () => {
    const r = json(await pedir('admin', 'GET', '/api/admin/auditoria?porPagina=200'));
    const acciones = new Set(r.filas.map((f: { accion: string }) => f.accion));
    for (const a of ['ingreso', 'ingreso_fallido', 'venta_creada', 'cobro_creado', 'cobro_anulado', 'turno_cerrado', 'compra_registrada', 'usuario_creado']) expect(acciones).toContain(a);
    await expect(pool.query('UPDATE app.auditoria SET accion = accion')).rejects.toThrow(/permission denied|permiso denegado/);
    await expect(pool.query('DELETE FROM app.auditoria')).rejects.toThrow(/permission denied|permiso denegado/);
    await expect(dueno.query('UPDATE app.auditoria SET accion = accion')).rejects.toThrow(/solo inserción/);
    await expect(dueno.query('DELETE FROM app.auditoria')).rejects.toThrow(/solo inserción/);
  });
  it('el rol de la aplicación no puede borrar documentos ni ver el esquema de origen', async () => {
    await expect(pool.query('DELETE FROM app.ventas')).rejects.toThrow(/permission denied|permiso denegado/);
    await expect(pool.query('SELECT 1 FROM migracion.anomalias LIMIT 1')).rejects.toThrow(/permission denied|permiso denegado/);
  });
});

describe('catálogos, cierre administrativo de turnos y anulación de compras', () => {
  it('administra catálogos con validación y permisos por tipo', async () => {
    const r = await pedir('admin', 'POST', '/api/catalogos/marcas', { nombre: 'Marca de prueba' });
    expect(r.statusCode).toBe(201);
    const id = json(r).id;
    expect((await pedir('admin', 'PUT', `/api/catalogos/marcas/${id}`, { nombre: 'Marca renombrada' })).statusCode).toBe(204);
    const lista = (await pedir('admin', 'GET', '/api/catalogos/marcas')).json() as { id: number; nombre: string }[];
    expect(lista.find((m) => m.id === id)?.nombre).toBe('Marca renombrada');
    expect(json(await pedir('admin', 'GET', '/api/catalogos')).marcas.some((m: { id: number }) => m.id === id)).toBe(true);
    expect(json(await pedir('admin', 'POST', '/api/catalogos/marcas', { nombre: '' })).error.codigo).toBe('validacion');
    expect(json(await pedir('cajero', 'POST', '/api/catalogos/bancos', { nombre: 'Banco' })).error.codigo).toBe('sin_permiso');
    expect((await pedir('admin', 'GET', '/api/catalogos/no-existe')).statusCode).toBe(400);
    const g = json(await pedir('admin', 'POST', '/api/catalogos/grupos-egreso', { nombre: 'Comercial' })).id;
    expect((await pedir('admin', 'POST', '/api/catalogos/tipos-egreso', { nombre: 'Internet', grupoId: g })).statusCode).toBe(201);
    expect(json(await pedir('admin', 'POST', '/api/catalogos/motivos-ajuste', { nombre: 'Vencido', signo: 2 })).error.codigo).toBe('validacion');
    const v = json(await pedir('admin', 'POST', '/api/catalogos/vendedores', { nombre: 'Vendedor de prueba', activo: false }));
    expect((await dueno.query('SELECT activo FROM app.vendedores WHERE id = $1', [v.id])).rows[0].activo).toBe(false);
  });
  it('un supervisor cierra el turno abierto de otro usuario y queda auditado', async () => {
    expect((await pedir('cajero', 'POST', '/api/caja/turno/abrir', { montoApertura: 1000 })).statusCode).toBe(201);
    const abiertos = json(await pedir('admin', 'GET', '/api/caja/turnos?estado=abierto')).filas;
    const delCajero = abiertos.find((t: { usuario: string }) => t.usuario === 'Caja uno');
    expect(json(await pedir('cajero', 'POST', `/api/caja/turnos/${delCajero.id}/cerrar`, { motivo: 'prueba' })).error.codigo).toBe('sin_permiso');
    expect((await pedir('admin', 'POST', `/api/caja/turnos/${delCajero.id}/cerrar`, { motivo: 'Cajero ausente' })).statusCode).toBe(200);
    expect(json(await pedir('cajero', 'GET', '/api/caja/turno')).turno).toBeNull();
    expect(json(await pedir('admin', 'POST', `/api/caja/turnos/${delCajero.id}/cerrar`, { motivo: 'otra vez' })).error.codigo).toBe('turno_cerrado');
    const a = (await dueno.query(`SELECT datos FROM app.auditoria WHERE accion = 'turno_cerrado_administrativo' AND entidad_id = $1`, [String(delCajero.id)])).rows[0];
    expect(a.datos.motivo).toBe('Cajero ausente');
  });
  it('anula una compra de contado devolviendo el stock y rechaza anular compras con pagos', async () => {
    const antes = json(await pedir('admin', 'GET', '/api/productos/3')).stock;
    const co = json(await pedir('admin', 'POST', '/api/compras', { proveedorId: 1, numero: 9999, fecha: '2026-11-20', condicion: 'contado', condicionVentaId: 1,
      items: [{ productoId: 3, cantidad: 4, precioUnitario: 3000 }] }));
    expect(json(await pedir('admin', 'GET', '/api/productos/3')).stock).toBe(antes + 4);
    expect(json(await pedir('cajero', 'POST', `/api/compras/${co.id}/anular`, { motivo: 'error' })).error.codigo).toBe('sin_permiso');
    expect((await pedir('admin', 'POST', `/api/compras/${co.id}/anular`, { motivo: 'Factura duplicada' })).statusCode).toBe(200);
    expect(json(await pedir('admin', 'GET', '/api/productos/3')).stock).toBe(antes);
    expect(json(await pedir('admin', 'GET', `/api/compras/${co.id}`)).estado).toBe('anulada');
    expect(json(await pedir('admin', 'POST', `/api/compras/${co.id}/anular`, { motivo: 'otra vez' })).error.codigo).toBe('ya_anulada');
    const pagada = json(await pedir('admin', 'GET', '/api/compras?estado=pagada')).filas.find((x: { numero: number }) => x.numero === 4321);
    expect(json(await pedir('admin', 'POST', `/api/compras/${pagada.id}/anular`, { motivo: 'prueba' })).error.codigo).toBe('no_anulable');
  });
});

describe('correcciones de la revisión independiente', () => {
  it('el bloqueo vencido reinicia el contador: un fallo cada 15 minutos no mantiene bloqueada la cuenta', async () => {
    await dueno.query(`UPDATE app.usuarios SET intentos_fallidos = 5, bloqueado_hasta = now() - interval '1 minute' WHERE usuario = 'cajero'`);
    expect((await ingresar('cajero', 'clave-mala', '10.0.0.50')).statusCode).toBe(401);
    const u = (await dueno.query(`SELECT intentos_fallidos, bloqueado_hasta FROM app.usuarios WHERE usuario = 'cajero'`)).rows[0];
    expect(u.intentos_fallidos).toBe(1);
    expect(u.bloqueado_hasta).toBeNull();
    expect((await ingresar('cajero', CLAVES.cajero, '10.0.0.50')).statusCode).toBe(200);
  });
  it('el crédito lo administra solo quien tiene el permiso y el límite se respeta al vender', async () => {
    expect(json(await pedir('cajero', 'POST', '/api/clientes', { nombre: 'Cliente con límite', limiteCredito: 20000 })).error.codigo).toBe('sin_permiso');
    const cli = json(await pedir('admin', 'POST', '/api/clientes', { nombre: 'Cliente con límite', limiteCredito: 20000 })).id;
    expect((await pedir('cajero', 'PUT', `/api/clientes/${cli}`, { nombre: 'Cliente con límite (editado)', limiteCredito: 20000 })).statusCode).toBe(204);
    expect(json(await pedir('cajero', 'PUT', `/api/clientes/${cli}`, { nombre: 'Cliente con límite', suspendido: true })).error.codigo).toBe('sin_permiso');
    expect((await pedir('cajero', 'PUT', `/api/clientes/${cli}`, { nombre: 'Cliente con límite' })).statusCode).toBe(204);
    expect((await dueno.query('SELECT suspendido, limite_credito FROM app.clientes WHERE id = $1', [cli])).rows[0]).toEqual({ suspendido: false, limite_credito: 20000 });
    expect((await pedir('cajero', 'POST', '/api/caja/turno/abrir', { montoApertura: 0 })).statusCode).toBe(201);
    const venta = { clienteId: cli, condicionVentaId: 2, puntoExpedicionId: 1, items: [{ productoId: 1, cantidad: 2, precioUnitario: 15000 }] };
    expect(json(await pedir('cajero', 'POST', '/api/ventas', venta)).error.codigo).toBe('limite_credito');
    expect((await pedir('admin', 'POST', '/api/ventas', venta)).statusCode).toBe(201);
  });
  it('una venta de un turno ya cerrado no se anula y el turno cerrado conserva su arqueo', async () => {
    const v = json(await pedir('cajero', 'POST', '/api/ventas', { clienteId: 1, condicionVentaId: 1, puntoExpedicionId: 1, items: [{ productoId: 3, cantidad: 1, precioUnitario: 5000 }] }));
    const t = json(await pedir('cajero', 'GET', '/api/caja/turno')).turno;
    const cierre = json(await pedir('cajero', 'POST', '/api/caja/turno/cerrar', { conteo: {} }));
    expect(json(await pedir('admin', 'POST', `/api/ventas/${v.id}/anular`, { motivo: 'fuera de término' })).error.codigo).toBe('periodo_cerrado');
    const guardado = (await dueno.query('SELECT resumen_cierre FROM app.turnos_caja WHERE id = $1', [t.id])).rows[0].resumen_cierre;
    expect(guardado.esperadoEnCaja).toBe(cierre.resumen.esperadoEnCaja);
    expect(guardado.ventasContado).toBeGreaterThanOrEqual(5000);
  });
  it('dos cierres simultáneos del mismo turno dejan un solo cierre', async () => {
    expect((await pedir('cajero', 'POST', '/api/caja/turno/abrir', { montoApertura: 1000 })).statusCode).toBe(201);
    const rs = await Promise.all([1, 2].map(() => pedir('cajero', 'POST', '/api/caja/turno/cerrar', { conteo: { '1000': 1 } })));
    expect(rs.map((r) => r.statusCode).sort()).toEqual([200, 409]);
  });
  it('un punto que ya facturó conserva sus códigos y no numera hacia atrás; se crean puntos nuevos', async () => {
    const base = { establecimiento: '001', punto: '001', descripcion: 'Caja principal', proximoNumero: 999999, timbradoId: 1, activo: true };
    expect(json(await pedir('admin', 'PUT', '/api/admin/puntos-expedicion/1', { ...base, punto: '002' })).error.codigo).toBe('punto_con_facturas');
    expect(json(await pedir('admin', 'PUT', '/api/admin/puntos-expedicion/1', { ...base, proximoNumero: 1 })).error.codigo).toBe('numero_usado');
    expect((await pedir('admin', 'POST', '/api/admin/puntos-expedicion', { ...base, punto: '002', proximoNumero: 1 })).statusCode).toBe(201);
    expect(json(await pedir('admin', 'POST', '/api/admin/puntos-expedicion', { ...base, punto: '002', proximoNumero: 1 })).error.codigo).toBe('duplicado');
  });
  it('ids fuera de rango, crédito sin importe y precio 0 sin autorización no producen errores internos', async () => {
    expect((await pedir('admin', 'GET', '/api/ventas/3000000000')).statusCode).toBe(400);
    expect((await pedir('cajero', 'POST', '/api/caja/turno/abrir', { montoApertura: 0 })).statusCode).toBe(201);
    const gratis = { clienteId: 1, condicionVentaId: 1, puntoExpedicionId: 1, items: [{ productoId: 3, cantidad: 1, precioUnitario: 0 }] };
    expect(json(await pedir('cajero', 'POST', '/api/ventas', gratis)).error.codigo).toBe('venta_invalida');
    const r = await pedir('admin', 'POST', '/api/ventas', { ...gratis, condicionVentaId: 2 });
    expect(r.statusCode).toBe(422);
    expect(json(r).error.codigo).toBe('regla');
  });
  it('un cajero ve solo los egresos que registró', async () => {
    const antes = json(await pedir('cajero', 'GET', '/api/caja/egresos')).total;
    expect((await pedir('admin', 'POST', '/api/caja/egresos', { beneficiarioId: 1, tipoEgresoId: 1, montoExento: 1234 })).statusCode).toBe(201);
    expect(json(await pedir('cajero', 'GET', '/api/caja/egresos')).total).toBe(antes);
    expect(json(await pedir('admin', 'GET', '/api/caja/egresos')).filas.some((e: { total: number }) => e.total === 1234)).toBe(true);
  });
});
