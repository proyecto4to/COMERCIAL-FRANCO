/**
 * Capa B · transformación declarativa de la capa A (esquema origen) al modelo modernizado (esquema app).
 *
 * Garantías:
 *  - Cobertura total: cada tabla y cada columna del origen está mapeada o excluida con justificación; si falta
 *    alguna, la carga no empieza.
 *  - Carga atómica: una sola transacción. Si algo falla, no queda nada a medias.
 *  - Verificación de ida y vuelta: cada valor del destino se vuelve a convertir al formato del origen y se compara
 *    fila por fila con el original (texto en intercalación binaria, flotantes exactos, códigos invertidos).
 *  - Ninguna corrección silenciosa: toda transformación que cambia la forma de un dato (0 → NULL) deja registro
 *    suficiente para revertirla, y toda anomalía del dato heredado queda en migracion.anomalias.
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import type pg from 'pg';
import { id } from './entorno.ts';
import { log, registrarPunto } from './registro.ts';

type Valor = string | boolean;
type Consultable = pg.Pool | pg.PoolClient;

export interface Col {
  d: string;                         // columna destino
  o?: string;                        // columna del origen que representa
  oo?: string[];                     // otras columnas del origen que también representa
  e?: string;                        // expresión de carga (por defecto, la columna del origen)
  codigos?: Record<string, Valor>;   // traducción biyectiva de códigos
  ceroANulo?: boolean;               // 0 usado como «sin valor» → NULL (registrado y reversible)
  inv?: string;                      // reconstrucción del valor original a partir de d
  ok?: string;                       // predicado propio de verificación (columnas derivadas)
  regla?: string;                    // descripción legible de la transformación
}

export interface Mapeo {
  entidad: string;
  origen: string;
  destino: string;
  clave?: string;
  desplazamiento?: number;
  fijas?: Record<string, string>;
  discriminador?: string;            // condición sobre d que identifica las filas de este origen
  desde?: string;                    // FROM alternativo para la carga (alias o)
  filaUnica?: boolean;
  multiconjunto?: Record<string, string>; // sin clave: columna origen → reconstrucción desde d
  cols: Col[];
}

const c = (d: string, o: string, extra: Partial<Col> = {}): Col => ({ d, o, ...extra });
const AUD: Col[] = [c('creado_por', 'idusuario'), c('creado_en', 'fechareg')];
const SN = { S: true, N: false };
const anulado = (d: string): Col => ({
  d, e: "COALESCE(o.tipoestado = 'A', false)", ok: `d.${d} = COALESCE(o.tipoestado = 'A', false)`,
  regla: 'TipoEstado A → anulado; el código original queda en estado_legado',
});
const colsProveedor = (): Col[] => [c('nombre', 'descripcion'), c('ruc', 'ruc'), c('direccion', 'direccion'), c('telefono', 'telefono'), c('fax', 'fax'),
  c('fecha_incorporacion_texto', 'fechaincorporacion'), c('contacto', 'nombrecontacto'), c('codigo_interno', 'codigointerno'),
  c('ciudad_legado', 'idciudad', { regla: 'char(4) sin relación con M_Ciudad: se conserva como texto' }), c('email', 'correoelectronico'), c('web', 'web'), ...AUD];

// COLLATE "C": la intercalación del origen (insensible a mayúsculas, no determinista) no admite expresiones regulares.
const LOGIN_BASE = `trim(both '.' from regexp_replace(lower(app.unaccent('app.unaccent'::regdictionary, coalesce(u.descripcion::text COLLATE "C", ''))), '[^a-z0-9]+', '.', 'g'))`;

/** Tablas del origen que no pasan a la capa B (siguen íntegras en la capa A). */
export const EXCLUIDAS: Record<string, string> = {
  dtproperties: 'Metadatos del diseñador de diagramas de SQL Server (no son datos del negocio). Se conservan completos en la capa A (origen.dtproperties).',
};

export const MAPEOS: Mapeo[] = [
  // ---------------- Catálogos ----------------
  { entidad: 'Ciudades', origen: 'm_ciudad', destino: 'ciudades', clave: 'idciudad', cols: [c('nombre', 'descripcion'), c('departamento', 'departamento'), c('pais', 'pais'), ...AUD] },
  { entidad: 'Bancos', origen: 'm_banco', destino: 'bancos', clave: 'idbanco', cols: [c('nombre', 'descripcion'), c('ruc', 'ruc'), c('direccion', 'direccion'), c('telefonos', 'telefonos'), ...AUD] },
  { entidad: 'Marcas', origen: 'm_marca', destino: 'marcas', clave: 'idmarca', cols: [c('nombre', 'descripcion'), ...AUD] },
  { entidad: 'Rubros', origen: 'm_tipoproducto', destino: 'rubros', clave: 'idtipoproducto', cols: [c('nombre', 'descripcion'), ...AUD] },
  { entidad: 'Tipos de envase', origen: 'm_tipoenvase', destino: 'tipos_envase', clave: 'idtipoenvase', cols: [c('nombre', 'descripcion'), ...AUD] },
  { entidad: 'Impuestos', origen: 'm_impuesto', destino: 'impuestos', clave: 'idimpuesto', cols: [c('nombre', 'descripcion'),
    c('tipo', 'tipoimpuesto', { codigos: { G: 'gravado', E: 'exento' } }), c('tasa', 'porcrecargo', { regla: 'Tasa = PorcRecargo (verificado: 10 / 0 / 5)' }), ...AUD] },
  { entidad: 'Condiciones de venta', origen: 'm_condicionventa', destino: 'condiciones_venta', clave: 'idcondicionventa', cols: [c('nombre', 'descripcion'),
    c('tipo', 'tipofactura', { codigos: { C: 'contado', R: 'credito' } }), c('dias', 'cantidaddias'), c('porcentaje_aumento', 'porcaumento'), c('vencimiento_fijo', 'fechavenc'), ...AUD] },
  { entidad: 'Tipos de cliente', origen: 'm_tipocliente', destino: 'tipos_cliente', clave: 'idtipocliente', cols: [c('nombre', 'descripcion'), c('porcentaje_aumento', 'aumentar'), ...AUD] },
  { entidad: 'Vendedores', origen: 'm_vendedor', destino: 'vendedores', clave: 'idvendedor', cols: [c('nombre', 'descripcion'), c('fecha_nacimiento', 'fechanac'),
    c('direccion', 'direccion'), c('telefonos', 'telefonos'), c('comision', 'comision'), c('estado_legado', 'tipoestado'),
    { d: 'activo', e: 'true', ok: 'd.activo', regla: 'Todos activos: el significado de TipoEstado en vendedores no está verificado; el código queda en estado_legado (decisión D-04)' },
    c('ciudad_id', 'idciudad'), c('email', 'email'), ...AUD] },
  { entidad: 'Repartidores', origen: 'm_repartidor', destino: 'repartidores', clave: 'idrepartidor', cols: [c('nombre', 'descripcion'), c('direccion', 'direccion'),
    c('telefonos', 'telefonos'), c('ciudad_id', 'idciudad'), c('email', 'email'), c('comision', 'comision'), ...AUD] },
  { entidad: 'Zonas de venta', origen: 'm_zonaventa', destino: 'zonas_venta', clave: 'idzonaventa', cols: [c('nombre', 'descripcion'), ...AUD] },
  { entidad: 'Cadenas', origen: 'm_cadena', destino: 'cadenas', clave: 'idcadena', cols: [c('nombre', 'descripcion'), ...AUD] },
  { entidad: 'Motivos de ajuste positivo', origen: 'm_tipoajustepositivo', destino: 'motivos_ajuste', clave: 'idtipoajustepositivo',
    discriminador: "d.origen_tabla = 'M_TipoAjustePositivo'", fijas: { signo: '1', origen_tabla: "'M_TipoAjustePositivo'" },
    cols: [c('nombre', 'descripcion'), c('origen_id', 'idtipoajustepositivo'), ...AUD] },
  { entidad: 'Motivos de ajuste negativo', origen: 'm_tipoajustenegativo', destino: 'motivos_ajuste', clave: 'idtipoajustenegativo', desplazamiento: 1000,
    discriminador: "d.origen_tabla = 'M_TipoAjusteNegativo'", fijas: { signo: '-1', origen_tabla: "'M_TipoAjusteNegativo'" },
    cols: [c('nombre', 'descripcion'), c('origen_id', 'idtipoajustenegativo'), ...AUD] },
  { entidad: 'Grupos de egreso', origen: 'm_tipogrupoegreso', destino: 'grupos_egreso', clave: 'idtipogrupoegreso', cols: [c('nombre', 'descripcion'), ...AUD] },
  { entidad: 'Tipos de egreso', origen: 'm_tipoegreso', destino: 'tipos_egreso', clave: 'idtipoegreso', cols: [c('nombre', 'descripcion'), c('grupo_id', 'idtipogrupoegreso'), ...AUD] },
  { entidad: 'Beneficiarios de egresos', origen: 'm_proveedoregreso', destino: 'beneficiarios_egreso', clave: 'idproveedoregreso', cols: colsProveedor() },
  { entidad: 'Tipos de movimiento de caja', origen: 'm_tipoegresoingreso', destino: 'tipos_movimiento_caja', clave: 'idtipoegresoingreso', cols: [c('nombre', 'descripcion'), ...AUD] },
  { entidad: 'Timbrados', origen: 'm_timbrado', destino: 'timbrados', clave: 'idtimbrado', cols: [c('descripcion', 'descripcion'), c('valido_hasta', 'validohasta'),
    c('cantidad_talonarios', 'cantidadtalonarios'), c('numero_desde', 'nrofacturadesde'), c('numero_hasta', 'nrofacturahasta'), ...AUD] },

  // ---------------- Maestros ----------------
  { entidad: 'Clientes', origen: 'm_cliente', destino: 'clientes', clave: 'idcliente', cols: [c('nombre', 'descripcion'), c('ruc', 'ruc'), c('direccion', 'direccion'),
    c('telefono', 'telefono'), c('codeudor_nombre', 'descripcioncodeudor'), c('codeudor_telefono', 'telefonocodeudor'), c('codeudor_direccion', 'direccioncodeudor'),
    c('referencia1', 'descripcionreferencia1'), c('referencia2', 'descripcionreferencia2'), c('observaciones', 'obs'), c('comentario', 'comentario'), c('ciudad_id', 'idciudad'),
    c('credito_monto', 'creditomonto'), c('credito_fecha', 'creditofecha'), c('credito_obs', 'creditoobs'), c('codigo_interno', 'codigointerno'), c('contacto', 'nombrecontacto'),
    c('suspendido_legado', 'tiposuspendido'),
    { d: 'suspendido', e: "COALESCE(o.tiposuspendido = 'S', false)", ok: "d.suspendido = COALESCE(o.tiposuspendido = 'S', false)", regla: 'S → suspendido; N o vacío → no suspendido (S_Diccionario: S/SUSPENDIDO, N/No SUSPENDIDO)' },
    c('suspendido_obs', 'suspendidoobs'), c('cadena_id', 'idcadena'), c('vendedor_id', 'idvendedor'), c('repartidor_id', 'idrepartidor'), c('zona_venta_id', 'idzonaventa'),
    c('limite_credito', 'limitecredito'), c('tipo_cliente_id', 'idtipocliente'), ...AUD] },
  { entidad: 'Proveedores', origen: 'm_proveedor', destino: 'proveedores', clave: 'idproveedor', cols: colsProveedor() },
  { entidad: 'Productos', origen: 'm_producto', destino: 'productos', clave: 'idproducto', cols: [c('codigo_barras', 'codigobarra'), c('descripcion', 'descripcion'),
    c('precio_venta', 'precioventa'), c('precio_compra', 'preciocompra'), c('precio_venta_minimo', 'precioventaminimo'),
    c('impuesto_id', 'idimpuesto', { regla: 'Flotante → entero (verificado: solo 1, 2 y 3)' }),
    c('marca_id', 'idmarca', { ceroANulo: true }), c('rubro_id', 'idtipoproducto', { ceroANulo: true }), c('tipo_envase_id', 'idtipoenvase', { ceroANulo: true }),
    c('stock_minimo', 'cantidadminima'), c('estado_legado', 'tipoestado'),
    { d: 'activo', e: "o.tipoestado IS DISTINCT FROM 'I'", ok: "d.activo = (o.tipoestado IS DISTINCT FROM 'I')", regla: 'A → activo, I → inactivo (S_Diccionario: A/Activo, I/InActivo)' },
    c('comision_vendedor', 'comisionvendedor'), c('comision_repartidor', 'comisionrepartido'), c('unidades_por_caja', 'cantidadporcaja'),
    c('unidad_medida_legado', 'idunidadmedida'), c('total_vendido_legado', 'totalvend'),
    { d: 'stock_actual', o: 'cantidadactual', e: '0', ok: 'd.stock_actual::float8 = COALESCE(o.cantidadactual, 0)',
      regla: 'Entra como movimiento «saldo_inicial_migracion» del libro de stock; el saldo resultante es igual a CantidadActual' }, ...AUD] },

  // ---------------- Caja y ventas ----------------
  { entidad: 'Turnos de caja (arqueos)', origen: 't_arqueo', destino: 'turnos_caja', clave: 'idarqueo', cols: [c('numero', 'nroarqueo'), c('apertura', 'fechahoraapertura'),
    c('cierre', 'fechahoracierre'), c('usuario_id', 'idusuarioarqueo'), c('monto_apertura', 'montoapertura'), c('observaciones', 'obs'),
    c('estado', 'tipoestado', { codigos: { C: 'cerrado', A: 'abierto' } }), ...AUD] },
  { entidad: 'Ventas (facturas)', origen: 't_facturacliente', destino: 'ventas', clave: 'idfacturacliente', cols: [c('numero', 'nrofacturacliente'),
    c('condicion', 'tipofactura', { codigos: { C: 'contado', R: 'credito' } }), c('fecha', 'fecha'), c('cliente_id', 'idcliente'), c('condicion_venta_id', 'idcondicionventa'),
    c('vendedor_id', 'idvendedor'), c('repartidor_id', 'idrepartidor', { ceroANulo: true }),
    c('estado', 'tipoestado', { codigos: { S: 'cobrada', N: 'pendiente', A: 'anulada' } }), c('fecha_cancelacion', 'fechacanc'), c('fecha_vencimiento', 'fechavenc'),
    c('nota_remision_numero', 'nronotaremision'), c('observaciones', 'obs'), c('seleccion_legado', 'tiposeleccion'), c('timbrado_legado_id', 'idtimbrado'),
    c('cotizacion_legado_id', 'idcotizacion'), c('impresa', 'tipoimpresion', { codigos: SN }), c('cantidad_cuotas', 'cantidadcuota'), c('caja', 'tipocaja'),
    c('turno_caja_id', 'idarqueo', { ceroANulo: true }),
    { d: 'total', e: '0', regla: 'Σ cantidad × precio unitario de sus líneas (control: igual a V_FacturaCliente.TotalGral)' }, ...AUD] },
  { entidad: 'Líneas de venta', origen: 't_facturaclientedetalle', destino: 'venta_items', clave: 'idfacturaclientedetalle', cols: [c('venta_id', 'idfacturacliente'),
    c('producto_id', 'idproducto'), c('cantidad', 'cantidad'), c('impuesto_id', 'idimpuesto'), c('precio_unitario', 'preciounitario'), c('precio_lista', 'precioventa'),
    c('costo_unitario', 'preciocompra'), c('autorizado_por', 'idadministrador', { ceroANulo: true, regla: '0 = sin autorización (INFERIDA: 164.461 líneas con 0 y una sola con valor)' }),
    c('tipo_entrada_legado', 'tipoentrada'), c('remision_item_id', 'idnotaremisiondetalle'), c('nro_pe', 'nrope'), ...AUD] },
  { entidad: 'Cuotas', origen: 't_facturaclientecuota', destino: 'cuotas', clave: 'idfacturaclientecuota', cols: [c('venta_id', 'idfacturacliente'), c('numero', 'nrocuota'),
    c('vencimiento', 'fecha'), c('monto', 'montocuota'), c('saldo', 'saldocuota'), c('pago_parcial', 'pagoparcial'),
    c('estado', 'tipoestado', { codigos: { S: 'pagada', N: 'pendiente' } }), ...AUD] },
  { entidad: 'Cobros (recibos)', origen: 't_pagocliente', destino: 'cobros', clave: 'idpagocliente', cols: [c('numero_recibo', 'nrorecibo'), c('cliente_id', 'idcliente'),
    c('fecha', 'fecha'), c('monto_efectivo', 'montoefectivo'), c('monto_credito', 'montocredito'), c('monto_acreditar', 'montoacreditar'), c('monto_debitar', 'montoadebitar'),
    c('estado_legado', 'tipoestado'), anulado('anulado'), c('impreso', 'tipoimpresion', { codigos: SN }), c('descripcion', 'descripcion'), ...AUD] },
  { entidad: 'Aplicaciones de cobros', origen: 't_pagoclientefactura', destino: 'cobro_aplicaciones', clave: 'idpagoclientefactura', cols: [c('cobro_id', 'idpagocliente'),
    c('venta_id', 'idfacturacliente'), c('importe', 'importe'), c('cuota_id', 'idfacturaclientecuota', { ceroANulo: true }),
    c('interes_moratorio', 'interesmoratorio'), c('interes_punitorio', 'interespunitorio'), ...AUD] },
  { entidad: 'Cheques recibidos', origen: 't_pagoclientecheque', destino: 'cobro_cheques', clave: 'idpagoclientecheque', cols: [c('cobro_id', 'idpagocliente'),
    c('banco_id', 'idbanco'), c('nro_cuenta', 'nrocuenta'), c('nro_cheque', 'nrocheque'), c('vencimiento', 'fechavenc'), c('librador', 'librador'), c('monto', 'montocheque'),
    c('estado_legado', 'tipoestado'), ...AUD] },
  { entidad: 'Notas de crédito a clientes', origen: 't_notacreditocliente', destino: 'notas_credito', clave: 'idnotacreditocliente', cols: [c('numero', 'nronotacreditocliente'),
    c('fecha', 'fecha'), c('cliente_id', 'idcliente'), c('venta_id', 'idfacturacliente'), c('estado_legado', 'tipoestado'), anulado('anulada'), c('fecha_cancelacion', 'fechacanc'), ...AUD] },
  { entidad: 'Líneas de notas de crédito a clientes', origen: 't_notacreditoclientedetalle', destino: 'nota_credito_items', clave: 'idnotacreditoclientedetalle', cols: [
    c('nota_credito_id', 'idnotacreditocliente'), c('cantidad', 'cantidad'), c('producto_id', 'idproducto'), c('precio_unitario', 'preciounitario'), c('impuesto_id', 'idimpuesto'), ...AUD] },
  { entidad: 'Notas de crédito aplicadas a cobros', origen: 't_pagoclientenotacredito', destino: 'cobro_notas_credito', clave: 'idpagoclientenotacredito', cols: [
    c('cobro_id', 'idpagocliente'), c('nota_credito_id', 'idnotacreditocliente'), ...AUD] },
  { entidad: 'Devoluciones', origen: 't_devolucioncliente', destino: 'devoluciones', clave: 'iddevolucioncliente', cols: [c('numero', 'nrodevolucioncliente'), c('fecha', 'fecha'),
    c('cliente_id', 'idcliente'), c('vendedor_id', 'idvendedor'), c('observaciones', 'obs'), ...AUD] },
  { entidad: 'Líneas de devolución', origen: 't_devolucionclientedetalle', destino: 'devolucion_items', clave: 'iddevolucionclientedetalle', cols: [
    c('devolucion_id', 'iddevolucioncliente'), c('cantidad', 'cantidad'), c('producto_id', 'idproducto'), c('precio_unitario', 'preciounitario'), c('precio_lista', 'precioventa'),
    c('costo_unitario', 'preciocompra'), c('producto_cambio_id', 'idproductoc'), c('precio_unitario_cambio', 'preciounitarioc'), c('precio_lista_cambio', 'precioventac'),
    c('costo_unitario_cambio', 'preciocomprac'), c('autorizado_por', 'idadministrador'), ...AUD] },

  // ---------------- Compras ----------------
  { entidad: 'Compras', origen: 't_facturaproveedor', destino: 'compras', clave: 'idfacturaproveedor', cols: [c('numero', 'nrofacturaproveedor'),
    c('condicion', 'tipofactura', { codigos: { C: 'contado', R: 'credito' } }), c('fecha', 'fecha'), c('proveedor_id', 'idproveedor'), c('condicion_venta_id', 'idcondicionventa'),
    c('estado', 'tipoestado', { codigos: { S: 'pagada', N: 'pendiente', A: 'anulada' } }), c('fecha_cancelacion', 'fechacanc'), c('observaciones', 'obs'),
    { d: 'total', e: '0', regla: 'Σ cantidad × precio unitario de sus líneas (control: igual a V_FacturaProveedor.TotalGral)' }, ...AUD] },
  { entidad: 'Líneas de compra', origen: 't_facturaproveedordetalle', destino: 'compra_items', clave: 'idfacturaproveedordetalle', cols: [c('compra_id', 'idfacturaproveedor'),
    c('cantidad', 'cantidad'), c('producto_id', 'idproducto'), c('precio_unitario', 'preciounitario'), c('impuesto_id', 'idimpuesto'), ...AUD] },
  { entidad: 'Pagos a proveedores', origen: 't_pagoproveedor', destino: 'pagos_proveedor', clave: 'idpagoproveedor', cols: [c('numero_recibo', 'nrorecibo'),
    c('proveedor_id', 'idproveedor'), c('fecha', 'fecha'), c('monto_efectivo', 'montoefectivo'), c('monto_credito', 'montocredito'), c('monto_acreditar', 'montoacreditar'),
    c('monto_debitar', 'montoadebitar'), c('turno_caja_id', 'idarqueo'), ...AUD] },
  { entidad: 'Aplicaciones de pagos a proveedores', origen: 't_pagoproveedorfactura', destino: 'pago_proveedor_aplicaciones', clave: 'idpagoproveedorfactura', cols: [
    c('pago_id', 'idpagoproveedor'), c('compra_id', 'idfacturaproveedor'), c('importe', 'importe'), ...AUD] },
  { entidad: 'Cheques emitidos', origen: 't_pagoproveedorcheque', destino: 'pago_proveedor_cheques', clave: 'idpagoproveedorcheque', cols: [c('pago_id', 'idpagoproveedor'),
    c('banco_id', 'idbanco'), c('nro_cuenta', 'nrocuenta'), c('nro_cheque', 'nrocheque'), c('vencimiento', 'fechavenc'), c('librador', 'librador'), c('monto', 'montocheque'),
    c('estado_legado', 'tipoestado'), ...AUD] },
  { entidad: 'Notas de crédito de proveedores', origen: 't_notacreditoproveedor', destino: 'notas_credito_proveedor', clave: 'idnotacreditoproveedor', cols: [
    c('numero', 'nronotacreditoproveedor'), c('fecha', 'fecha'), c('proveedor_id', 'idproveedor'), c('compra_id', 'idfacturaproveedor'), c('estado_legado', 'tipoestado'),
    c('fecha_cancelacion', 'fechacanc'), ...AUD] },
  { entidad: 'Líneas de notas de crédito de proveedores', origen: 't_notacreditoproveedordetalle', destino: 'nota_credito_proveedor_items', clave: 'idnotacreditoproveedordetalle', cols: [
    c('nota_credito_id', 'idnotacreditoproveedor'), c('producto_id', 'idproducto'), c('cantidad', 'cantidad'), c('precio_unitario', 'preciounitario'), c('impuesto_id', 'idimpuesto'), ...AUD] },
  { entidad: 'Notas de crédito aplicadas a pagos', origen: 't_pagoproveedornotacredito', destino: 'pago_proveedor_notas_credito', clave: 'idpagoproveedornotacredito', cols: [
    c('pago_id', 'idpagoproveedor'), c('nota_credito_id', 'idnotacreditoproveedor'), ...AUD] },

  // ---------------- Stock ----------------
  { entidad: 'Ajustes positivos', origen: 't_ajustepositivo', destino: 'ajustes_stock', clave: 'idajustepositivo', discriminador: "d.origen_tabla = 'T_AjustePositivo'",
    fijas: { signo: '1', origen_tabla: "'T_AjustePositivo'" }, cols: [c('numero', 'nroajustepositivo'), c('fecha', 'fecha'), c('motivo_id', 'idtipoajustepositivo'),
    c('descripcion', 'descripcion'), c('origen_id', 'idajustepositivo'), ...AUD] },
  { entidad: 'Ajustes negativos', origen: 't_ajustenegativo', destino: 'ajustes_stock', clave: 'idajustenegativo', desplazamiento: 1_000_000,
    discriminador: "d.origen_tabla = 'T_AjusteNegativo'", fijas: { signo: '-1', origen_tabla: "'T_AjusteNegativo'" }, cols: [c('numero', 'nroajustenegativo'), c('fecha', 'fecha'),
    { d: 'motivo_id', o: 'idtipoajustenegativo', e: 'o.idtipoajustenegativo + 1000', ok: 'd.motivo_id IS NOT DISTINCT FROM o.idtipoajustenegativo + 1000', regla: '+1000: motivos negativos unificados con desplazamiento' },
    c('descripcion', 'descripcion'), c('origen_id', 'idajustenegativo'), ...AUD] },
  { entidad: 'Líneas de ajuste positivo', origen: 't_ajustepositivodetalle', destino: 'ajuste_items', clave: 'idajustepositivodetalle',
    discriminador: "d.origen_tabla = 'T_AjustePositivoDetalle'", fijas: { origen_tabla: "'T_AjustePositivoDetalle'" }, cols: [c('ajuste_id', 'idajustepositivo'),
    c('cantidad', 'cantidad'), c('producto_id', 'idproducto'), c('precio_unitario', 'preciounitario'), c('impuesto_id', 'idimpuesto'), c('origen_id', 'idajustepositivodetalle'), ...AUD] },
  { entidad: 'Líneas de ajuste negativo', origen: 't_ajustenegativodetalle', destino: 'ajuste_items', clave: 'idajustenegativodetalle', desplazamiento: 1_000_000,
    discriminador: "d.origen_tabla = 'T_AjusteNegativoDetalle'", fijas: { origen_tabla: "'T_AjusteNegativoDetalle'" }, cols: [
    { d: 'ajuste_id', o: 'idajustenegativo', e: 'o.idajustenegativo + 1000000', ok: 'd.ajuste_id = o.idajustenegativo + 1000000', regla: '+1.000.000: ajustes negativos unificados' },
    c('cantidad', 'cantidad'), c('producto_id', 'idproducto'), c('precio_unitario', 'preciounitario'), c('impuesto_id', 'idimpuesto'), c('origen_id', 'idajustenegativodetalle'), ...AUD] },

  // ---------------- Caja: egresos ----------------
  { entidad: 'Otros egresos', origen: 't_otroegreso', destino: 'egresos', clave: 'idotroegreso', cols: [c('numero_comprobante', 'nrocomprobante'), c('fecha', 'fecha'),
    c('beneficiario_id', 'idproveedoregreso'), c('tipo_egreso_id', 'idtipoegreso'), c('monto_exento', 'totale'), c('monto_gravado5', 'total5'), c('monto_gravado10', 'total10'),
    c('observaciones', 'obs'), c('estado_legado', 'tipoestado'), anulado('anulado'), c('turno_caja_id', 'idarqueo'), ...AUD] },
  { entidad: 'Movimientos de caja', origen: 't_egresoingreso', destino: 'movimientos_caja', clave: 'idegresoingreso', cols: [c('numero_comprobante', 'nrocomprobante'),
    c('fecha', 'fecha'), c('tipo_id', 'idtipoegresoingreso'), c('descripcion', 'descripcion'), c('estado_legado', 'tipoestado'), c('monto', 'monto'), c('observaciones', 'obs'), ...AUD] },

  // ---------------- Presupuestos ----------------
  { entidad: 'Presupuestos', origen: 't_presupuesto', destino: 'presupuestos', clave: 'idpresupuesto', cols: [c('numero', 'nropresupuesto'), c('fecha', 'fecha'),
    c('cliente_id', 'idcliente'), c('vendedor_id', 'idvendedor'), c('estado_legado', 'tipoestado'), c('observaciones', 'obs'), ...AUD] },
  { entidad: 'Líneas de presupuesto', origen: 't_presupuestodetalle', destino: 'presupuesto_items', clave: 'idpresupuestodetalle', cols: [c('presupuesto_id', 'idpresupuesto'),
    c('cantidad', 'cantidad'), c('producto_id', 'idproducto'), c('impuesto_id', 'idimpuesto'), c('precio_unitario', 'preciounitario'), c('cantidad_cuotas', 'cantidadcuota'),
    c('monto_cuota', 'montocuota'), c('precio_lista', 'precioventa'), c('costo_unitario', 'preciocompra'), c('observaciones', 'obsdetalle2'), ...AUD] },

  // ---------------- Sistema ----------------
  { entidad: 'Empresa y parámetros', origen: 's_parametro', destino: 'empresa', filaUnica: true, fijas: { id: '1' }, cols: [c('razon_social', 'compania'), c('ruc', 'ruc'),
    c('telefono', 'telefono'), c('direccion', 'direccion'), c('proveedor_software', 'empresasoftware'), c('telefono_proveedor_software', 'telefonoempsoft'), c('moneda', 'moneda'),
    c('iva_general', 'iva'), c('items_por_factura', 'cantidaditemfact'), c('copias_factura', 'factcantimpr'), c('decimales_factura', 'factdecimal'),
    c('decimales_cantidad', 'cantdecimal'), c('factura_rapida', 'factrapida', { codigos: SN }), c('usa_multimoneda', 'utilizamultimoneda', { codigos: SN }),
    c('usa_repartidor', 'utilizarepartidor', { codigos: SN }), c('codigo_barras_con_precio', 'factbarrprve', { codigos: SN }), c('timbrado_legado_id', 'idtimbrado'),
    { d: 'parametros_legado', o: 'ultimaverifact', oo: ['ultimaverifdb', 'estafechahora', 'montocompra'],
      e: "jsonb_build_object('ultimaverifact', o.ultimaverifact, 'ultimaverifdb', o.ultimaverifdb, 'estafechahora', o.estafechahora, 'montocompra', o.montocompra)",
      ok: "(d.parametros_legado->>'ultimaverifact')::timestamp(3) IS NOT DISTINCT FROM o.ultimaverifact AND (d.parametros_legado->>'ultimaverifdb')::timestamp(3) IS NOT DISTINCT FROM o.ultimaverifdb"
        + " AND (d.parametros_legado->>'estafechahora') IS NOT DISTINCT FROM o.estafechahora::text AND (d.parametros_legado->>'montocompra')::int IS NOT DISTINCT FROM o.montocompra",
      regla: 'Parámetros sin uso en el sistema nuevo: se conservan en JSON' }, ...AUD] },
  { entidad: 'Usuarios', origen: 's_usuario', destino: 'usuarios', clave: 'idusuario',
    desde: `(SELECT u.*, ${LOGIN_BASE} AS login_base, count(*) OVER (PARTITION BY ${LOGIN_BASE}) AS repeticiones FROM origen.s_usuario u) o`,
    cols: [
      { d: 'usuario', e: "CASE WHEN length(o.login_base) < 3 THEN 'usuario' || o.idusuario WHEN o.repeticiones > 1 THEN left(o.login_base, 30) || '.' || o.idusuario ELSE left(o.login_base, 40) END",
        regla: 'Nombre de inicio de sesión derivado de la descripción: minúsculas, sin acentos, palabras unidas con punto; único' },
      c('nombre', 'descripcion'),
      c('password_hash', 'claveseguridad', { regla: 'Llega como hash scrypt desde la capa A: la clave en texto plano nunca se copió' }),
      { d: 'debe_cambiar_clave', e: 'true', ok: 'd.debe_cambiar_clave', regla: 'Cambio de clave obligatorio en el primer ingreso' },
      { d: 'activo', e: 'o.idusuario <> 0', ok: 'd.activo = (o.idusuario <> 0)', regla: 'La cuenta del proveedor anterior (IdUsuario 0, «Servicio Tecnico») queda inactiva hasta la decisión D-01' },
      c('tipo_legado', 'tipo'), c('administrador_legado_id', 'idadm'), c('creado_en', 'fechareg')] },
  { entidad: 'Registro de borrados', origen: 's_registroborrado', destino: 'auditoria', discriminador: "d.accion = 'borrado_legado'", fijas: { accion: "'borrado_legado'" },
    multiconjunto: { fechahora: "(d.ocurrido_en AT TIME ZONE 'America/Asuncion')::timestamp(3)", idusuario: 'd.usuario_id', nombretabla: 'd.entidad',
      contcampo_0: "d.datos->>'contcampo_0'", contcampo_1: "d.datos->>'contcampo_1'", contcampo_2: "d.datos->>'contcampo_2'", contcampo_3: "d.datos->>'contcampo_3'" },
    cols: [
      { d: 'ocurrido_en', o: 'fechahora', e: "o.fechahora AT TIME ZONE 'America/Asuncion'", regla: 'Hora local de Asunción → instante con zona horaria' },
      c('usuario_id', 'idusuario'), c('entidad', 'nombretabla'),
      { d: 'entidad_id', e: 'o.contcampo_0', regla: 'Copia de ContCampo_0 (identificador del registro borrado)' },
      { d: 'datos', o: 'contcampo_0', oo: ['contcampo_1', 'contcampo_2', 'contcampo_3'],
        e: "jsonb_build_object('contcampo_0', o.contcampo_0, 'contcampo_1', o.contcampo_1, 'contcampo_2', o.contcampo_2, 'contcampo_3', o.contcampo_3)",
        regla: 'Contenido del registro borrado en JSON' }] },
  { entidad: 'Razas (rubro sin uso)', origen: 'm_raza', destino: 'legado_razas', clave: 'idraza', cols: [c('nombre', 'descripcion'), ...AUD] },
  { entidad: 'Propietarios (sin uso)', origen: 'm_propietario', destino: 'legado_propietarios', clave: 'idpropietario', cols: [c('nombre', 'descripcion'), ...AUD] },
  { entidad: 'Agenda (sin uso)', origen: 'm_agenda', destino: 'legado_agenda', clave: 'idagenda', cols: [c('nombre', 'descripcion'), c('contacto', 'nombrecontacto'),
    c('telefono_particular', 'telelineabajapart'), c('telefono_oficina', 'teleflineabajaoff'), c('celular', 'telefcelular'), c('email', 'email'), c('direccion', 'direccion'),
    c('observacion', 'observacion'), ...AUD] },
  { entidad: 'Diccionario de grillas', origen: 's_diccionario', destino: 'legado_diccionario', clave: 'iddiccionario', cols: [c('tabla', 'tabla'), c('columna', 'columna'),
    c('alias', 'alias'), c('tipo', 'tipo'), c('sql_auxiliar', 'sqlaux'), c('sql_pivot', 'sqlpivot'), c('ancho', 'ancho'), c('alto', 'alto'), c('grupo', 'grupo'), c('notas', 'notas'),
    c('formato_numero', 'numformato'), c('agrupar', 'agrupar'), c('ordenar', 'ordenar'), c('tipo_orden', 'tipoorden'), ...AUD] },
  { entidad: 'Reportes configurables', origen: 's_reporte', destino: 'legado_reportes', clave: 'idreporte', cols: [c('nombre', 'nombrereporte'), c('titulo', 'tituloreporte'),
    c('tipo', 'tiporeporte'), c('sql1', 'sentenciasql1'), c('sql2', 'sentenciasql2'), c('fecha_visible', 'tipofechavisible'), c('nombre_sql1', 'nombresql1'),
    c('nombre_sql2', 'nombresql2'), c('posicion', 'posicion'), ...AUD] },
  { entidad: 'Formularios (menú)', origen: 's_formulario', destino: 'legado_formularios', clave: 'idformulario', cols: [c('nombre', 'nombreformulario'),
    c('titulo', 'tituloformulario'), c('tipo_modulo', 'tipomodulo'), c('visible', 'visible'), c('posicion', 'posicion'), ...AUD] },
  { entidad: 'Permisos del sistema anterior', origen: 's_permiso', destino: 'legado_permisos', clave: 'idpermiso', cols: [c('usuario_id', 'idusuario'),
    c('formulario_id', 'idformulario'), c('tipo_permiso', 'tipopermiso'), c('administrador_id', 'idadm'), c('creado_en', 'fechareg')] },
];

// ======================================================================================================
const lit = (v: Valor) => (typeof v === 'boolean' ? String(v) : `'${v.replace(/'/g, "''")}'`);
const claveExpr = (m: Mapeo) => (m.desplazamiento ? `o.${m.clave} + ${m.desplazamiento}` : `o.${m.clave}`);
export const nombrePunto = (m: Mapeo) => `${m.origen}→${m.destino}`;
type Tipos = Map<string, string>;

async function leerTipos(q: Consultable): Promise<Tipos> {
  const r = await q.query(`SELECT table_schema || '.' || table_name || '.' || column_name AS k, data_type AS t
                           FROM information_schema.columns WHERE table_schema IN ('origen', 'app')`);
  return new Map(r.rows.map((x) => [x.k as string, x.t as string]));
}

/** Comprueba que el mapeo cubra todo el origen y apunte a columnas existentes. Devuelve los tipos. */
export async function validarMapeo(q: Consultable): Promise<Tipos> {
  const tipos = await leerTipos(q);
  const problemas: string[] = [];
  const tablas = (await q.query(`SELECT tablename FROM pg_tables WHERE schemaname = 'origen' ORDER BY 1`)).rows.map((r) => r.tablename as string);
  for (const t of tablas) {
    if (EXCLUIDAS[t]) continue;
    const ms = MAPEOS.filter((m) => m.origen === t);
    if (!ms.length) { problemas.push(`tabla sin mapeo ni exclusión: ${t}`); continue; }
    const cubiertas = new Set<string>();
    for (const m of ms) {
      if (m.clave) cubiertas.add(m.clave);
      for (const col of m.cols) { if (col.o) cubiertas.add(col.o); col.oo?.forEach((x) => cubiertas.add(x)); }
    }
    for (const k of tipos.keys()) {
      const [esq, tab, colName] = k.split('.');
      if (esq === 'origen' && tab === t && !cubiertas.has(colName)) problemas.push(`columna sin mapeo: ${t}.${colName}`);
    }
  }
  for (const m of MAPEOS) {
    if (!tablas.includes(m.origen)) problemas.push(`tabla de origen inexistente: ${m.origen}`);
    const destinos = [...m.cols.map((x) => x.d), ...Object.keys(m.fijas ?? {}), ...(m.clave ? ['id'] : [])];
    for (const d of destinos) if (!tipos.has(`app.${m.destino}.${d}`)) problemas.push(`columna destino inexistente: app.${m.destino}.${d}`);
    for (const col of m.cols) {
      for (const o of [col.o, ...(col.oo ?? [])]) if (o && !tipos.has(`origen.${m.origen}.${o}`)) problemas.push(`columna de origen inexistente: ${m.origen}.${o}`);
      if (col.codigos) {
        const vals = Object.values(col.codigos).map(String);
        if (new Set(vals).size !== vals.length) problemas.push(`traducción de códigos no biyectiva: ${m.destino}.${col.d}`);
      }
    }
  }
  if (problemas.length) throw new Error(`Mapeo de la capa B incompleto o inválido:\n  ${problemas.join('\n  ')}`);
  return tipos;
}

const exprCodigos = (col: Col) => `CASE o.${col.o} ${Object.entries(col.codigos!).map(([k, v]) => `WHEN ${lit(k)} THEN ${lit(v)}`).join(' ')} END`;

function exprCarga(m: Mapeo, col: Col, tipos: Tipos): string {
  if (col.e) return col.e;
  if (col.codigos) return exprCodigos(col);
  let s = `o.${col.o}`;
  if (col.ceroANulo) s = `NULLIF(${s}, 0)`;
  const to = tipos.get(`origen.${m.origen}.${col.o}`);
  const td = tipos.get(`app.${m.destino}.${col.d}`);
  // De flotante a numeric por texto: la salida de float8 es la representación decimal exacta más corta.
  if ((to === 'double precision' || to === 'real') && td === 'numeric') s = `(${s})::text::numeric`;
  return s;
}

export function sqlCarga(m: Mapeo, tipos: Tipos): string {
  const cols: string[] = [], exprs: string[] = [];
  if (m.clave) { cols.push('id'); exprs.push(claveExpr(m)); }
  for (const [k, v] of Object.entries(m.fijas ?? {})) { cols.push(k); exprs.push(v); }
  for (const col of m.cols) { cols.push(col.d); exprs.push(exprCarga(m, col, tipos)); }
  return `INSERT INTO app.${m.destino} (${cols.join(', ')})\nSELECT ${exprs.join(',\n       ')}\nFROM ${m.desde ?? `origen.${m.origen} o`}`;
}

/** Compara un valor reconstruido con el original según el tipo del origen (sin pérdidas ni intercalaciones laxas). */
function comparar(dExpr: string, oExpr: string, tipoO: string): string {
  switch (tipoO) {
    case 'double precision': case 'real': return `(${dExpr})::float8 IS NOT DISTINCT FROM (${oExpr})::float8`;
    case 'integer': case 'smallint': case 'bigint': case 'numeric': return `(${dExpr})::numeric IS NOT DISTINCT FROM (${oExpr})::numeric`;
    case 'character varying': case 'character': case 'text': return `(${dExpr})::text COLLATE "C" IS NOT DISTINCT FROM (${oExpr})::text COLLATE "C"`;
    case 'timestamp without time zone': return `(${dExpr})::timestamp(3) IS NOT DISTINCT FROM ${oExpr}`;
    case 'bytea': return `(${dExpr}) IS NOT DISTINCT FROM ${oExpr}`;
    default: throw new Error(`tipo de origen sin comparación definida: ${tipoO}`);
  }
}

/** Predicado de ida y vuelta para una columna, o null si la columna es nueva/derivada sin equivalente en el origen. */
export function predicado(m: Mapeo, col: Col, tipos: Tipos): string | null {
  if (col.ok) return `COALESCE((${col.ok}), false)`;
  if (!col.o) return null;
  const ref = `o.${col.o}`;
  const tipoO = tipos.get(`origen.${m.origen}.${col.o}`)!;
  if (col.codigos) {
    const inversa = `CASE d.${col.d} ${Object.entries(col.codigos).map(([k, v]) => `WHEN ${lit(v)} THEN ${lit(k)}`).join(' ')} END`;
    return `(${inversa})::text COLLATE "C" IS NOT DISTINCT FROM ${ref}::text COLLATE "C"`;
  }
  return comparar(col.inv ?? `d.${col.d}`, col.ceroANulo ? `NULLIF(${ref}, 0)` : ref, tipoO);
}

async function verificarDominios(q: Consultable): Promise<void> {
  const errores: string[] = [];
  for (const m of MAPEOS) for (const col of m.cols.filter((x) => x.codigos)) {
    const r = await q.query(`SELECT DISTINCT o.${col.o}::text AS v FROM origen.${m.origen} o WHERE o.${col.o} IS NOT NULL AND (${exprCodigos(col)}) IS NULL`);
    if (r.rowCount) errores.push(`${m.origen}.${col.o}: ${r.rows.map((x) => JSON.stringify(x.v)).join(', ')}`);
  }
  if (errores.length) throw new Error(`Códigos del origen sin traducción definida (no se carga nada):\n  ${errores.join('\n  ')}`);
}

async function exigirSinActividad(q: Consultable): Promise<void> {
  const r = (await q.query(`SELECT (SELECT count(*) FROM app.sesiones)::int AS sesiones,
      (SELECT count(*) FROM app.auditoria WHERE accion <> 'borrado_legado')::int AS eventos,
      (SELECT count(*) FROM app.movimientos_stock WHERE tipo <> 'saldo_inicial_migracion')::int AS movimientos`)).rows[0];
  if (r.sesiones || r.eventos || r.movimientos) {
    throw new Error(`La capa B ya tiene actividad propia (${r.sesiones} sesiones, ${r.eventos} eventos, ${r.movimientos} movimientos de stock). `
      + 'Recargarla destruiría datos nuevos: la carga se cancela.');
  }
}

const RANGO = { desde: '2011-01-01', hasta: '2022-06-12' };
const FECHAS_DOCUMENTO: [string, string][] = [['ventas', 'fecha'], ['compras', 'fecha'], ['cobros', 'fecha'], ['pagos_proveedor', 'fecha'], ['presupuestos', 'fecha'],
  ['ajustes_stock', 'fecha'], ['egresos', 'fecha'], ['notas_credito', 'fecha'], ['devoluciones', 'fecha'], ['turnos_caja', 'apertura']];

async function anomalia(q: Consultable, entidad: string, registro: string | null, tipo: string, detalle: string, tratamiento: string) {
  await q.query('INSERT INTO migracion.anomalias (entidad, registro_id, tipo, detalle, tratamiento) VALUES ($1, $2, $3, $4, $5)', [entidad, registro, tipo, detalle, tratamiento]);
}
const miles = (n: number) => n.toLocaleString('es-PY');

async function registrarAnomalias(q: Consultable): Promise<void> {
  // 1. Ceros usados como «sin valor» que pasan a NULL: queda registrado lo necesario para revertir.
  for (const m of MAPEOS) for (const col of m.cols.filter((x) => x.ceroANulo)) {
    const { ceros, nulos } = (await q.query(`SELECT count(*) FILTER (WHERE o.${col.o} = 0)::int AS ceros, count(*) FILTER (WHERE o.${col.o} IS NULL)::int AS nulos FROM origen.${m.origen} o`)).rows[0];
    if (!ceros) continue;
    const ref = `${m.origen}.${col.o} → app.${m.destino}.${col.d}`;
    if (!nulos) {
      await anomalia(q, m.destino, null, 'b.cero_a_nulo', `${miles(ceros)} filas con 0 («sin valor») pasaron a NULL (${ref}). El origen no tiene NULL en esa columna: valor original = COALESCE(destino, 0).`, 'corregido: 0 → NULL (reversible)');
    } else if (ceros <= nulos) {
      await q.query(`INSERT INTO migracion.anomalias (entidad, registro_id, tipo, detalle, tratamiento)
        SELECT $1, (${claveExpr(m)})::text, 'b.cero_a_nulo', $2, 'corregido: 0 → NULL (reversible con este registro)' FROM origen.${m.origen} o WHERE o.${col.o} = 0`, [m.destino, `0 en el origen (${ref})`]);
    } else {
      await q.query(`INSERT INTO migracion.anomalias (entidad, registro_id, tipo, detalle, tratamiento)
        SELECT $1, (${claveExpr(m)})::text, 'b.nulo_original', $2, 'conservado: este NULL ya era NULL en el origen' FROM origen.${m.origen} o WHERE o.${col.o} IS NULL`,
        [m.destino, `NULL en el origen (${ref}); los otros ${miles(ceros)} NULL de esa columna eran 0 («sin valor»)`]);
    }
  }
  // 2. Fechas de documentos fuera del período del respaldo.
  for (const [t, col] of FECHAS_DOCUMENTO) {
    await q.query(`INSERT INTO migracion.anomalias (entidad, registro_id, tipo, detalle, tratamiento)
      SELECT $1, id::text, 'b.fecha_fuera_de_rango', $2 || to_char(${col}, 'YYYY-MM-DD'), 'conservado' FROM app.${t} WHERE ${col} < $3::timestamp OR ${col} >= $4::timestamp`,
      [t, `${col} fuera del período del respaldo (${RANGO.desde} a 2022-06-11): `, RANGO.desde, RANGO.hasta]);
  }
  // 2b. Cantidades atípicas (≥ 10.000 unidades en una línea): posibles errores de carga que distorsionan los totales.
  for (const [t, doc] of [['venta_items', 'venta_id'], ['compra_items', 'compra_id'], ['ajuste_items', 'ajuste_id'], ['presupuesto_items', 'presupuesto_id']]) {
    await q.query(`INSERT INTO migracion.anomalias (entidad, registro_id, tipo, detalle, tratamiento)
      SELECT $1, id::text, 'b.cantidad_atipica', 'Línea del documento ' || ${doc} || ': cantidad ' || cantidad || ' × precio ' || COALESCE(precio_unitario::numeric(18,0)::text, '—')
        || ' = ' || COALESCE((cantidad * precio_unitario)::numeric(20,0)::text, '—') || ' Gs (posible error de carga; decisión D-05)', 'conservado'
      FROM app.${t} WHERE cantidad >= 10000`, [t]);
  }
  // 3. Stock heredado negativo.
  await q.query(`INSERT INTO migracion.anomalias (entidad, registro_id, tipo, detalle, tratamiento)
    SELECT 'productos', id::text, 'b.stock_negativo', 'Stock heredado negativo: ' || stock_actual::text, 'conservado' FROM app.productos WHERE stock_actual < 0`);
  // 4. Documentos sin líneas.
  const sinLineas = (await q.query(`SELECT estado, count(*)::int AS n FROM app.ventas v WHERE NOT EXISTS (SELECT 1 FROM app.venta_items i WHERE i.venta_id = v.id) GROUP BY 1 ORDER BY 1`)).rows;
  const totalSin = sinLineas.reduce((a, r) => a + r.n, 0);
  if (totalSin) await anomalia(q, 'ventas', null, 'b.documento_sin_lineas', `${miles(totalSin)} ventas sin líneas (${sinLineas.map((r) => `${r.estado}: ${miles(r.n)}`).join(', ')}). Total = 0, igual que en el sistema anterior.`, 'conservado');
  const comprasSin = (await q.query(`SELECT count(*)::int AS n FROM app.compras c WHERE NOT EXISTS (SELECT 1 FROM app.compra_items i WHERE i.compra_id = c.id)`)).rows[0].n;
  if (comprasSin) await anomalia(q, 'compras', null, 'b.documento_sin_lineas', `${miles(comprasSin)} compras sin líneas (V_FacturaProveedor no las muestra). Total = 0.`, 'conservado');
  // 4b. Saldos que el sistema anterior calculaba distinto (V_FacturaClienteSaldo).
  await q.query(`INSERT INTO migracion.anomalias (entidad, registro_id, tipo, detalle, tratamiento)
    SELECT 'ventas', v.id::text, 'b.cobro_sin_lineas', 'Venta pendiente sin líneas pero con ' || count(*) || ' cobro(s) aplicado(s): el sistema anterior mostraba saldo nulo; el nuevo, saldo a favor del cliente', 'conservado (decisión D-08)'
    FROM app.ventas v JOIN app.cobro_aplicaciones a ON a.venta_id = v.id
    WHERE v.estado = 'pendiente' AND NOT EXISTS (SELECT 1 FROM app.venta_items i WHERE i.venta_id = v.id) GROUP BY v.id`);
  await q.query(`INSERT INTO migracion.anomalias (entidad, registro_id, tipo, detalle, tratamiento)
    SELECT 'ventas', v.id::text, 'b.saldo_recibo_anulado', 'Venta pendiente con importes de recibos ANULADOS: el sistema anterior los descontaba del saldo; el nuevo no', 'conservado (decisión D-08)'
    FROM app.ventas v WHERE v.estado = 'pendiente' AND EXISTS (SELECT 1 FROM app.cobro_aplicaciones a JOIN app.cobros c ON c.id = a.cobro_id WHERE a.venta_id = v.id AND c.anulado)`);
  // 5. Series de numeración del sistema anterior.
  const s = (await q.query(`SELECT count(*) FILTER (WHERE numero <= 0)::int AS negativa, count(*) FILTER (WHERE numero >= 1000000)::int AS millon FROM app.ventas`)).rows[0];
  if (s.negativa || s.millon) {
    await anomalia(q, 'ventas', null, 'b.numeracion_historica', `${miles(s.negativa)} ventas con número ≤ 0 (serie negativa, decreciente) y ${miles(s.millon)} con número ≥ 1.000.000 (serie 10.000.000+). `
      + 'El sistema anterior no documenta su significado. Se conservan sin cambios; app.v_ventas.serie_historica las distingue (decisión D-03).', 'conservado');
  }
  // 6. Cuenta del proveedor anterior y turnos abiertos heredados.
  await q.query(`INSERT INTO migracion.anomalias (entidad, registro_id, tipo, detalle, tratamiento)
    SELECT 'usuarios', id::text, 'b.usuario_inactivado', 'Cuenta del proveedor del sistema anterior: queda inactiva hasta la decisión D-01', 'marcado' FROM app.usuarios WHERE NOT activo`);
  await q.query(`INSERT INTO migracion.anomalias (entidad, registro_id, tipo, detalle, tratamiento)
    SELECT 'turnos_caja', id::text, 'b.turno_abierto_heredado', 'Turno abierto en el sistema anterior: cerrarlo en el corte (paso del plan de transición)', 'conservado' FROM app.turnos_caja WHERE estado = 'abierto'`);
}

async function pasosFinales(q: Consultable): Promise<void> {
  await q.query(`INSERT INTO app.usuario_roles (usuario_id, rol_id) SELECT u.id, r.id FROM app.usuarios u JOIN app.roles r ON r.codigo = 'administrador'`);
  await q.query(`INSERT INTO app.movimientos_stock (producto_id, fecha, tipo, cantidad, observacion)
    SELECT o.idproducto, now(), 'saldo_inicial_migracion', o.cantidadactual::text::numeric, 'Saldo inicial: M_Producto.CantidadActual del respaldo migrado'
    FROM origen.m_producto o WHERE o.cantidadactual <> 0 ORDER BY o.idproducto`);
  await q.query(`UPDATE app.ventas v SET total = s.t FROM (SELECT venta_id, sum(cantidad * precio_unitario) AS t FROM app.venta_items GROUP BY 1) s WHERE s.venta_id = v.id`);
  await q.query(`UPDATE app.compras c SET total = s.t FROM (SELECT compra_id, sum(cantidad * precio_unitario) AS t FROM app.compra_items GROUP BY 1) s WHERE s.compra_id = c.id`);
  const ident = (await q.query(`SELECT c.relname AS t, a.attname AS col FROM pg_class c JOIN pg_attribute a ON a.attrelid = c.oid
    WHERE c.relnamespace = 'app'::regnamespace AND c.relkind = 'r' AND a.attidentity IN ('a', 'd')`)).rows;
  for (const r of ident) {
    await q.query(`SELECT setval(pg_get_serial_sequence('app.${r.t}', '${r.col}'), COALESCE((SELECT max(${id(r.col)}) FROM app.${id(r.t)}), 0) + 1, false)`);
  }
}

export interface ResultadoFk { tabla: string; nombre: string; valida: boolean; filas: number; valores: number }

async function recrearFks(q: Consultable, fks: { tabla: string; nombre: string; def: string }[]): Promise<ResultadoFk[]> {
  const res: ResultadoFk[] = [];
  for (const f of fks) {
    const def = f.def.replace(/\s+NOT VALID\s*$/i, '');
    await q.query('SAVEPOINT fk');
    try {
      await q.query(`ALTER TABLE ${f.tabla} ADD CONSTRAINT ${id(f.nombre)} ${def}`);
      await q.query('RELEASE SAVEPOINT fk');
      res.push({ tabla: f.tabla, nombre: f.nombre, valida: true, filas: 0, valores: 0 });
    } catch (e) {
      if ((e as { code?: string }).code !== '23503') throw e;
      await q.query('ROLLBACK TO SAVEPOINT fk');
      await q.query(`ALTER TABLE ${f.tabla} ADD CONSTRAINT ${id(f.nombre)} ${def} NOT VALID`);
      const m = /FOREIGN KEY \((\w+)\) REFERENCES ([\w.]+)\((\w+)\)/.exec(def);
      if (!m) throw new Error(`FK con forma inesperada: ${def}`);
      const v = (await q.query(`SELECT count(*)::int AS filas, count(DISTINCT h.${m[1]})::int AS valores FROM ${f.tabla} h
        WHERE h.${m[1]} IS NOT NULL AND NOT EXISTS (SELECT 1 FROM ${m[2]} p WHERE p.${m[3]} = h.${m[1]})`)).rows[0];
      await anomalia(q, f.tabla.replace(/^app\./, ''), null, 'b.fk_no_valida',
        `${f.nombre}: ${miles(v.filas)} filas apuntan a ${miles(v.valores)} valores inexistentes de ${m[2]}.${m[3]} (columna ${m[1]})`, 'conservado: FK NOT VALID (igual controla todo dato nuevo)');
      res.push({ tabla: f.tabla, nombre: f.nombre, valida: false, filas: v.filas, valores: v.valores });
    }
  }
  return res;
}

export interface ResultadoCarga { insertadas: Map<string, number>; fks: ResultadoFk[]; segundos: number }

/** Carga completa de la capa B en una transacción. */
export async function cargarCapaB(pool: pg.Pool, dirGenerado: string): Promise<ResultadoCarga> {
  const t0 = Date.now();
  const tipos = await validarMapeo(pool);
  await verificarDominios(pool);
  const sentencias = MAPEOS.map((m) => ({ m, sql: sqlCarga(m, tipos) }));
  mkdirSync(dirGenerado, { recursive: true });
  writeFileSync(join(dirGenerado, 'capa_b_carga.sql'), ['-- Capa B · sentencias de carga generadas por migracion/src/capa_b.ts', '',
    ...sentencias.map(({ m, sql }) => `-- ${m.entidad}: origen.${m.origen} → app.${m.destino}\n${sql};\n`)].join('\n'));
  const cli = await pool.connect();
  try {
    await cli.query('BEGIN');
    await cli.query('SET LOCAL extra_float_digits = 1');
    await exigirSinActividad(cli);
    const fks = (await cli.query(`SELECT c.conrelid::regclass::text AS tabla, c.conname AS nombre, pg_get_constraintdef(c.oid) AS def
      FROM pg_constraint c WHERE c.contype = 'f' AND c.connamespace = 'app'::regnamespace ORDER BY 1, 2`)).rows;
    for (const f of fks) await cli.query(`ALTER TABLE ${f.tabla} DROP CONSTRAINT ${id(f.nombre)}`);
    const vaciar = [...new Set([...MAPEOS.map((m) => m.destino), 'movimientos_stock', 'usuario_roles', 'sesiones', 'contadores'])];
    await cli.query('ALTER TABLE app.auditoria DISABLE TRIGGER USER');
    await cli.query(`TRUNCATE ${vaciar.map((t) => `app.${id(t)}`).join(', ')} RESTART IDENTITY`);
    await cli.query('ALTER TABLE app.auditoria ENABLE TRIGGER USER');
    await cli.query(`DELETE FROM migracion.anomalias WHERE tipo LIKE 'b.%'`);
    const insertadas = new Map<string, number>();
    for (const { m, sql } of sentencias) {
      const r = await cli.query(sql);
      insertadas.set(nombrePunto(m), r.rowCount ?? 0);
    }
    await pasosFinales(cli);
    await registrarAnomalias(cli);
    const resFks = await recrearFks(cli, fks);
    await cli.query('COMMIT');
    const segundos = Math.round((Date.now() - t0) / 100) / 10;
    log('capa_b_cargada', { entidades: MAPEOS.length, filas: [...insertadas.values()].reduce((a, b) => a + b, 0), fks: resFks.length,
      fks_no_validas: resFks.filter((f) => !f.valida).map((f) => `${f.nombre} (${f.filas})`), segundos });
    return { insertadas, fks: resFks, segundos };
  } catch (e) {
    await cli.query('ROLLBACK').catch(() => {});
    throw e;
  } finally {
    cli.release();
  }
}

export interface ResultadoEntidad {
  entidad: string; origen: string; destino: string; filas_origen: number; filas_destino: number; emparejadas: number;
  reconciliadas: number; faltantes: number; sobrantes: number; columnas_verificadas: number; columnas_nuevas: string[];
  diferencias: { columna: string; filas: number }[]; transformaciones: string[]; estado: 'ok' | 'ok_con_diferencias_explicadas' | 'error';
}

/** Verificación de ida y vuelta de cada entidad; registra puntos de control y la reconciliación. */
export async function verificarCapaB(pool: pg.Pool, ej: number, insertadas?: Map<string, number>): Promise<ResultadoEntidad[]> {
  const tipos = await leerTipos(pool);
  const nombres = new Map((await pool.query(`SELECT lower(objeto_original) AS k, objeto_original AS v FROM migracion.objetos_origen`)).rows.map((r) => [r.k, r.v]));
  const conAnomaliasReversibles = new Set((await pool.query(`SELECT DISTINCT entidad FROM migracion.anomalias WHERE tipo IN ('b.cero_a_nulo', 'b.nulo_original')`)).rows.map((r) => r.entidad));
  const resultados: ResultadoEntidad[] = [];
  await pool.query(`DELETE FROM migracion.puntos_control WHERE etapa = 'capa-b'`);
  for (const m of MAPEOS) {
    const disc = m.discriminador ? ` AND ${m.discriminador}` : '';
    const filasOrigen = (await pool.query(`SELECT count(*)::int AS n FROM origen.${m.origen}`)).rows[0].n;
    const filasDestino = (await pool.query(`SELECT count(*)::int AS n FROM app.${m.destino} d WHERE true${disc}`)).rows[0].n;
    const transformaciones = m.cols.filter((x) => x.codigos || x.ceroANulo || x.e || x.regla).map((x) => `${x.d}: ${x.regla ?? (x.codigos ? `códigos ${Object.entries(x.codigos).map(([k, v]) => `${k}→${v}`).join(', ')}` : '0 («sin valor») → NULL')}`);
    let r: ResultadoEntidad;
    if (m.multiconjunto) {
      const canon = (expr: string, tipo: string) => (tipo === 'timestamp without time zone' ? `COALESCE(to_char(${expr}, 'YYYY-MM-DD HH24:MI:SS.MS'), '∅')` : `COALESCE((${expr})::text, '∅')`);
      const colsO = Object.keys(m.multiconjunto);
      const filaO = `concat_ws('|', ${colsO.map((k) => canon(`o.${k}`, tipos.get(`origen.${m.origen}.${k}`)!)).join(', ')})`;
      const filaD = `concat_ws('|', ${colsO.map((k) => canon(m.multiconjunto![k], tipos.get(`origen.${m.origen}.${k}`)!)).join(', ')})`;
      const q = (await pool.query(`WITH fo AS (SELECT ${filaO} COLLATE "C" AS f FROM origen.${m.origen} o), fd AS (SELECT ${filaD} COLLATE "C" AS f FROM app.${m.destino} d WHERE true${disc})
        SELECT (SELECT md5(string_agg(f, E'\\n' ORDER BY f)) FROM fo) AS ho, (SELECT md5(string_agg(f, E'\\n' ORDER BY f)) FROM fd) AS hd,
               (SELECT count(*)::int FROM (SELECT f FROM fo EXCEPT ALL SELECT f FROM fd) x) AS faltan, (SELECT count(*)::int FROM (SELECT f FROM fd EXCEPT ALL SELECT f FROM fo) y) AS sobran`)).rows[0];
      r = { entidad: m.entidad, origen: m.origen, destino: m.destino, filas_origen: filasOrigen, filas_destino: filasDestino, emparejadas: filasOrigen - q.faltan,
        reconciliadas: filasOrigen - q.faltan, faltantes: q.faltan, sobrantes: q.sobran, columnas_verificadas: colsO.length, columnas_nuevas: [],
        diferencias: q.ho === q.hd ? [] : [{ columna: '(multiconjunto)', filas: q.faltan + q.sobran }], transformaciones, estado: 'ok' };
    } else {
      const preds = m.cols.map((col) => ({ col: col.d, p: predicado(m, col, tipos) }));
      const verif = preds.filter((x) => x.p) as { col: string; p: string }[];
      const sel = ['count(*)::int AS unidas', ...verif.map((x, i) => `count(*) FILTER (WHERE NOT (${x.p}))::int AS f${i}`),
        `count(*) FILTER (WHERE ${verif.map((x) => `(${x.p})`).join(' AND ') || 'true'})::int AS reconciliadas`];
      const join = m.filaUnica ? 'ON true' : `ON d.id = ${claveExpr(m)}${disc}`;
      const q = (await pool.query(`SELECT ${sel.join(', ')} FROM origen.${m.origen} o JOIN app.${m.destino} d ${join}`)).rows[0];
      const diferencias = verif.map((x, i) => ({ columna: x.col, filas: q[`f${i}`] as number })).filter((x) => x.filas > 0);
      r = { entidad: m.entidad, origen: m.origen, destino: m.destino, filas_origen: filasOrigen, filas_destino: filasDestino, emparejadas: q.unidas,
        reconciliadas: q.reconciliadas, faltantes: filasOrigen - q.unidas, sobrantes: filasDestino - q.unidas, columnas_verificadas: verif.length + (m.clave ? 1 : 0),
        columnas_nuevas: preds.filter((x) => !x.p).map((x) => x.col), diferencias, transformaciones, estado: 'ok' };
    }
    const exacta = r.faltantes === 0 && r.sobrantes === 0 && r.diferencias.length === 0 && r.reconciliadas === r.filas_origen;
    r.estado = !exacta ? 'error' : conAnomaliasReversibles.has(m.destino) && m.cols.some((x) => x.ceroANulo) ? 'ok_con_diferencias_explicadas' : 'ok';
    resultados.push(r);
    const entidadOrigen = nombres.get(m.origen) ?? m.origen;
    const evidencia = `${r.emparejadas}/${r.filas_origen} claves emparejadas; ${r.columnas_verificadas} columnas verificadas ida y vuelta`
      + (r.columnas_nuevas.length ? `; columnas nuevas o derivadas sin equivalente: ${r.columnas_nuevas.join(', ')}` : '');
    await pool.query(`INSERT INTO migracion.reconciliacion (ejecucion_id, entidad_origen, entidad_destino, filas_origen, filas_extraidas, filas_transformadas, filas_cargadas,
        filas_reconciliadas, filas_rechazadas, diferencias, estado, evidencia, registrado)
      VALUES ($1, $2, $3, $4, $4, $5, $6, $7, $8, $9, $10, $11, now())
      ON CONFLICT (entidad_origen, entidad_destino) DO UPDATE SET ejecucion_id = EXCLUDED.ejecucion_id, filas_origen = EXCLUDED.filas_origen, filas_extraidas = EXCLUDED.filas_extraidas,
        filas_transformadas = EXCLUDED.filas_transformadas, filas_cargadas = EXCLUDED.filas_cargadas, filas_reconciliadas = EXCLUDED.filas_reconciliadas,
        filas_rechazadas = EXCLUDED.filas_rechazadas, diferencias = EXCLUDED.diferencias, estado = EXCLUDED.estado, evidencia = EXCLUDED.evidencia, registrado = now()`,
      [ej, entidadOrigen, `app.${m.destino}`, r.filas_origen, insertadas?.get(nombrePunto(m)) ?? r.filas_destino, r.filas_destino, r.reconciliadas, r.faltantes,
        r.diferencias.map((x) => `${x.columna}: ${x.filas} filas`).join('; ') || null, r.estado, evidencia]);
    await registrarPunto(pool, ej, { etapa: 'capa-b', objeto: nombrePunto(m), estado: r.estado === 'error' ? 'error' : 'verificado', filas_origen: r.filas_origen,
      filas_destino: r.filas_destino, mensaje: r.diferencias.map((x) => `${x.columna}: ${x.filas}`).join('; ') || undefined });
  }
  for (const [t, motivo] of Object.entries(EXCLUIDAS)) {
    const n = (await pool.query(`SELECT count(*)::int AS n FROM origen.${t}`)).rows[0].n;
    await pool.query(`INSERT INTO migracion.reconciliacion (ejecucion_id, entidad_origen, entidad_destino, filas_origen, filas_extraidas, filas_transformadas, filas_cargadas,
        filas_reconciliadas, filas_rechazadas, diferencias, estado, evidencia, registrado) VALUES ($1, $2, '(excluida de la capa B)', $3, $3, 0, 0, 0, 0, $4, 'ok_con_diferencias_explicadas', $5, now())
      ON CONFLICT (entidad_origen, entidad_destino) DO UPDATE SET ejecucion_id = EXCLUDED.ejecucion_id, filas_origen = EXCLUDED.filas_origen, diferencias = EXCLUDED.diferencias, evidencia = EXCLUDED.evidencia, registrado = now()`,
      [ej, nombres.get(t) ?? t, n, `excluida: ${motivo}`, `${n} filas conservadas en origen.${t} (capa A, verificada por hash)`]);
  }
  return resultados;
}

export interface ResultadoControl { control: string; revisadas: number; diferentes: number; detalle: string }

/** Controles de negocio: los importes calculados del modelo nuevo coinciden con los del sistema anterior. */
export async function controlesNegocio(pool: pg.Pool, ej: number): Promise<ResultadoControl[]> {
  const controles: { control: string; sql: string }[] = [
    { control: 'Total vigente de cada venta = V_FacturaCliente.TotalGral (anulada = 0)', sql: `SELECT count(*)::int AS revisadas,
        count(*) FILTER (WHERE abs(v.total_vigente - COALESCE(o.totalgral, 0)::numeric) > 0.01)::int AS diferentes,
        'Σ destino ' || round(sum(v.total_vigente)) || ' · Σ origen ' || round(sum(COALESCE(o.totalgral, 0))::numeric) || ' · máx. diferencia ' || COALESCE(max(abs(v.total_vigente - COALESCE(o.totalgral, 0)::numeric)), 0)::numeric(20,6) AS detalle
      FROM app.v_ventas v FULL JOIN origen.v_facturacliente o ON o.idfacturacliente = v.id` },
    { control: 'Total de cada compra = V_FacturaProveedor.TotalGral (compras con líneas)', sql: `SELECT count(*)::int AS revisadas,
        count(*) FILTER (WHERE o.idfacturaproveedor IS NULL OR abs(c.total - o.totalgral::numeric) > 0.01)::int AS diferentes,
        'Σ destino ' || round(sum(c.total)) || ' · Σ origen ' || round(sum(o.totalgral)::numeric) AS detalle
      FROM app.compras c LEFT JOIN origen.v_facturaproveedor o ON o.idfacturaproveedor = c.id WHERE EXISTS (SELECT 1 FROM app.compra_items i WHERE i.compra_id = c.id)` },
    { control: 'Stock de cada producto = M_Producto.CantidadActual', sql: `SELECT count(*)::int AS revisadas, count(*) FILTER (WHERE p.stock_actual::float8 IS DISTINCT FROM o.cantidadactual)::int AS diferentes,
        'Σ destino ' || sum(p.stock_actual) || ' · Σ origen ' || sum(o.cantidadactual) AS detalle FROM app.productos p FULL JOIN origen.m_producto o ON o.idproducto = p.id` },
    { control: 'Libro de stock: saldo de cada producto = suma de sus movimientos', sql: `SELECT count(*)::int AS revisadas, count(*) FILTER (WHERE p.stock_actual <> COALESCE(m.s, 0))::int AS diferentes,
        count(m.producto_id) || ' productos con saldo inicial' AS detalle FROM app.productos p LEFT JOIN (SELECT producto_id, sum(cantidad) AS s FROM app.movimientos_stock GROUP BY 1) m ON m.producto_id = p.id` },
    { control: 'Saldo de cada venta pendiente = V_FacturaClienteSaldo.Saldo', sql: `WITH c AS (
        SELECT s.venta_id, s.saldo, o.saldo AS saldo_o, abs(s.saldo - COALESCE(o.saldo, o.totalgral, 0)::numeric) > 0.01 AS difiere,
               EXISTS (SELECT 1 FROM migracion.anomalias a WHERE a.tipo IN ('b.saldo_recibo_anulado', 'b.cobro_sin_lineas') AND a.registro_id = s.venta_id::text) AS explicada
        FROM app.v_saldos_venta s FULL JOIN origen.v_facturaclientesaldo o ON o.idfacturacliente = s.venta_id)
      SELECT count(*)::int AS revisadas, count(*) FILTER (WHERE difiere AND NOT explicada)::int AS diferentes,
        'Σ destino ' || round(sum(saldo)) || ' · Σ origen ' || round(sum(COALESCE(saldo_o, 0))::numeric) || ' · diferencias explicadas por anomalías registradas: '
          || count(*) FILTER (WHERE difiere AND explicada) AS detalle FROM c` },
    { control: 'Saldo pendiente total de cuotas', sql: `SELECT count(*)::int AS revisadas, (abs(sum(c.saldo) - (SELECT sum(saldocuota)::numeric FROM origen.t_facturaclientecuota)) > 0.01)::int AS diferentes,
        'Σ destino ' || round(sum(c.saldo)) || ' · Σ origen ' || round((SELECT sum(saldocuota) FROM origen.t_facturaclientecuota)::numeric) AS detalle FROM app.cuotas c` },
    { control: 'Importe total aplicado en cobros', sql: `SELECT count(*)::int AS revisadas, (abs(sum(a.importe) - (SELECT sum(importe)::numeric FROM origen.t_pagoclientefactura)) > 0.01)::int AS diferentes,
        'Σ destino ' || round(sum(a.importe)) || ' · Σ origen ' || round((SELECT sum(importe) FROM origen.t_pagoclientefactura)::numeric) AS detalle FROM app.cobro_aplicaciones a` },
    { control: 'Egresos: Σ exento + 5 % + 10 %', sql: `SELECT count(*)::int AS revisadas, (abs(sum(COALESCE(e.monto_exento, 0) + COALESCE(e.monto_gravado5, 0) + COALESCE(e.monto_gravado10, 0))
        - (SELECT sum(COALESCE(totale, 0) + COALESCE(total5, 0) + COALESCE(total10, 0))::numeric FROM origen.t_otroegreso)) > 0.01)::int AS diferentes,
        'Σ destino ' || round(sum(COALESCE(e.monto_exento, 0) + COALESCE(e.monto_gravado5, 0) + COALESCE(e.monto_gravado10, 0))) AS detalle FROM app.egresos e` },
  ];
  const res: ResultadoControl[] = [];
  // Se reemplaza el conjunto completo: un control renombrado o retirado no debe quedar registrado con su estado viejo.
  await pool.query(`DELETE FROM migracion.puntos_control WHERE etapa = 'capa-b-negocio'`);
  for (const k of controles) {
    const r = (await pool.query(k.sql)).rows[0];
    res.push({ control: k.control, revisadas: r.revisadas, diferentes: r.diferentes, detalle: r.detalle ?? '' });
    await registrarPunto(pool, ej, { etapa: 'capa-b-negocio', objeto: k.control, estado: r.diferentes ? 'error' : 'verificado', filas_origen: r.revisadas, mensaje: `${r.diferentes} diferencias · ${r.detalle ?? ''}` });
  }
  return res;
}
