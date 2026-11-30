---
id: "PV-GRAFO-MODULOS"
titulo: "Mapa de módulos (datos curados)"
tipo: "datos"
nivel: 4
estado_conocimiento: "INFERIDA"
confianza: "alta"
resumen: "11 módulos funcionales con patrones de tablas, vistas y objetos, más las descripciones de tablas; lo usan las herramientas."
tags: ["puntov/datos-maquina", "curado"]
actualizado: "2026-11-29"
---

# Mapa de módulos (datos curados)

Datos **curados a mano** (no generados). Asignan tablas, vistas y objetos del exe a cada módulo mediante expresiones regulares, e incluyen la descripción de cada tabla. Los leen [[generar_notas]] y [[construir_grafo]]. Para cambiar una asignación, editar el bloque JSON y volver a generar. Ver [[mapa-funcional]].

```json
{
 "_nota": "Mapa curado de módulos funcionales de PuntoV. Los patrones son expresiones regulares sobre nombres de tablas, vistas y objetos del exe. Estado: INFERIDA (alta) a partir de nombres, menús y SQL. Lo usan generar_notas.py y construir_grafo.py.",
 "modulos": [
  {
   "id": "ventas",
   "nombre": "Ventas y facturación",
   "nota": "03_funcional/ventas-y-facturacion",
   "tablas": "^(T_FacturaCliente|T_FacturaClienteDetalle|T_DevolucionCliente|T_DevolucionClienteDetalle|M_Cliente|M_Vendedor|M_CondicionVenta|M_Impuesto|M_TipoCliente|M_Ciudad|M_Cadena|M_ZonaVenta|M_Repartidor)$",
   "vistas": "^V_(FacturaCliente(?!Cuota|Saldo|Pago)\\w*|FiltroEspecialFacturaCliente|UnionFactura\\w*|DevolucionCliente\\w*)$",
   "objetos": "^(T_FacturaCliente\\w*|GenerarFacturas|T_ResumenFactura|T_DevolucionCliente|T_MultiSeleccionCliente|CodigoBarra)$"
  },
  {
   "id": "cobranzas",
   "nombre": "Créditos, cuotas y cobranzas",
   "nota": "03_funcional/creditos-y-cobranzas",
   "tablas": "^(T_FacturaClienteCuota|T_PagoCliente\\w*)$",
   "vistas": "^V_(PagoCliente\\w*|FacturaClienteSaldo|FacturaClientePago|Cuota|FacturaClienteCuota\\w*|FiltroEspecialPagoCliente)$",
   "objetos": "^(T_PagoCliente\\w*|T_ResumenCobranza|T_Cheque)$"
  },
  {
   "id": "compras",
   "nombre": "Compras, proveedores y pagos",
   "nota": "03_funcional/compras-y-proveedores",
   "tablas": "^(T_FacturaProveedor\\w*|T_PagoProveedor\\w*|T_NotaCreditoProveedor\\w*|M_Proveedor)$",
   "vistas": "^V_(FacturaProveedor\\w*|PagoProveedor\\w*|NotaCreditoProveedor|FiltroEspecialFacturaProveedor|FiltroEspecialPagoProveedor)$",
   "objetos": "^(T_FacturaProveedor|T_PagoProveedor|T_NotaCreditoProveedor|T_OrdenCompra|T_OrdenPago|T_Importacion|T_FacturaCompraCliente)$"
  },
  {
   "id": "stock",
   "nombre": "Productos, precios y stock",
   "nota": "03_funcional/productos-y-stock",
   "tablas": "^(M_Producto|M_Marca|M_TipoProducto|M_TipoEnvase|T_Ajuste\\w*|M_TipoAjuste\\w*)$",
   "vistas": "^V_(FiltroEspecialAjustePositivo)$",
   "objetos": "^(T_Ajuste\\w*|T_Inventario|T_Transferencia|T_ProductoCosto|M_Producto\\w*|frmGenerarCodigoBarra|AumeDismPrecios|T_Produccion|InfoStockPrecio)$"
  },
  {
   "id": "caja",
   "nombre": "Caja: arqueo, ingresos y egresos",
   "nota": "03_funcional/caja-y-arqueo",
   "tablas": "^(T_Arqueo|T_OtroEgreso|T_EgresoIngreso|M_TipoEgreso\\w*|M_TipoGrupoEgreso|M_ProveedorEgreso|M_Banco)$",
   "vistas": "^V_(Arqueo\\w*|OtroEgreso\\w*|Ingreso\\w*|Egreso\\w*|IngresoEgreso|TipoEgreso|FacturaNotaCredito\\w*)$",
   "objetos": "^(T_Arqueo\\w*|T_OtroEgreso|T_LibroBanco|T_Prestamo)$"
  },
  {
   "id": "documentos",
   "nombre": "Presupuestos, remisiones y notas de crédito",
   "nota": "03_funcional/presupuestos-remisiones-notas-credito",
   "tablas": "^(T_Presupuesto\\w*|T_NotaCreditoCliente\\w*|T_NotaRemision\\w*)$",
   "vistas": "^V_(NotaCreditoCliente\\w*)$",
   "objetos": "^(T_Presupuesto\\w*|T_NotaRemision\\w*|T_NotaCreditoCliente|M_PlantillaTexto)$"
  },
  {
   "id": "fiscal",
   "nombre": "Fiscal Paraguay: IVA, timbrado, RG 90 y factura electrónica",
   "nota": "03_funcional/fiscal-paraguay",
   "tablas": "^(M_Timbrado)$",
   "vistas": "^V_(FacturaClienteIVA\\w*|NotaCreditoClienteIVA\\w*|UnionFacturaNotaCreditoIVA|RG90\\w*)$",
   "objetos": "^(ClsQrCode)$"
  },
  {
   "id": "seguridad",
   "nombre": "Usuarios, permisos y auditoría",
   "nota": "03_funcional/usuarios-permisos-auditoria",
   "tablas": "^(S_Usuario|S_Permiso|S_Formulario|S_RegistroBorrado)$",
   "vistas": "^$",
   "objetos": "^(AccesoLogin|ClSeAdmi|ClSeCamb|Contrase.a|IngrContrase.a)$"
  },
  {
   "id": "administracion",
   "nombre": "Administración, utilidades y soporte técnico",
   "nota": "03_funcional/administracion-y-utilidades",
   "tablas": "^(S_Parametro|S_Diccionario|S_Reporte|M_Agenda)$",
   "vistas": "^$",
   "objetos": "^(MenuPrin|frmBackRest|MantDicc|A_ModifarDicc|AcercaDe|PantInic|EstaFeHr|MantGral\\w*|NuevoRegistro|EditarRegistro|EditarTexto|AccesoLoginEJECTUASQL|V_FiltroEspecial|ModuloPrincipal|ModuloAuxiliar|New_Funciones|A_\\w+|M_Tarea|frm\\w+|JanusCADTbar|cStringBuilder|DBBynary|JSON|cJSONScript|T_MultiSeleccion\\w*)$"
  },
  {
   "id": "informes",
   "nombre": "Informes y gráficos",
   "nota": "03_funcional/informes",
   "tablas": "^$",
   "vistas": "^$",
   "objetos": "^(Info\\w+|Grafico)$"
  },
  {
   "id": "rubros",
   "nombre": "Rubros de otros clientes del producto (no usados por Franco)",
   "nota": "03_funcional/rubros-no-usados",
   "tablas": "^(M_Raza|M_Propietario)$",
   "vistas": "^$",
   "objetos": "^(V_Cocina|T_Viaje|V_VehiHist|T_ReciboEquipo|MdlWebCam)$"
  }
 ],
 "descripciones": {
  "T_FacturaCliente": "Cabecera de la factura de venta: número, fecha, cliente, condición (contado/crédito), estado, arqueo, timbrado e impresión.",
  "T_FacturaClienteDetalle": "Líneas de la factura de venta: producto, cantidad, precio de venta y de compra al momento, impuesto.",
  "T_FacturaClienteCuota": "Plan de cuotas de una venta a crédito, con saldo y pagos parciales por cuota.",
  "T_PagoCliente": "Recibo de cobro a un cliente (efectivo, crédito a favor, montos a acreditar o debitar).",
  "T_PagoClienteFactura": "Imputación de un recibo de cobro a facturas: importe aplicado a cada factura.",
  "T_PagoClienteCheque": "Cheques recibidos como medio de pago de un recibo.",
  "T_PagoClienteNotaCredito": "Notas de crédito aplicadas como medio de pago de un recibo.",
  "T_FacturaProveedor": "Cabecera de factura de compra a proveedor.",
  "T_FacturaProveedorDetalle": "Líneas de la factura de compra (cantidad y precio unitario).",
  "T_PagoProveedor": "Pago a proveedor (orden o recibo de pago).",
  "T_PagoProveedorFactura": "Imputación de un pago a facturas de proveedor.",
  "T_PagoProveedorCheque": "Cheques emitidos para pagar a proveedores.",
  "T_PagoProveedorNotaCredito": "Notas de crédito de proveedor aplicadas a pagos.",
  "T_NotaCreditoCliente": "Nota de crédito emitida a un cliente (devolución o descuento).",
  "T_NotaCreditoClienteDetalle": "Líneas de la nota de crédito a cliente.",
  "T_NotaCreditoProveedor": "Nota de crédito recibida de un proveedor.",
  "T_NotaCreditoProveedorDetalle": "Líneas de la nota de crédito de proveedor.",
  "T_AjustePositivo": "Cabecera de ajuste positivo de stock (ingreso sin compra: inventario inicial, sobrante).",
  "T_AjustePositivoDetalle": "Productos y cantidades de un ajuste positivo.",
  "T_AjusteNegativo": "Cabecera de ajuste negativo de stock (salida sin venta: rotura, vencimiento, consumo).",
  "T_AjusteNegativoDetalle": "Productos y cantidades de un ajuste negativo.",
  "T_Arqueo": "Turno de caja: apertura, cierre, cajero y monto de apertura. Agrupa facturas y egresos del turno.",
  "T_OtroEgreso": "Egreso de caja que no es compra (sueldos, servicios, retiros, cargas de saldo), con IVA discriminado.",
  "T_EgresoIngreso": "Movimientos varios de ingreso/egreso (sin uso en esta base).",
  "T_Presupuesto": "Presupuesto o cotización a cliente.",
  "T_PresupuestoDetalle": "Líneas del presupuesto.",
  "T_DevolucionCliente": "Devolución de mercadería de un cliente (sin uso en esta base).",
  "T_DevolucionClienteDetalle": "Líneas de devolución de cliente (sin uso en esta base).",
  "M_Cliente": "Maestro de clientes: datos de contacto, RUC, codeudor, crédito, vendedor y tipo de cliente. Contiene datos personales.",
  "M_Producto": "Maestro de productos: código de barras, precios de compra/venta/mínimo, stock actual, impuesto, marca y tipo.",
  "M_Proveedor": "Maestro de proveedores.",
  "M_ProveedorEgreso": "Beneficiarios de otros egresos (servicios, personas).",
  "M_Marca": "Marcas de productos.",
  "M_TipoProducto": "Rubros o categorías de producto (farmacia, ferretería, electrodomésticos, etc.).",
  "M_Impuesto": "Tasas de IVA: 1 = 10 %, 2 = exentas, 3 = 5 %.",
  "M_CondicionVenta": "Condiciones de venta: contado y crédito a 30 días.",
  "M_TipoCliente": "Tipos de cliente: minorista y mayorista.",
  "M_Vendedor": "Vendedores (coinciden con los usuarios del sistema).",
  "M_Ciudad": "Ciudades para clientes.",
  "M_Banco": "Bancos para cheques.",
  "M_TipoEgreso": "Tipos de egreso de caja (sueldos, ANDE, Tigo, publicidad, préstamos, etc.).",
  "M_TipoGrupoEgreso": "Grupos de egreso: hogar, comercial, particular, depósito en efectivo.",
  "M_TipoAjustePositivo": "Motivos de ajuste positivo.",
  "M_TipoAjusteNegativo": "Motivos de ajuste negativo.",
  "M_TipoEgresoIngreso": "Tipos de egreso/ingreso (sin uso).",
  "M_Timbrado": "Timbrados fiscales de la DNIT (sin filas en esta base).",
  "M_Raza": "Razas bovinas: resto del rubro ganadero (centro de inseminación) de otro cliente del producto.",
  "M_Propietario": "Propietarios de toros (rubro ganadero, sin filas).",
  "M_Agenda": "Agenda (sin filas).",
  "M_Cadena": "Cadenas de clientes (sin filas).",
  "M_Repartidor": "Repartidores (sin filas).",
  "M_ZonaVenta": "Zonas de venta (sin filas).",
  "M_TipoEnvase": "Tipos de envase (sin filas).",
  "S_Usuario": "Usuarios del sistema con su clave de seguridad (guardada en texto plano).",
  "S_Permiso": "Permisos por usuario y formulario.",
  "S_Formulario": "Catálogo de formularios de mantenimiento con su título y visibilidad.",
  "S_Parametro": "Parámetros generales: empresa, proveedor del software, IVA, ítems por factura, opciones de facturación.",
  "S_Diccionario": "Diccionario de datos que usa el exe para armar grillas y filtros genéricos (alias, ancho, formato, agrupación).",
  "S_RegistroBorrado": "Auditoría de borrados: fecha, usuario, tabla y hasta 4 campos del registro eliminado.",
  "S_Reporte": "Catálogo de reportes (sin filas)."
 }
}
```
