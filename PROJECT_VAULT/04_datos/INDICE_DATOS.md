---
id: "PV-DAT-INDICE"
titulo: "Índice de tablas y vistas"
tipo: "indice"
nivel: 2
estado_conocimiento: "VERIFICADA"
confianza: "alta"
resumen: "60 tablas (16 vacías) y 61 vistas de la base PUNTOV, con filas, módulo y propósito."
fuentes: ["04_datos/_extraccion/filas.md"]
tags: ["puntov/datos", "indice", "tipo/moc"]
generado_por: "herramientas/generar_notas.md"
actualizado: "2026-11-29"
---

# Índice de datos de PUNTOV

60 tablas de usuario (16 sin filas) · 61 vistas · 30 procedimientos heredados ([[procedimientos-heredados-dt]]) · 15 claves foráneas declaradas.
Para el panorama general, leer primero [[modelo-de-datos]].

## Tablas
| Tabla | Filas | Módulos | Propósito |
|---|---|---|---|
| [[PV-TAB-M_Agenda\|M_Agenda]] | 0 | administracion | Agenda (sin filas). |
| [[PV-TAB-M_Banco\|M_Banco]] | 23 | caja | Bancos para cheques. |
| [[PV-TAB-M_Cadena\|M_Cadena]] | 0 | ventas | Cadenas de clientes (sin filas). |
| [[PV-TAB-M_Ciudad\|M_Ciudad]] | 293 | ventas | Ciudades para clientes. |
| [[PV-TAB-M_Cliente\|M_Cliente]] | 1.081 | ventas | Maestro de clientes: datos de contacto, RUC, codeudor, crédito, vendedor y tipo de cliente. Contiene datos personales. |
| [[PV-TAB-M_CondicionVenta\|M_CondicionVenta]] | 2 | ventas | Condiciones de venta: contado y crédito a 30 días. |
| [[PV-TAB-M_Impuesto\|M_Impuesto]] | 3 | ventas | Tasas de IVA: 1 = 10 %, 2 = exentas, 3 = 5 %. |
| [[PV-TAB-M_Marca\|M_Marca]] | 130 | stock | Marcas de productos. |
| [[PV-TAB-M_Producto\|M_Producto]] | 4.010 | stock | Maestro de productos: código de barras, precios de compra/venta/mínimo, stock actual, impuesto, marca y tipo. |
| [[PV-TAB-M_Propietario\|M_Propietario]] | 0 | rubros | Propietarios de toros (rubro ganadero, sin filas). |
| [[PV-TAB-M_Proveedor\|M_Proveedor]] | 70 | compras | Maestro de proveedores. |
| [[PV-TAB-M_ProveedorEgreso\|M_ProveedorEgreso]] | 27 | caja | Beneficiarios de otros egresos (servicios, personas). |
| [[PV-TAB-M_Raza\|M_Raza]] | 13 | rubros | Razas bovinas: resto del rubro ganadero (centro de inseminación) de otro cliente del producto. |
| [[PV-TAB-M_Repartidor\|M_Repartidor]] | 0 | ventas | Repartidores (sin filas). |
| [[PV-TAB-M_Timbrado\|M_Timbrado]] | 0 | fiscal | Timbrados fiscales de la DNIT (sin filas en esta base). |
| [[PV-TAB-M_TipoAjusteNegativo\|M_TipoAjusteNegativo]] | 4 | stock | Motivos de ajuste negativo. |
| [[PV-TAB-M_TipoAjustePositivo\|M_TipoAjustePositivo]] | 3 | stock | Motivos de ajuste positivo. |
| [[PV-TAB-M_TipoCliente\|M_TipoCliente]] | 2 | ventas | Tipos de cliente: minorista y mayorista. |
| [[PV-TAB-M_TipoEgreso\|M_TipoEgreso]] | 30 | caja | Tipos de egreso de caja (sueldos, ANDE, Tigo, publicidad, préstamos, etc.). |
| [[PV-TAB-M_TipoEgresoIngreso\|M_TipoEgresoIngreso]] | 0 | caja | Tipos de egreso/ingreso (sin uso). |
| [[PV-TAB-M_TipoEnvase\|M_TipoEnvase]] | 0 | stock | Tipos de envase (sin filas). |
| [[PV-TAB-M_TipoGrupoEgreso\|M_TipoGrupoEgreso]] | 4 | caja | Grupos de egreso: hogar, comercial, particular, depósito en efectivo. |
| [[PV-TAB-M_TipoProducto\|M_TipoProducto]] | 18 | stock | Rubros o categorías de producto (farmacia, ferretería, electrodomésticos, etc.). |
| [[PV-TAB-M_Vendedor\|M_Vendedor]] | 4 | ventas | Vendedores (coinciden con los usuarios del sistema). |
| [[PV-TAB-M_ZonaVenta\|M_ZonaVenta]] | 0 | ventas | Zonas de venta (sin filas). |
| [[PV-TAB-S_Diccionario\|S_Diccionario]] | 640 | administracion | Diccionario de datos que usa el exe para armar grillas y filtros genéricos (alias, ancho, formato, agrupación). |
| [[PV-TAB-S_Formulario\|S_Formulario]] | 20 | seguridad | Catálogo de formularios de mantenimiento con su título y visibilidad. |
| [[PV-TAB-S_Parametro\|S_Parametro]] | 1 | administracion | Parámetros generales: empresa, proveedor del software, IVA, ítems por factura, opciones de facturación. |
| [[PV-TAB-S_Permiso\|S_Permiso]] | 2 | seguridad | Permisos por usuario y formulario. |
| [[PV-TAB-S_RegistroBorrado\|S_RegistroBorrado]] | 15.746 | seguridad | Auditoría de borrados: fecha, usuario, tabla y hasta 4 campos del registro eliminado. |
| [[PV-TAB-S_Reporte\|S_Reporte]] | 0 | administracion | Catálogo de reportes (sin filas). |
| [[PV-TAB-S_Usuario\|S_Usuario]] | 5 | seguridad | Usuarios del sistema con su clave de seguridad (guardada en texto plano). |
| [[PV-TAB-T_AjusteNegativo\|T_AjusteNegativo]] | 5.193 | stock | Cabecera de ajuste negativo de stock (salida sin venta: rotura, vencimiento, consumo). |
| [[PV-TAB-T_AjusteNegativoDetalle\|T_AjusteNegativoDetalle]] | 8.097 | stock | Productos y cantidades de un ajuste negativo. |
| [[PV-TAB-T_AjustePositivo\|T_AjustePositivo]] | 1.986 | stock | Cabecera de ajuste positivo de stock (ingreso sin compra: inventario inicial, sobrante). |
| [[PV-TAB-T_AjustePositivoDetalle\|T_AjustePositivoDetalle]] | 2.814 | stock | Productos y cantidades de un ajuste positivo. |
| [[PV-TAB-T_Arqueo\|T_Arqueo]] | 1.635 | caja | Turno de caja: apertura, cierre, cajero y monto de apertura. Agrupa facturas y egresos del turno. |
| [[PV-TAB-T_DevolucionCliente\|T_DevolucionCliente]] | 0 | ventas | Devolución de mercadería de un cliente (sin uso en esta base). |
| [[PV-TAB-T_DevolucionClienteDetalle\|T_DevolucionClienteDetalle]] | 0 | ventas | Líneas de devolución de cliente (sin uso en esta base). |
| [[PV-TAB-T_EgresoIngreso\|T_EgresoIngreso]] | 0 | caja | Movimientos varios de ingreso/egreso (sin uso en esta base). |
| [[PV-TAB-T_FacturaCliente\|T_FacturaCliente]] | 54.673 | ventas | Cabecera de la factura de venta: número, fecha, cliente, condición (contado/crédito), estado, arqueo, timbrado e impresión. |
| [[PV-TAB-T_FacturaClienteCuota\|T_FacturaClienteCuota]] | 2.012 | cobranzas | Plan de cuotas de una venta a crédito, con saldo y pagos parciales por cuota. |
| [[PV-TAB-T_FacturaClienteDetalle\|T_FacturaClienteDetalle]] | 164.869 | ventas | Líneas de la factura de venta: producto, cantidad, precio de venta y de compra al momento, impuesto. |
| [[PV-TAB-T_FacturaProveedor\|T_FacturaProveedor]] | 3.564 | compras | Cabecera de factura de compra a proveedor. |
| [[PV-TAB-T_FacturaProveedorDetalle\|T_FacturaProveedorDetalle]] | 26.523 | compras | Líneas de la factura de compra (cantidad y precio unitario). |
| [[PV-TAB-T_NotaCreditoCliente\|T_NotaCreditoCliente]] | 3 | documentos | Nota de crédito emitida a un cliente (devolución o descuento). |
| [[PV-TAB-T_NotaCreditoClienteDetalle\|T_NotaCreditoClienteDetalle]] | 3 | documentos | Líneas de la nota de crédito a cliente. |
| [[PV-TAB-T_NotaCreditoProveedor\|T_NotaCreditoProveedor]] | 2 | compras | Nota de crédito recibida de un proveedor. |
| [[PV-TAB-T_NotaCreditoProveedorDetalle\|T_NotaCreditoProveedorDetalle]] | 0 | compras | Líneas de la nota de crédito de proveedor. |
| [[PV-TAB-T_OtroEgreso\|T_OtroEgreso]] | 858 | caja | Egreso de caja que no es compra (sueldos, servicios, retiros, cargas de saldo), con IVA discriminado. |
| [[PV-TAB-T_PagoCliente\|T_PagoCliente]] | 8.347 | cobranzas | Recibo de cobro a un cliente (efectivo, crédito a favor, montos a acreditar o debitar). |
| [[PV-TAB-T_PagoClienteCheque\|T_PagoClienteCheque]] | 0 | cobranzas | Cheques recibidos como medio de pago de un recibo. |
| [[PV-TAB-T_PagoClienteFactura\|T_PagoClienteFactura]] | 8.740 | cobranzas | Imputación de un recibo de cobro a facturas: importe aplicado a cada factura. |
| [[PV-TAB-T_PagoClienteNotaCredito\|T_PagoClienteNotaCredito]] | 0 | cobranzas | Notas de crédito aplicadas como medio de pago de un recibo. |
| [[PV-TAB-T_PagoProveedor\|T_PagoProveedor]] | 36 | compras | Pago a proveedor (orden o recibo de pago). |
| [[PV-TAB-T_PagoProveedorCheque\|T_PagoProveedorCheque]] | 32 | compras | Cheques emitidos para pagar a proveedores. |
| [[PV-TAB-T_PagoProveedorFactura\|T_PagoProveedorFactura]] | 66 | compras | Imputación de un pago a facturas de proveedor. |
| [[PV-TAB-T_PagoProveedorNotaCredito\|T_PagoProveedorNotaCredito]] | 0 | compras | Notas de crédito de proveedor aplicadas a pagos. |
| [[PV-TAB-T_Presupuesto\|T_Presupuesto]] | 982 | documentos | Presupuesto o cotización a cliente. |
| [[PV-TAB-T_PresupuestoDetalle\|T_PresupuestoDetalle]] | 2.679 | documentos | Líneas del presupuesto. |

## Vistas
| Vista | Módulos | Lee de (primeras 5) |
|---|---|---|
| [[PV-VIS-V_Arqueo\|V_Arqueo]] | caja | S_Usuario, T_Arqueo |
| [[PV-VIS-V_ArqueoIE\|V_ArqueoIE]] | caja | V_FacturaCliente, V_OtroEgreso |
| [[PV-VIS-V_Cuota\|V_Cuota]] | cobranzas | T_FacturaCliente, T_FacturaClienteCuota |
| [[PV-VIS-V_DevolucionClienteDetalle\|V_DevolucionClienteDetalle]] | ventas | T_DevolucionCliente, T_DevolucionClienteDetalle, V_FacturaCliente |
| [[PV-VIS-V_Egreso\|V_Egreso]] | caja | V_EgresoFacturaProveedor, V_EgresoOtroEgreso, V_EgresoPagoProveedorCheque, V_EgresoPagoProveedorEfectivo, V_EgresoPagoProveedorNotaCredito |
| [[PV-VIS-V_EgresoFacturaProveedor\|V_EgresoFacturaProveedor]] | caja | M_Proveedor, V_FacturaProveedor |
| [[PV-VIS-V_EgresoOtroEgreso\|V_EgresoOtroEgreso]] | caja | T_OtroEgreso |
| [[PV-VIS-V_EgresoPagoProveedorCheque\|V_EgresoPagoProveedorCheque]] | caja | M_Proveedor, T_PagoProveedor, T_PagoProveedorCheque |
| [[PV-VIS-V_EgresoPagoProveedorEfectivo\|V_EgresoPagoProveedorEfectivo]] | caja | M_Proveedor, T_PagoProveedor |
| [[PV-VIS-V_EgresoPagoProveedorNotaCredito\|V_EgresoPagoProveedorNotaCredito]] | caja | M_Proveedor, T_PagoProveedor, T_PagoProveedorNotaCredito, V_NotaCreditoProveedor |
| [[PV-VIS-V_FacturaCliente\|V_FacturaCliente]] | ventas | M_Cliente, T_FacturaCliente, T_FacturaClienteDetalle |
| [[PV-VIS-V_FacturaClienteCuota\|V_FacturaClienteCuota]] | cobranzas | M_Cliente, T_FacturaCliente, T_FacturaClienteCuota, T_PagoCliente, T_PagoClienteFactura |
| [[PV-VIS-V_FacturaClienteCuotaDiasAtraso\|V_FacturaClienteCuotaDiasAtraso]] | cobranzas | T_FacturaClienteCuota |
| [[PV-VIS-V_FacturaClienteCuotaIntereses\|V_FacturaClienteCuotaIntereses]] | cobranzas | T_FacturaClienteCuota, V_FacturaClienteCuotaDiasAtraso |
| [[PV-VIS-V_FacturaClienteDetalle\|V_FacturaClienteDetalle]] | ventas | T_FacturaCliente, T_FacturaClienteDetalle |
| [[PV-VIS-V_FacturaClienteDetalleP\|V_FacturaClienteDetalleP]] | ventas | M_Impuesto, M_Producto, T_FacturaClienteDetalle |
| [[PV-VIS-V_FacturaClienteIVA\|V_FacturaClienteIVA]] | ventas, fiscal | V_FacturaClienteIVA105 |
| [[PV-VIS-V_FacturaClienteIVA105\|V_FacturaClienteIVA105]] | ventas, fiscal | M_Cliente, T_FacturaCliente, T_FacturaClienteDetalle |
| [[PV-VIS-V_FacturaClientePago\|V_FacturaClientePago]] | cobranzas | V_FacturaCliente, V_FacturaClienteSaldo |
| [[PV-VIS-V_FacturaClienteProducto\|V_FacturaClienteProducto]] | ventas | T_FacturaCliente, T_FacturaClienteDetalle |
| [[PV-VIS-V_FacturaClienteSaldo\|V_FacturaClienteSaldo]] | cobranzas | T_PagoClienteFactura, V_FacturaCliente |
| [[PV-VIS-V_FacturaNotaCreditoIG\|V_FacturaNotaCreditoIG]] | caja | M_Cliente, V_UnionFacturaNotaCreditoIVA |
| [[PV-VIS-V_FacturaNotaCreditoOtroEgreso\|V_FacturaNotaCreditoOtroEgreso]] | caja | V_FacturaNotaCreditoIG, V_OtroEgresoIG |
| [[PV-VIS-V_FacturaProveedor\|V_FacturaProveedor]] | compras | T_FacturaProveedor, T_FacturaProveedorDetalle |
| [[PV-VIS-V_FacturaProveedorDetalle\|V_FacturaProveedorDetalle]] | compras | T_FacturaProveedor, T_FacturaProveedorDetalle |
| [[PV-VIS-V_FacturaProveedorPago\|V_FacturaProveedorPago]] | compras | V_FacturaProveedor, V_FacturaProveedorSaldo |
| [[PV-VIS-V_FacturaProveedorSaldo\|V_FacturaProveedorSaldo]] | compras | T_PagoProveedorFactura, V_FacturaProveedor |
| [[PV-VIS-V_FiltroEspecialAjustePositivo\|V_FiltroEspecialAjustePositivo]] | stock | M_Producto, M_TipoAjustePositivo, T_AjustePositivo, T_AjustePositivoDetalle |
| [[PV-VIS-V_FiltroEspecialFacturaCliente\|V_FiltroEspecialFacturaCliente]] | ventas | M_Cliente, M_CondicionVenta, M_Marca, M_Producto, M_TipoProducto |
| [[PV-VIS-V_FiltroEspecialFacturaProveedor\|V_FiltroEspecialFacturaProveedor]] | compras | M_CondicionVenta, M_Marca, M_Producto, M_Proveedor, M_TipoProducto |
| [[PV-VIS-V_FiltroEspecialPagoCliente\|V_FiltroEspecialPagoCliente]] | cobranzas | M_Cliente, T_PagoCliente, T_PagoClienteFactura, V_FacturaCliente |
| [[PV-VIS-V_FiltroEspecialPagoProveedor\|V_FiltroEspecialPagoProveedor]] | compras | M_Proveedor, T_PagoProveedor, T_PagoProveedorFactura, V_FacturaProveedor |
| [[PV-VIS-V_Ingreso\|V_Ingreso]] | caja | V_IngresoDevolucionCliente, V_IngresoFacturaCliente, V_IngresoPagoClienteCheque, V_IngresoPagoClienteEfectivo, V_IngresoPagoClienteNotaCredito |
| [[PV-VIS-V_IngresoDevolucionCliente\|V_IngresoDevolucionCliente]] | caja | M_Cliente, V_DevolucionClienteDetalle |
| [[PV-VIS-V_IngresoEgreso\|V_IngresoEgreso]] | caja | V_Egreso, V_Ingreso |
| [[PV-VIS-V_IngresoFacturaCliente\|V_IngresoFacturaCliente]] | caja | M_Cliente, V_FacturaCliente |
| [[PV-VIS-V_IngresoPagoClienteCheque\|V_IngresoPagoClienteCheque]] | caja | M_Cliente, T_PagoCliente, T_PagoClienteCheque |
| [[PV-VIS-V_IngresoPagoClienteEfectivo\|V_IngresoPagoClienteEfectivo]] | caja | M_Cliente, T_PagoCliente |
| [[PV-VIS-V_IngresoPagoClienteNotaCredito\|V_IngresoPagoClienteNotaCredito]] | caja | M_Cliente, T_PagoCliente, T_PagoClienteNotaCredito, V_NotaCreditoCliente |
| [[PV-VIS-V_NotaCreditoCliente\|V_NotaCreditoCliente]] | documentos | T_NotaCreditoCliente, T_NotaCreditoClienteDetalle |
| [[PV-VIS-V_NotaCreditoClienteIVA\|V_NotaCreditoClienteIVA]] | documentos, fiscal | V_NotaCreditoClienteIVA105 |
| [[PV-VIS-V_NotaCreditoClienteIVA105\|V_NotaCreditoClienteIVA105]] | documentos, fiscal | M_Cliente, T_FacturaCliente, T_FacturaClienteDetalle, T_NotaCreditoCliente, T_NotaCreditoClienteDetalle |
| [[PV-VIS-V_NotaCreditoClienteProducto\|V_NotaCreditoClienteProducto]] | documentos | M_Cliente, T_FacturaClienteDetalle, T_NotaCreditoCliente, T_NotaCreditoClienteDetalle |
| [[PV-VIS-V_NotaCreditoProveedor\|V_NotaCreditoProveedor]] | compras | T_NotaCreditoProveedor, T_NotaCreditoProveedorDetalle |
| [[PV-VIS-V_OtroEgreso\|V_OtroEgreso]] | caja | M_ProveedorEgreso, M_TipoEgreso, M_TipoGrupoEgreso, T_OtroEgreso |
| [[PV-VIS-V_OtroEgresoIG\|V_OtroEgresoIG]] | caja | V_OtroEgreso |
| [[PV-VIS-V_PagoClienteCQ\|V_PagoClienteCQ]] | cobranzas | M_Banco, T_PagoCliente, T_PagoClienteCheque |
| [[PV-VIS-V_PagoClienteCheque\|V_PagoClienteCheque]] | cobranzas | M_Banco, T_PagoCliente, T_PagoClienteCheque |
| [[PV-VIS-V_PagoClienteCompleto\|V_PagoClienteCompleto]] | cobranzas | V_PagoClienteCQ, V_PagoClienteEF, V_PagoClienteFC, V_PagoClienteNC |
| [[PV-VIS-V_PagoClienteEF\|V_PagoClienteEF]] | cobranzas | T_PagoCliente |
| [[PV-VIS-V_PagoClienteFC\|V_PagoClienteFC]] | cobranzas | V_FacturaCliente, V_PagoClienteFactura |
| [[PV-VIS-V_PagoClienteFactura\|V_PagoClienteFactura]] | cobranzas | T_FacturaClienteCuota, T_PagoClienteFactura, V_FacturaCliente, V_FacturaClienteSaldo |
| [[PV-VIS-V_PagoClienteFacturaA\|V_PagoClienteFacturaA]] | cobranzas | T_PagoClienteFactura, V_FacturaCliente |
| [[PV-VIS-V_PagoClienteNC\|V_PagoClienteNC]] | cobranzas | T_PagoClienteNotaCredito, V_NotaCreditoCliente |
| [[PV-VIS-V_PagoClienteNotaCredito\|V_PagoClienteNotaCredito]] | cobranzas | T_PagoClienteNotaCredito, V_NotaCreditoCliente |
| [[PV-VIS-V_PagoProveedorFactura\|V_PagoProveedorFactura]] | compras | T_PagoProveedorFactura, V_FacturaProveedor, V_FacturaProveedorSaldo |
| [[PV-VIS-V_PagoProveedorFacturaA\|V_PagoProveedorFacturaA]] | compras | T_PagoProveedorFactura, V_FacturaProveedor |
| [[PV-VIS-V_PagoProveedorNotaCredito\|V_PagoProveedorNotaCredito]] | compras | T_PagoProveedorNotaCredito, V_NotaCreditoProveedor |
| [[PV-VIS-V_TipoEgreso\|V_TipoEgreso]] | caja | M_TipoEgreso, M_TipoGrupoEgreso |
| [[PV-VIS-V_UnionFacturaNotaCreditoIVA\|V_UnionFacturaNotaCreditoIVA]] | ventas, fiscal | V_FacturaClienteIVA, V_NotaCreditoClienteIVA |
| [[PV-VIS-V_UnionFacturaNotaCreditoProducto\|V_UnionFacturaNotaCreditoProducto]] | ventas | V_FacturaClienteProducto, V_NotaCreditoClienteProducto |
