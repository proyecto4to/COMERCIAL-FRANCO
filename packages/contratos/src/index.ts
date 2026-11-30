/**
 * Contratos de la API de Franco Gestión: fuente única para el servidor (validación) y la web (tipos y formularios).
 * Convenciones: JSON en camelCase · importes en guaraníes enteros · fechas AAAA-MM-DD · instantes ISO 8601.
 * Errores: { error: { codigo, mensaje, detalles? } } con el estado HTTP correspondiente.
 */
import { z } from 'zod';

// ------------------------------------------------------------------ primitivas
// Tope del entero de PostgreSQL: un id mayor responde 400 en lugar de error interno (revisión, hallazgo 12).
export const zId = z.number().int().positive().max(2_147_483_647);
export const zIdOCero = z.number().int().nonnegative().max(2_147_483_647); // el sistema anterior usa 0 como registro real (vendedor 0)
export const zGuaranies = z.number().int().min(0).max(999_999_999_999);
export const zCantidad = z.number().positive().max(999_999)
  .refine((x) => Math.abs(Math.round(x * 1000) - x * 1000) < 1e-6, { message: 'Máximo 3 decimales' });
export const zFecha = z.iso.date();
const texto = (max: number) => z.string().trim().max(max);
const textoOpcional = (max: number) => z.string().trim().max(max).optional();

export const zPaginacion = z.object({
  pagina: z.coerce.number().int().min(1).default(1),
  porPagina: z.coerce.number().int().min(1).max(200).default(50),
});
export const zBusqueda = zPaginacion.extend({ q: z.string().trim().max(100).optional() });
export const zRangoFechas = z.object({ desde: zFecha, hasta: zFecha }).refine((r) => r.desde <= r.hasta, { message: 'El rango de fechas está invertido' });

// ------------------------------------------------------------------ autenticación
export const zIngreso = z.object({ usuario: z.string().trim().toLowerCase().min(1).max(40), clave: z.string().min(1).max(200) });
export const zCambioClave = z.object({ actual: z.string().min(1).max(200), nueva: z.string().min(10, 'La clave nueva debe tener al menos 10 caracteres').max(200) })
  .refine((x) => x.actual !== x.nueva, { message: 'La clave nueva debe ser distinta de la actual', path: ['nueva'] });

export const PERMISOS = ['ventas.ver', 'ventas.crear', 'ventas.anular', 'clientes.ver', 'clientes.editar', 'clientes.credito', 'productos.ver', 'productos.editar', 'productos.precios',
  'stock.ajustar', 'compras.ver', 'compras.registrar', 'cobranzas.ver', 'cobranzas.cobrar', 'caja.operar', 'caja.supervisar', 'presupuestos.gestionar',
  'informes.ver', 'admin.usuarios', 'admin.empresa', 'admin.auditoria'] as const;
export type Permiso = (typeof PERMISOS)[number];

export interface UsuarioSesion { id: number; usuario: string; nombre: string; roles: string[]; permisos: Permiso[]; debeCambiarClave: boolean }

// ------------------------------------------------------------------ maestros
export const zCliente = z.object({
  nombre: texto(100).min(1, 'El nombre es obligatorio'),
  ruc: textoOpcional(20),
  direccion: textoOpcional(255),
  telefono: textoOpcional(255),
  ciudadId: zId.optional(),
  tipoClienteId: zId.optional(),
  vendedorId: zIdOCero.optional(),
  limiteCredito: zGuaranies.optional(),
  observaciones: textoOpcional(255),
  codeudorNombre: textoOpcional(100),
  codeudorTelefono: textoOpcional(20),
  codeudorDireccion: textoOpcional(100),
  referencia1: textoOpcional(100),
  referencia2: textoOpcional(100),
  // Sin valor por defecto: al editar, omitirlo conserva el estado actual (revisión, hallazgo 1).
  suspendido: z.boolean().optional(),
  suspendidoObs: textoOpcional(500),
});
export type ClienteEntrada = z.infer<typeof zCliente>;

export const zProveedor = z.object({
  nombre: texto(150).min(1, 'El nombre es obligatorio'),
  ruc: texto(20).min(1, 'El RUC es obligatorio'),
  direccion: textoOpcional(100),
  telefono: textoOpcional(50),
  email: z.union([z.email().max(100), z.literal('')]).optional(),
  contacto: textoOpcional(50),
});
export type ProveedorEntrada = z.infer<typeof zProveedor>;

export const zProducto = z.object({
  codigoBarras: textoOpcional(20),
  descripcion: texto(100).min(1, 'La descripción es obligatoria'),
  precioVenta: zGuaranies,
  precioCompra: zGuaranies,
  precioVentaMinimo: zGuaranies.optional(),
  impuestoId: zId,
  marcaId: zId.optional(),
  rubroId: zId.optional(),
  stockMinimo: z.number().min(0).max(999_999).optional(),
  activo: z.boolean().default(true),
});
export type ProductoEntrada = z.infer<typeof zProducto>;

export const zCambioPrecios = z.object({
  rubroId: zId.optional(),
  marcaId: zId.optional(),
  productoIds: z.array(zId).max(5000).optional(),
  porcentaje: z.number().min(-90).max(500),
  redondearA: z.union([z.literal(1), z.literal(10), z.literal(50), z.literal(100), z.literal(500), z.literal(1000)]).default(50),
  aplicarA: z.enum(['venta', 'minimo', 'ambos']).default('venta'),
}).refine((x) => x.rubroId || x.marcaId || x.productoIds?.length, { message: 'Indique un rubro, una marca o una lista de productos' });
export type CambioPrecios = z.infer<typeof zCambioPrecios>;

// ------------------------------------------------------------------ ventas y cobranzas
const zLineaPrecio = z.object({ productoId: zId, cantidad: zCantidad, precioUnitario: zGuaranies });
export const zPlanCuotas = z.object({ cantidad: z.number().int().min(1).max(60), primerVencimiento: zFecha });

export const zVenta = z.object({
  clienteId: zIdOCero,
  condicionVentaId: zId,
  vendedorId: zIdOCero.optional(),
  puntoExpedicionId: zId,
  items: z.array(zLineaPrecio).min(1, 'Agregue al menos un producto').max(50),
  cuotas: zPlanCuotas.optional(),
  observaciones: textoOpcional(150),
});
export type VentaEntrada = z.infer<typeof zVenta>;

export const zAnulacion = z.object({ motivo: texto(150).min(3, 'Indique el motivo') });

export const zCobro = z.object({
  clienteId: zIdOCero,
  aplicaciones: z.array(z.object({
    ventaId: zId,
    cuotaId: zId.optional(),
    importe: zGuaranies.positive(),
    interesMoratorio: zGuaranies.default(0),
    interesPunitorio: zGuaranies.default(0),
  })).min(1).max(100),
  descripcion: textoOpcional(100),
});
export type CobroEntrada = z.infer<typeof zCobro>;

// ------------------------------------------------------------------ caja
export const DENOMINACIONES = [100_000, 50_000, 20_000, 10_000, 5_000, 2_000, 1_000, 500, 100, 50] as const;
export const zAperturaTurno = z.object({ montoApertura: zGuaranies });
export const zCierreTurno = z.object({
  // partialRecord: se informan solo las denominaciones contadas (z.record con enum exige todas en Zod 4).
  conteo: z.partialRecord(z.enum(DENOMINACIONES.map(String) as [string, ...string[]]), z.number().int().min(0).max(100_000)),
  observaciones: textoOpcional(150),
});
export const zEgreso = z.object({
  beneficiarioId: zId,
  tipoEgresoId: zId,
  montoExento: zGuaranies.default(0),
  montoGravado5: zGuaranies.default(0),
  montoGravado10: zGuaranies.default(0),
  numeroComprobante: z.number().int().nonnegative().optional(),
  observaciones: textoOpcional(255),
}).refine((e) => e.montoExento + e.montoGravado5 + e.montoGravado10 > 0, { message: 'El egreso debe tener un importe' });
export type EgresoEntrada = z.infer<typeof zEgreso>;

// ------------------------------------------------------------------ compras, stock y presupuestos
export const zCompra = z.object({
  proveedorId: zId,
  numero: z.number().int().positive(),
  fecha: zFecha,
  condicion: z.enum(['contado', 'credito']),
  condicionVentaId: zId,
  items: z.array(zLineaPrecio).min(1).max(200),
  actualizarPrecioCompra: z.boolean().default(true),
  observaciones: textoOpcional(150),
});
export type CompraEntrada = z.infer<typeof zCompra>;

export const zPagoProveedor = z.object({
  proveedorId: zId,
  aplicaciones: z.array(z.object({ compraId: zId, importe: zGuaranies.positive() })).min(1).max(100),
});
export type PagoProveedorEntrada = z.infer<typeof zPagoProveedor>;

export const zAjuste = z.object({
  signo: z.union([z.literal(1), z.literal(-1)]),
  motivoId: zId.optional(),
  descripcion: texto(150).min(3, 'Describa el motivo del ajuste'),
  items: z.array(z.object({ productoId: zId, cantidad: zCantidad })).min(1).max(200),
});
export type AjusteEntrada = z.infer<typeof zAjuste>;

export const zPresupuesto = z.object({
  clienteId: zIdOCero,
  vendedorId: zIdOCero,
  items: z.array(zLineaPrecio).min(1).max(50),
  observaciones: textoOpcional(150),
});
export type PresupuestoEntrada = z.infer<typeof zPresupuesto>;
export const zConversionPresupuesto = z.object({ condicionVentaId: zId, puntoExpedicionId: zId, cuotas: zPlanCuotas.optional() });

// ------------------------------------------------------------------ catálogos editables (alta y edición)
/** Metadatos de cada catálogo: la API valida y la web arma el formulario a partir de la MISMA definición. */
export const TIPOS_CATALOGO = ['marcas', 'rubros', 'ciudades', 'tipos-cliente', 'vendedores', 'bancos', 'grupos-egreso', 'tipos-egreso', 'beneficiarios', 'motivos-ajuste'] as const;
export type TipoCatalogo = (typeof TIPOS_CATALOGO)[number];
export interface CampoCatalogo { campo: string; etiqueta: string; tipo: 'texto' | 'entero' | 'booleano' | 'signo' | 'grupo'; obligatorio?: boolean; max?: number }
const nombre = (max: number): CampoCatalogo => ({ campo: 'nombre', etiqueta: 'Nombre', tipo: 'texto', obligatorio: true, max });
// Los largos máximos son los de las columnas del sistema anterior.
export const CATALOGOS_EDITABLES: Record<TipoCatalogo, { titulo: string; campos: CampoCatalogo[] }> = {
  marcas: { titulo: 'Marcas', campos: [nombre(40)] },
  rubros: { titulo: 'Rubros', campos: [nombre(255)] },
  ciudades: { titulo: 'Ciudades', campos: [nombre(100), { campo: 'departamento', etiqueta: 'Departamento', tipo: 'texto', max: 100 }, { campo: 'pais', etiqueta: 'País', tipo: 'texto', max: 50 }] },
  'tipos-cliente': { titulo: 'Tipos de cliente', campos: [nombre(40), { campo: 'porcentajeAumento', etiqueta: 'Aumento de precio (%)', tipo: 'entero' }] },
  vendedores: { titulo: 'Vendedores', campos: [nombre(150), { campo: 'telefonos', etiqueta: 'Teléfonos', tipo: 'texto', max: 50 }, { campo: 'activo', etiqueta: 'Activo', tipo: 'booleano' }] },
  bancos: { titulo: 'Bancos', campos: [nombre(50), { campo: 'ruc', etiqueta: 'RUC', tipo: 'texto', max: 20 }, { campo: 'direccion', etiqueta: 'Dirección', tipo: 'texto', max: 50 },
    { campo: 'telefonos', etiqueta: 'Teléfonos', tipo: 'texto', max: 50 }] },
  'grupos-egreso': { titulo: 'Grupos de egreso', campos: [nombre(150)] },
  'tipos-egreso': { titulo: 'Tipos de egreso', campos: [nombre(100), { campo: 'grupoId', etiqueta: 'Grupo', tipo: 'grupo' }] },
  beneficiarios: { titulo: 'Beneficiarios de egresos', campos: [nombre(150), { campo: 'ruc', etiqueta: 'RUC', tipo: 'texto', obligatorio: true, max: 20 },
    { campo: 'direccion', etiqueta: 'Dirección', tipo: 'texto', max: 100 }, { campo: 'telefono', etiqueta: 'Teléfono', tipo: 'texto', max: 50 }] },
  'motivos-ajuste': { titulo: 'Motivos de ajuste de stock', campos: [nombre(100), { campo: 'signo', etiqueta: 'Tipo de ajuste', tipo: 'signo', obligatorio: true }] },
};

export function esquemaCatalogo(tipo: TipoCatalogo) {
  const forma: Record<string, z.ZodType> = {};
  for (const c of CATALOGOS_EDITABLES[tipo].campos) {
    if (c.tipo === 'texto') {
      const t = z.string().trim().max(c.max ?? 100);
      forma[c.campo] = c.obligatorio ? t.min(1, `${c.etiqueta}: obligatorio`) : t.optional();
    } else if (c.tipo === 'entero') forma[c.campo] = z.number().int().min(0).max(1000).optional();
    else if (c.tipo === 'booleano') forma[c.campo] = z.boolean().default(true);
    else if (c.tipo === 'signo') forma[c.campo] = z.union([z.literal(1), z.literal(-1)]);
    else forma[c.campo] = zId.optional();
  }
  return z.object(forma);
}

// ------------------------------------------------------------------ informes
export const zInformeVentas = z.object({ desde: zFecha, hasta: zFecha, agrupar: z.enum(['dia', 'mes', 'producto', 'rubro', 'vendedor', 'cliente']).default('dia') });

// ------------------------------------------------------------------ administración
export const zUsuarioNuevo = z.object({
  usuario: z.string().trim().toLowerCase().regex(/^[a-z0-9._-]{3,40}$/, 'Use de 3 a 40 letras minúsculas, números, punto, guion o guion bajo'),
  nombre: texto(60).min(1),
  roles: z.array(z.string()).min(1, 'Asigne al menos un rol'),
  claveTemporal: z.string().min(10).max(200),
});
export const zUsuarioEdicion = z.object({ nombre: texto(60).min(1), roles: z.array(z.string()).min(1), activo: z.boolean() });
export const zRestablecerClave = z.object({ claveTemporal: z.string().min(10).max(200) });
export const zEmpresa = z.object({
  razonSocial: texto(100).min(1),
  ruc: textoOpcional(20),
  telefono: textoOpcional(50),
  direccion: textoOpcional(150),
  itemsPorFactura: z.number().int().min(1).max(100),
  copiasFactura: z.number().int().min(1).max(5),
});
export const zTimbrado = z.object({
  numero: z.string().regex(/^\d{8}$/, 'El timbrado tiene 8 dígitos'),
  vigenteDesde: zFecha,
  vigenteHasta: zFecha,
  numeroDesde: z.number().int().min(1),
  numeroHasta: z.number().int().max(9_999_999),
}).refine((t) => t.vigenteDesde <= t.vigenteHasta && t.numeroDesde <= t.numeroHasta, { message: 'Rango de vigencia o de números inválido' });
export const zPuntoExpedicion = z.object({
  establecimiento: z.string().regex(/^\d{3}$/),
  punto: z.string().regex(/^\d{3}$/),
  descripcion: texto(100).min(1),
  proximoNumero: z.number().int().min(1).max(9_999_999),
  timbradoId: zId.optional(),
  activo: z.boolean(),
});
export const zFiltroAuditoria = zPaginacion.extend({ desde: zFecha.optional(), hasta: zFecha.optional(), entidad: z.string().max(60).optional(), usuarioId: z.coerce.number().int().optional() });

// ------------------------------------------------------------------ respuestas (tipos)
export interface Pagina<T> { filas: T[]; total: number; pagina: number; porPagina: number }
export interface ErrorApi { error: { codigo: string; mensaje: string; detalles?: unknown } }

export interface Catalogos {
  impuestos: { id: number; nombre: string; tasa: number }[];
  condicionesVenta: { id: number; nombre: string; tipo: 'contado' | 'credito'; dias: number | null }[];
  vendedores: { id: number; nombre: string; activo: boolean }[];
  marcas: { id: number; nombre: string }[];
  rubros: { id: number; nombre: string }[];
  ciudades: { id: number; nombre: string }[];
  bancos: { id: number; nombre: string }[];
  tiposCliente: { id: number; nombre: string }[];
  tiposEgreso: { id: number; nombre: string; grupo: string | null }[];
  beneficiarios: { id: number; nombre: string }[];
  motivosAjuste: { id: number; nombre: string; signo: 1 | -1 }[];
  puntosExpedicion: { id: number; establecimiento: string; punto: string; descripcion: string; activo: boolean; proximoNumero: number }[];
}

export interface ClienteResumen { id: number; nombre: string; ruc: string | null; telefono: string | null; suspendido: boolean; saldo: number }
export interface Cliente extends ClienteResumen { direccion: string | null; ciudadId: number | null; tipoClienteId: number | null; vendedorId: number | null; limiteCredito: number | null;
  observaciones: string | null; codeudorNombre: string | null; codeudorTelefono: string | null; codeudorDireccion: string | null; referencia1: string | null; referencia2: string | null;
  suspendidoObs: string | null; estadoRuc: 'valido' | 'dv_incorrecto' | 'sin_dv' | 'formato' }
export interface CuentaCliente {
  ventasPendientes: { id: number; numero: number; fecha: string; total: number; cobrado: number; saldo: number }[];
  cuotas: { id: number; ventaId: number; ventaNumero: number; numero: number; vencimiento: string; monto: number; saldo: number; diasAtraso: number; moratorio: number; punitorio: number }[];
  saldoTotal: number;
}

export interface ProductoResumen { id: number; codigoBarras: string | null; descripcion: string; precioVenta: number; precioVentaMinimo: number | null; stock: number;
  stockMinimo: number | null; tasa: number; impuestoId: number; activo: boolean; marca: string | null; rubro: string | null }
export interface Producto extends ProductoResumen { precioCompra: number; marcaId: number | null; rubroId: number | null }
export interface MovimientoStock { id: number; fecha: string; tipo: string; cantidad: number; documentoTipo: string | null; documentoId: number | null; usuario: string | null; observacion: string | null }

export interface VentaResumen { id: number; numero: number; numeroFormateado: string; fecha: string; cliente: string; condicion: 'contado' | 'credito';
  estado: 'cobrada' | 'pendiente' | 'anulada' | 'borrador'; total: number; serieHistorica: 'negativa' | 'millon' | 'normal' | null }
export interface VentaDetalle extends VentaResumen {
  clienteId: number; ruc: string | null; vendedor: string | null; observaciones: string | null; motivoAnulacion: string | null;
  items: { id: number; productoId: number; descripcion: string; cantidad: number; precioUnitario: number; importe: number; tasa: number }[];
  cuotas: { id: number; numero: number; vencimiento: string; monto: number; saldo: number; estado: 'pendiente' | 'pagada' }[];
  iva: { gravado10: number; gravado5: number; exento: number; iva10: number; iva5: number; ivaTotal: number };
  empresa: { razonSocial: string | null; ruc: string | null; direccion: string | null; telefono: string | null } | null;
  timbrado: { numero: string | null; vigenteDesde: string | null; vigenteHasta: string | null } | null;
}

export interface ResumenTurno { apertura: number; ventasContado: number; cobrosEfectivo: number; egresos: number; pagosProveedorEfectivo: number;
  esperadoSistemaAnterior: number; esperadoEnCaja: number }
export interface Turno { id: number; numero: number; apertura: string; cierre: string | null; usuario: string; montoApertura: number; estado: 'abierto' | 'cerrado';
  montoDeclarado: number | null; diferencia: number | null; resumen: ResumenTurno }

export interface Tablero {
  ventasHoy: number; cantidadVentasHoy: number; ventasMes: number; cobrosMes: number; saldoPorCobrar: number; cuotasVencidas: number;
  productosBajoMinimo: number; turnoAbierto: boolean; ultimasVentas: VentaResumen[]; ventasPorDia: { fecha: string; total: number }[];
}

/** Mapa de rutas de la API (documentación viva; el servidor registra exactamente estas). */
export const RUTAS = {
  salud: 'GET /api/salud',
  ingresar: 'POST /api/auth/ingresar', salir: 'POST /api/auth/salir', yo: 'GET /api/auth/yo', cambiarClave: 'POST /api/auth/cambiar-clave',
  catalogos: 'GET /api/catalogos',
  catalogo: 'GET /api/catalogos/:tipo', catalogoCrear: 'POST /api/catalogos/:tipo', catalogoEditar: 'PUT /api/catalogos/:tipo/:id',
  clientes: 'GET /api/clientes', cliente: 'GET /api/clientes/:id', clienteCrear: 'POST /api/clientes', clienteEditar: 'PUT /api/clientes/:id', clienteCuenta: 'GET /api/clientes/:id/cuenta',
  proveedores: 'GET /api/proveedores', proveedorCrear: 'POST /api/proveedores', proveedorEditar: 'PUT /api/proveedores/:id',
  productos: 'GET /api/productos', producto: 'GET /api/productos/:id', productoCrear: 'POST /api/productos', productoEditar: 'PUT /api/productos/:id',
  productoMovimientos: 'GET /api/productos/:id/movimientos', cambioPrecios: 'POST /api/productos/precios',
  ventas: 'GET /api/ventas', venta: 'GET /api/ventas/:id', ventaCrear: 'POST /api/ventas', ventaAnular: 'POST /api/ventas/:id/anular',
  cobros: 'GET /api/cobros', cobro: 'GET /api/cobros/:id', cobroCrear: 'POST /api/cobros', cobroAnular: 'POST /api/cobros/:id/anular', deudores: 'GET /api/cobranzas/deudores',
  turno: 'GET /api/caja/turno', turnoAbrir: 'POST /api/caja/turno/abrir', turnoCerrar: 'POST /api/caja/turno/cerrar', turnos: 'GET /api/caja/turnos', turnoCerrarAdministrativo: 'POST /api/caja/turnos/:id/cerrar',
  egresos: 'GET /api/caja/egresos', egresoCrear: 'POST /api/caja/egresos',
  compras: 'GET /api/compras', compra: 'GET /api/compras/:id', compraCrear: 'POST /api/compras', compraAnular: 'POST /api/compras/:id/anular',
  pagosProveedor: 'GET /api/pagos-proveedor', pagoProveedorCrear: 'POST /api/pagos-proveedor',
  ajustes: 'GET /api/ajustes', ajusteCrear: 'POST /api/ajustes',
  presupuestos: 'GET /api/presupuestos', presupuesto: 'GET /api/presupuestos/:id', presupuestoCrear: 'POST /api/presupuestos', presupuestoConvertir: 'POST /api/presupuestos/:id/convertir',
  tablero: 'GET /api/informes/tablero', informeVentas: 'GET /api/informes/ventas', informeIva: 'GET /api/informes/iva', informeCuentas: 'GET /api/informes/cuentas-por-cobrar',
  informeStock: 'GET /api/informes/stock', informeCaja: 'GET /api/informes/caja',
  usuarios: 'GET /api/admin/usuarios', usuarioCrear: 'POST /api/admin/usuarios', usuarioEditar: 'PUT /api/admin/usuarios/:id', usuarioRestablecer: 'POST /api/admin/usuarios/:id/restablecer-clave',
  roles: 'GET /api/admin/roles', auditoria: 'GET /api/admin/auditoria', empresa: 'GET /api/admin/empresa', empresaEditar: 'PUT /api/admin/empresa',
  timbrados: 'GET /api/admin/timbrados', timbradoCrear: 'POST /api/admin/timbrados', puntos: 'GET /api/admin/puntos-expedicion', puntoCrear: 'POST /api/admin/puntos-expedicion', puntoEditar: 'PUT /api/admin/puntos-expedicion/:id',
  migracion: 'GET /api/admin/migracion',
} as const;
