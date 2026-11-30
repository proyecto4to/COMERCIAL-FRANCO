/** Catálogos: todos juntos para los formularios y, por tipo, alta y edición (marcas, rubros, ciudades, bancos…). */
import type { FastifyInstance } from 'fastify';
import { z } from 'zod';
import { CATALOGOS_EDITABLES, TIPOS_CATALOGO, esquemaCatalogo, type Catalogos, type Permiso, type TipoCatalogo } from '@franco/contratos';
import { enTransaccion, type Pool } from '../db.ts';
import { noEncontrado } from '../errores.ts';
import { auditar, requiere } from '../seguridad.ts';

/** Tabla, columnas (campo del contrato → columna) y permiso necesario de cada catálogo editable. */
const TABLAS: Record<TipoCatalogo, { tabla: string; columnas: Record<string, string>; permiso: Permiso }> = {
  marcas: { tabla: 'marcas', columnas: { nombre: 'nombre' }, permiso: 'productos.editar' },
  rubros: { tabla: 'rubros', columnas: { nombre: 'nombre' }, permiso: 'productos.editar' },
  ciudades: { tabla: 'ciudades', columnas: { nombre: 'nombre', departamento: 'departamento', pais: 'pais' }, permiso: 'clientes.editar' },
  'tipos-cliente': { tabla: 'tipos_cliente', columnas: { nombre: 'nombre', porcentajeAumento: 'porcentaje_aumento' }, permiso: 'clientes.editar' },
  vendedores: { tabla: 'vendedores', columnas: { nombre: 'nombre', telefonos: 'telefonos', activo: 'activo' }, permiso: 'admin.empresa' },
  bancos: { tabla: 'bancos', columnas: { nombre: 'nombre', ruc: 'ruc', direccion: 'direccion', telefonos: 'telefonos' }, permiso: 'admin.empresa' },
  'grupos-egreso': { tabla: 'grupos_egreso', columnas: { nombre: 'nombre' }, permiso: 'admin.empresa' },
  'tipos-egreso': { tabla: 'tipos_egreso', columnas: { nombre: 'nombre', grupoId: 'grupo_id' }, permiso: 'admin.empresa' },
  beneficiarios: { tabla: 'beneficiarios_egreso', columnas: { nombre: 'nombre', ruc: 'ruc', direccion: 'direccion', telefono: 'telefono' }, permiso: 'admin.empresa' },
  'motivos-ajuste': { tabla: 'motivos_ajuste', columnas: { nombre: 'nombre', signo: 'signo' }, permiso: 'admin.empresa' },
};
const zTipo = z.object({ tipo: z.enum(TIPOS_CATALOGO) });
const zTipoId = zTipo.extend({ id: z.coerce.number().int().nonnegative() });

export async function rutasCatalogos(app: FastifyInstance, { pool }: { pool: Pool }) {
  app.get('/api/catalogos', { preHandler: requiere() }, async (): Promise<Catalogos> => {
    const q = async (sql: string) => (await pool.query(sql)).rows;
    const [impuestos, condicionesVenta, vendedores, marcas, rubros, ciudades, bancos, tiposCliente, tiposEgreso, beneficiarios, motivosAjuste, puntosExpedicion] = await Promise.all([
      q('SELECT id, nombre, tasa FROM app.impuestos ORDER BY tasa DESC, id'),
      q(`SELECT id, COALESCE(trim(nombre), 'Condición ' || id) AS nombre, tipo, dias FROM app.condiciones_venta ORDER BY id`),
      q(`SELECT id, COALESCE(nombre, 'Vendedor ' || id) AS nombre, activo FROM app.vendedores ORDER BY nombre`),
      q(`SELECT id, nombre FROM app.marcas WHERE nombre IS NOT NULL ORDER BY nombre`),
      q(`SELECT id, nombre FROM app.rubros WHERE nombre IS NOT NULL ORDER BY nombre`),
      q(`SELECT id, nombre FROM app.ciudades WHERE nombre IS NOT NULL ORDER BY nombre`),
      q(`SELECT id, nombre FROM app.bancos WHERE nombre IS NOT NULL ORDER BY nombre`),
      q(`SELECT id, nombre FROM app.tipos_cliente WHERE nombre IS NOT NULL ORDER BY nombre`),
      q(`SELECT t.id, t.nombre, g.nombre AS grupo FROM app.tipos_egreso t LEFT JOIN app.grupos_egreso g ON g.id = t.grupo_id WHERE t.nombre IS NOT NULL ORDER BY t.nombre`),
      q(`SELECT id, nombre FROM app.beneficiarios_egreso ORDER BY nombre`),
      q(`SELECT id, nombre, signo FROM app.motivos_ajuste ORDER BY signo DESC, nombre`),
      q(`SELECT id, establecimiento, punto, descripcion, activo, proximo_numero AS "proximoNumero" FROM app.puntos_expedicion ORDER BY establecimiento, punto`),
    ]);
    return { impuestos, condicionesVenta, vendedores, marcas, rubros, ciudades, bancos, tiposCliente, tiposEgreso, beneficiarios, motivosAjuste, puntosExpedicion } as Catalogos;
  });

  // Permiso según el catálogo pedido (se verifica antes de validar el cuerpo).
  const permisoDe = async (req: import('fastify').FastifyRequest) => requiere(TABLAS[zTipo.parse(req.params).tipo].permiso)(req);

  app.get('/api/catalogos/:tipo', { preHandler: permisoDe }, async (req) => {
    const { tipo } = zTipo.parse(req.params);
    const t = TABLAS[tipo];
    const columnas = Object.entries(t.columnas).map(([campo, col]) => `${col} AS "${campo}"`).join(', ');
    return (await pool.query(`SELECT id, ${columnas} FROM app.${t.tabla} ORDER BY nombre NULLS LAST, id`)).rows;
  });

  app.post('/api/catalogos/:tipo', { preHandler: permisoDe }, async (req, reply) => {
    const { tipo } = zTipo.parse(req.params);
    const t = TABLAS[tipo];
    const e = esquemaCatalogo(tipo).parse(req.body) as Record<string, unknown>;
    const campos = CATALOGOS_EDITABLES[tipo].campos.map((c) => c.campo);
    const id = await enTransaccion(pool, async (c) => {
      const r = await c.query(`INSERT INTO app.${t.tabla} (${campos.map((k) => t.columnas[k]).join(', ')}, creado_por, creado_en)
        VALUES (${campos.map((_, i) => `$${i + 1}`).join(', ')}, $${campos.length + 1}, LOCALTIMESTAMP(3)) RETURNING id`, [...campos.map((k) => e[k] ?? null), req.usuario!.id]);
      await auditar(c, req, 'catalogo_creado', t.tabla, r.rows[0].id, { nombre: e.nombre });
      return r.rows[0].id as number;
    });
    return reply.status(201).send({ id });
  });

  app.put('/api/catalogos/:tipo/:id', { preHandler: permisoDe }, async (req, reply) => {
    const { tipo, id } = zTipoId.parse(req.params);
    const t = TABLAS[tipo];
    const e = esquemaCatalogo(tipo).parse(req.body) as Record<string, unknown>;
    const campos = CATALOGOS_EDITABLES[tipo].campos.map((c) => c.campo);
    await enTransaccion(pool, async (c) => {
      const r = await c.query(`UPDATE app.${t.tabla} SET ${campos.map((k, i) => `${t.columnas[k]} = $${i + 1}`).join(', ')} WHERE id = $${campos.length + 1}`,
        [...campos.map((k) => e[k] ?? null), id]);
      if (!r.rowCount) throw noEncontrado('El registro');
      await auditar(c, req, 'catalogo_editado', t.tabla, id, { nombre: e.nombre });
    });
    return reply.status(204).send();
  });
}
