---
id: "PV-EXT-exe_cadenas"
titulo: "Extracción: cadenas clasificadas de PuntoV.exe"
tipo: "evidencia"
nivel: 4
estado_conocimiento: "VERIFICADA"
confianza: "alta"
resumen: "Cadenas del exe clasificadas (SQL, mensajes, rutas, URLs, informes, tablas y columnas referenciadas), redactadas."
generado_por: "herramientas/extraer_exe.md"
actualizado: "2026-11-29"
tags: ["puntov/datos-maquina"]
---

# Extracción: cadenas clasificadas de PuntoV.exe

Evidencia o datos de máquina generados automáticamente. **No editar a mano**: se regeneran con la herramienta indicada en `generado_por`. Los datos están en el bloque de código de abajo.

```json
{
 "nota": "Cadenas redactadas (contraseñas, IPs, correos y números largos). Las no clasificadas no se guardan.",
 "totales": {
  "cadenas_crudas": 34076,
  "sin_clasificar_no_guardadas": 30513,
  "sql_ddl": 113,
  "sql_dml": 864,
  "conexion": 22,
  "mensajes": 2148,
  "rutas_archivos": 137,
  "urls": 11,
  "registro": 4,
  "atajos": 21,
  "reportes": 190
 },
 "tablas_referenciadas": {
  "M_Alumno": 2,
  "M_Banco": 8,
  "M_CLIENTE": 2,
  "M_Cadena": 1,
  "M_Ciudad": 3,
  "M_Cliente": 100,
  "M_ClienteDireccion": 4,
  "M_ClienteFiel": 1,
  "M_ClienteMascota": 4,
  "M_ClienteSucursal": 5,
  "M_Clientes": 1,
  "M_CondicionVenta": 19,
  "M_Contador": 1,
  "M_CuentaBancaria": 4,
  "M_CuentaCorriente": 1,
  "M_CuentasBancarias": 2,
  "M_Deposito": 12,
  "M_DepositoProducto": 12,
  "M_DepositoProductoLotes": 2,
  "M_Deposito_1": 3,
  "M_Depositos": 2,
  "M_Estancia": 2,
  "M_Estancias": 2,
  "M_Funcionarios": 1,
  "M_Grado": 3,
  "M_Impuesto": 22,
  "M_Itinerario": 2,
  "M_Marca": 28,
  "M_Mesa": 1,
  "M_Movil": 1,
  "M_NS": 1,
  "M_Paciente": 2,
  "M_PacienteConsulta": 1,
  "M_Pacientes": 1,
  "M_Periodo": 2,
  "M_Planes": 1,
  "M_PlantillaTexto": 8,
  "M_Procedimientos": 1,
  "M_Producto": 191,
  "M_ProductoCombo": 6,
  "M_ProductoCompuesto": 8,
  "M_ProductoDetalle": 6,
  "M_ProductoInterna": 1,
  "M_ProductoLotes": 1,
  "M_ProductoNesecidad": 1,
  "M_ProductoNroDesdeNroHasta": 1,
  "M_ProductoV": 1,
  "M_Productos": 3,
  "M_Propietario": 1,
  "M_Proveedor": 29,
  "M_ProveedorEgreso": 8,
  "M_ProveedorProductoCosto": 4,
  "M_Raza": 1,
  "M_Repartidor": 5,
  "M_Tarea": 2,
  "M_Tarjeta": 5,
  "M_Tecnico": 2,
  "M_TipoAjusteNegativo": 4,
  "M_TipoAjustePositivo": 4,
  "M_TipoAnalisisClinicoDetalle": 1,
  "M_TipoCliente": 3,
  "M_TipoEgreso": 7,
  "M_TipoEgresoIngreso": 3,
  "M_TipoGastoProducto": 3,
  "M_TipoGrupoEgreso": 4,
  "M_TipoPago": 5,
  "M_TipoPrecio": 1,
  "M_TipoProducto": 30,
  "M_TipoProductoCosto": 5,
  "M_TipoRemision": 10,
  "M_Tipocliente": 1,
  "M_Unidad": 2,
  "M_Vehiculo": 5,
  "M_Vendedor": 12,
  "M_ZonaVenta": 5,
  "S_ConsecutivoFactura": 1,
  "S_DICCIONARIO": 1,
  "S_Diccionario": 19,
  "S_Diccionarios": 3,
  "S_Formulario": 16,
  "S_Formularios": 2,
  "S_Parametro": 9,
  "S_Parametros": 3,
  "S_Permiso": 11,
  "S_Permisos": 2,
  "S_RegistroBorrado": 4,
  "S_RegistrosBorrados": 3,
  "S_Reporte": 4,
  "S_Reportes": 3,
  "S_Usuario": 43,
  "S_Usuarios": 2,
  "T_AjusteNegativo": 22,
  "T_AjusteNegativoDetalle": 20,
  "T_AjustePositivo": 20,
  "T_AjustePositivoDetalle": 19,
  "T_AjustesPositivos": 2,
  "T_Arqueo": 42,
  "T_ArqueoAD": 9,
  "T_ArqueoProducto": 1,
  "T_ArqueoProductoU": 1,
  "T_ArqueoTipoPago": 1,
  "T_CantidadHistorica": 2,
  "T_Cheque": 7,
  "T_CobrosCheques": 1,
  "T_Compras": 1,
  "T_Cotizacion": 2,
  "T_DevolucionCliente": 8,
  "T_DevolucionClienteDetalle": 6,
  "T_EgresoRecibo": 1,
  "T_FacturaCliente": 260,
  "T_FacturaCliente2": 1,
  "T_FacturaClienteCuota": 40,
  "T_FacturaClienteCuotaTotal": 1,
  "T_FacturaClienteDetalle": 158,
  "T_FacturaClienteDetalleCompuesto": 7,
  "T_FacturaClienteInterna": 1,
  "T_FacturaClienteInterna2": 1,
  "T_FacturaClienteMEPDF": 1,
  "T_FacturaClientePDF": 1,
  "T_FacturaClientePlantillaTexto": 2,
  "T_FacturaClienteTipoPago": 9,
  "T_FacturaCliente_Insert": 1,
  "T_FacturaCompraCliente": 26,
  "T_FacturaCompraClienteDetalle": 12,
  "T_FacturaProveedor": 69,
  "T_FacturaProveedorDetalle": 51,
  "T_Facturas": 2,
  "T_FacturasCliente": 2,
  "T_FacturasProveedor": 2,
  "T_Importacion": 14,
  "T_ImportacionDetalle": 4,
  "T_Indice": 1,
  "T_IndiceDetalle": 1,
  "T_InternacionProcedimientos": 1,
  "T_Inventario": 14,
  "T_InventarioDetalle": 6,
  "T_InventarioFiltro": 1,
  "T_LibroBanco": 12,
  "T_MultiSeleccion": 2,
  "T_MultiSeleccionCliente": 2,
  "T_MultiSeleccionSB": 2,
  "T_NotaCreditoCliente": 111,
  "T_NotaCreditoClienteDetalle": 71,
  "T_NotaCreditoPaciente": 1,
  "T_NotaCreditoProveedor": 33,
  "T_NotaCreditoProveedorDetalle": 16,
  "T_NotaRemision": 62,
  "T_NotaRemisionDetalle": 30,
  "T_NotaRemisionDetalleSerial": 12,
  "T_NotaRemisionEstimer": 1,
  "T_NotaRemisionInterna": 1,
  "T_OrdenCompra": 21,
  "T_OrdenCompraComanda": 1,
  "T_OrdenCompraDetalle": 6,
  "T_OrdenCompraInterna": 1,
  "T_OrdenCompraNesecidad": 1,
  "T_OrdenCompraNroDesdeNroHasta": 1,
  "T_OrdenPago": 19,
  "T_OrdenPagoDetalle": 2,
  "T_OrdenPagoInterna": 1,
  "T_OrdenPagoNesecidad": 1,
  "T_OrdenPagoNroDesdeNroHasta": 1,
  "T_OtroEgreso": 8,
  "T_PagoCliente": 41,
  "T_PagoCliente2": 2,
  "T_PagoClienteCheque": 12,
  "T_PagoClienteFactura": 37,
  "T_PagoClienteNotaCredito": 5,
  "T_PagoClienteSaldo": 1,
  "T_PagoClienteTarjeta": 4,
  "T_PagoClienteTipoPago": 7,
  "T_PagoProveedor": 27,
  "T_PagoProveedorCheque": 5,
  "T_PagoProveedorFactura": 7,
  "T_PagoProveedorNotaCredito": 2,
  "T_Prestamo": 10,
  "T_PrestamoDetalle": 4,
  "T_PrestamoInterna": 1,
  "T_Presupuesto": 54,
  "T_PresupuestoComanda": 1,
  "T_PresupuestoDetalle": 25,
  "T_PresupuestoFoto1": 2,
  "T_PresupuestoFoto2": 2,
  "T_PresupuestoInterna": 1,
  "T_PresupuestoNroDesdeNroHasta": 1,
  "T_PresupuestoSinFoto": 1,
  "T_Produccion": 13,
  "T_ProduccionDetalle": 6,
  "T_ProduccionInterna": 1,
  "T_ProductoCosto": 5,
  "T_ReciboEquipo": 13,
  "T_ReciboEquipoDetalle": 5,
  "T_ReciboEquipoInterna": 1,
  "T_ReciboEquipoNesecidad": 1,
  "T_ReciboEquipoNroDesdeNroHasta": 1,
  "T_ReciboEquipoSinFoto": 1,
  "T_ResumenCobranza": 8,
  "T_ResumenCobranzaDetalle": 2,
  "T_ResumenFactura": 8,
  "T_ResumenFacturaDetalle": 2,
  "T_SolicitudCredito": 2,
  "T_Transferencia": 15,
  "T_TransferenciaDetalle": 18,
  "T_Viaje": 15,
  "T_ViajeDetalle": 2,
  "V_AjusteNegativo": 3,
  "V_AjusteNegativoDetalle": 3,
  "V_Arqueo": 8,
  "V_ArqueoIE": 9,
  "V_ArqueoTotalGral": 10,
  "V_AvisoCliente": 1,
  "V_CantHist": 3,
  "V_CantHistAjusNega": 2,
  "V_CantHistAjusPosi": 2,
  "V_CantHistFactClie": 2,
  "V_CantHistFactProv": 2,
  "V_CantHistNtCrClie": 2,
  "V_CantHistNtCrProv": 2,
  "V_CantHistProdActu": 2,
  "V_CantHistUA": 2,
  "V_Cheque": 6,
  "V_CiudadProducto": 4,
  "V_ClienteAlumno": 2,
  "V_ClienteCumplea": 2,
  "V_Cocina": 10,
  "V_Compras18082025": 3,
  "V_ConsultaCliente": 1,
  "V_Cuota": 6,
  "V_DepositoDescripcion": 1,
  "V_DepositoProducto": 9,
  "V_DepositoProductoCantidadTotal": 1,
  "V_FactClieVend": 2,
  "V_FactNoCancCheqVenc": 1,
  "V_FacturaCliente": 56,
  "V_FacturaClienteBuscar": 2,
  "V_FacturaClienteCheque": 2,
  "V_FacturaClienteConsumo": 1,
  "V_FacturaClienteCuota": 6,
  "V_FacturaClienteDetalle": 8,
  "V_FacturaClienteDetalleP": 11,
  "V_FacturaClienteDetalleTipoPrecio": 1,
  "V_FacturaClienteEntregado": 1,
  "V_FacturaClienteIVA105": 2,
  "V_FacturaClienteItem": 2,
  "V_FacturaClientePago": 7,
  "V_FacturaClienteSaldo": 17,
  "V_FacturaClienteSinTotal": 1,
  "V_FacturaClienteTotalGral": 5,
  "V_FacturaClienteVendedor": 2,
  "V_FacturaClienteZonaVenta": 2,
  "V_FacturaProveedor": 20,
  "V_FacturaProveedorDetalle": 8,
  "V_FacturaProveedorPago": 5,
  "V_FacturaProveedorSaldo": 7,
  "V_FiltroEspecial": 5,
  "V_FiltroEspecialAgruProd": 3,
  "V_FiltroEspecialAjuste": 1,
  "V_FiltroEspecialAjusteNegativo": 3,
  "V_FiltroEspecialAjustePositivo": 2,
  "V_FiltroEspecialCuota": 1,
  "V_FiltroEspecialFactura": 1,
  "V_FiltroEspecialFacturaCliente": 3,
  "V_FiltroEspecialFacturaClienteDN": 2,
  "V_FiltroEspecialFacturaClienteMOX": 1,
  "V_FiltroEspecialFacturaCompraCliente": 2,
  "V_FiltroEspecialFacturaFirmadas": 2,
  "V_FiltroEspecialFacturaProveedor": 3,
  "V_FiltroEspecialFacturaRetiCobr": 2,
  "V_FiltroEspecialImportacion": 1,
  "V_FiltroEspecialInventario": 1,
  "V_FiltroEspecialNotaCreditoCliente": 1,
  "V_FiltroEspecialNotaCreditoProveedor": 1,
  "V_FiltroEspecialNotaRemision": 4,
  "V_FiltroEspecialNotaRemisionSerial": 3,
  "V_FiltroEspecialOrdenCompra": 1,
  "V_FiltroEspecialOrdenPago": 1,
  "V_FiltroEspecialPagoCliente": 2,
  "V_FiltroEspecialPagoClienteCheque": 1,
  "V_FiltroEspecialPagoClienteTipoPago": 1,
  "V_FiltroEspecialPagoProveedor": 2,
  "V_FiltroEspecialPagoProveedorCheque": 2,
  "V_FiltroEspecialPresupuesto": 1,
  "V_FiltroEspecialProduccion": 1,
  "V_FiltroEspecialProductoCosto": 1,
  "V_FiltroEspecialProductoDetalle": 1,
  "V_FiltroEspecialReciboEquipo": 1,
  "V_FiltroEspecialResumenCobranza": 1,
  "V_FiltroEspecialResumenFactura": 1,
  "V_FiltroEspecialTrabajoRealizado": 2,
  "V_FiltroEspecialTransferencia": 1,
  "V_FiltroEspecialViaje": 1,
  "V_HistCantActu": 2,
  "V_HistTotal": 1,
  "V_InventarioDetalle": 4,
  "V_MascotaCliente": 1,
  "V_MascotaClienteConsulta": 1,
  "V_MesaDisponible": 2,
  "V_MesaInActiva": 3,
  "V_MoviStock": 1,
  "V_NotaCreditoCliente": 11,
  "V_NotaCreditoClienteDetalle": 1,
  "V_NotaCreditoClienteIVA105": 2,
  "V_NotaCreditoClienteVendedor": 2,
  "V_NotaCreditoProveedor": 4,
  "V_NotaRemision": 4,
  "V_NotaRemisionDetalleEditorial": 2,
  "V_NotaRemisionDetallePeso": 1,
  "V_NotaRemisionProducto": 1,
  "V_NotaRemisionProductoDescripcion": 1,
  "V_NroRemisionCompleto": 2,
  "V_OtroEgreso": 9,
  "V_PagoClienteCQ": 4,
  "V_PagoClienteCheque": 2,
  "V_PagoClienteCompleto": 1,
  "V_PagoClienteEF": 2,
  "V_PagoClienteFC": 2,
  "V_PagoClienteFactura": 17,
  "V_PagoClienteNC": 2,
  "V_PagoClienteNotaCredito": 4,
  "V_PagoClienteTipoPago": 2,
  "V_PagoProveedorFactura": 4,
  "V_PagoProveedorNotaCredito": 3,
  "V_Presupuesto": 3,
  "V_PresupuestoDetalle": 5,
  "V_Produccion": 1,
  "V_Producto": 8,
  "V_ProductoCB": 1,
  "V_ProductoCombo": 3,
  "V_ProductoComponente": 1,
  "V_ProductoCosto": 6,
  "V_ProductoEntrada": 2,
  "V_ProductoEntradaSalidaTotal": 3,
  "V_ProductoEntradaTotal": 7,
  "V_ProductoLote": 4,
  "V_ProductoLotes": 1,
  "V_ProductoPrVentPrComp": 8,
  "V_ProductoRapida": 3,
  "V_ProductoSalida": 2,
  "V_ProductoSalidaTotal": 7,
  "V_ProductoSuscripto": 1,
  "V_RG90": 1,
  "V_RG90_0": 1,
  "V_RG90_1": 4,
  "V_RG90_1n": 4,
  "V_RG90_2": 17,
  "V_RG90_2n": 9,
  "V_RG90_Cliente": 26,
  "V_RG90_Espe": 1,
  "V_RG90_LibrVentCS": 1,
  "V_RG90c": 1,
  "V_RG90c_0": 1,
  "V_ReciboEquipo": 1,
  "V_ResumenCobranzaDetalle": 3,
  "V_ResumenFacturaDetalle": 3,
  "V_TransferenciaDetalle": 3,
  "V_UnionFacturaNotaCreditoIVA": 5,
  "V_VehiHist": 6,
  "V_Ventas18082025": 3,
  "V_ViajeDetalle": 2
 },
 "columnas_referenciadas": {
  "M_Banco.Descripcion": 1,
  "M_Banco.IdBanco": 1,
  "M_Cliente.Descripcion": 13,
  "M_Cliente.Direccion": 5,
  "M_Cliente.IdCliente": 14,
  "M_Cliente.IdTipoCliente": 4,
  "M_Cliente.RUC": 19,
  "M_Cliente.Telefono": 5,
  "M_CondicionVenta.Descripcion": 5,
  "M_CondicionVenta.IdCondicionVenta": 5,
  "M_Deposito.Descripcion": 2,
  "M_Deposito.IdDeposito": 2,
  "M_DepositoProducto.CantidadActual": 1,
  "M_DepositoProducto.FechaReg": 1,
  "M_DepositoProducto.IdDeposito": 2,
  "M_DepositoProducto.IdDepositoProducto": 1,
  "M_DepositoProducto.IdProducto": 2,
  "M_DepositoProducto.IdUsuario": 1,
  "M_Impuesto.Descripcion": 8,
  "M_Impuesto.IdImpuesto": 6,
  "M_Marca.Descripcion": 10,
  "M_Marca.IdMarca": 7,
  "M_Producto.CantidadActual": 5,
  "M_Producto.CantidadPromo": 3,
  "M_Producto.CodigoBarra": 10,
  "M_Producto.Descripcion": 20,
  "M_Producto.FechaReg": 2,
  "M_Producto.IdImpuesto": 7,
  "M_Producto.IdMarca": 8,
  "M_Producto.IdProducto": 22,
  "M_Producto.IdProveedor": 2,
  "M_Producto.IdTipoProducto": 9,
  "M_Producto.IdUsuario": 2,
  "M_Producto.PrecioCompra": 5,
  "M_Producto.PrecioVenta": 5,
  "M_Producto.PrecioVenta2": 1,
  "M_Producto.PrecioVenta3": 1,
  "M_Producto.PrecioVentaMinimo": 5,
  "M_Producto.TipoEstado": 5,
  "M_Proveedor.Descripcion": 5,
  "M_Proveedor.Direccion": 2,
  "M_Proveedor.IdProveedor": 5,
  "M_Proveedor.RUC": 2,
  "M_Proveedor.Telefono": 2,
  "M_Repartidor.Descripcion": 1,
  "M_Repartidor.IdRepartidor": 1,
  "M_TipoAjusteNegativo.Descripcion": 1,
  "M_TipoAjusteNegativo.IdTipoAjusteNegativo": 1,
  "M_TipoAjustePositivo.Descripcion": 1,
  "M_TipoAjustePositivo.IdTipoAjustePositivo": 1,
  "M_TipoProducto.Descripcion": 10,
  "M_TipoProducto.IdTipoProducto": 8,
  "M_TipoRemision.Descripcion": 3,
  "M_TipoRemision.IdTipoRemision": 2,
  "M_Vendedor.Descripcion": 2,
  "M_Vendedor.IdVendedor": 2,
  "S_Usuario.Descripcion": 9,
  "S_Usuario.IdUsuario": 10,
  "T_AjusteNegativo.Descripcion": 1,
  "T_AjusteNegativo.Fecha": 3,
  "T_AjusteNegativo.IdAjusteNegativo": 4,
  "T_AjusteNegativo.IdTipoAjusteNegativo": 1,
  "T_AjusteNegativo.NroAjusteNegativo": 1,
  "T_AjusteNegativoDetalle.Cantidad": 3,
  "T_AjusteNegativoDetalle.FechaReg": 1,
  "T_AjusteNegativoDetalle.IdAjusteNegativo": 2,
  "T_AjusteNegativoDetalle.IdAjusteNegativoDetalle": 1,
  "T_AjusteNegativoDetalle.IdImpuesto": 1,
  "T_AjusteNegativoDetalle.IdProducto": 2,
  "T_AjusteNegativoDetalle.PrecioUnitario": 2,
  "T_AjustePositivo.Descripcion": 1,
  "T_AjustePositivo.Fecha": 3,
  "T_AjustePositivo.IdAjustePositivo": 4,
  "T_AjustePositivo.IdTipoAjustePositivo": 1,
  "T_AjustePositivo.NroAjustePositivo": 1,
  "T_AjustePositivoDetalle.Cantidad": 3,
  "T_AjustePositivoDetalle.FechaReg": 1,
  "T_AjustePositivoDetalle.IdAjustePositivo": 2,
  "T_AjustePositivoDetalle.IdAjustePositivoDetalle": 1,
  "T_AjustePositivoDetalle.IdImpuesto": 1,
  "T_AjustePositivoDetalle.IdProducto": 2,
  "T_AjustePositivoDetalle.PrecioUnitario": 2,
  "T_Arqueo.FechaHoraApertura": 2,
  "T_Arqueo.FechaHoraCierre": 2,
  "T_Arqueo.FechaReg": 1,
  "T_Arqueo.IdArqueo": 8,
  "T_Arqueo.IdUsuario": 2,
  "T_Arqueo.IdUsuarioArqueo": 5,
  "T_Arqueo.MontoApertura": 4,
  "T_Arqueo.NroArqueo": 2,
  "T_Arqueo.Obs": 2,
  "T_Arqueo.TipoEstado": 2,
  "T_FacturaCliente.Cotizacion": 2,
  "T_FacturaCliente.Fecha": 16,
  "T_FacturaCliente.FechaCanc": 8,
  "T_FacturaCliente.FechaReg": 7,
  "T_FacturaCliente.IdCliente": 17,
  "T_FacturaCliente.IdCondicionVenta": 8,
  "T_FacturaCliente.IdFacturaCliente": 28,
  "T_FacturaCliente.IdUsuario": 7,
  "T_FacturaCliente.IdVendedor": 16,
  "T_FacturaCliente.NroFacturaCliente": 15,
  "T_FacturaCliente.Timbrado": 4,
  "T_FacturaCliente.TipoEstado": 26,
  "T_FacturaCliente.TipoFactura": 15,
  "T_FacturaCliente.TipoImpresion": 2,
  "T_FacturaClienteCuota.Fecha": 3,
  "T_FacturaClienteCuota.IdFacturaCliente": 4,
  "T_FacturaClienteCuota.IdFacturaClienteCuota": 4,
  "T_FacturaClienteCuota.MontoCuota": 2,
  "T_FacturaClienteCuota.NroCuota": 3,
  "T_FacturaClienteCuota.TipoEstado": 1,
  "T_FacturaClienteDetalle.Cantidad": 30,
  "T_FacturaClienteDetalle.FechaReg": 3,
  "T_FacturaClienteDetalle.IdFacturaCliente": 11,
  "T_FacturaClienteDetalle.IdFacturaClienteDetalle": 4,
  "T_FacturaClienteDetalle.IdImpuesto": 16,
  "T_FacturaClienteDetalle.IdNotaRemisionDetalle": 2,
  "T_FacturaClienteDetalle.IdProducto": 10,
  "T_FacturaClienteDetalle.IdUsuario": 3,
  "T_FacturaClienteDetalle.PrecioCompra": 6,
  "T_FacturaClienteDetalle.PrecioUnitario": 24,
  "T_FacturaClienteDetalle.PrecioVenta": 2,
  "T_FacturaCompraCliente.Fecha": 1,
  "T_FacturaCompraCliente.FechaCanc": 1,
  "T_FacturaCompraCliente.FechaReg": 1,
  "T_FacturaCompraCliente.IdCliente": 1,
  "T_FacturaCompraCliente.IdCondicionVenta": 1,
  "T_FacturaCompraCliente.IdFacturaCompraCliente": 2,
  "T_FacturaCompraCliente.IdUsuario": 2,
  "T_FacturaCompraCliente.NroFacturaCompraCliente": 1,
  "T_FacturaCompraCliente.TipoEstado": 2,
  "T_FacturaCompraCliente.TipoFactura": 1,
  "T_FacturaCompraClienteDetalle.Cantidad": 2,
  "T_FacturaCompraClienteDetalle.IdFacturaCompraCliente": 1,
  "T_FacturaCompraClienteDetalle.IdProducto": 1,
  "T_FacturaCompraClienteDetalle.PrecioUnitario": 2,
  "T_FacturaProveedor.Fecha": 6,
  "T_FacturaProveedor.FechaCanc": 2,
  "T_FacturaProveedor.FechaReg": 2,
  "T_FacturaProveedor.IdCondicionVenta": 2,
  "T_FacturaProveedor.IdFacturaProveedor": 10,
  "T_FacturaProveedor.IdProveedor": 5,
  "T_FacturaProveedor.IdUsuario": 4,
  "T_FacturaProveedor.NroFacturaProveedor": 4,
  "T_FacturaProveedor.TipoEstado": 7,
  "T_FacturaProveedor.TipoFactura": 4,
  "T_FacturaProveedorDetalle.Cantidad": 9,
  "T_FacturaProveedorDetalle.FechaReg": 2,
  "T_FacturaProveedorDetalle.IdDeposito": 1,
  "T_FacturaProveedorDetalle.IdFacturaProveedor": 5,
  "T_FacturaProveedorDetalle.IdFacturaProveedorDetalle": 3,
  "T_FacturaProveedorDetalle.IdImpuesto": 2,
  "T_FacturaProveedorDetalle.IdProducto": 6,
  "T_FacturaProveedorDetalle.IdUsuario": 2,
  "T_FacturaProveedorDetalle.PrecioUnitario": 8,
  "T_NotaCreditoCliente.Fecha": 12,
  "T_NotaCreditoCliente.FechaReg": 4,
  "T_NotaCreditoCliente.IdArqueo": 2,
  "T_NotaCreditoCliente.IdCliente": 10,
  "T_NotaCreditoCliente.IdFacturaCliente": 7,
  "T_NotaCreditoCliente.IdNotaCreditoCliente": 16,
  "T_NotaCreditoCliente.IdUsuario": 6,
  "T_NotaCreditoCliente.NroNotaCreditoCliente": 9,
  "T_NotaCreditoCliente.Timbrado": 4,
  "T_NotaCreditoCliente.TipoEstado": 17,
  "T_NotaCreditoClienteDetalle.Cantidad": 20,
  "T_NotaCreditoClienteDetalle.IdImpuesto": 13,
  "T_NotaCreditoClienteDetalle.IdNotaCreditoCliente": 5,
  "T_NotaCreditoClienteDetalle.IdNotaCreditoClienteDetalle": 1,
  "T_NotaCreditoClienteDetalle.IdProducto": 2,
  "T_NotaCreditoClienteDetalle.PrecioUnitario": 16,
  "T_NotaCreditoProveedor.Fecha": 4,
  "T_NotaCreditoProveedor.IdFacturaProveedor": 2,
  "T_NotaCreditoProveedor.IdNotaCreditoProveedor": 4,
  "T_NotaCreditoProveedor.IdProveedor": 2,
  "T_NotaCreditoProveedor.NroNotaCreditoProveedor": 2,
  "T_NotaCreditoProveedor.TipoEstado": 3,
  "T_NotaCreditoProveedorDetalle.Cantidad": 2,
  "T_NotaCreditoProveedorDetalle.IdNotaCreditoProveedor": 1,
  "T_NotaCreditoProveedorDetalle.IdNotaCreditoProveedorDetalle": 1,
  "T_NotaCreditoProveedorDetalle.IdProducto": 1,
  "T_NotaCreditoProveedorDetalle.PrecioUnitario": 1,
  "T_NotaRemision.Fecha": 3,
  "T_NotaRemision.FechaReg": 2,
  "T_NotaRemision.IdCliente": 2,
  "T_NotaRemision.IdNotaRemision": 5,
  "T_NotaRemision.IdRepartidor": 1,
  "T_NotaRemision.IdTipoRemision": 2,
  "T_NotaRemision.IdUsuario": 1,
  "T_NotaRemision.NroNotaRemision": 3,
  "T_NotaRemision.TipoEstado": 3,
  "T_NotaRemisionDetalle.Cantidad": 2,
  "T_NotaRemisionDetalle.IdNotaRemision": 2,
  "T_NotaRemisionDetalle.IdNotaRemisionDetalle": 1,
  "T_NotaRemisionDetalle.IdProducto": 2,
  "T_NotaRemisionDetalle.PrecioUnitario": 4,
  "T_NotaRemisionDetalleSerial.IdNotaRemisionDetalle": 1,
  "T_NotaRemisionDetalleSerial.IdUsuario": 1,
  "T_NotaRemisionDetalleSerial.Obs": 1,
  "T_NotaRemisionDetalleSerial.Serial": 1,
  "T_PagoCliente.Fecha": 1,
  "T_PagoCliente.FechaReg": 1,
  "T_PagoCliente.IdCliente": 2,
  "T_PagoCliente.IdPagoCliente": 3,
  "T_PagoCliente.IdUsuario": 1,
  "T_PagoCliente.NroRecibo": 1,
  "T_PagoClienteCheque.FechaVenc": 1,
  "T_PagoClienteCheque.IdBanco": 1,
  "T_PagoClienteCheque.IdPagoCliente": 2,
  "T_PagoClienteCheque.IdPagoClienteCheque": 1,
  "T_PagoClienteCheque.MontoCheque": 1,
  "T_PagoClienteFactura.FechaReg": 1,
  "T_PagoClienteFactura.IdFacturaCliente": 3,
  "T_PagoClienteFactura.IdFacturaClienteCuota": 3,
  "T_PagoClienteFactura.IdPagoCliente": 3,
  "T_PagoClienteFactura.IdPagoClienteFactura": 1,
  "T_PagoClienteFactura.IdUsuario": 1,
  "T_PagoClienteFactura.Importe": 3,
  "T_PagoClienteFactura.InteresMoratorio": 1,
  "T_PagoClienteFactura.InteresPunitorio": 1,
  "T_PagoClienteNotaCredito.IdNotaCreditoCliente": 1,
  "T_PagoClienteNotaCredito.IdPagoCliente": 1,
  "T_PagoProveedor.Fecha": 1,
  "T_PagoProveedor.FechaReg": 1,
  "T_PagoProveedor.IdPagoProveedor": 2,
  "T_PagoProveedor.IdProveedor": 2,
  "T_PagoProveedor.IdUsuario": 1,
  "T_PagoProveedor.NroRecibo": 1,
  "T_PagoProveedorFactura.IdFacturaProveedor": 1,
  "T_PagoProveedorFactura.IdPagoProveedor": 1,
  "T_PagoProveedorFactura.Importe": 1,
  "T_Presupuesto.Fecha": 2,
  "T_Presupuesto.FechaCanc": 2,
  "T_Presupuesto.IdArqueo": 2,
  "T_Presupuesto.IdCliente": 3,
  "T_Presupuesto.IdCondicionVenta": 2,
  "T_Presupuesto.IdPresupuesto": 3,
  "T_Presupuesto.IdUsuario": 2,
  "T_Presupuesto.NroPresupuesto": 2,
  "T_Presupuesto.Obs": 2,
  "T_Presupuesto.TipoEstado": 3,
  "T_Presupuesto.TipoFactura": 2,
  "T_Presupuesto.TipoImpresion": 2,
  "T_PresupuestoDetalle.Cantidad": 3,
  "T_PresupuestoDetalle.FechaReg": 1,
  "T_PresupuestoDetalle.IdImpuesto": 2,
  "T_PresupuestoDetalle.IdPresupuesto": 2,
  "T_PresupuestoDetalle.IdPresupuestoDetalle": 1,
  "T_PresupuestoDetalle.IdProducto": 2,
  "T_PresupuestoDetalle.IdUsuario": 1,
  "T_PresupuestoDetalle.PrecioCompra": 1,
  "T_PresupuestoDetalle.PrecioUnitario": 3,
  "T_PresupuestoDetalle.PrecioVenta": 1,
  "T_TransferenciaDetalle.CantidadTransferir": 1,
  "T_TransferenciaDetalle.FechaReg": 1,
  "T_TransferenciaDetalle.IdDepositoEntrada": 2,
  "T_TransferenciaDetalle.IdDepositoSalida": 2,
  "T_TransferenciaDetalle.IdProducto": 2,
  "T_TransferenciaDetalle.IdTransferencia": 1,
  "T_TransferenciaDetalle.IdTransferenciaDetalle": 1,
  "T_TransferenciaDetalle.IdUsuario": 1,
  "T_TransferenciaDetalle.Obs": 1,
  "T_TransferenciaDetalle.PrecioUnitario": 1,
  "T_TransferenciaDetalle.PrecioVenta": 1,
  "V_ArqueoTotalGral.IdArqueo": 2,
  "V_ArqueoTotalGral.TotalGral": 4,
  "V_FacturaCliente.Fecha": 3,
  "V_FacturaCliente.FechaCanc": 1,
  "V_FacturaCliente.IdArqueo": 1,
  "V_FacturaCliente.IdCliente": 2,
  "V_FacturaCliente.IdFacturaCliente": 6,
  "V_FacturaCliente.IdVendedor": 1,
  "V_FacturaCliente.NroFacturaCliente": 3,
  "V_FacturaCliente.TipoEstado": 5,
  "V_FacturaCliente.TotalGral": 4,
  "V_FacturaClienteSaldo.IdFacturaCliente": 2,
  "V_FacturaClienteSaldo.Saldo": 2,
  "V_FacturaClienteSaldo.TotalGral": 1,
  "V_FacturaClienteSaldo.TotalPagado": 1,
  "V_FacturaClienteTotalGral.IdFacturaCliente": 1,
  "V_FacturaClienteTotalGral.TotalGral": 1,
  "V_FacturaProveedor.Fecha": 2,
  "V_FacturaProveedor.FechaCanc": 1,
  "V_FacturaProveedor.IdFacturaProveedor": 3,
  "V_FacturaProveedor.IdProveedor": 1,
  "V_FacturaProveedor.NroFacturaProveedor": 2,
  "V_FacturaProveedor.TipoEstado": 3,
  "V_FacturaProveedor.TotalGral": 2,
  "V_FacturaProveedorSaldo.IdFacturaProveedor": 1,
  "V_FacturaProveedorSaldo.Saldo": 1,
  "V_NotaCreditoCliente.Fecha": 1,
  "V_NotaCreditoCliente.IdNotaCreditoCliente": 2,
  "V_NotaCreditoCliente.NroNotaCreditoCliente": 1,
  "V_NotaCreditoCliente.TotalGral": 1,
  "V_PagoClienteFactura.Fecha": 1,
  "V_PagoClienteFactura.IdFacturaCliente": 1,
  "V_PagoClienteFactura.IdPagoCliente": 1,
  "V_PagoClienteFactura.IdPagoClienteFactura": 1,
  "V_PagoClienteFactura.NroFacturaCliente": 1,
  "V_ProductoEntradaTotal.IdProducto": 1,
  "V_ProductoEntradaTotal.TotalG": 4,
  "V_ProductoSalidaTotal.IdProducto": 1,
  "V_ProductoSalidaTotal.TotalG": 4,
  "V_RG90_2.IdFacturaCliente": 4,
  "V_RG90_2.NUMERO": 5,
  "V_RG90_2.Numero": 3,
  "V_RG90_2n.IdNotaCreditoCliente": 2,
  "V_RG90_2n.NUMERO": 4,
  "V_RG90_Cliente.Descripcion": 2,
  "V_RG90_Cliente.IdCliente": 3,
  "V_RG90_Cliente.RG90_IDENTIFICADOR": 4,
  "V_RG90_Cliente.RG90_RAZONSOCIAL": 4,
  "V_RG90_Cliente.RG90_RUC": 4,
  "V_RG90_Cliente.RUC": 3
 },
 "sql_ddl": [
  {
   "off": "0x4e194",
   "cod": "utf16",
   "texto": "CREATE VIEW [dbo].[V_CantHistProdActu] AS SELECT     'A' AS Tipo, 0 AS IdCabe, '01/01/2500' AS Fecha, 0 AS IdDeta, IdProducto, CantidadActual FROM         dbo.M_Producto"
  },
  {
   "off": "0x4e37c",
   "cod": "utf16",
   "texto": "CREATE VIEW [dbo].[V_CantHistNtCrProv] AS SELECT     TOP (100) PERCENT 'D' AS Tipo, dbo.T_NotaCreditoProveedor.IdNotaCreditoProveedor AS IdCabe, dbo.T_NotaCreditoProveedor.Fecha,"
  },
  {
   "off": "0x4e754",
   "cod": "utf16",
   "texto": "CREATE VIEW [dbo].[V_CantHistNtCrClie] AS SELECT     TOP (100) PERCENT 'R' AS Tipo, dbo.T_NotaCreditoCliente.IdNotaCreditoCliente AS IdCabe, dbo.T_NotaCreditoCliente.Fecha, dbo.T_NotaCreditoClienteDetalle.IdNotaCreditoClienteDetalle AS IdDeta,"
  },
  {
   "off": "0x4ed10",
   "cod": "utf16",
   "texto": "CREATE VIEW [dbo].[V_CantHistFactProv] AS SELECT     TOP (100) PERCENT 'C' AS Tipo, dbo.T_FacturaProveedor.IdFacturaProveedor AS IdCabe, dbo.T_FacturaProveedor.Fecha, dbo.T_FacturaProveedorDetalle.IdFacturaProveedorDetalle AS IdDeta,"
  },
  {
   "off": "0x4f2d8",
   "cod": "utf16",
   "texto": "CREATE VIEW [dbo].[V_CantHistFactClie] AS SELECT     TOP (100) PERCENT 'V' AS Tipo, dbo.T_FacturaCliente.IdFacturaCliente AS IdCabe, dbo.T_FacturaCliente.Fecha, dbo.T_FacturaClienteDetalle.IdFacturaClienteDetalle AS IdDeta,"
  },
  {
   "off": "0x4f6a4",
   "cod": "utf16",
   "texto": "CREATE VIEW [dbo].[V_CantHistAjusPosi] AS SELECT     TOP (100) PERCENT 'P' AS Tipo, dbo.T_AjustePositivo.IdAjustePositivo AS IdCabe, dbo.T_AjustePositivo.Fecha, dbo.T_AjustePositivoDetalle.IdAjustePositivoDetalle AS IdDeta,"
  },
  {
   "off": "0x4fc64",
   "cod": "utf16",
   "texto": "CREATE VIEW [dbo].[V_CantHistAjusNega] AS SELECT     TOP (100) PERCENT 'N' AS Tipo, dbo.T_AjusteNegativo.IdAjusteNegativo AS IdCabe, dbo.T_AjusteNegativo.Fecha, dbo.T_AjusteNegativoDetalle.IdAjusteNegativoDetalle AS IdDeta,"
  },
  {
   "off": "0x5003c",
   "cod": "utf16",
   "texto": "CREATE VIEW [dbo].[V_CantHistUA] AS SELECT     * From dbo.V_CantHistAjusNega  Union All  SELECT     *  From dbo.V_CantHistAjusPosi Union All SELECT     * From dbo.V_CantHistFactClie"
  },
  {
   "off": "0x50410",
   "cod": "utf16",
   "texto": "CREATE VIEW [dbo].[V_CantHist] AS SELECT     TOP (100) PERCENT Tipo, IdCabe, Fecha, IdDeta, IdProducto, Cantidad From dbo.V_CantHistUA ORDER BY Fecha DESC"
  },
  {
   "off": "0x51aa0",
   "cod": "utf16",
   "texto": "CREATE TABLE [dbo].[T_FacturaClienteCuota]( [IdFacturaClienteCuota] [int] IDENTITY(1,1)"
  },
  {
   "off": "0x521c4",
   "cod": "utf16",
   "texto": "CREATE VIEW [dbo].[V_FacturaClienteCuota] AS"
  },
  {
   "off": "0x5293c",
   "cod": "utf16",
   "texto": "DROP  VIEW V_FacturaClienteDetalleP"
  },
  {
   "off": "0x52988",
   "cod": "utf16",
   "texto": "DROP VIEW [dbo].[V_Producto]"
  },
  {
   "off": "0x529c8",
   "cod": "utf16",
   "texto": "CREATE VIEW V_FacturaClienteDetalleP AS SELECT     dbo.T_FacturaClienteDetalle.IdFacturaClienteDetalle, dbo.T_FacturaClienteDetalle.IdFacturaCliente, dbo.T_FacturaClienteDetalle.Cantidad, dbo.M_Producto.Descripcion AS DescripcionProducto,"
  },
  {
   "off": "0x5318c",
   "cod": "utf16",
   "texto": "CREATE VIEW [dbo].[V_Producto] AS SELECT  dbo.M_Producto.IdProducto, dbo.M_Producto.CodigoBarra, dbo.M_Producto.Descripcion, dbo.M_Producto.CantidadActual, dbo.M_Producto.PrecioVenta, dbo.M_Producto.PrecioVenta2, dbo.M_Producto.PrecioVenta3, dbo.M_Producto.PrecioVentaMinimo, dbo.M_Producto.PrecioCompra, dbo.M_Producto.IdImpuesto, dbo.M_Impuesto.Descripcion AS IVA, dbo.M_Producto.CantidadPromo,"
  },
  {
   "off": "0x5389c",
   "cod": "utf16",
   "texto": "CREATE VIEW [dbo].[V_Producto] AS SELECT  dbo.M_Producto.IdProducto, dbo.M_Producto.CodigoBarra, dbo.M_Producto.Descripcion, dbo.M_Producto.CantidadActual, dbo.M_Producto.PrecioVenta, dbo.M_Producto.PrecioVentaMinimo, dbo.M_Producto.PrecioCompra, dbo.M_Producto.IdImpuesto, dbo.M_Impuesto.Descripcion AS IVA,"
  },
  {
   "off": "0x53b0c",
   "cod": "utf16",
   "texto": "CREATE VIEW [dbo].[V_Producto] AS SELECT  dbo.M_Producto.IdProducto, dbo.M_Producto.CodigoBarra, dbo.M_Producto.Descripcion, dbo.M_Producto.PrecioVenta, dbo.M_Producto.PrecioVentaMinimo, dbo.M_Producto.PrecioCompra, dbo.M_Producto.IdImpuesto, dbo.M_Impuesto.Descripcion AS IVA, dbo.M_Producto.CantidadPromo,"
  },
  {
   "off": "0x53d7c",
   "cod": "utf16",
   "texto": "CREATE VIEW [dbo].[V_Producto] AS SELECT dbo.M_Producto.IdProducto, dbo.M_Producto.CodigoBarra, dbo.M_Producto.Descripcion, dbo.M_Producto.CantidadActual, dbo.M_Producto.PrecioVenta, dbo.M_Producto.PrecioVentaMinimo, dbo.M_Producto.PrecioCompra,"
  },
  {
   "off": "0x54638",
   "cod": "utf16",
   "texto": "DROP VIEW V_RG90_Cliente"
  },
  {
   "off": "0x54714",
   "cod": "utf16",
   "texto": "CREATE VIEW V_RG90_Cliente AS SELECT  TOP (100) PERCENT IdCliente, Descripcion, RUC, CASE WHEN LEN(RUC) < 6 THEN 'X' WHEN CHARINDEX('-', RUC) > 0 THEN SUBSTRING(RUC, 1, LEN(RUC) - 2) ELSE RUC END AS RG90_RUC,"
  },
  {
   "off": "0x54c18",
   "cod": "utf16",
   "texto": "DROP VIEW V_RG90_1"
  },
  {
   "off": "0x54c44",
   "cod": "utf16",
   "texto": "CREATE VIEW V_RG90_1 AS"
  },
  {
   "off": "0x56130",
   "cod": "utf16",
   "texto": "DROP VIEW V_RG90_1n"
  },
  {
   "off": "0x5615c",
   "cod": "utf16",
   "texto": "CREATE VIEW V_RG90_1n AS"
  },
  {
   "off": "0x575cc",
   "cod": "utf16",
   "texto": "DROP VIEW V_Arqueo"
  },
  {
   "off": "0x575f8",
   "cod": "utf16",
   "texto": "CREATE VIEW V_Arqueo AS SELECT TOP (100) PERCENT dbo.T_Arqueo.IdArqueo, dbo.T_Arqueo.NroArqueo, dbo.T_Arqueo.FechaHoraApertura, dbo.T_Arqueo.FechaHoraCierre, dbo.S_Usuario.Descripcion, dbo.T_Arqueo.MontoApertura,"
  },
  {
   "off": "0x57bb0",
   "cod": "utf16",
   "texto": "CREATE VIEW [dbo].[V_FacturaClienteTotalGral] AS SELECT IdFacturaCliente, SUM(PrecioUnitario * Cantidad) AS TotalGral From dbo.T_FacturaClienteDetalle GROUP BY IdFacturaCliente"
  },
  {
   "off": "0x57d98",
   "cod": "utf16",
   "texto": "CREATE VIEW V_FacturaClienteBuscar AS SELECT     dbo.T_FacturaCliente.IdFacturaCliente, dbo.T_FacturaCliente.NroFacturaCliente, dbo.T_FacturaCliente.Fecha, dbo.M_Cliente.Descripcion, dbo.M_Cliente.RUC, dbo.T_FacturaCliente.TipoEstado,"
  },
  {
   "off": "0x58350",
   "cod": "utf16",
   "texto": "CREATE VIEW [dbo].[V_FacturaClientePago] AS SELECT     dbo.V_FacturaCliente.IdFacturaCliente, dbo.V_FacturaCliente.NroFacturaCliente, dbo.V_FacturaCliente.Fecha, dbo.V_FacturaCliente.TotalGral,"
  },
  {
   "off": "0x58908",
   "cod": "utf16",
   "texto": "CREATE VIEW [dbo].[V_FacturaProveedorPago] AS SELECT     dbo.V_FacturaProveedor.IdFacturaProveedor, dbo.V_FacturaProveedor.NroFacturaProveedor, dbo.V_FacturaProveedor.Fecha, dbo.V_FacturaProveedor.TotalGral,"
  },
  {
   "off": "0x58ed4",
   "cod": "utf16",
   "texto": "CREATE VIEW [dbo].[V_FacturaClienteDetalleP] AS SELECT     dbo.T_FacturaClienteDetalle.IdFacturaClienteDetalle, dbo.T_FacturaClienteDetalle.IdFacturaCliente, dbo.T_FacturaClienteDetalle.Cantidad,"
  },
  {
   "off": "0x59688",
   "cod": "utf16",
   "texto": "ALTER VIEW [dbo].[V_FacturaClienteDetalleP] AS SELECT     dbo.T_FacturaClienteDetalle.IdFacturaClienteDetalle, dbo.T_FacturaClienteDetalle.IdFacturaCliente, dbo.T_FacturaClienteDetalle.Cantidad,"
  },
  {
   "off": "0x59e48",
   "cod": "utf16",
   "texto": "CREATE VIEW [dbo].[V_Presupuesto] AS SELECT dbo.T_Presupuesto.IdPresupuesto, dbo.T_Presupuesto.NroPresupuesto, dbo.T_Presupuesto.TipoFactura, dbo.T_Presupuesto.Fecha,"
  },
  {
   "off": "0x5ab6c",
   "cod": "utf16",
   "texto": "DROP  VIEW V_RG90_1n"
  },
  {
   "off": "0x5abe4",
   "cod": "utf16",
   "texto": "CREATE VIEW [dbo].[V_RG90_1n] AS SELECT        '1' AS TIPO_REGISTRO, dbo.V_RG90_Cliente.RG90_IDENTIFICADOR AS TIPO_IDENTIFICACION, dbo.V_RG90_Cliente.RG90_RUC AS IDENTIFICACION, dbo.V_RG90_Cliente.RG90_RAZONSOCIAL AS RAZON_SOCIAL,"
  },
  {
   "off": "0x5c818",
   "cod": "utf16",
   "texto": "DROP  VIEW V_RG90_1"
  },
  {
   "off": "0x5c8ac",
   "cod": "utf16",
   "texto": "CREATE VIEW [dbo].[V_RG90_1] AS SELECT  '1' AS TIPO_REGISTRO, CASE dbo.M_Cliente.RUC WHEN '0' THEN '15' ELSE '11' END AS TIPO_IDENTIFICACION, CASE WHEN LEN(dbo.M_Cliente.RUC) < 5 THEN '0' ELSE SUBSTRING(dbo.M_Cliente.RUC, 1, LEN(dbo.M_Cliente.RUC) - 2)"
  },
  {
   "off": "0x5d3d8",
   "cod": "utf16",
   "texto": "DROP  VIEW V_FacturaClienteIVA105"
  },
  {
   "off": "0x5d7d4",
   "cod": "utf16",
   "texto": "DROP  VIEW V_NotaCreditoClienteIVA105"
  },
  {
   "off": "0x5da08",
   "cod": "utf16",
   "texto": "CREATE VIEW dbo.V_NotaCreditoClienteIVA105 AS SELECT     dbo.T_NotaCreditoCliente.IdNotaCreditoCliente, dbo.T_NotaCreditoCliente.NroNotaCreditoCliente, 'N' AS TipoFactura, dbo.T_NotaCreditoCliente.Fecha,"
  },
  {
   "off": "0x5f0f4",
   "cod": "utf16",
   "texto": "CREATE VIEW dbo.V_FacturaClienteIVA105 AS SELECT     dbo.T_FacturaCliente.IdFacturaCliente, dbo.T_FacturaCliente.NroFacturaCliente, dbo.T_FacturaCliente.TipoFactura, dbo.T_FacturaCliente.Fecha,"
  },
  {
   "off": "0x61b10",
   "cod": "utf16",
   "texto": "DROP VIEW [dbo].[V_ProductoPrVentPrComp]"
  },
  {
   "off": "0x61bdc",
   "cod": "utf16",
   "texto": "CREATE VIEW V_ProductoPrVentPrComp AS SELECT IdProducto, CodigoBarra, Descripcion, PrecioCompra, PrecioVenta, PrecioVentaMinimo, IdUsuario, FechaReg From M_Producto"
  },
  {
   "off": "0x665a0",
   "cod": "utf16",
   "texto": "ALTER VIEW [dbo].[V_FiltroEspecialFacturaCliente] AS SELECT dbo.T_FacturaCliente.IdFacturaCliente, dbo.T_FacturaCliente.NroFacturaCliente, dbo.T_FacturaCliente.TipoFactura, dbo.T_FacturaCliente.Fecha, dbo.M_Cliente.Descripcion AS Cliente, dbo.M_Producto.Descripcion AS Producto, dbo.T_FacturaClienteDetalle.Cantidad,dbo.T_FacturaClienteDetalle.PrecioUnitario, TotalGral = CASE dbo.T_FacturaCliente.TipoEstado WHEN 'A' THEN 0 ELSE dbo.T_FacturaClienteDetalle.Cantidad * dbo.T_FacturaClienteDetalle.PrecioUnitario END, dbo.S_Usuario.Descripcion AS Usuario, dbo.M_Vendedor.Descripcion AS Vendedor, dbo.M_TipoProducto.Descripcion AS TipoProducto, dbo.M_Marca.Descripcion AS Marca, dbo.T_FacturaCliente.TipoEstado, dbo.T_FacturaCliente.FechaCanc, dbo.T_FacturaCliente.FechaReg, dbo.M_Cliente.RUC, dbo.M_Cliente.Telefono, dbo.M_Cliente.Direccion, dbo.M_CondicionVenta.Descripcion AS CondicionVenta FROM dbo.T_FacturaCliente INNER JOIN dbo.T_FacturaClienteDetalle ON"
  },
  {
   "off": "0x67304",
   "cod": "utf16",
   "texto": "ALTER VIEW [dbo].[V_FiltroEspecialFacturaProveedor] AS SELECT     dbo.T_FacturaProveedor.IdFacturaProveedor, dbo.T_FacturaProveedor.NroFacturaProveedor, dbo.T_FacturaProveedor.TipoFactura, dbo.T_FacturaProveedor.Fecha, dbo.M_Proveedor.Descripcion, dbo.M_Producto.Descripcion AS Producto, dbo.T_FacturaProveedorDetalle.Cantidad, dbo.T_FacturaProveedorDetalle.PrecioUnitario, TotalGral = CASE dbo.T_FacturaProveedor.TipoEstado"
  },
  {
   "off": "0x68024",
   "cod": "utf16",
   "texto": "ALTER VIEW [dbo].[V_FiltroEspecialNotaRemision] AS SELECT     dbo.T_NotaRemision.IdNotaRemision, dbo.T_NotaRemision.NroNotaRemision, dbo.M_TipoRemision.Descripcion, dbo.T_NotaRemision.Fecha,"
  },
  {
   "off": "0x68eb4",
   "cod": "utf16",
   "texto": "ALTER VIEW ---> Terminado"
  },
  {
   "off": "0x68eec",
   "cod": "utf16",
   "texto": "CREATE TABLE [dbo].[T_NotaRemision] ([IdNotaRemision] [int] IDENTITY(1,1) NOT NULL,"
  },
  {
   "off": "0x69d70",
   "cod": "utf16",
   "texto": "CREATE TABLE [dbo].[T_NotaRemision] ---> Terminado"
  },
  {
   "off": "0x69ddc",
   "cod": "utf16",
   "texto": "CREATE TABLE [dbo].[T_NotaRemisionDetalle] ([IdNotaRemisionDetalle] [int] IDENTITY(1,1) NOT NULL,"
  },
  {
   "off": "0x6a470",
   "cod": "utf16",
   "texto": "ALTER TABLE [dbo].[T_NotaRemisionDetalle]  WITH CHECK ADD  CONSTRAINT [FK_T_NotaRemisionDetalle_M_Impuesto] FOREIGN KEY([IdImpuesto])"
  },
  {
   "off": "0x6a788",
   "cod": "utf16",
   "texto": "CREATE VIEW V_FiltroEspecialNotaRemisionSerial ---> Terminado"
  },
  {
   "off": "0x6ad64",
   "cod": "utf16",
   "texto": "CREATE VIEW V_FiltroEspecialNotaRemision ---> Terminado"
  },
  {
   "off": "0x6af68",
   "cod": "utf16",
   "texto": "CREATE TABLE [dbo].[T_NotaRemisionDetalle] ---> Terminado"
  },
  {
   "off": "0x6b018",
   "cod": "utf16",
   "texto": "CREATE VIEW [dbo].[V_FiltroEspecialNotaRemision] AS SELECT     dbo.T_NotaRemision.IdNotaRemision, dbo.T_NotaRemision.NroNotaRemision, dbo.M_TipoRemision.Descripcion, dbo.T_NotaRemision.Fecha,"
  },
  {
   "off": "0x6b20c",
   "cod": "utf16",
   "texto": "CREATE VIEW [dbo].[V_FiltroEspecialNotaRemisionSerial] AS SELECT     dbo.T_NotaRemision.IdNotaRemision, dbo.T_NotaRemision.NroNotaRemision, dbo.T_NotaRemision.Fecha, dbo.M_Producto.Descripcion AS DescripcionProducto,"
  },
  {
   "off": "0x6bdb4",
   "cod": "utf16",
   "texto": "CREATE VIEW dbo.V_PagoClienteCQ AS SELECT     'Q' AS Tipo, dbo.T_PagoClienteCheque.IdPagoClienteCheque, dbo.T_PagoClienteCheque.IdPagoCliente, dbo.M_Banco.Descripcion,"
  },
  {
   "off": "0x6c1a0",
   "cod": "utf16",
   "texto": "CREATE VIEW dbo.V_PagoClienteEF AS SELECT     'E' AS Tipo, IdPagoCliente AS IdPagoCliente2, IdPagoCliente, NroRecibo, Fecha, MontoEfectivo FROM         dbo.T_PagoCliente"
  },
  {
   "off": "0x6c394",
   "cod": "utf16",
   "texto": "CREATE VIEW dbo.V_PagoClienteFC AS SELECT     'F' AS Tipo, dbo.V_PagoClienteFactura.IdPagoClienteFactura, dbo.V_PagoClienteFactura.IdPagoCliente, dbo.V_PagoClienteFactura.NroFacturaCliente,"
  },
  {
   "off": "0x6c778",
   "cod": "utf16",
   "texto": "CREATE VIEW dbo.V_PagoClienteNC AS SELECT     'N' AS Tipo, dbo.V_NotaCreditoCliente.IdNotaCreditoCliente AS IdTransaccion, dbo.T_PagoClienteNotaCredito.IdPagoCliente,"
  },
  {
   "off": "0x6cbc8",
   "cod": "utf16",
   "texto": "CREATE VIEW dbo.V_PagoClienteCompleto AS SELECT * From dbo.V_PagoClienteNC Union All SELECT     * From dbo.V_PagoClienteEF Union All SELECT     * From dbo.V_PagoClienteCQ Union All SELECT     * FROM         dbo.V_PagoClienteFC"
  },
  {
   "off": "0x6cdbc",
   "cod": "utf16",
   "texto": "CREATE VIEW V_FiltroEspecialFacturaCliente AS SELECT dbo.T_FacturaCliente.IdFacturaCliente, dbo.T_FacturaCliente.NroFacturaCliente, dbo.T_FacturaCliente.TipoFactura, dbo.T_FacturaCliente.Fecha,"
  },
  {
   "off": "0x6cf48",
   "cod": "utf16",
   "texto": "CREATE VIEW V_FiltroEspecialFacturaProveedor AS"
  },
  {
   "off": "0x6eae8",
   "cod": "utf16",
   "texto": "CREATE VIEW V_FacturaCliente AS SELECT     dbo.T_FacturaCliente.IdFacturaCliente, dbo.T_FacturaCliente.NroFacturaCliente, dbo.T_FacturaCliente.TipoFactura, dbo.T_FacturaCliente.Fecha,"
  },
  {
   "off": "0x6efec",
   "cod": "utf16",
   "texto": "ALTER TABLE [dbo].[T_FacturaClienteCuota] CHECK CONSTRAINT [FK_T_FacturaClienteCuota_T_FacturaCliente]"
  },
  {
   "off": "0x6f248",
   "cod": "utf16",
   "texto": "ALTER VIEW [dbo].[V_FacturaCliente] AS"
  },
  {
   "off": "0x6f5dc",
   "cod": "utf16",
   "texto": "CREATE TABLE [dbo].[T_FacturaClienteCuota] ---> Terminado"
  },
  {
   "off": "0x6fb84",
   "cod": "utf16",
   "texto": "ALTER VIEW [dbo].[V_FacturaCliente] ---> Terminado"
  },
  {
   "off": "0x6ffa0",
   "cod": "utf16",
   "texto": "CREATE VIEW V_FiltroEspecialPagoCliente AS"
  },
  {
   "off": "0x70598",
   "cod": "utf16",
   "texto": "CREATE VIEW V_FiltroEspecialPagoProveedor AS"
  },
  {
   "off": "0x710ec",
   "cod": "utf16",
   "texto": "CREATE VIEW V_FiltroEspecialFacturaCompraCliente AS"
  },
  {
   "off": "0x71e24",
   "cod": "utf16",
   "texto": "CREATE TABLE [dbo].[T_FacturaClienteCuota]("
  },
  {
   "off": "0x720b4",
   "cod": "utf16",
   "texto": "ALTER VIEW [dbo].[V_PagoClienteFactura] AS"
  },
  {
   "off": "0x72120",
   "cod": "utf16",
   "texto": "ALTER TABLE [dbo].[T_FacturaClienteCuota]  WITH CHECK ADD  CONSTRAINT [FK_T_FacturaClienteCuota_T_FacturaCliente] FOREIGN KEY([IdFacturaCliente])"
  },
  {
   "off": "0x727fc",
   "cod": "utf16",
   "texto": "CREATE VIEW [dbo].[V_FiltroEspecialAjusteNegativo y Positivo] ---> Terminado"
  },
  {
   "off": "0x72a44",
   "cod": "utf16",
   "texto": "CREATE VIEW [dbo].[V_FiltroEspecialAjusteNegativo] AS"
  },
  {
   "off": "0x72ddc",
   "cod": "utf16",
   "texto": "ALTER VIEW  [dbo].[V_PagoClienteFactura] ---> Terminado"
  },
  {
   "off": "0x72e50",
   "cod": "utf16",
   "texto": "CREATE VIEW [dbo].[V_Cuota] AS"
  },
  {
   "off": "0x72fd0",
   "cod": "utf16",
   "texto": "CREATE VIEW [dbo].[V_ProductoEntradaSalidaTotal] AS"
  },
  {
   "off": "0x731fc",
   "cod": "utf16",
   "texto": "CREATE VIEW [dbo].[V_ProductoSalida] AS"
  },
  {
   "off": "0x73254",
   "cod": "utf16",
   "texto": "CREATE DATABASE"
  },
  {
   "off": "0x73368",
   "cod": "utf16",
   "texto": "CREATE VIEW [dbo].[V_PagoClienteFactura] ---> Terminado"
  },
  {
   "off": "0x733dc",
   "cod": "utf16",
   "texto": "CREATE VIEW [dbo].[V_ProductoEntrada] AS"
  },
  {
   "off": "0x7374c",
   "cod": "utf16",
   "texto": "CREATE VIEW [dbo].[V_ProductoEntradaTotal] AS"
  },
  {
   "off": "0x73a20",
   "cod": "utf16",
   "texto": "DROP DATABASE"
  },
  {
   "off": "0x73b34",
   "cod": "utf16",
   "texto": "CREATE VIEW [dbo].[V_ProductoSalidaTotal] AS"
  },
  {
   "off": "0x73d54",
   "cod": "utf16",
   "texto": "CREATE VIEW [dbo].[V_ProductoEntradaSalidaTotal] ---> Terminado"
  },
  {
   "off": "0x7492c",
   "cod": "utf16",
   "texto": "CREATE VIEW [dbo].[V_FiltroEspecialAjustePositivo] AS"
  },
  {
   "off": "0x87224",
   "cod": "utf16",
   "texto": "DROP VIEW [dbo].[V_NotaCreditoCliente]"
  },
  {
   "off": "0x87278",
   "cod": "utf16",
   "texto": "CREATE VIEW [dbo].[V_NotaCreditoCliente] AS"
  },
  {
   "off": "0x89680",
   "cod": "utf16",
   "texto": "DROP VIEW [dbo].[V_NotaCreditoProveedor]"
  },
  {
   "off": "0x8986c",
   "cod": "utf16",
   "texto": "CREATE VIEW [dbo].[V_NotaCreditoProveedor] AS SELECT     dbo.T_NotaCreditoProveedor.IdNotaCreditoProveedor, dbo.T_NotaCreditoProveedor.NroNotaCreditoProveedor, dbo.T_NotaCreditoProveedor.Fecha, dbo.T_NotaCreditoProveedor.IdProveedor,"
  },
  {
   "off": "0x9b534",
   "cod": "utf16",
   "texto": "CREATE VIEW [dbo].[V_ArqueoTotalGral] AS SELECT dbo.T_Arqueo.IdArqueo, SUM(dbo.V_FacturaCliente.TotalGral) AS TotalGral"
  },
  {
   "off": "0x9b914",
   "cod": "utf16",
   "texto": "CREATE VIEW [dbo].[V_Arqueo] AS SELECT     dbo.T_Arqueo.IdArqueo, dbo.T_Arqueo.NroArqueo, dbo.T_Arqueo.FechaHoraApertura, dbo.T_Arqueo.FechaHoraCierre, dbo.S_Usuario.Descripcion,"
  },
  {
   "off": "0x9c5c0",
   "cod": "utf16",
   "texto": "CREATE NONCLUSTERED INDEX IX_T_FacturaCliente_IdArqueo ON dbo.T_FacturaCliente (IdArqueo)"
  },
  {
   "off": "0x9c990",
   "cod": "utf16",
   "texto": "CREATE NONCLUSTERED INDEX IX_T_OtroEgreso_IdArqueo ON dbo.T_OtroEgreso (IdArqueo)"
  },
  {
   "off": "0x9ce60",
   "cod": "utf16",
   "texto": "CREATE NONCLUSTERED INDEX IX_T_FacturaClienteDetalle_IdFacturaCliente ON dbo.T_FacturaClienteDetalle (IdFacturaCliente)"
  },
  {
   "off": "0x9cff0",
   "cod": "utf16",
   "texto": "CREATE VIEW dbo.V_FacturaCliente AS"
  },
  {
   "off": "0x9d164",
   "cod": "utf16",
   "texto": "CREATE NONCLUSTERED INDEX IX_M_TipoEgreso_IdTipoGrupoEgreso ON dbo.M_TipoEgreso (IdTipoGrupoEgreso)"
  },
  {
   "off": "0x9d430",
   "cod": "utf16",
   "texto": "CREATE NONCLUSTERED INDEX IX_M_ProveedorEgreso_IdProveedorEgreso ON dbo.M_ProveedorEgreso (IdProveedorEgreso)"
  },
  {
   "off": "0x9db34",
   "cod": "utf16",
   "texto": "CREATE VIEW dbo.V_OtroEgreso AS"
  },
  {
   "off": "0x9e0ec",
   "cod": "utf16",
   "texto": "CREATE VIEW dbo.V_ArqueoIE AS"
  },
  {
   "off": "0x9e760",
   "cod": "utf16",
   "texto": "CREATE FUNCTION dbo.fn_ArqueoIE (@IdArqueo INT) RETURNS TABLE AS RETURN ("
  },
  {
   "off": "0xa57c4",
   "cod": "utf16",
   "texto": "DROP  VIEW V_TransferenciaDetalle"
  },
  {
   "off": "0xa9e6c",
   "cod": "utf16",
   "texto": "CREATE VIEW [dbo].[V_PresupuestoDetalle] AS"
  },
  {
   "off": "0xb8f6c",
   "cod": "utf16",
   "texto": "CREATE VIEW [dbo].[V_FacturaClienteVendedor] AS SELECT 'F' AS Tipo, dbo.T_FacturaCliente.IdFacturaCliente, dbo.T_FacturaCliente.NroFacturaCliente, dbo.T_FacturaCliente.TipoFactura, dbo.T_FacturaCliente.Fecha, dbo.T_FacturaCliente.TipoEstado,"
  },
  {
   "off": "0xb990c",
   "cod": "utf16",
   "texto": "CREATE VIEW [dbo].[V_NotaCreditoClienteVendedor] AS SELECT     'N' AS Tipo, dbo.T_NotaCreditoCliente.IdNotaCreditoCliente, dbo.T_NotaCreditoCliente.NroNotaCreditoCliente, dbo.T_FacturaCliente.TipoFactura, dbo.T_NotaCreditoCliente.Fecha,"
  },
  {
   "off": "0xba198",
   "cod": "utf16",
   "texto": "CREATE VIEW [dbo].[V_FactClieVend-NotaCredClieVend] AS SELECT * From dbo.V_FacturaClienteVendedor"
  },
  {
   "off": "0xbd048",
   "cod": "utf16",
   "texto": "CREATE VIEW [dbo].[V_DepositoProducto]"
  },
  {
   "off": "0xbd09c",
   "cod": "utf16",
   "texto": "CREATE VIEW [dbo].[V_DepositoProducto] AS SELECT dbo.M_DepositoProducto.IdDepositoProducto, dbo.M_DepositoProducto.IdDeposito, dbo.M_Deposito.Descripcion AS Deposito, dbo.M_DepositoProducto.IdProducto, dbo.M_Producto.Descripcion AS Producto,"
  },
  {
   "off": "0xbd5d4",
   "cod": "utf16",
   "texto": "CREATE VIEW [dbo].[V_FacturaProveedorDetalle]"
  },
  {
   "off": "0xbe198",
   "cod": "utf16",
   "texto": "CREATE VIEW [dbo].[V_FacturaProveedorDetalle] AS SELECT dbo.T_FacturaProveedorDetalle.IdFacturaProveedorDetalle, dbo.T_FacturaProveedor.IdFacturaProveedor, dbo.T_FacturaProveedor.NroFacturaProveedor, dbo.T_FacturaProveedor.TipoFactura,"
  },
  {
   "off": "0xbea3c",
   "cod": "utf16",
   "texto": "DROP VIEW [dbo].[V_FacturaProveedorDetalle]"
  }
 ],
 "sql_dml": [
  {
   "off": "0x49070",
   "cod": "utf16",
   "texto": "WHERE Compania = 'UNIVERSO IMPORTACIONES'"
  },
  {
   "off": "0x4967c",
   "cod": "utf16",
   "texto": "SELECT * FROM S_Usuario WHERE IdUsuario ="
  },
  {
   "off": "0x4a544",
   "cod": "utf16",
   "texto": "SELECT * FROM T_FacturaCliente WHERE Fecha <=  CAST('"
  },
  {
   "off": "0x4aac0",
   "cod": "utf16",
   "texto": "SELECT RUC FROM RUC"
  },
  {
   "off": "0x4addc",
   "cod": "utf16",
   "texto": "INSERT INTO RUC (CI, Descripcion, DV, RUC) VALUES ('"
  },
  {
   "off": "0x4c3e8",
   "cod": "utf16",
   "texto": "SELECT IdFuncionario, NombresApellidos FROM M_Funcionarios WHERE TipoFuncionario = 'M'  ORDER BY NombresApellidos"
  },
  {
   "off": "0x4c5c0",
   "cod": "utf16",
   "texto": "SELECT IdPlan, Descripcion FROM M_Planes ORDER BY Descripcion"
  },
  {
   "off": "0x4c724",
   "cod": "utf16",
   "texto": "SELECT IdProcedimiento, Descripcion FROM M_Procedimientos ORDER BY Descripcion"
  },
  {
   "off": "0x4d908",
   "cod": "utf16",
   "texto": "SELECT IdCliente, Descripcion, Direccion, RUC, Telefono, nombreContacto, FechaIngreso FROM M_Cliente"
  },
  {
   "off": "0x4ddc0",
   "cod": "utf16",
   "texto": "SELECT * FROM S_Parametro WHERE IVA = 1"
  },
  {
   "off": "0x4e2ec",
   "cod": "utf16",
   "texto": "ORDER BY dbo.T_NotaCreditoProveedor.Fecha DESC"
  },
  {
   "off": "0x4e4e8",
   "cod": "utf16",
   "texto": "FROM         dbo.T_NotaCreditoProveedor INNER JOIN"
  },
  {
   "off": "0x4e69c",
   "cod": "utf16",
   "texto": "WHERE     (dbo.T_NotaCreditoProveedor.TipoEstado <> 'A')"
  },
  {
   "off": "0x4ea18",
   "cod": "utf16",
   "texto": "FROM         dbo.T_NotaCreditoCliente INNER JOIN"
  },
  {
   "off": "0x4ea80",
   "cod": "utf16",
   "texto": "FROM         dbo.T_FacturaCliente INNER JOIN"
  },
  {
   "off": "0x4ec3c",
   "cod": "utf16",
   "texto": "WHERE     (dbo.T_NotaCreditoCliente.TipoEstado <> 'A')"
  },
  {
   "off": "0x4ecb0",
   "cod": "utf16",
   "texto": "ORDER BY dbo.T_NotaCreditoCliente.Fecha DESC"
  },
  {
   "off": "0x4efd4",
   "cod": "utf16",
   "texto": "FROM         dbo.T_FacturaProveedor INNER JOIN"
  },
  {
   "off": "0x4f1f8",
   "cod": "utf16",
   "texto": "WHERE     (dbo.T_FacturaProveedor.TipoEstado <> 'A')"
  },
  {
   "off": "0x4f268",
   "cod": "utf16",
   "texto": "ORDER BY dbo.T_FacturaProveedor.Fecha DESC"
  },
  {
   "off": "0x4f5b0",
   "cod": "utf16",
   "texto": "WHERE     (dbo.T_FacturaCliente.TipoEstado <> 'A')"
  },
  {
   "off": "0x4f61c",
   "cod": "utf16",
   "texto": "ORDER BY dbo.T_FacturaCliente.Fecha DESC"
  },
  {
   "off": "0x4f958",
   "cod": "utf16",
   "texto": "FROM         dbo.T_AjustePositivo INNER JOIN"
  },
  {
   "off": "0x4f9b8",
   "cod": "utf16",
   "texto": "FROM         dbo.T_AjusteNegativo INNER JOIN"
  },
  {
   "off": "0x4fb68",
   "cod": "utf16",
   "texto": "ORDER BY dbo.T_AjustePositivo.Fecha DESC"
  },
  {
   "off": "0x4ff44",
   "cod": "utf16",
   "texto": "ORDER BY dbo.T_AjusteNegativo.Fecha DESC"
  },
  {
   "off": "0x51228",
   "cod": "utf16",
   "texto": "Call EjecutaSQL('UPDATE [PUNTOV].[dbo].[T_FacturaCliente] SET [TipoCaja] = '001'')"
  },
  {
   "off": "0x515dc",
   "cod": "utf16",
   "texto": "Call EjecutaSQL('UPDATE [PUNTOV].[dbo].[T_NotaCreditoCliente] SET [TipoCaja] = '001'')"
  },
  {
   "off": "0x517c8",
   "cod": "utf16",
   "texto": "SELECT * FROM S_Parametro"
  },
  {
   "off": "0x52224",
   "cod": "utf16",
   "texto": "SELECT dbo.T_FacturaClienteCuota.IdFacturaCliente, dbo.T_PagoClienteFactura.IdPagoCliente, dbo.T_FacturaCliente.NroFacturaCliente, dbo.T_PagoClienteFactura.Importe, dbo.T_FacturaCliente.TipoEstado,"
  },
  {
   "off": "0x52d44",
   "cod": "utf16",
   "texto": "FROM dbo.T_FacturaClienteDetalle INNER JOIN"
  },
  {
   "off": "0x5364c",
   "cod": "utf16",
   "texto": "FROM     dbo.M_Producto LEFT OUTER JOIN"
  },
  {
   "off": "0x541fc",
   "cod": "utf16",
   "texto": "FROM dbo.M_Producto LEFT OUTER JOIN dbo.M_TipoProducto ON dbo.M_Producto.IdTipoProducto = dbo.M_TipoProducto.IdTipoProducto LEFT OUTER JOIN"
  },
  {
   "off": "0x54670",
   "cod": "utf16",
   "texto": "SELECT IdFacturaClienteCuota, MontoCuota, TipoEstado FROM T_FacturaClienteCuota"
  },
  {
   "off": "0x54cc8",
   "cod": "utf16",
   "texto": "SELECT  '1' AS TIPO_REGISTRO, dbo.V_RG90_Cliente.RG90_IDENTIFICADOR AS TIPO_IDENTIFICACION, dbo.V_RG90_Cliente.RG90_RUC AS IDENTIFICACION, dbo.V_RG90_Cliente.RG90_RAZONSOCIAL AS RAZON_SOCIAL,"
  },
  {
   "off": "0x55778",
   "cod": "utf16",
   "texto": "FROM     dbo.T_FacturaCliente INNER JOIN"
  },
  {
   "off": "0x55c10",
   "cod": "utf16",
   "texto": "GROUP BY dbo.T_FacturaCliente.Fecha, dbo.T_FacturaCliente.TipoFactura, dbo.T_FacturaCliente.NroFacturaCliente, dbo.T_FacturaCliente.IdFacturaCliente, dbo.T_FacturaClienteDetalle.Cantidad * dbo.T_FacturaClienteDetalle.PrecioUnitario,"
  },
  {
   "off": "0x561c4",
   "cod": "utf16",
   "texto": "SELECT  '1' AS TIPO_REGISTRO, CASE dbo.V_RG90_Cliente.RUC WHEN '0' THEN '15' ELSE '11' END AS TIPO_IDENTIFICACION, dbo.V_RG90_Cliente.RUC AS IDENTIFICACION, dbo.V_RG90_Cliente.Descripcion AS RAZON_SOCIAL,"
  },
  {
   "off": "0x56364",
   "cod": "utf16",
   "texto": "FROM dbo.T_Arqueo LEFT OUTER JOIN"
  },
  {
   "off": "0x57218",
   "cod": "utf16",
   "texto": "GROUP BY dbo.T_NotaCreditoCliente.Fecha, dbo.T_NotaCreditoCliente.NroNotaCreditoCliente, dbo.T_NotaCreditoCliente.IdNotaCreditoCliente, dbo.T_NotaCreditoClienteDetalle.Cantidad * dbo.T_NotaCreditoClienteDetalle.PrecioUnitario,"
  },
  {
   "off": "0x57b2c",
   "cod": "utf16",
   "texto": "ORDER BY dbo.T_Arqueo.IdArqueo DESC"
  },
  {
   "off": "0x58064",
   "cod": "utf16",
   "texto": "FROM dbo.T_FacturaCliente INNER JOIN dbo.M_Cliente ON dbo.T_FacturaCliente.IdCliente = dbo.M_Cliente.IdCliente INNER JOIN"
  },
  {
   "off": "0x586a4",
   "cod": "utf16",
   "texto": "SELECT * FROM S_RegistroBorrado ORDER BY FechaHora DESC"
  },
  {
   "off": "0x59494",
   "cod": "utf16",
   "texto": "FROM         dbo.T_FacturaClienteDetalle INNER JOIN dbo.M_Producto ON dbo.T_FacturaClienteDetalle.IdProducto = dbo.M_Producto.IdProducto INNER JOIN"
  },
  {
   "off": "0x59d54",
   "cod": "utf16",
   "texto": "FROM         dbo.T_FacturaClienteDetalle INNER JOIN"
  },
  {
   "off": "0x5a154",
   "cod": "utf16",
   "texto": "SELECT * FROM S_Formulario WHERE TipoModulo = 'T'  AND Visible = 'S'  ORDER BY Posicion"
  },
  {
   "off": "0x5a41c",
   "cod": "utf16",
   "texto": "FROM dbo.T_Presupuesto INNER JOIN dbo.M_Cliente ON dbo.T_Presupuesto.IdCliente = dbo.M_Cliente.IdCliente LEFT OUTER JOIN"
  },
  {
   "off": "0x5a610",
   "cod": "utf16",
   "texto": "GROUP BY dbo.T_Presupuesto.IdCliente, dbo.T_Presupuesto.Fecha, dbo.T_Presupuesto.TipoFactura, dbo.T_Presupuesto.NroPresupuesto,"
  },
  {
   "off": "0x5a75c",
   "cod": "utf16",
   "texto": "SELECT IdProducto FROM M_Producto WHERE CodigoBarra = '"
  },
  {
   "off": "0x5b680",
   "cod": "utf16",
   "texto": "FROM            dbo.V_RG90_2 RIGHT OUTER JOIN"
  },
  {
   "off": "0x5b918",
   "cod": "utf16",
   "texto": "SELECT"
  },
  {
   "off": "0x5b92c",
   "cod": "utf16",
   "texto": "SELECT * FROM ["
  },
  {
   "off": "0x5bd40",
   "cod": "utf16",
   "texto": "GROUP BY dbo.T_NotaCreditoCliente.Fecha, dbo.T_NotaCreditoCliente.NroNotaCreditoCliente, dbo.T_NotaCreditoCliente.IdNotaCreditoCliente, dbo.T_NotaCreditoClienteDetalle.Cantidad * dbo.T_NotaCreditoClienteDetalle.PrecioUnitario,"
  },
  {
   "off": "0x5c120",
   "cod": "utf16",
   "texto": "SELECT * FROM S_Formulario WHERE TipoModulo = 'M'  AND Visible = 'S'  ORDER BY Posicion"
  },
  {
   "off": "0x5c2a4",
   "cod": "utf16",
   "texto": "SELECT * FROM Merchandise WHERE Name <> ''"
  },
  {
   "off": "0x5c4f4",
   "cod": "utf16",
   "texto": "SELECT NroFacturaCliente, Fecha, IdFacturaCliente FROM T_FacturaCliente WHERE TipoSucursal = '"
  },
  {
   "off": "0x5c6d4",
   "cod": "utf16",
   "texto": "SELECT SUM(Importe) AS TI FROM T_PagoClienteFactura WHERE IdFacturaClienteCuota ="
  },
  {
   "off": "0x5c780",
   "cod": "utf16",
   "texto": "WHERE IdFacturaClienteCuota ="
  },
  {
   "off": "0x5d380",
   "cod": "utf16",
   "texto": "FROM     dbo.T_FacturaCliente INNER JOIN"
  },
  {
   "off": "0x5e860",
   "cod": "utf16",
   "texto": "FROM         dbo.T_NotaCreditoCliente INNER JOIN dbo.T_NotaCreditoClienteDetalle ON"
  },
  {
   "off": "0x5ed24",
   "cod": "utf16",
   "texto": "GROUP BY dbo.T_NotaCreditoCliente.IdCliente, dbo.T_NotaCreditoCliente.Fecha, dbo.T_NotaCreditoCliente.NroNotaCreditoCliente,"
  },
  {
   "off": "0x5f830",
   "cod": "utf16",
   "texto": "SELECT Descripcion, IdProducto FROM M_Producto"
  },
  {
   "off": "0x5fa0c",
   "cod": "utf16",
   "texto": "FROM         dbo.T_FacturaCliente INNER JOIN"
  },
  {
   "off": "0x5fea4",
   "cod": "utf16",
   "texto": "GROUP BY dbo.T_FacturaCliente.IdCliente, dbo.T_FacturaCliente.Fecha, dbo.T_FacturaCliente.TipoFactura, dbo.T_FacturaCliente.NroFacturaCliente,"
  },
  {
   "off": "0x60450",
   "cod": "utf16",
   "texto": "SELECT name FROM sysobjects WHERE xtype = 'U' AND SUBSTRING(name, 1, 2)  <> 'S_' AND SUBSTRING(name, 1, 2)  = 'M_' ORDER BY name"
  },
  {
   "off": "0x605ec",
   "cod": "utf16",
   "texto": "DELETE FROM ["
  },
  {
   "off": "0x60628",
   "cod": "utf16",
   "texto": "SELECT name FROM sysobjects WHERE xtype = 'U' AND SUBSTRING(name, 1, 2)  <> 'S_' AND SUBSTRING(name, 1, 2)  = 'T_' ORDER BY name DESC"
  },
  {
   "off": "0x60750",
   "cod": "utf16",
   "texto": "SELECT tipo FROM S_Diccionario WHERE tabla = 'M_Producto' AND columna  = 'CantidadActual'"
  },
  {
   "off": "0x609f0",
   "cod": "utf16",
   "texto": "SELECT S_Formulario.TituloFormulario, S_Permiso.TipoPermiso FROM S_Formulario INNER JOIN S_Permiso ON S_Formulario.IdFormulario = S_Permiso.IdFormulario WHERE S_Permiso.IdUsuario ="
  },
  {
   "off": "0x60bdc",
   "cod": "utf16",
   "texto": "SELECT S_Formulario.TituloFormulario FROM S_Formulario WHERE S_Formulario.NombreFormulario = '"
  },
  {
   "off": "0x60d98",
   "cod": "utf16",
   "texto": "SELECT MAX(IdArqueo) AS AAA FROM T_Arqueo WHERE TipoEstado = 'A' AND IdUsuarioArqueo ="
  },
  {
   "off": "0x61134",
   "cod": "utf16",
   "texto": "SELECT * FROM"
  },
  {
   "off": "0x61158",
   "cod": "utf16",
   "texto": "SELECT * FROM  S_Reporte WHERE NombreReporte = '"
  },
  {
   "off": "0x61848",
   "cod": "utf16",
   "texto": "SELECT * FROM M_Producto WHERE TipoEstado='A'"
  },
  {
   "off": "0x6223c",
   "cod": "utf16",
   "texto": "SELECT * FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_NAME = '"
  },
  {
   "off": "0x62ef4",
   "cod": "utf16",
   "texto": "SELECT * FROM"
  },
  {
   "off": "0x62f34",
   "cod": "utf16",
   "texto": "SELECT * FROM M_Productos WHERE Codigo ="
  },
  {
   "off": "0x63118",
   "cod": "utf16",
   "texto": "SELECT * FROM T_Facturas WHERE NroFactura ="
  },
  {
   "off": "0x632ec",
   "cod": "utf16",
   "texto": "SELECT * FROM T_Compras WHERE [Nro de Factura/Desp] ="
  },
  {
   "off": "0x63a08",
   "cod": "utf16",
   "texto": "SELECT"
  },
  {
   "off": "0x63ac0",
   "cod": "utf16",
   "texto": "SELECT ProductoLoteDescripcion FROM V_ProductoLotes WHERE IdProductoLote ="
  },
  {
   "off": "0x63bd8",
   "cod": "utf16",
   "texto": "SELECT Descripcion FROM M_Deposito WHERE IdDeposito ="
  },
  {
   "off": "0x63c90",
   "cod": "utf16",
   "texto": "SELECT * FROM M_ProductoLotes WHERE IdProductoLote ="
  },
  {
   "off": "0x63d6c",
   "cod": "utf16",
   "texto": "SELECT StockActual FROM M_DepositoProductoLotes WHERE IdDeposito ="
  },
  {
   "off": "0x63f48",
   "cod": "utf16",
   "texto": "SELECT [Stock Actual] FROM M_Productos WHERE Codigo ="
  },
  {
   "off": "0x64088",
   "cod": "utf16",
   "texto": "SELECT Cantidad FROM T_AjusteNegativoDetalle WHERE IdAjusteNegativoDetalle ="
  },
  {
   "off": "0x64134",
   "cod": "utf16",
   "texto": "SELECT CantidadActual, IdTipoProducto FROM M_Producto WHERE IdProducto ="
  },
  {
   "off": "0x6421c",
   "cod": "utf16",
   "texto": "SELECT IdProductoC, Cantidad FROM M_ProductoCombo WHERE IdProducto ="
  },
  {
   "off": "0x644fc",
   "cod": "utf16",
   "texto": "SELECT IdTipoProducto FROM M_Producto WHERE IdProducto ="
  },
  {
   "off": "0x64574",
   "cod": "utf16",
   "texto": "SELECT CantidadActual FROM M_DepositoProducto WHERE IdDeposito ="
  },
  {
   "off": "0x646d4",
   "cod": "utf16",
   "texto": "SELECT Monto, MontoMinimo FROM M_CuentaCorriente WHERE IdCuentaCorriente ="
  },
  {
   "off": "0x6493c",
   "cod": "utf16",
   "texto": "SELECT Saldo, SaldoMinimo FROM M_CuentaBancaria WHERE IdCuentaBancaria ="
  },
  {
   "off": "0x64a24",
   "cod": "utf16",
   "texto": "SELECT MAX(IdPacienteConsulta) FROM"
  },
  {
   "off": "0x64c7c",
   "cod": "utf16",
   "texto": "SELECT IdProducto, Cantidad FROM M_TipoAnalisisClinicoDetalle WHERE IdTipoAnalisisClinico ="
  },
  {
   "off": "0x64d3c",
   "cod": "utf16",
   "texto": "SELECT Existencia FROM M_Producto WHERE IdProducto ="
  },
  {
   "off": "0x64e54",
   "cod": "utf16",
   "texto": "SELECT * FROM S_Diccionario WHERE Tabla = 'V_FacturaClienteDetalle'"
  },
  {
   "off": "0x64f18",
   "cod": "utf16",
   "texto": "SELECT * FROM S_Diccionario WHERE Tabla = 'V_FacturaProveedorDetalle'"
  },
  {
   "off": "0x64fa8",
   "cod": "utf16",
   "texto": "INSERT INTO"
  },
  {
   "off": "0x65028",
   "cod": "utf16",
   "texto": "SELECT MAX(IdAjustePositivo) FROM T_AjustesPositivos"
  },
  {
   "off": "0x650c0",
   "cod": "utf16",
   "texto": "SELECT MAX(IdFacturaCliente) FROM T_FacturasCliente"
  },
  {
   "off": "0x65158",
   "cod": "utf16",
   "texto": "SELECT MAX(IdFacturaProveedor) FROM T_FacturasProveedor"
  },
  {
   "off": "0x65208",
   "cod": "utf16",
   "texto": "SELECT MAX(IdPaciente) FROM"
  },
  {
   "off": "0x652c0",
   "cod": "utf16",
   "texto": "SELECT MAX("
  },
  {
   "off": "0x65320",
   "cod": "utf16",
   "texto": "UPDATE"
  },
  {
   "off": "0x65368",
   "cod": "utf16",
   "texto": "DELETE"
  },
  {
   "off": "0x654d4",
   "cod": "utf16",
   "texto": "INSERT INTO dtproperties (property) VALUES ( '"
  },
  {
   "off": "0x65544",
   "cod": "utf16",
   "texto": "SELECT GETDATE() AS FHS"
  },
  {
   "off": "0x656cc",
   "cod": "utf16",
   "texto": "SELECT Tipo, ClaveSeguridad FROM S_Usuario WHERE IdUsuario ="
  },
  {
   "off": "0x65850",
   "cod": "utf16",
   "texto": "SELECT TipoEstado, Nro"
  },
  {
   "off": "0x65e04",
   "cod": "utf16",
   "texto": "SELECT id FROM sysobjects WHERE name = '"
  },
  {
   "off": "0x6629c",
   "cod": "utf16",
   "texto": "SELECT * FROM S_Usuario WHERE [IdUsuario] ="
  },
  {
   "off": "0x6893c",
   "cod": "utf16",
   "texto": "FROM         dbo.M_TipoProducto RIGHT OUTER JOIN"
  },
  {
   "off": "0x69c48",
   "cod": "utf16",
   "texto": "SELECT * FROM S_Usuario WHERE IdUsuario ="
  },
  {
   "off": "0x6a200",
   "cod": "utf16",
   "texto": "SELECT name FROM master.dbo.sysdatabases WHERE name = '"
  },
  {
   "off": "0x6a430",
   "cod": "utf16",
   "texto": "SELECT * FROM S_Usuario"
  },
  {
   "off": "0x6bb20",
   "cod": "utf16",
   "texto": "FROM         dbo.T_NotaRemisionDetalleSerial INNER JOIN"
  },
  {
   "off": "0x6d694",
   "cod": "utf16",
   "texto": "FROM dbo.T_FacturaCliente INNER JOIN"
  },
  {
   "off": "0x6dd50",
   "cod": "utf16",
   "texto": "SELECT     dbo.T_FacturaProveedor.IdFacturaProveedor, dbo.T_FacturaProveedor.NroFacturaProveedor, dbo.T_FacturaProveedor.TipoFactura,"
  },
  {
   "off": "0x6ee84",
   "cod": "utf16",
   "texto": "RESTORE DATABASE"
  },
  {
   "off": "0x6eec8",
   "cod": "utf16",
   "texto": "GROUP BY dbo.T_FacturaCliente.IdCliente, dbo.T_FacturaCliente.Fecha, dbo.T_FacturaCliente.TipoFactura, dbo.T_FacturaCliente.NroFacturaCliente,"
  },
  {
   "off": "0x6f2ac",
   "cod": "utf16",
   "texto": "SELECT     dbo.T_FacturaCliente.IdFacturaCliente, dbo.T_FacturaCliente.NroFacturaCliente, dbo.T_FacturaCliente.TipoFactura, dbo.T_FacturaCliente.Fecha,"
  },
  {
   "off": "0x6f46c",
   "cod": "utf16",
   "texto": "UPDATE M_Producto SET"
  },
  {
   "off": "0x6f784",
   "cod": "utf16",
   "texto": "FROM         dbo.T_FacturaCliente INNER JOIN"
  },
  {
   "off": "0x6fa5c",
   "cod": "utf16",
   "texto": "GROUP BY dbo.T_FacturaCliente.IdCliente, dbo.T_FacturaCliente.Fecha, dbo.T_FacturaCliente.TipoFactura, dbo.T_FacturaCliente.NroFacturaCliente,"
  },
  {
   "off": "0x7002c",
   "cod": "utf16",
   "texto": "SELECT     dbo.T_PagoCliente.IdPagoCliente, dbo.T_PagoCliente.NroRecibo, dbo.T_PagoCliente.Fecha, dbo.M_Cliente.Descripcion AS Cliente,"
  },
  {
   "off": "0x7053c",
   "cod": "utf16",
   "texto": "FROM         dbo.T_PagoCliente INNER JOIN"
  },
  {
   "off": "0x707e8",
   "cod": "utf16",
   "texto": "SELECT     dbo.T_PagoProveedor.IdPagoProveedor, dbo.T_PagoProveedor.NroRecibo, dbo.T_PagoProveedor.Fecha, dbo.M_Proveedor.Descripcion AS Proveedor,"
  },
  {
   "off": "0x70afc",
   "cod": "utf16",
   "texto": "FROM         dbo.T_PagoProveedor INNER JOIN"
  },
  {
   "off": "0x711a0",
   "cod": "utf16",
   "texto": "SELECT     dbo.T_FacturaCompraCliente.IdFacturaCompraCliente, dbo.T_FacturaCompraCliente.NroFacturaCompraCliente,"
  },
  {
   "off": "0x718c8",
   "cod": "utf16",
   "texto": "FROM         dbo.T_FacturaCompraCliente INNER JOIN"
  },
  {
   "off": "0x7230c",
   "cod": "utf16",
   "texto": "SELECT     dbo.T_PagoClienteFactura.IdPagoClienteFactura, dbo.T_PagoClienteFactura.IdPagoCliente, dbo.V_FacturaCliente.IdFacturaCliente,"
  },
  {
   "off": "0x729e4",
   "cod": "utf16",
   "texto": "FROM         dbo.V_FacturaCliente INNER JOIN"
  },
  {
   "off": "0x72ea8",
   "cod": "utf16",
   "texto": "SELECT     dbo.T_FacturaClienteCuota.IdFacturaClienteCuota, dbo.T_FacturaClienteCuota.IdFacturaCliente, dbo.T_FacturaCliente.NroFacturaCliente,"
  },
  {
   "off": "0x7346c",
   "cod": "utf16",
   "texto": "SELECT     'P' AS Tipo, IdProducto, SUM(Cantidad) AS Total From dbo.T_AjustePositivoDetalle GROUP BY IdProducto"
  },
  {
   "off": "0x73570",
   "cod": "utf16",
   "texto": "SELECT     'C' AS Tipo, IdProducto, SUM(Cantidad) AS Total From dbo.T_FacturaProveedorDetalle GROUP BY IdProducto"
  },
  {
   "off": "0x73660",
   "cod": "utf16",
   "texto": "SELECT     'N' AS Tipo, IdProducto, SUM(Cantidad) AS Total From dbo.T_NotaCreditoClienteDetalle GROUP BY IdProducto"
  },
  {
   "off": "0x737b0",
   "cod": "utf16",
   "texto": "SELECT     IdProducto, SUM(Total) AS TotalG"
  },
  {
   "off": "0x73810",
   "cod": "utf16",
   "texto": "From dbo.V_ProductoEntrada"
  },
  {
   "off": "0x73850",
   "cod": "utf16",
   "texto": "SELECT     'P' AS Tipo, IdProducto, SUM(Cantidad) AS Total From dbo.T_AjusteNegativoDetalle GROUP BY IdProducto"
  },
  {
   "off": "0x73938",
   "cod": "utf16",
   "texto": "SELECT     'C' AS Tipo, IdProducto, SUM(Cantidad) AS Total From dbo.T_FacturaClienteDetalle GROUP BY IdProducto"
  },
  {
   "off": "0x73a44",
   "cod": "utf16",
   "texto": "SELECT     'N' AS Tipo, IdProducto, SUM(Cantidad) AS Total From dbo.T_NotaCreditoProveedorDetalle GROUP BY IdProducto"
  },
  {
   "off": "0x73c2c",
   "cod": "utf16",
   "texto": "SELECT     dbo.M_Producto.IdProducto, dbo.M_Producto.CodigoBarra, dbo.M_Producto.Descripcion, dbo.V_ProductoEntradaTotal.TotalG AS TotalEntrada,"
  },
  {
   "off": "0x741f0",
   "cod": "utf16",
   "texto": "WHERE     (dbo.V_ProductoEntradaTotal.TotalG - dbo.V_ProductoSalidaTotal.TotalG <> dbo.M_Producto.CantidadActual) AND"
  },
  {
   "off": "0x743dc",
   "cod": "utf16",
   "texto": "SELECT     dbo.T_AjusteNegativo.IdAjusteNegativo, dbo.T_AjusteNegativo.NroAjusteNegativo, dbo.T_AjusteNegativo.Fecha,"
  },
  {
   "off": "0x74ba0",
   "cod": "utf16",
   "texto": "SELECT     dbo.T_AjustePositivo.IdAjustePositivo, dbo.T_AjustePositivo.NroAjustePositivo, dbo.T_AjustePositivo.Fecha,"
  },
  {
   "off": "0x75364",
   "cod": "utf16",
   "texto": "SELECT SUM([Precio Total Gs]) AS TotalGuaranies FROM [MoviComp] WHERE [Fecha] >= DateValue('"
  },
  {
   "off": "0x755d0",
   "cod": "utf16",
   "texto": "WHERE IdProducto <> -99999"
  },
  {
   "off": "0x75c38",
   "cod": "utf16",
   "texto": "SELECT name FROM master.dbo.sysdatabases WHERE name = 'RUC'"
  },
  {
   "off": "0x75cb4",
   "cod": "utf16",
   "texto": "SELECT name FROM master.dbo.sysdatabases WHERE name = 'PERSONA'"
  },
  {
   "off": "0x75f6c",
   "cod": "utf16",
   "texto": "SELECT * FROM dtproperties WHERE property = '"
  },
  {
   "off": "0x76100",
   "cod": "utf16",
   "texto": "SELECT * FROM M_Estancias"
  },
  {
   "off": "0x761f8",
   "cod": "utf16",
   "texto": "SELECT * FROM M_Estancia"
  },
  {
   "off": "0x7624c",
   "cod": "utf16",
   "texto": "SELECT name From sysobjects WHERE name = 'S_Usuarios' AND xtype = 'U'"
  },
  {
   "off": "0x7632c",
   "cod": "utf16",
   "texto": "EXEC sp_rename 'S_Usuarios', 'S_Usuario'"
  },
  {
   "off": "0x76384",
   "cod": "utf16",
   "texto": "EXEC sp_rename 'S_Usuario.DescripcionPaciente', 'Descripcion', 'COLUMN'"
  },
  {
   "off": "0x76418",
   "cod": "utf16",
   "texto": "SELECT name From sysobjects WHERE name = 'S_Formularios' AND xtype = 'U'"
  },
  {
   "off": "0x7650c",
   "cod": "utf16",
   "texto": "exec sp_rename 'S_Formularios', 'S_Formulario'"
  },
  {
   "off": "0x76574",
   "cod": "utf16",
   "texto": "SELECT name From sysobjects WHERE name = 'S_Parametros' AND xtype = 'U'"
  },
  {
   "off": "0x76660",
   "cod": "utf16",
   "texto": "exec sp_rename 'S_Parametros', 'S_Parametro'"
  },
  {
   "off": "0x766c0",
   "cod": "utf16",
   "texto": "SELECT name From sysobjects WHERE name = 'S_RegistrosBorrados' AND xtype = 'U'"
  },
  {
   "off": "0x767d8",
   "cod": "utf16",
   "texto": "exec sp_rename 'S_RegistrosBorrados', 'S_RegistroBorrado'"
  },
  {
   "off": "0x76850",
   "cod": "utf16",
   "texto": "SELECT name From sysobjects WHERE name = 'S_Permisos' AND xtype = 'U'"
  },
  {
   "off": "0x7694c",
   "cod": "utf16",
   "texto": "exec sp_rename 'S_Permisos', 'S_Permiso'"
  },
  {
   "off": "0x769a4",
   "cod": "utf16",
   "texto": "SELECT name From sysobjects WHERE name = 'S_Reportes' AND xtype = 'U'"
  },
  {
   "off": "0x76a84",
   "cod": "utf16",
   "texto": "exec sp_rename 'S_Reportes', 'S_Reporte'"
  },
  {
   "off": "0x76afc",
   "cod": "utf16",
   "texto": "SELECT name From sysobjects WHERE name = 'S_Diccionarios' AND xtype = 'U'"
  },
  {
   "off": "0x76bf4",
   "cod": "utf16",
   "texto": "exec sp_rename 'S_Diccionarios', 'S_Diccionario'"
  },
  {
   "off": "0x76c5c",
   "cod": "utf16",
   "texto": "EXEC sp_rename 'S_Usuario.Descripcion', 'Descripcion', 'COLUMN'"
  },
  {
   "off": "0x76ce8",
   "cod": "utf16",
   "texto": "SELECT TipoEstado FROM T_CobrosCheques WHERE FechaVenc >= CAST('"
  },
  {
   "off": "0x77370",
   "cod": "utf16",
   "texto": "Select"
  },
  {
   "off": "0x773d8",
   "cod": "utf16",
   "texto": "SELECT * FROM S_Diccionario WHERE ucase(tabla) = '"
  },
  {
   "off": "0x77590",
   "cod": "utf16",
   "texto": "SELECT * FROM S_Diccionario WHERE tabla = '"
  },
  {
   "off": "0x7764c",
   "cod": "utf16",
   "texto": "SELECT IdUsuario, Descripcion FROM S_Usuario"
  },
  {
   "off": "0x776dc",
   "cod": "utf16",
   "texto": "SELECT Id"
  },
  {
   "off": "0x77910",
   "cod": "utf16",
   "texto": "SELECT * FROM S_DICCIONARIO WHERE tabla = '"
  },
  {
   "off": "0x77a50",
   "cod": "utf16",
   "texto": "SELECT * FROM INFORMATION_SCHEMA.ROUTINES WHERE ROUTINE_NAME = '"
  },
  {
   "off": "0x77af0",
   "cod": "utf16",
   "texto": "SELECT * FROM sysobjects WHERE (xtype = 'V' OR xtype = 'U') AND name = '"
  },
  {
   "off": "0x77b88",
   "cod": "utf16",
   "texto": "SELECT * FROM sysobjects WHERE xtype IN ('FN', 'IF', 'TF') AND name = '"
  },
  {
   "off": "0x77cc8",
   "cod": "utf16",
   "texto": "SELECT nvl(comments,'-') FROM user_tab_comments WHERE ucase(table_name) = '"
  },
  {
   "off": "0x77d84",
   "cod": "utf16",
   "texto": "SELECT * FROM S_Diccionario WHERE TABLA = '"
  },
  {
   "off": "0x78060",
   "cod": "utf16",
   "texto": "SELECT sqlaux FROM S_Diccionario WHERE trim(ucase(tabla)) = trim(ucase('"
  },
  {
   "off": "0x78124",
   "cod": "utf16",
   "texto": "SELECT count(*) FROM"
  },
  {
   "off": "0x7978c",
   "cod": "utf16",
   "texto": "SELECT Cotizacion FROM T_Cotizacion WHERE IdMoneda ="
  },
  {
   "off": "0x79828",
   "cod": "utf16",
   "texto": "SELECT MAX(Fecha) FROM T_Cotizacion WHERE IdMoneda ="
  },
  {
   "off": "0x7ac34",
   "cod": "utf16",
   "texto": "SELECT count(*)"
  },
  {
   "off": "0x7aed8",
   "cod": "utf16",
   "texto": "SELECT distinct"
  },
  {
   "off": "0x7b2f8",
   "cod": "utf16",
   "texto": "SELECT * FROM [S_Diccionario]"
  },
  {
   "off": "0x7b5cc",
   "cod": "utf16",
   "texto": "update S_Diccionario set grupo ="
  },
  {
   "off": "0x7b680",
   "cod": "utf16",
   "texto": "update S_Diccionario set ancho ="
  },
  {
   "off": "0x7bacc",
   "cod": "utf16",
   "texto": "BACKUP DATABASE ["
  },
  {
   "off": "0x7bb94",
   "cod": "utf16",
   "texto": "SELECT BulkColumn FROM OPENROWSET(BULK N'"
  },
  {
   "off": "0x7bda0",
   "cod": "utf16",
   "texto": "Backup Files (*.bak)|*.bak|All Files (*.*)|*.*"
  },
  {
   "off": "0x7c36c",
   "cod": "utf16",
   "texto": "SELECT * FROM RUC WHERE RUC = '"
  },
  {
   "off": "0x7c3b0",
   "cod": "utf16",
   "texto": "SELECT * FROM RUC WHERE CI = '"
  },
  {
   "off": "0x7c4b0",
   "cod": "utf16",
   "texto": "SELECT IdCliente, RUC  + '. ' + Descripcion + ' - ' + Direccion FROM M_Cliente ORDER BY Descripcion"
  },
  {
   "off": "0x7c6c4",
   "cod": "utf16",
   "texto": "SELECT IdProveedor, Descripcion + ' - ' + Direccion FROM M_Proveedor ORDER BY Descripcion"
  },
  {
   "off": "0x7c94c",
   "cod": "utf16",
   "texto": "SELECT IdProveedorEgreso, Descripcion + ' - ' + Direccion FROM M_ProveedorEgreso ORDER BY Descripcion"
  },
  {
   "off": "0x7d450",
   "cod": "utf16",
   "texto": "SELECT IdVehiculo, Descripcion FROM M_Vehiculo WHERE IdCliente ="
  },
  {
   "off": "0x7d5e0",
   "cod": "utf16",
   "texto": "SELECT IdClienteMascota, Descripcion FROM M_ClienteMascota WHERE IdCliente ="
  },
  {
   "off": "0x7dc6c",
   "cod": "utf16",
   "texto": "SELECT IdClienteSucursal, Descripcion FROM M_ClienteSucursal ORDER BY Descripcion"
  },
  {
   "off": "0x7e044",
   "cod": "utf16",
   "texto": "SELECT IdProducto, Descripcion FROM M_Producto ORDER BY Descripcion"
  },
  {
   "off": "0x7e1e0",
   "cod": "utf16",
   "texto": "SELECT IdNotaRemision FROM T_NotaRemision WHERE IdMesa ="
  },
  {
   "off": "0x7e258",
   "cod": "utf16",
   "texto": "ORDER BY IdNotaRemision DESC"
  },
  {
   "off": "0x7e45c",
   "cod": "utf16",
   "texto": "SELECT IdTipoProductoCosto, Descripcion FROM M_TipoProductoCosto ORDER BY Descripcion"
  },
  {
   "off": "0x7e708",
   "cod": "utf16",
   "texto": "SELECT * FROM V_PresupuestoDetalle WHERE ObsDetalle <> ''"
  },
  {
   "off": "0x7e868",
   "cod": "utf16",
   "texto": "SELECT IdProducto, Descripcion FROM M_Producto"
  },
  {
   "off": "0x7ee80",
   "cod": "utf16",
   "texto": "SELECT MAX(IdClienteDireccion) AS Ultimo FROM M_ClienteDireccion"
  },
  {
   "off": "0x7ef58",
   "cod": "utf16",
   "texto": "SELECT IdClienteDireccion, Descripcion FROM M_ClienteDireccion ORDER BY Descripcion"
  },
  {
   "off": "0x7f3b0",
   "cod": "utf16",
   "texto": "WHERE IdProductoCompuesto ="
  },
  {
   "off": "0x7f6a8",
   "cod": "utf16",
   "texto": "SELECT IdProveedorEgreso, Descripcion FROM M_ProveedorEgreso ORDER BY Descripcion"
  },
  {
   "off": "0x7f788",
   "cod": "utf16",
   "texto": "SELECT IdProveedorProductoCosto, Descripcion FROM M_ProveedorProductoCosto ORDER BY Descripcion"
  },
  {
   "off": "0x7f958",
   "cod": "utf16",
   "texto": "SELECT MAX(IdTipoEgresoIngreso) AS Ultimo FROM M_TipoEgresoIngreso"
  },
  {
   "off": "0x7fa5c",
   "cod": "utf16",
   "texto": "SELECT IdTipoEgresoIngreso, Descripcion FROM M_TipoEgresoIngreso ORDER BY Descripcion"
  },
  {
   "off": "0x7fc38",
   "cod": "utf16",
   "texto": "SELECT IdCliente, Descripcion + ' - ' + Direccion FROM M_Cliente ORDER BY Descripcion"
  },
  {
   "off": "0x7fce8",
   "cod": "utf16",
   "texto": "SELECT MAX(IdProveedor) AS Ultimo FROM M_Proveedor"
  },
  {
   "off": "0x7fd54",
   "cod": "utf16",
   "texto": "SELECT IdProveedor, Descripcion FROM M_Proveedor ORDER BY Descripcion"
  },
  {
   "off": "0x7feec",
   "cod": "utf16",
   "texto": "SELECT SUM(Cantidad) FROM T_FacturaClienteDetalle WHERE IdFacturaCliente ="
  },
  {
   "off": "0x803dc",
   "cod": "utf16",
   "texto": "SELECT * FROM T_FacturaClienteDetalle WHERE ObsDetalle <> ''"
  },
  {
   "off": "0x8056c",
   "cod": "utf16",
   "texto": "SELECT IdVehiculo, Descripcion FROM M_Vehiculo ORDER BY Descripcion"
  },
  {
   "off": "0x80be4",
   "cod": "utf16",
   "texto": "SELECT SUM(Porcentaje) AS SSS"
  },
  {
   "off": "0x80cf4",
   "cod": "utf16",
   "texto": "UPDATE M_Producto SET [PrecioVenta] = round([PrecioVentaPublico] - [PrecioVentaPublico]* [PorcV1], 0) WHERE IdProducto ="
  },
  {
   "off": "0x80e2c",
   "cod": "utf16",
   "texto": "UPDATE M_Producto SET [PrecioVenta2] = round([PrecioVentaPublico] - [PrecioVentaPublico]* [PorcV2], 0) WHERE IdProducto ="
  },
  {
   "off": "0x81018",
   "cod": "utf16",
   "texto": "UPDATE M_Producto SET [PrecioVenta3] = round([PrecioVentaPublico] - [PrecioVentaPublico]* [PorcV3], 0) WHERE IdProducto ="
  },
  {
   "off": "0x81204",
   "cod": "utf16",
   "texto": "UPDATE M_Producto SET [PrecioVentaMinimo] = round([PrecioVentaPublico] - [PrecioVentaPublico]* [PorcV4], 0) WHERE IdProducto ="
  },
  {
   "off": "0x81340",
   "cod": "utf16",
   "texto": "UPDATE M_Producto SET [PrecioCompra] = [PrecioCompraUSD] *"
  },
  {
   "off": "0x813e4",
   "cod": "utf16",
   "texto": "UPDATE M_Producto SET [PrecioVentaReal] = round([PrecioCompra] + [PrecioCompra]* [PorcV5], 0) WHERE IdProducto ="
  },
  {
   "off": "0x81868",
   "cod": "utf16",
   "texto": "SELECT * FROM M_Cliente"
  },
  {
   "off": "0x81a58",
   "cod": "utf16",
   "texto": "SELECT * FROM V_ProductoLote"
  },
  {
   "off": "0x81e3c",
   "cod": "utf16",
   "texto": "SELECT * FROM M_Grado"
  },
  {
   "off": "0x81ebc",
   "cod": "utf16",
   "texto": "SELECT IdCliente, Descripcion FROM M_Cliente"
  },
  {
   "off": "0x820a0",
   "cod": "utf16",
   "texto": "SELECT Columna, 'Etiqueta' = CASE WHEN Alias IS NULL OR Alias ='' THEN Columna ELSE Alias End FROM dbo.S_Diccionario WHERE tabla = '"
  },
  {
   "off": "0x82430",
   "cod": "utf16",
   "texto": "SELECT * FROM V_ClienteAlumno WHERE IdCliente ="
  },
  {
   "off": "0x8292c",
   "cod": "utf16",
   "texto": "SELECT * FROM M_Deposito"
  },
  {
   "off": "0x8297c",
   "cod": "utf16",
   "texto": "SELECT sqlaux FROM dbo.S_Diccionario WHERE tabla = '"
  },
  {
   "off": "0x82bb0",
   "cod": "utf16",
   "texto": "DELETE FROM T_DevolucionCliente WHERE IdDevolucionCliente ="
  },
  {
   "off": "0x82c5c",
   "cod": "utf16",
   "texto": "SELECT * FROM V_FacturaClienteDetalle"
  },
  {
   "off": "0x82ce4",
   "cod": "utf16",
   "texto": "SELECT * FROM M_Producto"
  },
  {
   "off": "0x82e48",
   "cod": "utf16",
   "texto": "SELECT * FROM S_Usuario WHERE Tipo = 'A' AND IdUsuario ="
  },
  {
   "off": "0x83044",
   "cod": "utf16",
   "texto": "WHERE IdDevolucionCliente ="
  },
  {
   "off": "0x83088",
   "cod": "utf16",
   "texto": "SELECT IdCliente, Descripcion FROM M_Cliente ORDER BY Descripcion"
  },
  {
   "off": "0x83264",
   "cod": "utf16",
   "texto": "SELECT MAX(NroDevolucionCliente) AS Ultimo FROM T_DevolucionCliente"
  },
  {
   "off": "0x83370",
   "cod": "utf16",
   "texto": "SELECT MAX(IdDevolucionCliente) AS Ultimo FROM T_DevolucionCliente"
  },
  {
   "off": "0x836b4",
   "cod": "utf16",
   "texto": "SELECT * FROM T_DevolucionCliente WHERE IdDevolucionCliente  ="
  },
  {
   "off": "0x83738",
   "cod": "utf16",
   "texto": "SELECT * FROM T_DevolucionClienteDetalle WHERE IdDevolucionCliente  ="
  },
  {
   "off": "0x83800",
   "cod": "utf16",
   "texto": "SELECT SUM(Cantidad * (PrecioVentaC - PrecioUnitarioC)) AS Total FROM T_DevolucionClienteDetalle WHERE IdDevolucionCliente ="
  },
  {
   "off": "0x83900",
   "cod": "utf16",
   "texto": "SELECT SUM(Cantidad) AS Total FROM T_DevolucionClienteDetalle WHERE IdDevolucionCliente ="
  },
  {
   "off": "0x839c0",
   "cod": "utf16",
   "texto": "SELECT SUM(Cantidad * PrecioUnitario) AS Total FROM T_DevolucionClienteDetalle WHERE IdDevolucionCliente ="
  },
  {
   "off": "0x83a9c",
   "cod": "utf16",
   "texto": "SELECT SUM(Cantidad * PrecioUnitarioC) AS Total FROM T_DevolucionClienteDetalle WHERE IdDevolucionCliente ="
  },
  {
   "off": "0x8441c",
   "cod": "utf16",
   "texto": "WHERE IdFacturaCompraCliente ="
  },
  {
   "off": "0x844dc",
   "cod": "utf16",
   "texto": "SELECT IdCliente, Descripcion FROM M_Proveedor ORDER BY Descripcion"
  },
  {
   "off": "0x846c0",
   "cod": "utf16",
   "texto": "SELECT IdProducto, Cantidad FROM T_FacturaCompraClienteDetalle  WHERE IdFacturaCompraCliente ="
  },
  {
   "off": "0x8479c",
   "cod": "utf16",
   "texto": "SELECT * FROM M_Depositos"
  },
  {
   "off": "0x847f4",
   "cod": "utf16",
   "texto": "DELETE FROM T_FacturaCompraCliente WHERE IdFacturaCompraCliente ="
  },
  {
   "off": "0x848e0",
   "cod": "utf16",
   "texto": "SELECT IdProducto FROM M_Producto WHERE IdProducto ="
  },
  {
   "off": "0x84970",
   "cod": "utf16",
   "texto": "SELECT MAX(NroFacturaCompraCliente) AS Ultimo FROM T_FacturaCompraCliente"
  },
  {
   "off": "0x84a6c",
   "cod": "utf16",
   "texto": "SELECT MAX(IdFacturaCompraCliente) AS Ultimo FROM T_FacturaCompraCliente"
  },
  {
   "off": "0x84b38",
   "cod": "utf16",
   "texto": "SELECT * FROM T_FacturaCompraCliente WHERE IdFacturaCompraCliente  ="
  },
  {
   "off": "0x84c4c",
   "cod": "utf16",
   "texto": "SELECT * FROM T_FacturaCompraClienteDetalle WHERE IdFacturaCompraCliente  ="
  },
  {
   "off": "0x84cec",
   "cod": "utf16",
   "texto": "SELECT TipoEstado FROM T_FacturaCompraCliente WHERE IdFacturaCompraCliente ="
  },
  {
   "off": "0x84e20",
   "cod": "utf16",
   "texto": "SELECT SUM(Cantidad * PrecioUnitario) AS Total FROM T_FacturaCompraClienteDetalle WHERE IdFacturaCompraCliente ="
  },
  {
   "off": "0x84f08",
   "cod": "utf16",
   "texto": "SELECT SUM(Cantidad) AS Total FROM T_FacturaCompraClienteDetalle WHERE IdFacturaCompraCliente ="
  },
  {
   "off": "0x850d4",
   "cod": "utf16",
   "texto": "SELECT SUM (Precio) FROM T_InternacionProcedimientos WHERE Fecha >= CAST('"
  },
  {
   "off": "0x85314",
   "cod": "utf16",
   "texto": "SELECT IdZonaVenta, Descripcion FROM M_ZonaVenta"
  },
  {
   "off": "0x85578",
   "cod": "utf16",
   "texto": "SELECT MAX(NroResumenFactura) AS Ultimo FROM T_ResumenFactura"
  },
  {
   "off": "0x85654",
   "cod": "utf16",
   "texto": "SELECT MAX(NroResumenCobranza) AS Ultimo FROM T_ResumenCobranza"
  },
  {
   "off": "0x85758",
   "cod": "utf16",
   "texto": "SELECT IdFacturaCliente FROM V_FacturaClienteZonaVenta WHERE (TipoEntregado = 'N' AND TipoEstado <> 'A' AND TipoImpresion = 'S') AND (IdZonaVenta = -1"
  },
  {
   "off": "0x85938",
   "cod": "utf16",
   "texto": "SELECT IdFacturaCliente FROM V_FacturaClienteZonaVenta WHERE (TipoEstado <> 'A' AND TipoImpresion = 'S' AND TipoEstado = 'N') AND (IdZonaVenta = -1"
  },
  {
   "off": "0x85bc0",
   "cod": "utf16",
   "texto": "WHERE IdNotaCreditoClienteDetalle ="
  },
  {
   "off": "0x85d58",
   "cod": "utf16",
   "texto": "WHERE IdNotaCreditoCliente ="
  },
  {
   "off": "0x85d9c",
   "cod": "utf16",
   "texto": "SELECT IdProducto, Cantidad FROM T_NotaCreditoClienteDetalle  WHERE IdNotaCreditoCliente ="
  },
  {
   "off": "0x85e58",
   "cod": "utf16",
   "texto": "DELETE FROM T_NotaCreditoCliente WHERE IdNotaCreditoCliente ="
  },
  {
   "off": "0x85ef0",
   "cod": "utf16",
   "texto": "SELECT * FROM T_NotaCreditoClienteDetalle WHERE IdNotaCreditoCliente ="
  },
  {
   "off": "0x86040",
   "cod": "utf16",
   "texto": "SELECT * FROM T_FacturaCliente WHERE IdCliente ="
  },
  {
   "off": "0x860d4",
   "cod": "utf16",
   "texto": "WHERE IdNotaCreditoCliente ="
  },
  {
   "off": "0x86114",
   "cod": "utf16",
   "texto": "SELECT * FROM T_NotaCreditoCliente"
  },
  {
   "off": "0x862ac",
   "cod": "utf16",
   "texto": "SELECT T_NotaCreditoCliente.NroNotaCreditoCliente FROM T_NotaCreditoCliente INNER JOIN T_NotaCreditoClienteDetalle ON T_NotaCreditoCliente.IdNotaCreditoCliente = T_NotaCreditoClienteDetalle.IdNotaCreditoCliente WHERE IdFacturaCliente ="
  },
  {
   "off": "0x864fc",
   "cod": "utf16",
   "texto": "SELECT * FROM T_FacturaClienteDetalle WHERE IdFacturaCliente ="
  },
  {
   "off": "0x872ec",
   "cod": "utf16",
   "texto": "SELECT     dbo.T_NotaCreditoCliente.IdNotaCreditoCliente, dbo.T_NotaCreditoCliente.NroNotaCreditoCliente, dbo.T_NotaCreditoCliente.Fecha, dbo.T_NotaCreditoCliente.IdCliente,"
  },
  {
   "off": "0x87450",
   "cod": "utf16",
   "texto": "SELECT MAX(IdNotaCreditoCliente) AS Ultimo FROM T_NotaCreditoCliente"
  },
  {
   "off": "0x879ac",
   "cod": "utf16",
   "texto": "SELECT MAX(NroNotaCreditoCliente) AS Ultimo FROM T_NotaCreditoCliente WHERE TipoSucursal = '"
  },
  {
   "off": "0x87ab8",
   "cod": "utf16",
   "texto": "GROUP BY dbo.T_NotaCreditoCliente.IdCliente, dbo.T_NotaCreditoCliente.Fecha, dbo.T_NotaCreditoCliente.NroNotaCreditoCliente, dbo.T_NotaCreditoCliente.IdNotaCreditoCliente,"
  },
  {
   "off": "0x87e94",
   "cod": "utf16",
   "texto": "SELECT COUNT(IdUsuarioArqueo) FROM V_Arqueo WHERE TipoEstado = 'A' AND IdUsuarioArqueo ="
  },
  {
   "off": "0x88084",
   "cod": "utf16",
   "texto": "SELECT IdArqueo FROM V_Arqueo WHERE TipoEstado = 'A' AND IdUsuarioArqueo ="
  },
  {
   "off": "0x88318",
   "cod": "utf16",
   "texto": "SELECT * FROM T_NotaCreditoCliente WHERE IdNotaCreditoCliente  ="
  },
  {
   "off": "0x883a0",
   "cod": "utf16",
   "texto": "SELECT * FROM T_NotaCreditoClienteDetalle WHERE IdNotaCreditoCliente  ="
  },
  {
   "off": "0x88438",
   "cod": "utf16",
   "texto": "SELECT TipoEstado FROM T_NotaCreditoCliente WHERE IdNotaCreditoCliente ="
  },
  {
   "off": "0x884d0",
   "cod": "utf16",
   "texto": "SELECT SUM(Cantidad * PrecioUnitario) AS Total FROM T_NotaCreditoClienteDetalle WHERE IdNotaCreditoCliente ="
  },
  {
   "off": "0x88618",
   "cod": "utf16",
   "texto": "SELECT SUM(Cantidad) AS Total FROM T_NotaCreditoClienteDetalle WHERE IdNotaCreditoCliente ="
  },
  {
   "off": "0x88d04",
   "cod": "utf16",
   "texto": "WHERE IdNotaCreditoProveedorDetalle ="
  },
  {
   "off": "0x88e20",
   "cod": "utf16",
   "texto": "WHERE IdNotaCreditoProveedor ="
  },
  {
   "off": "0x88e68",
   "cod": "utf16",
   "texto": "WHERE IdNotaCreditoProveedor ="
  },
  {
   "off": "0x88ee4",
   "cod": "utf16",
   "texto": "SELECT IdProducto, Cantidad FROM T_NotaCreditoProveedorDetalle  WHERE IdNotaCreditoProveedor ="
  },
  {
   "off": "0x88fa8",
   "cod": "utf16",
   "texto": "DELETE FROM T_NotaCreditoProveedor WHERE IdNotaCreditoProveedor ="
  },
  {
   "off": "0x89030",
   "cod": "utf16",
   "texto": "SELECT * FROM T_NotaCreditoProveedorDetalle WHERE IdNotaCreditoProveedor ="
  },
  {
   "off": "0x89158",
   "cod": "utf16",
   "texto": "SELECT * FROM M_Proveedor"
  },
  {
   "off": "0x891c8",
   "cod": "utf16",
   "texto": "SELECT * FROM T_FacturaProveedor WHERE IdProveedor ="
  },
  {
   "off": "0x89294",
   "cod": "utf16",
   "texto": "SELECT * FROM T_FacturaProveedorDetalle WHERE IdFacturaProveedor ="
  },
  {
   "off": "0x8947c",
   "cod": "utf16",
   "texto": "SELECT T_NotaCreditoProveedor.NroNotaCreditoProveedor FROM T_NotaCreditoProveedor INNER JOIN T_NotaCreditoProveedorDetalle ON T_NotaCreditoProveedor.IdNotaCreditoProveedor = T_NotaCreditoProveedorDetalle.IdNotaCreditoProveedor WHERE IdFacturaProveedor ="
  },
  {
   "off": "0x89a48",
   "cod": "utf16",
   "texto": "FROM         dbo.T_NotaCreditoProveedor INNER JOIN"
  },
  {
   "off": "0x89ab8",
   "cod": "utf16",
   "texto": "GROUP BY dbo.T_NotaCreditoProveedor.IdProveedor, dbo.T_NotaCreditoProveedor.Fecha, dbo.T_NotaCreditoProveedor.NroNotaCreditoProveedor, dbo.T_NotaCreditoProveedor.IdNotaCreditoProveedor,"
  },
  {
   "off": "0x89ce4",
   "cod": "utf16",
   "texto": "SELECT MAX(NroNotaCreditoProveedor) AS Ultimo FROM T_NotaCreditoProveedor"
  },
  {
   "off": "0x89e0c",
   "cod": "utf16",
   "texto": "SELECT MAX(IdNotaCreditoProveedor) AS Ultimo FROM T_NotaCreditoProveedor"
  },
  {
   "off": "0x89ee8",
   "cod": "utf16",
   "texto": "SELECT * FROM T_NotaCreditoProveedor WHERE IdNotaCreditoProveedor  ="
  },
  {
   "off": "0x89fec",
   "cod": "utf16",
   "texto": "SELECT * FROM T_NotaCreditoProveedorDetalle WHERE IdNotaCreditoProveedor  ="
  },
  {
   "off": "0x8a08c",
   "cod": "utf16",
   "texto": "SELECT TipoEstado FROM T_NotaCreditoProveedor WHERE IdNotaCreditoProveedor ="
  },
  {
   "off": "0x8a1d4",
   "cod": "utf16",
   "texto": "SELECT SUM(Cantidad * PrecioUnitario) AS Total FROM T_NotaCreditoProveedorDetalle WHERE IdNotaCreditoProveedor ="
  },
  {
   "off": "0x8a2bc",
   "cod": "utf16",
   "texto": "SELECT SUM(Cantidad) AS Total FROM T_NotaCreditoProveedorDetalle WHERE IdNotaCreditoProveedor ="
  },
  {
   "off": "0x8a75c",
   "cod": "utf16",
   "texto": "DELETE FROM T_PagoClienteTarjeta WHERE IdPagoClienteTarjeta ="
  },
  {
   "off": "0x8a904",
   "cod": "utf16",
   "texto": "SELECT * FROM M_Tarjeta"
  },
  {
   "off": "0x8acfc",
   "cod": "utf16",
   "texto": "DELETE FROM T_PagoClienteFactura WHERE IdPagoClienteFactura ="
  },
  {
   "off": "0x8adcc",
   "cod": "utf16",
   "texto": "DELETE FROM T_PagoClienteCheque WHERE IdPagoClienteCheque ="
  },
  {
   "off": "0x8aed8",
   "cod": "utf16",
   "texto": "DELETE FROM T_PagoClienteNotaCredito WHERE IdNotaCreditoCliente ="
  },
  {
   "off": "0x8af64",
   "cod": "utf16",
   "texto": "WHERE IdNotaCreditoCliente ="
  },
  {
   "off": "0x8afa4",
   "cod": "utf16",
   "texto": "SELECT * FROM M_Banco"
  },
  {
   "off": "0x8b4c4",
   "cod": "utf16",
   "texto": "SELECT IdCliente FROM T_PagoCliente WHERE IdPagoCliente ="
  },
  {
   "off": "0x8b540",
   "cod": "utf16",
   "texto": "SELECT * FROM V_NotaCreditoCliente WHERE IdCliente="
  },
  {
   "off": "0x8b634",
   "cod": "utf16",
   "texto": "SELECT * FROM V_FacturaClientePago WHERE CantidadCuota = 0 and V_FacturaClientePago.IdCliente ="
  },
  {
   "off": "0x8b71c",
   "cod": "utf16",
   "texto": "SELECT * FROM V_FacturaClientePago WHERE V_FacturaClientePago.IdCliente ="
  },
  {
   "off": "0x8b81c",
   "cod": "utf16",
   "texto": "SELECT Saldo FROM V_FacturaClienteSaldo WHERE IdFacturaCliente ="
  },
  {
   "off": "0x8ba04",
   "cod": "utf16",
   "texto": "SELECT IdPagoCliente, NroRecibo, MontoAcreditar, CreditoUtilizado FROM T_PagoCliente WHERE  IdCliente ="
  },
  {
   "off": "0x8bbd4",
   "cod": "utf16",
   "texto": "SELECT * FROM V_Cuota WHERE IdCliente ="
  },
  {
   "off": "0x8bda0",
   "cod": "utf16",
   "texto": "SELECT * FROM T_FacturaClienteCuota WHERE IdFacturaClienteCuota ="
  },
  {
   "off": "0x8bfec",
   "cod": "utf16",
   "texto": "SELECT IdFacturaCliente, TotalGral FROM V_FacturaCliente WHERE IdFacturaCliente ="
  },
  {
   "off": "0x8c098",
   "cod": "utf16",
   "texto": "SELECT SUM(Importe) AS TI FROM T_PagoClienteFactura WHERE IdFacturaCliente ="
  },
  {
   "off": "0x8c340",
   "cod": "utf16",
   "texto": "SELECT Saldo FROM V_PagoClienteFactura WHERE IdFacturaCliente ="
  },
  {
   "off": "0x8c3c8",
   "cod": "utf16",
   "texto": "SELECT NroRecibo AS Ultimo FROM T_PagoCliente ORDER BY NroRecibo DESC"
  },
  {
   "off": "0x8c564",
   "cod": "utf16",
   "texto": "SELECT * FROM T_PagoCliente"
  },
  {
   "off": "0x8c5bc",
   "cod": "utf16",
   "texto": "SELECT * FROM V_PagoClienteFactura"
  },
  {
   "off": "0x8c634",
   "cod": "utf16",
   "texto": "SELECT * FROM V_PagoClienteCheque"
  },
  {
   "off": "0x8c698",
   "cod": "utf16",
   "texto": "SELECT MAX(NroArqueoAD) AS Ultimo FROM T_ArqueoAD"
  },
  {
   "off": "0x8c7f8",
   "cod": "utf16",
   "texto": "DELETE FROM T_PagoCliente WHERE IdPagoCliente ="
  },
  {
   "off": "0x8c9a0",
   "cod": "utf16",
   "texto": "SELECT SUM(Importe) FROM T_PagoClienteFactura WHERE IdPagoCliente ="
  },
  {
   "off": "0x8cab0",
   "cod": "utf16",
   "texto": "SELECT IdFacturaCliente,T_FacturaCliente.NroFacturaCliente , T_PagoClienteFactura.Importe, T_FacturaCliente.TipoEstado FROM V_FacturaClienteCuota WHERE IdPagoCliente ="
  },
  {
   "off": "0x8cc88",
   "cod": "utf16",
   "texto": "SELECT NroCuota FROM V_PagoClienteFactura WHERE IdPagoCliente ="
  },
  {
   "off": "0x8ce44",
   "cod": "utf16",
   "texto": "SELECT T_PagoClienteFactura.IdFacturaCliente,T_FacturaCliente.NroFacturaCliente , T_PagoClienteFactura.Importe, T_FacturaCliente.TipoEstado FROM T_PagoClienteFactura INNER JOIN T_FacturaCliente ON T_PagoClienteFactura.IdFacturaCliente = T_FacturaCliente.IdFacturaCliente WHERE T_PagoClienteFactura.IdPagoCliente ="
  },
  {
   "off": "0x8d0c0",
   "cod": "utf16",
   "texto": "SELECT IdCliente, NroRecibo FROM T_PagoCliente WHERE IdPagoCliente  ="
  },
  {
   "off": "0x8d154",
   "cod": "utf16",
   "texto": "SELECT * FROM T_PagoCliente WHERE IdPagoCliente  ="
  },
  {
   "off": "0x8d1c0",
   "cod": "utf16",
   "texto": "SELECT * FROM V_PagoClienteNotaCredito WHERE IdPagoCliente  ="
  },
  {
   "off": "0x8d2ac",
   "cod": "utf16",
   "texto": "SELECT * FROM T_PagoClienteCheque WHERE IdPagoCliente  ="
  },
  {
   "off": "0x8d324",
   "cod": "utf16",
   "texto": "SELECT * FROM T_PagoClienteTarjeta WHERE IdPagoCliente  ="
  },
  {
   "off": "0x8d3a0",
   "cod": "utf16",
   "texto": "SELECT * FROM V_PagoClienteFactura WHERE IdPagoCliente  ="
  },
  {
   "off": "0x8d48c",
   "cod": "utf16",
   "texto": "SELECT MontoEfectivo FROM T_PagoCliente WHERE IdPagoCliente  ="
  },
  {
   "off": "0x8d510",
   "cod": "utf16",
   "texto": "SELECT SUM(TotalGral) AS ME FROM V_PagoClienteNotaCredito WHERE IdPagoCliente  ="
  },
  {
   "off": "0x8d5b8",
   "cod": "utf16",
   "texto": "SELECT SUM(MontoCheque) AS ME FROM T_PagoClienteCheque WHERE IdPagoCliente  ="
  },
  {
   "off": "0x8d65c",
   "cod": "utf16",
   "texto": "SELECT SUM(Importe) AS ME FROM V_PagoClienteFactura WHERE IdPagoCliente  ="
  },
  {
   "off": "0x8d6f8",
   "cod": "utf16",
   "texto": "SELECT IdFacturaCliente FROM V_PagoClienteFactura WHERE IdPagoCliente  ="
  },
  {
   "off": "0x8d840",
   "cod": "utf16",
   "texto": "SELECT IdFacturaCliente FROM V_FactNoCancCheqVenc WHERE FechaVenc >= CAST('"
  },
  {
   "off": "0x8d8dc",
   "cod": "utf16",
   "texto": "SELECT MontoEfectivo FROM T_PagoCliente WHERE IdPagoCliente ="
  },
  {
   "off": "0x8d960",
   "cod": "utf16",
   "texto": "SELECT SUM(Monto) FROM T_PagoClienteTarjeta WHERE IdPagoCliente ="
  },
  {
   "off": "0x8da18",
   "cod": "utf16",
   "texto": "SELECT MontoEfectivo, MontoCredito, MontoAdebitar, MontoTarjetaCredito, MontoTarjetaDebito  FROM T_PagoCliente WHERE IdPagoCliente ="
  },
  {
   "off": "0x8db28",
   "cod": "utf16",
   "texto": "SELECT MontoEfectivo, MontoCredito, MontoAdebitar  FROM T_PagoCliente WHERE IdPagoCliente ="
  },
  {
   "off": "0x8dc0c",
   "cod": "utf16",
   "texto": "SELECT MontoEfectivo, MontoCredito, MontoAdebitar, MontoMulta, MontoRetencion  FROM T_PagoCliente WHERE IdPagoCliente ="
  },
  {
   "off": "0x8dd04",
   "cod": "utf16",
   "texto": "SELECT SUM(TotalGral) FROM V_PagoClienteNotaCredito WHERE IdPagoCliente ="
  },
  {
   "off": "0x8ddec",
   "cod": "utf16",
   "texto": "SELECT SUM(MontoCheque) FROM T_PagoClienteCheque WHERE IdPagoCliente ="
  },
  {
   "off": "0x8de80",
   "cod": "utf16",
   "texto": "SELECT SUM(InteresMoratorio + InteresPunitorio)  FROM V_PagoClienteFactura WHERE IdPagoCliente ="
  },
  {
   "off": "0x8dfcc",
   "cod": "utf16",
   "texto": "SELECT TipoImpresion, TipoEstado FROM T_PagoCliente WHERE IdPagoCliente ="
  },
  {
   "off": "0x8e200",
   "cod": "utf16",
   "texto": "DELETE FROM T_PagoProveedorFactura WHERE IdPagoProveedorFactura ="
  },
  {
   "off": "0x8e2c0",
   "cod": "utf16",
   "texto": "WHERE IdFacturaProveedor ="
  },
  {
   "off": "0x8e300",
   "cod": "utf16",
   "texto": "ORDER BY Fecha DESC, NroFacturaCliente"
  },
  {
   "off": "0x8e354",
   "cod": "utf16",
   "texto": "DELETE FROM T_PagoProveedorCheque WHERE IdPagoProveedorCheque ="
  },
  {
   "off": "0x8e3dc",
   "cod": "utf16",
   "texto": "DELETE FROM T_PagoProveedorNotaCredito WHERE IdNotaCreditoProveedor ="
  },
  {
   "off": "0x8e470",
   "cod": "utf16",
   "texto": "WHERE IdNotaCreditoProveedor ="
  },
  {
   "off": "0x8e5bc",
   "cod": "utf16",
   "texto": "SELECT IdProveedor, MontoCredito FROM T_PagoProveedor WHERE IdPagoProveedor ="
  },
  {
   "off": "0x8e660",
   "cod": "utf16",
   "texto": "SELECT MontoEfectivo, MontoCredito, MontoAdebitar  FROM T_PagoProveedor WHERE IdPagoProveedor ="
  },
  {
   "off": "0x8e728",
   "cod": "utf16",
   "texto": "SELECT SUM(TotalGral) FROM V_PagoProveedorNotaCredito WHERE IdPagoProveedor ="
  },
  {
   "off": "0x8e7cc",
   "cod": "utf16",
   "texto": "SELECT SUM(MontoCheque) FROM T_PagoProveedorCheque WHERE IdPagoProveedor ="
  },
  {
   "off": "0x8e868",
   "cod": "utf16",
   "texto": "SELECT SUM(Importe) FROM T_PagoProveedorFactura WHERE IdPagoProveedor ="
  },
  {
   "off": "0x8e900",
   "cod": "utf16",
   "texto": "SELECT IdProveedor FROM T_PagoProveedor WHERE IdPagoProveedor ="
  },
  {
   "off": "0x8e988",
   "cod": "utf16",
   "texto": "SELECT * FROM V_NotaCreditoProveedor WHERE IdProveedor="
  },
  {
   "off": "0x8eacc",
   "cod": "utf16",
   "texto": "SELECT * FROM V_FacturaProveedorPago WHERE V_FacturaProveedorPago.IdProveedor ="
  },
  {
   "off": "0x8eb74",
   "cod": "utf16",
   "texto": "SELECT Saldo FROM V_FacturaProveedorSaldo WHERE IdFacturaProveedor ="
  },
  {
   "off": "0x8ec38",
   "cod": "utf16",
   "texto": "WHERE IdFacturaProveedor ="
  },
  {
   "off": "0x8eca4",
   "cod": "utf16",
   "texto": "SELECT IdPagoProveedor, NroRecibo, MontoAcreditar, CreditoUtilizado FROM T_PagoProveedor WHERE  IdProveedor ="
  },
  {
   "off": "0x8ee8c",
   "cod": "utf16",
   "texto": "SELECT Saldo FROM V_PagoProveedorFactura WHERE IdFacturaProveedor ="
  },
  {
   "off": "0x8ef1c",
   "cod": "utf16",
   "texto": "SELECT NroRecibo AS Ultimo FROM T_PagoProveedor ORDER BY NroRecibo DESC"
  },
  {
   "off": "0x8f074",
   "cod": "utf16",
   "texto": "SELECT MAX(IdPagoProveedor) AS Ultimo FROM T_PagoProveedor"
  },
  {
   "off": "0x8f0f0",
   "cod": "utf16",
   "texto": "SELECT * FROM T_PagoProveedor"
  },
  {
   "off": "0x8f130",
   "cod": "utf16",
   "texto": "SELECT * FROM V_PagoProveedorFactura"
  },
  {
   "off": "0x8f19c",
   "cod": "utf16",
   "texto": "SELECT * FROM V_FiltroEspecialPagoProveedorCheque"
  },
  {
   "off": "0x8f250",
   "cod": "utf16",
   "texto": "DELETE FROM T_PagoProveedor WHERE IdPagoProveedor ="
  },
  {
   "off": "0x8f2bc",
   "cod": "utf16",
   "texto": "SELECT * FROM T_PagoProveedor WHERE IdPagoProveedor  ="
  },
  {
   "off": "0x8f330",
   "cod": "utf16",
   "texto": "SELECT * FROM V_PagoProveedorNotaCredito WHERE IdPagoProveedor  ="
  },
  {
   "off": "0x8f3bc",
   "cod": "utf16",
   "texto": "SELECT * FROM T_PagoProveedorCheque WHERE IdPagoProveedor  ="
  },
  {
   "off": "0x8f440",
   "cod": "utf16",
   "texto": "SELECT * FROM V_PagoProveedorFactura WHERE IdPagoProveedor  ="
  },
  {
   "off": "0x8f7f0",
   "cod": "utf16",
   "texto": "SELECT FechaFinal, F1CantCopiFinal, F2CantCopiFinal, F3CantCopiFinal FROM T_ArqueoAD WHERE NroArqueoAD ="
  },
  {
   "off": "0x8f9c8",
   "cod": "utf16",
   "texto": "SELECT MAX(IdArqueoAD) AS Ultimo FROM T_ArqueoAD"
  },
  {
   "off": "0x8fa60",
   "cod": "utf16",
   "texto": "DELETE FROM T_ArqueoAD WHERE IdArqueoAD ="
  },
  {
   "off": "0x8fab8",
   "cod": "utf16",
   "texto": "SELECT * FROM T_ArqueoAD WHERE IdArqueoAD  ="
  },
  {
   "off": "0x8fb98",
   "cod": "utf16",
   "texto": "SELECT IdProducto, Cantidad, IdImpuesto, PrecioUnitario, PrecioVenta, PrecioCompra FROM T_FacturaClienteDetalle WHERE IdFacturaCliente ="
  },
  {
   "off": "0x8fd88",
   "cod": "utf16",
   "texto": "SELECT IdProducto, IdImpuesto, PrecioVenta, PrecioCompra FROM M_Producto WHERE IdProducto ="
  },
  {
   "off": "0x8fe48",
   "cod": "utf16",
   "texto": "SELECT SUM(PrecioUnitario) AS MT FROM T_FacturaClienteDetalle WHERE IdFacturaCliente ="
  },
  {
   "off": "0x8ff1c",
   "cod": "utf16",
   "texto": "WHERE IdFacturaCliente <> 0"
  },
  {
   "off": "0x8ff74",
   "cod": "utf16",
   "texto": "WHERE IdNotaCreditoPaciente="
  },
  {
   "off": "0x900b8",
   "cod": "utf16",
   "texto": "SELECT IdBanco, NroCuenta FROM M_CuentasBancarias WHERE IdCuentaBancaria ="
  },
  {
   "off": "0x9037c",
   "cod": "utf16",
   "texto": "WHERE IdAjustePositivoDetalle ="
  },
  {
   "off": "0x90498",
   "cod": "utf16",
   "texto": "DELETE FROM T_AjustePositivo WHERE IdAjustePositivo ="
  },
  {
   "off": "0x90508",
   "cod": "utf16",
   "texto": "SELECT * FROM M_Producto WHERE TipoEstado <> 'I'"
  },
  {
   "off": "0x90618",
   "cod": "utf16",
   "texto": "SELECT MAX(NroAjustePositivo) AS Ultimo FROM T_AjustePositivo"
  },
  {
   "off": "0x906c0",
   "cod": "utf16",
   "texto": "SELECT MAX(IdAjustePositivo) AS Ultimo FROM T_AjustePositivo"
  },
  {
   "off": "0x90770",
   "cod": "utf16",
   "texto": "SELECT * FROM T_AjustePositivo WHERE IdAjustePositivo  ="
  },
  {
   "off": "0x90800",
   "cod": "utf16",
   "texto": "SELECT * FROM T_AjustePositivoDetalle WHERE IdAjustePositivo  ="
  },
  {
   "off": "0x90888",
   "cod": "utf16",
   "texto": "SELECT SUM(Cantidad * PrecioUnitario) AS Total FROM T_AjustePositivoDetalle WHERE IdAjustePositivo ="
  },
  {
   "off": "0x90958",
   "cod": "utf16",
   "texto": "SELECT IdProducto, Descripcion + ' - ' + CB AS DesCB FROM V_ProductoCB"
  },
  {
   "off": "0x909ec",
   "cod": "utf16",
   "texto": "SELECT SUM(Cantidad) AS Total FROM T_AjustePositivoDetalle WHERE IdAjustePositivo ="
  },
  {
   "off": "0x90a9c",
   "cod": "utf16",
   "texto": "SELECT * FROM M_ProductoCompuesto WHERE IdProductoCompuesto ="
  },
  {
   "off": "0x90b40",
   "cod": "utf16",
   "texto": "SELECT MAX(IdProducto) AS Ultimo FROM M_Producto"
  },
  {
   "off": "0x90bd8",
   "cod": "utf16",
   "texto": "SELECT MAX(IdMarca) AS Ultimo FROM M_Marca"
  },
  {
   "off": "0x90c34",
   "cod": "utf16",
   "texto": "WHERE IdProductoCompuesto ="
  },
  {
   "off": "0x90c74",
   "cod": "utf16",
   "texto": "SELECT IdMarca, Descripcion FROM M_Marca ORDER BY Descripcion"
  },
  {
   "off": "0x90d4c",
   "cod": "utf16",
   "texto": "SELECT MAX(IdTipoProducto) AS Ultimo FROM M_TipoProducto"
  },
  {
   "off": "0x90dc4",
   "cod": "utf16",
   "texto": "SELECT IdTipoProducto, Descripcion FROM M_TipoProducto ORDER BY Descripcion"
  },
  {
   "off": "0x90e60",
   "cod": "utf16",
   "texto": "SELECT * FROM M_TipoProducto"
  },
  {
   "off": "0x90ea0",
   "cod": "utf16",
   "texto": "SELECT * FROM M_Marca"
  },
  {
   "off": "0x90f9c",
   "cod": "utf16",
   "texto": "SELECT MAX(IdProductoCompuesto) AS Ultimo FROM M_ProductoCompuesto"
  },
  {
   "off": "0x91028",
   "cod": "utf16",
   "texto": "SELECT * FROM M_ProductoCompuesto WHERE IdProductoCompuesto ="
  },
  {
   "off": "0x9112c",
   "cod": "utf16",
   "texto": "DELETE FROM"
  },
  {
   "off": "0x91324",
   "cod": "utf16",
   "texto": "SELECT SUM(V_FacturaClienteSaldo.Saldo) AS Saldo FROM V_FacturaClienteSaldo INNER JOIN T_FacturaCliente ON V_FacturaClienteSaldo.IdFacturaCliente = T_FacturaCliente.IdFacturaCliente GROUP BY T_FacturaCliente.IdCliente HAVING  T_FacturaCliente.IdCliente ="
  },
  {
   "off": "0x91528",
   "cod": "utf16",
   "texto": "SELECT SUM(V_FacturaProveedorSaldo.Saldo) AS Saldo FROM V_FacturaProveedorSaldo INNER JOIN T_FacturaProveedor ON V_FacturaProveedorSaldo.IdFacturaProveedor = T_FacturaProveedor.IdFacturaProveedor GROUP BY T_FacturaProveedor.IdProveedor HAVING  T_FacturaProveedor.IdProveedor ="
  },
  {
   "off": "0x919a8",
   "cod": "utf16",
   "texto": "SELECT SUM(TotalGral) AS Total FROM"
  },
  {
   "off": "0x91a70",
   "cod": "utf16",
   "texto": "SELECT SUM(Cantidad) AS Total FROM"
  },
  {
   "off": "0x91b2c",
   "cod": "utf16",
   "texto": "SELECT * FROM V_FiltroEspecialFacturaClienteDN"
  },
  {
   "off": "0x91bc8",
   "cod": "utf16",
   "texto": "SELECT * FROM V_FiltroEspecialAgruProd"
  },
  {
   "off": "0x91c1c",
   "cod": "utf16",
   "texto": "SELECT * FROM V_FiltroEspecialTrabajoRealizado WHERE IdProducto ="
  },
  {
   "off": "0x91cbc",
   "cod": "utf16",
   "texto": "WHERE Fecha = CAST('11/11/1999 00:00:00' AS datetime) ORDER BY NUMERO"
  },
  {
   "off": "0x91d50",
   "cod": "utf16",
   "texto": "WHERE Fecha = CAST('11/11/1999 00:00:00' AS datetime) ORDER BY Fecha DESC"
  },
  {
   "off": "0x91e90",
   "cod": "utf16",
   "texto": "SELECT * FROM V_FacturaClienteCuota WHERE IdFacturaClienteCuota ="
  },
  {
   "off": "0x91fdc",
   "cod": "utf16",
   "texto": "FROM V_FiltroEspecialAgruProd"
  },
  {
   "off": "0x92020",
   "cod": "utf16",
   "texto": "SELECT SUM(TotalGral) AS Total"
  },
  {
   "off": "0x92064",
   "cod": "utf16",
   "texto": "SELECT SUM(Cantidad) AS Total"
  },
  {
   "off": "0x92200",
   "cod": "utf16",
   "texto": "SELECT SUM(PrecioUnitario * Cantidad) AS TotalMes FROM V_FacturaClienteDetalle WHERE Fecha >= CAST('"
  },
  {
   "off": "0x923e8",
   "cod": "utf16",
   "texto": "SELECT SUM(PrecioUnitario * Cantidad) AS TotalMes FROM V_FacturaClienteDetalle WHERE Fecha >= CAST('01/01/"
  },
  {
   "off": "0x925d4",
   "cod": "utf16",
   "texto": "SELECT SUM((PrecioUnitario-PrecioCompra) * Cantidad) AS TotalMes FROM V_FacturaClienteDetalle WHERE Fecha >= CAST('01/01/"
  },
  {
   "off": "0x926d0",
   "cod": "utf16",
   "texto": "SELECT SUM(Cantidad) AS TotalMes FROM V_FacturaClienteDetalle WHERE Fecha >= CAST('01/01/"
  },
  {
   "off": "0x927b8",
   "cod": "utf16",
   "texto": "SELECT SUM(V_FacturaClienteSaldo.Saldo) AS Total FROM V_FacturaClienteSaldo INNER JOIN T_FacturaCliente ON V_FacturaClienteSaldo.IdFacturaCliente = T_FacturaCliente.IdFacturaCliente WHERE Fecha >= CAST('01/01/"
  },
  {
   "off": "0x92d6c",
   "cod": "utf16",
   "texto": "SELECT IdTipoEgreso, Descripcion FROM M_TipoEgreso ORDER BY Descripcion"
  },
  {
   "off": "0x92e28",
   "cod": "utf16",
   "texto": "SELECT IdTipoGrupoEgreso, Descripcion FROM M_TipoGrupoEgreso ORDER BY Descripcion"
  },
  {
   "off": "0x92f58",
   "cod": "utf16",
   "texto": "SELECT IdImpuesto FROM M_Producto  WHERE IdProducto ="
  },
  {
   "off": "0x93080",
   "cod": "utf16",
   "texto": "SELECT * FROM M_ProveedorProductoCosto"
  },
  {
   "off": "0x930d4",
   "cod": "utf16",
   "texto": "SELECT * FROM M_TipoProductoCosto"
  },
  {
   "off": "0x93304",
   "cod": "utf16",
   "texto": "SELECT SUM(TotalGral) AS Total FROM V_ProductoCosto WHERE IdProducto ="
  },
  {
   "off": "0x93398",
   "cod": "utf16",
   "texto": "SELECT * FROM V_ProductoCosto WHERE Fecha >= CAST('"
  },
  {
   "off": "0x93420",
   "cod": "utf16",
   "texto": "SELECT * FROM V_ProductoCosto WHERE IdProducto ="
  },
  {
   "off": "0x9359c",
   "cod": "utf16",
   "texto": "SELECT * FROM V_ProductoCosto WHERE"
  },
  {
   "off": "0x935ec",
   "cod": "utf16",
   "texto": "SELECT SUM(TotalGral) AS Total FROM V_ProductoCosto WHERE"
  },
  {
   "off": "0x936ec",
   "cod": "utf16",
   "texto": "DELETE FROM T_CantidadHistorica"
  },
  {
   "off": "0x93764",
   "cod": "utf16",
   "texto": "SELECT IdProducto FROM M_Producto"
  },
  {
   "off": "0x937b0",
   "cod": "utf16",
   "texto": "SELECT CantidadActual FROM M_Producto WHERE IdProducto ="
  },
  {
   "off": "0x93888",
   "cod": "utf16",
   "texto": "SELECT IdProducto, SUM(CantAPO) AS APO, SUM(CantANE) AS ANE, SUM(CantNCC) AS CantNCC, SUM(CantNCP) AS NCP, SUM(CantCOM) AS COM, SUM(CantVEN) As VEN From V_MoviStock WHERE (Fecha >= CAST('"
  },
  {
   "off": "0x93abc",
   "cod": "utf16",
   "texto": "SELECT * FROM V_DepositoProducto"
  },
  {
   "off": "0x93c14",
   "cod": "utf16",
   "texto": "WHERE IdImportacionDetalle ="
  },
  {
   "off": "0x93cfc",
   "cod": "utf16",
   "texto": "DELETE FROM T_Importacion WHERE IdImportacion ="
  },
  {
   "off": "0x93d60",
   "cod": "utf16",
   "texto": "SELECT * FROM V_Producto WHERE TipoEstado <> 'I'"
  },
  {
   "off": "0x93e7c",
   "cod": "utf16",
   "texto": "SELECT MAX(NroImportacion) AS Ultimo FROM T_Importacion"
  },
  {
   "off": "0x93f14",
   "cod": "utf16",
   "texto": "SELECT MAX(IdImportacion) AS Ultimo FROM T_Importacion"
  },
  {
   "off": "0x93fb0",
   "cod": "utf16",
   "texto": "SELECT * FROM T_Importacion WHERE IdImportacion  ="
  },
  {
   "off": "0x9401c",
   "cod": "utf16",
   "texto": "SELECT * FROM T_ImportacionDetalle WHERE IdImportacion  ="
  },
  {
   "off": "0x940c0",
   "cod": "utf16",
   "texto": "SELECT SUM(Cantidad * CostoUnitarioChina) AS Total FROM T_ImportacionDetalle WHERE IdImportacion ="
  },
  {
   "off": "0x9418c",
   "cod": "utf16",
   "texto": "SELECT MAX(IdFacturaCliente) AS Ultimo FROM T_FacturaCliente"
  },
  {
   "off": "0x9420c",
   "cod": "utf16",
   "texto": "SELECT SUM(Cantidad) AS Total FROM T_ImportacionDetalle WHERE IdImportacion ="
  },
  {
   "off": "0x942b0",
   "cod": "utf16",
   "texto": "SELECT MAX(NroFacturaCliente) AS Ultimo FROM T_FacturaCliente WHERE Timbrado ="
  },
  {
   "off": "0x945c0",
   "cod": "utf16",
   "texto": "SELECT IdFacturaCliente, TotalGral, NroFacturaCliente AS Ultimo FROM V_FacturaCliente WHERE NroFacturaCliente >="
  },
  {
   "off": "0x948dc",
   "cod": "utf16",
   "texto": "SELECT * FROM M_Cliente WHERE TipoSuspendido = 'N' AND IdTipoCliente ="
  },
  {
   "off": "0x949fc",
   "cod": "utf16",
   "texto": "WHERE IdProduccionDetalle ="
  },
  {
   "off": "0x94a3c",
   "cod": "utf16",
   "texto": "SELECT * FROM S_Formulario INNER JOIN S_Permiso ON S_Formulario.IdFormulario = S_Permiso.IdFormulario WHERE S_Permiso.IdUsuario ="
  },
  {
   "off": "0x951b4",
   "cod": "utf16",
   "texto": "SELECT MAX(NroProduccion) AS Ultimo FROM T_Produccion WHERE Timbrado ="
  },
  {
   "off": "0x952c8",
   "cod": "utf16",
   "texto": "SELECT * FROM T_Produccion WHERE IdProduccion ="
  },
  {
   "off": "0x95374",
   "cod": "utf16",
   "texto": "SELECT MAX(IdProduccion) AS Ultimo FROM T_Produccion"
  },
  {
   "off": "0x953e4",
   "cod": "utf16",
   "texto": "SELECT IdProducto, Cantidad, IdImpuesto FROM T_ProduccionDetalle  WHERE IdProduccion ="
  },
  {
   "off": "0x95498",
   "cod": "utf16",
   "texto": "SELECT IdProduccion, NroProduccion, TipoProduccion, Fecha, TotalGral From V_Produccion WHERE Fecha >= CAST('"
  },
  {
   "off": "0x95578",
   "cod": "utf16",
   "texto": "DELETE FROM T_Produccion WHERE IdProduccion ="
  },
  {
   "off": "0x956c0",
   "cod": "utf16",
   "texto": "SELECT MAX(NroProduccion) AS Ultimo FROM T_Produccion"
  },
  {
   "off": "0x95860",
   "cod": "utf16",
   "texto": "SELECT IdProducto, Cantidad FROM T_ProduccionDetalle  WHERE IdProduccion ="
  },
  {
   "off": "0x9592c",
   "cod": "utf16",
   "texto": "SELECT * FROM T_Produccion WHERE IdProduccion  ="
  },
  {
   "off": "0x95994",
   "cod": "utf16",
   "texto": "SELECT * FROM T_ProduccionDetalle WHERE IdProduccion  ="
  },
  {
   "off": "0x95a4c",
   "cod": "utf16",
   "texto": "SELECT TipoEstado, IdProducto, TipoProduccion FROM T_Produccion WHERE IdProduccion ="
  },
  {
   "off": "0x95afc",
   "cod": "utf16",
   "texto": "SELECT SUM(Cantidad * PrecioUnitario) AS Total FROM T_ProduccionDetalle WHERE IdProduccion ="
  },
  {
   "off": "0x95c38",
   "cod": "utf16",
   "texto": "SELECT SUM(Cantidad) AS Total FROM T_ProduccionDetalle WHERE IdProduccion ="
  },
  {
   "off": "0x95e1c",
   "cod": "utf16",
   "texto": "SELECT * FROM M_ZonaVenta"
  },
  {
   "off": "0x95e74",
   "cod": "utf16",
   "texto": "SELECT * FROM M_Producto WHERE TipoEstado <> 'I' AND IdTipoProducto = -10"
  },
  {
   "off": "0x95f30",
   "cod": "utf16",
   "texto": "SELECT * FROM V_ProductoSuscripto WHERE TipoEntregado = 'N' AND IdProducto ="
  },
  {
   "off": "0x9602c",
   "cod": "utf16",
   "texto": "WHERE IdFacturaClienteDetalle ="
  },
  {
   "off": "0x960bc",
   "cod": "utf16",
   "texto": "SELECT PesoTotal FROM V_NotaRemisionDetallePeso WHERE IdNotaRemision ="
  },
  {
   "off": "0x9618c",
   "cod": "utf16",
   "texto": "WHERE IdNotaRemisionDetalle ="
  },
  {
   "off": "0x96640",
   "cod": "utf16",
   "texto": "SELECT MAX(NroNotaRemision) AS Ultimo FROM T_NotaRemision WHERE Timbrado ="
  },
  {
   "off": "0x96748",
   "cod": "utf16",
   "texto": "SELECT * FROM M_Vendedor"
  },
  {
   "off": "0x96784",
   "cod": "utf16",
   "texto": "SELECT * FROM T_NotaRemision WHERE IdNotaRemision ="
  },
  {
   "off": "0x96838",
   "cod": "utf16",
   "texto": "SELECT MAX(IdNotaRemision) AS Ultimo FROM T_NotaRemision"
  },
  {
   "off": "0x968b0",
   "cod": "utf16",
   "texto": "SELECT IdProducto, Cantidad FROM T_NotaRemisionDetalle  WHERE IdNotaRemision ="
  },
  {
   "off": "0x96954",
   "cod": "utf16",
   "texto": "DELETE FROM T_NotaRemision WHERE IdNotaRemision ="
  },
  {
   "off": "0x96c34",
   "cod": "utf16",
   "texto": "SELECT MAX(NroNotaRemision) AS Ultimo FROM T_NotaRemision WHERE TipoCaja = '"
  },
  {
   "off": "0x96d08",
   "cod": "utf16",
   "texto": "SELECT * FROM V_MesaInActiva"
  },
  {
   "off": "0x96d68",
   "cod": "utf16",
   "texto": "SELECT * FROM M_ClienteDireccion WHERE IdCliente ="
  },
  {
   "off": "0x96df0",
   "cod": "utf16",
   "texto": "SELECT * FROM M_TipoRemision"
  },
  {
   "off": "0x9713c",
   "cod": "utf16",
   "texto": "SELECT * FROM T_NotaRemision WHERE IdNotaRemision  ="
  },
  {
   "off": "0x971ac",
   "cod": "utf16",
   "texto": "SELECT * FROM V_NotaRemisionDetalleEditorial WHERE IdNotaRemision  ="
  },
  {
   "off": "0x97290",
   "cod": "utf16",
   "texto": "SELECT * FROM T_NotaRemisionDetalle WHERE IdNotaRemision  ="
  },
  {
   "off": "0x97310",
   "cod": "utf16",
   "texto": "SELECT SUM(Cantidad * PrecioUnitario) AS Total FROM T_NotaRemisionDetalle WHERE IdNotaRemision ="
  },
  {
   "off": "0x973d8",
   "cod": "utf16",
   "texto": "SELECT SUM(Cantidad) AS Total FROM T_NotaRemisionDetalle WHERE IdNotaRemision ="
  },
  {
   "off": "0x974f0",
   "cod": "utf16",
   "texto": "SELECT * FROM M_TipoPago"
  },
  {
   "off": "0x9771c",
   "cod": "utf16",
   "texto": "SELECT * FROM T_FacturaClienteTipoPago WHERE IdFacturaCliente ="
  },
  {
   "off": "0x977a4",
   "cod": "utf16",
   "texto": "SELECT TotalGral FROM V_FacturaCliente WHERE IdFacturaCliente ="
  },
  {
   "off": "0x9787c",
   "cod": "utf16",
   "texto": "SELECT SUM(Monto) AS Total FROM T_FacturaClienteTipoPago WHERE IdFacturaCliente ="
  },
  {
   "off": "0x97a28",
   "cod": "utf16",
   "texto": "UPDATE T_NotaRemisionDetalleSerial SET Serial = '', Obs = '' WHERE IdNotaRemisionDetalleSerial ="
  },
  {
   "off": "0x97c00",
   "cod": "utf16",
   "texto": "UPDATE T_NotaRemisionDetalleSerial SET Serial = '', Obs = '' WHERE IdNotaRemisionDetalle ="
  },
  {
   "off": "0x97cbc",
   "cod": "utf16",
   "texto": "SELECT * FROM V_NotaRemision WHERE IdNotaRemision ="
  },
  {
   "off": "0x97df0",
   "cod": "utf16",
   "texto": "SELECT Descripcion FROM V_NotaRemisionProductoDescripcion WHERE IdNotaRemisionDetalle ="
  },
  {
   "off": "0x97ea8",
   "cod": "utf16",
   "texto": "SELECT * FROM T_NotaRemisionDetalleSerial WHERE IdNotaRemisionDetalle ="
  },
  {
   "off": "0x97fc4",
   "cod": "utf16",
   "texto": "SELECT SUM(MontoCuota) AS MT FROM T_FacturaClienteCuota WHERE IdFacturaCliente ="
  },
  {
   "off": "0x981ac",
   "cod": "utf16",
   "texto": "SELECT COUNT(*) AS Cuotas FROM T_FacturaClienteCuota WHERE TipoEstado = 'S' AND IdFacturaCliente ="
  },
  {
   "off": "0x98278",
   "cod": "utf16",
   "texto": "DELETE FROM T_FacturaClienteCuota WHERE IdFacturaCliente ="
  },
  {
   "off": "0x983a0",
   "cod": "utf16",
   "texto": "SELECT IdFacturaClienteCuota, NroCuota, MontoCuota, NroFacturaCliente FROM V_Cuota WHERE IdFacturaCliente ="
  },
  {
   "off": "0x9857c",
   "cod": "utf16",
   "texto": "SELECT IdFacturaClienteCuota, NroCuota, MontoCuota, NroFacturaCliente FROM V_Cuota WHERE IdFacturaClienteCuota ="
  },
  {
   "off": "0x98664",
   "cod": "utf16",
   "texto": "SELECT TotalGral, NroFacturaCliente FROM V_FacturaCliente WHERE IdFacturaCliente ="
  },
  {
   "off": "0x98768",
   "cod": "utf16",
   "texto": "SELECT IdFacturaCliente FROM T_PagoClienteFactura WHERE IdFacturaCliente ="
  },
  {
   "off": "0x988a0",
   "cod": "utf16",
   "texto": "SELECT * FROM T_FacturaClienteCuota WHERE IdFacturaCliente ="
  },
  {
   "off": "0x98958",
   "cod": "utf16",
   "texto": "SELECT V_FacturaCliente.IdFacturaCliente, V_FacturaCliente.NroFacturaCliente, V_FacturaCliente.TipoFactura, V_FacturaCliente.Fecha, M_Cliente.Descripcion, V_FacturaCliente.TotalGral FROM M_Cliente RIGHT OUTER JOIN V_FacturaCliente ON dbo.M_Cliente.IdCliente = dbo.V_FacturaCliente.IdCliente WHERE V_FacturaCliente.IdFacturaCliente ="
  },
  {
   "off": "0x98bf8",
   "cod": "utf16",
   "texto": "SELECT COUNT(*) AS Cuotas FROM T_FacturaClienteCuota WHERE IdFacturaCliente ="
  },
  {
   "off": "0x9904c",
   "cod": "utf16",
   "texto": "SELECT * FROM V_Cuota WHERE IdFacturaCliente ="
  },
  {
   "off": "0x9914c",
   "cod": "utf16",
   "texto": "WHERE IdFacturaClienteCuota ="
  },
  {
   "off": "0x99228",
   "cod": "utf16",
   "texto": "SELECT NroCuota, Fecha, MontoCuota FROM T_FacturaClienteCuota WHERE IdFacturaClienteCuota ="
  },
  {
   "off": "0x99380",
   "cod": "utf16",
   "texto": "WHERE IdAjusteNegativoDetalle ="
  },
  {
   "off": "0x9940c",
   "cod": "utf16",
   "texto": "DELETE FROM T_AjusteNegativo WHERE IdAjusteNegativo ="
  },
  {
   "off": "0x99560",
   "cod": "utf16",
   "texto": "SELECT MAX(NroAjusteNegativo) AS Ultimo FROM T_AjusteNegativo"
  },
  {
   "off": "0x99638",
   "cod": "utf16",
   "texto": "SELECT MAX(IdAjusteNegativo) AS Ultimo FROM T_AjusteNegativo"
  },
  {
   "off": "0x996b8",
   "cod": "utf16",
   "texto": "SELECT * FROM T_AjusteNegativo WHERE IdAjusteNegativo  ="
  },
  {
   "off": "0x9973c",
   "cod": "utf16",
   "texto": "SELECT * FROM T_AjusteNegativoDetalle WHERE IdAjusteNegativo  ="
  },
  {
   "off": "0x997f4",
   "cod": "utf16",
   "texto": "SELECT SUM(Cantidad * PrecioUnitario) AS Total FROM T_AjusteNegativoDetalle WHERE IdAjusteNegativo ="
  },
  {
   "off": "0x99924",
   "cod": "utf16",
   "texto": "SELECT SUM(Cantidad) AS Total FROM T_AjusteNegativoDetalle WHERE IdAjusteNegativo ="
  },
  {
   "off": "0x99b04",
   "cod": "utf16",
   "texto": "SELECT IdPrestamo From T_PrestamoDetalle WHERE  IdPrestamo ="
  },
  {
   "off": "0x99c00",
   "cod": "utf16",
   "texto": "SELECT Fecha, MontoAbonar, CantidadCuotas, IntervaloDias From T_Prestamo WHERE  IdPrestamo ="
  },
  {
   "off": "0x99e20",
   "cod": "utf16",
   "texto": "DELETE FROM T_Prestamo WHERE IdPrestamo ="
  },
  {
   "off": "0x99f08",
   "cod": "utf16",
   "texto": "SELECT MAX(NroPrestamo) AS Ultimo FROM T_Prestamo"
  },
  {
   "off": "0x99fac",
   "cod": "utf16",
   "texto": "SELECT MAX(IdPrestamo) AS Ultimo FROM T_Prestamo"
  },
  {
   "off": "0x9a044",
   "cod": "utf16",
   "texto": "SELECT * FROM T_Prestamo WHERE IdPrestamo  ="
  },
  {
   "off": "0x9a0a4",
   "cod": "utf16",
   "texto": "SELECT * FROM T_PrestamoDetalle WHERE IdPrestamo  ="
  },
  {
   "off": "0x9a140",
   "cod": "utf16",
   "texto": "SELECT TipoEstado FROM T_Prestamo WHERE IdPrestamo ="
  },
  {
   "off": "0x9a1b0",
   "cod": "utf16",
   "texto": "SELECT SUM(MontoPagado) AS Total FROM T_PrestamoDetalle WHERE IdPrestamo ="
  },
  {
   "off": "0x9a27c",
   "cod": "utf16",
   "texto": "SELECT * FROM T_FacturaCliente WHERE IdFacturaCliente ="
  },
  {
   "off": "0x9a360",
   "cod": "utf16",
   "texto": "SELECT MAX(IdPlantillaTexto) AS Ultimo FROM M_PlantillaTexto"
  },
  {
   "off": "0x9a3e0",
   "cod": "utf16",
   "texto": "SELECT * FROM M_PlantillaTexto"
  },
  {
   "off": "0x9a460",
   "cod": "utf16",
   "texto": "DELETE FROM M_PlantillaTexto WHERE IdPlantillaTexto ="
  },
  {
   "off": "0x9a4d0",
   "cod": "utf16",
   "texto": "SELECT * FROM M_PlantillaTexto WHERE IdPlantillaTexto ="
  },
  {
   "off": "0x9a598",
   "cod": "utf16",
   "texto": "SELECT * FROM M_ProveedorEgreso"
  },
  {
   "off": "0x9a5dc",
   "cod": "utf16",
   "texto": "SELECT * FROM M_TipoEgreso"
  },
  {
   "off": "0x9a6b0",
   "cod": "utf16",
   "texto": "SELECT * FROM V_OtroEgreso WHERE Fecha >= CAST('"
  },
  {
   "off": "0x9a820",
   "cod": "utf16",
   "texto": "SELECT * FROM V_OtroEgreso WHERE"
  },
  {
   "off": "0x9a868",
   "cod": "utf16",
   "texto": "SELECT SUM(TotalGral) AS Total FROM V_OtroEgreso WHERE"
  },
  {
   "off": "0x9adcc",
   "cod": "utf16",
   "texto": "SELECT MAX(NroArqueo) AS Ultimo FROM T_Arqueo"
  },
  {
   "off": "0x9b178",
   "cod": "utf16",
   "texto": "DELETE FROM T_FacturaCliente WHERE IdFacturaCliente NOT IN (SELECT IdFacturaCliente FROM T_FacturaClienteDetalle)"
  },
  {
   "off": "0x9b62c",
   "cod": "utf16",
   "texto": "FROM dbo.T_Arqueo INNER JOIN dbo.V_FacturaCliente ON dbo.T_Arqueo.IdArqueo = dbo.V_FacturaCliente.IdArqueo LEFT OUTER JOIN"
  },
  {
   "off": "0x9ba80",
   "cod": "utf16",
   "texto": "SELECT * FROM V_Arqueo WHERE IdUsuarioArqueo ="
  },
  {
   "off": "0x9bcfc",
   "cod": "utf16",
   "texto": "FROM dbo.T_Arqueo INNER JOIN dbo.V_ArqueoTotalGral ON dbo.T_Arqueo.IdArqueo = dbo.V_ArqueoTotalGral.IdArqueo LEFT OUTER JOIN"
  },
  {
   "off": "0x9be90",
   "cod": "utf16",
   "texto": "SELECT * FROM V_Arqueo ORDER BY IdArqueo DESC"
  },
  {
   "off": "0x9bef0",
   "cod": "utf16",
   "texto": "SELECT * FROM T_Arqueo WHERE IdArqueo ="
  },
  {
   "off": "0x9bf5c",
   "cod": "utf16",
   "texto": "SELECT * FROM dbo.fn_ArqueoIE("
  },
  {
   "off": "0x9bfe0",
   "cod": "utf16",
   "texto": "SELECT SUM(TotalGral) AS Total FROM V_ArqueoIE WHERE TipoArqueo = 'E' AND IdArqueo ="
  },
  {
   "off": "0x9c0c8",
   "cod": "utf16",
   "texto": "SELECT SUM(TotalFactura) AS Total FROM V_ArqueoIE WHERE TipoFactura = 'R' AND IdArqueo ="
  },
  {
   "off": "0x9c180",
   "cod": "utf16",
   "texto": "SELECT SUM(TotalGral) AS Total FROM V_ArqueoIE WHERE TipoArqueo = 'I' AND TipoFactura = 'C' AND IdArqueo ="
  },
  {
   "off": "0x9c2bc",
   "cod": "utf16",
   "texto": "SELECT SUM(TotalGral) AS Total FROM V_ArqueoIE WHERE IdArqueo ="
  },
  {
   "off": "0x9c344",
   "cod": "utf16",
   "texto": "SELECT COUNT(TotalGral) AS Total FROM V_ArqueoIE WHERE IdArqueo ="
  },
  {
   "off": "0x9c3d0",
   "cod": "utf16",
   "texto": "SELECT fc.IdFacturaCliente, fc.NroFacturaCliente, fc.TipoFactura, fc.Fecha, fc.TipoEstado, fc.IdCliente,"
  },
  {
   "off": "0x9d7a8",
   "cod": "utf16",
   "texto": "FROM dbo.T_FacturaCliente fc"
  },
  {
   "off": "0x9d808",
   "cod": "utf16",
   "texto": "INNER JOIN dbo.M_Cliente cli ON cli.IdCliente = fc.IdCliente"
  },
  {
   "off": "0x9d888",
   "cod": "utf16",
   "texto": "LEFT JOIN dbo.M_Vendedor ven ON ven.IdVendedor = fc.IdVendedor"
  },
  {
   "off": "0x9d90c",
   "cod": "utf16",
   "texto": "SELECT oe.IdOtroEgreso, oe.NroComprobante, oe.Fecha, pe.IdProveedorEgreso, pe.Descripcion AS Proveedor, pe.RUC,"
  },
  {
   "off": "0x9db7c",
   "cod": "utf16",
   "texto": "UPDATE STATISTICS dbo.M_Vendedor WITH FULLSCAN"
  },
  {
   "off": "0x9dd68",
   "cod": "utf16",
   "texto": "UPDATE STATISTICS dbo.T_OtroEgreso WITH FULLSCAN"
  },
  {
   "off": "0x9de90",
   "cod": "utf16",
   "texto": "INNER JOIN dbo.M_ProveedorEgreso pe ON pe.IdProveedorEgreso = oe.IdProveedorEgreso"
  },
  {
   "off": "0x9df3c",
   "cod": "utf16",
   "texto": "UPDATE STATISTICS dbo.T_FacturaClienteDetalle WITH FULLSCAN"
  },
  {
   "off": "0x9dfb8",
   "cod": "utf16",
   "texto": "LEFT JOIN dbo.M_TipoEgreso te ON te.IdTipoEgreso = oe.IdTipoEgreso"
  },
  {
   "off": "0x9e044",
   "cod": "utf16",
   "texto": "LEFT JOIN dbo.M_TipoGrupoEgreso tg ON tg.IdTipoGrupoEgreso = te.IdTipoGrupoEgreso"
  },
  {
   "off": "0x9e130",
   "cod": "utf16",
   "texto": "UPDATE STATISTICS dbo.T_FacturaCliente WITH FULLSCAN"
  },
  {
   "off": "0x9e1a0",
   "cod": "utf16",
   "texto": "SELECT 'E' AS TipoArqueo, oe.IdArqueo, oe.IdOtroEgreso AS IdFacturaCliente, oe.NroComprobante, oe.Fecha, oe.Proveedor, oe.RUC,"
  },
  {
   "off": "0x9e2a4",
   "cod": "utf16",
   "texto": "SELECT 'I' AS TipoArqueo, fc.IdArqueo, fc.IdFacturaCliente, fc.NroFacturaCliente, fc.Fecha, fc.Descripcion, fc.RUC,"
  },
  {
   "off": "0x9e704",
   "cod": "utf16",
   "texto": "FROM dbo.V_FacturaCliente fc"
  },
  {
   "off": "0x9e7fc",
   "cod": "utf16",
   "texto": "FROM dbo.V_OtroEgreso oe WHERE oe.IdArqueo = @IdArqueo"
  },
  {
   "off": "0x9e870",
   "cod": "utf16",
   "texto": "FROM dbo.V_FacturaCliente fc WHERE fc.IdArqueo = @IdArqueo )"
  },
  {
   "off": "0x9e8f0",
   "cod": "utf16",
   "texto": "UPDATE STATISTICS dbo.M_Cliente WITH FULLSCAN"
  },
  {
   "off": "0x9e950",
   "cod": "utf16",
   "texto": "UPDATE STATISTICS dbo.M_ProveedorEgreso WITH FULLSCAN"
  },
  {
   "off": "0x9e9c0",
   "cod": "utf16",
   "texto": "UPDATE STATISTICS dbo.M_TipoEgreso WITH FULLSCAN"
  },
  {
   "off": "0x9ea28",
   "cod": "utf16",
   "texto": "UPDATE STATISTICS dbo.M_TipoGrupoEgreso WITH FULLSCAN"
  },
  {
   "off": "0x9eef8",
   "cod": "utf16",
   "texto": "SELECT * FROM T_OrdenPago WHERE IdFacturaProveedor NOT IN (SELECT IdFacturaProveedor FROM T_FacturaProveedor WHERE TipoEstado <> 'A') AND T_OrdenPago.TipoEstado <> 'A'"
  },
  {
   "off": "0x9f240",
   "cod": "utf16",
   "texto": "SELECT TipoEstado FROM T_OrdenPago WHERE IdOrdenPago ="
  },
  {
   "off": "0x9f5ac",
   "cod": "utf16",
   "texto": "SELECT TipoEstado, IdFacturaProveedor From T_OrdenPago WHERE  IdOrdenPago ="
  },
  {
   "off": "0x9f64c",
   "cod": "utf16",
   "texto": "WHERE IdOrdenPagoDetalle ="
  },
  {
   "off": "0x9f86c",
   "cod": "utf16",
   "texto": "SELECT IdOrdenPago From T_OrdenPagoDetalle WHERE  IdOrdenPago ="
  },
  {
   "off": "0x9f974",
   "cod": "utf16",
   "texto": "SELECT Fecha, MontoAbonar, CantidadCuotas, IntervaloDias From T_OrdenPago WHERE  IdOrdenPago ="
  },
  {
   "off": "0x9fa5c",
   "cod": "utf16",
   "texto": "DELETE FROM T_OrdenPago WHERE IdOrdenPago ="
  },
  {
   "off": "0x9fb38",
   "cod": "utf16",
   "texto": "SELECT MAX(NroOrdenPago) AS Ultimo FROM T_OrdenPago"
  },
  {
   "off": "0x9fbd0",
   "cod": "utf16",
   "texto": "SELECT * FROM V_FacturaProveedor WHERE IdProveedor ="
  },
  {
   "off": "0x9fc44",
   "cod": "utf16",
   "texto": "SELECT * FROM T_OrdenPago WHERE IdOrdenPago  ="
  },
  {
   "off": "0x9fca8",
   "cod": "utf16",
   "texto": "SELECT * FROM T_FacturaProveedorDetalle WHERE IdFacturaProveedor  ="
  },
  {
   "off": "0x9fd38",
   "cod": "utf16",
   "texto": "SELECT SUM(Cantidad) AS Total FROM T_FacturaProveedorDetalle WHERE IdFacturaProveedor ="
  },
  {
   "off": "0x9fe28",
   "cod": "utf16",
   "texto": "SELECT SUM(Cantidad * PrecioUnitario) AS Total FROM T_FacturaProveedorDetalle WHERE IdFacturaProveedor ="
  },
  {
   "off": "0x9ff00",
   "cod": "utf16",
   "texto": "SELECT TipoEstado FROM T_ResumenCobranza WHERE IdResumenCobranza ="
  },
  {
   "off": "0xa0190",
   "cod": "utf16",
   "texto": "WHERE IdResumenCobranzaDetalle ="
  },
  {
   "off": "0xa01ec",
   "cod": "utf16",
   "texto": "SELECT IdPagoCliente, NroRecibo FROM T_PagoCliente"
  },
  {
   "off": "0xa0860",
   "cod": "utf16",
   "texto": "DELETE FROM T_ResumenCobranza WHERE IdResumenCobranza ="
  },
  {
   "off": "0xa08d4",
   "cod": "utf16",
   "texto": "SELECT * FROM T_ResumenCobranza WHERE IdResumenCobranza  ="
  },
  {
   "off": "0xa0980",
   "cod": "utf16",
   "texto": "SELECT * FROM V_ResumenCobranzaDetalle WHERE IdResumenCobranza  ="
  },
  {
   "off": "0xa0a0c",
   "cod": "utf16",
   "texto": "ORDER BY IdResumenCobranzaDetalle DESC"
  },
  {
   "off": "0xa0a60",
   "cod": "utf16",
   "texto": "SELECT TotalGral FROM V_ResumenCobranzaDetalle WHERE IdResumenCobranza ="
  },
  {
   "off": "0xa0b6c",
   "cod": "utf16",
   "texto": "SELECT COUNT(IdResumenCobranza) AS Total FROM T_ResumenCobranzaDetalle WHERE IdResumenCobranza ="
  },
  {
   "off": "0xa0c34",
   "cod": "utf16",
   "texto": "SELECT TipoEstado FROM T_ResumenFactura WHERE IdResumenFactura ="
  },
  {
   "off": "0xa0ed4",
   "cod": "utf16",
   "texto": "WHERE IdResumenFacturaDetalle ="
  },
  {
   "off": "0xa1050",
   "cod": "utf16",
   "texto": "DELETE FROM T_ResumenFactura WHERE IdResumenFactura ="
  },
  {
   "off": "0xa111c",
   "cod": "utf16",
   "texto": "SELECT * FROM T_ResumenFactura WHERE IdResumenFactura  ="
  },
  {
   "off": "0xa1194",
   "cod": "utf16",
   "texto": "SELECT * FROM V_ResumenFacturaDetalle WHERE IdResumenFactura  ="
  },
  {
   "off": "0xa121c",
   "cod": "utf16",
   "texto": "ORDER BY IdResumenFacturaDetalle DESC"
  },
  {
   "off": "0xa1270",
   "cod": "utf16",
   "texto": "SELECT TotalGral FROM V_ResumenFacturaDetalle WHERE IdResumenFactura ="
  },
  {
   "off": "0xa1304",
   "cod": "utf16",
   "texto": "SELECT COUNT(IdResumenFactura) AS Total FROM T_ResumenFacturaDetalle WHERE IdResumenFactura ="
  },
  {
   "off": "0xa1480",
   "cod": "utf16",
   "texto": "SELECT * FROM V_CiudadProducto"
  },
  {
   "off": "0xa1590",
   "cod": "utf16",
   "texto": "SELECT * FROM M_Ciudad"
  },
  {
   "off": "0xa16c8",
   "cod": "utf16",
   "texto": "DELETE FROM T_Viaje WHERE IdViaje ="
  },
  {
   "off": "0xa1750",
   "cod": "utf16",
   "texto": "SELECT * FROM V_CiudadProducto WHERE IdCiudad ="
  },
  {
   "off": "0xa17f8",
   "cod": "utf16",
   "texto": "SELECT Descripcion FROM M_Ciudad WHERE IdCiudad = 0"
  },
  {
   "off": "0xa18a0",
   "cod": "utf16",
   "texto": "SELECT MAX(NroViaje) AS Ultimo FROM T_Viaje"
  },
  {
   "off": "0xa191c",
   "cod": "utf16",
   "texto": "SELECT * FROM M_Itinerario"
  },
  {
   "off": "0xa19a8",
   "cod": "utf16",
   "texto": "SELECT MAX(IdViaje) AS Ultimo FROM T_Viaje"
  },
  {
   "off": "0xa1a68",
   "cod": "utf16",
   "texto": "SELECT * FROM T_Viaje WHERE IdViaje  ="
  },
  {
   "off": "0xa1abc",
   "cod": "utf16",
   "texto": "SELECT * FROM V_ViajeDetalle WHERE IdViaje  ="
  },
  {
   "off": "0xa1b9c",
   "cod": "utf16",
   "texto": "SELECT COUNT(IdViajeDetalle) AS Total FROM T_ViajeDetalle WHERE IdViaje ="
  },
  {
   "off": "0xa1cf4",
   "cod": "utf16",
   "texto": "SELECT TipoEstado FROM M_Producto WHERE IdProducto ="
  },
  {
   "off": "0xa1e3c",
   "cod": "utf16",
   "texto": "SELECT * FROM M_TipoGastoProducto"
  },
  {
   "off": "0xa1f18",
   "cod": "utf16",
   "texto": "SELECT TipoEstado, IdFacturaCliente From M_Producto WHERE  IdProducto ="
  },
  {
   "off": "0xa20ac",
   "cod": "utf16",
   "texto": "SELECT * FROM M_Producto WHERE IdProducto  ="
  },
  {
   "off": "0xa210c",
   "cod": "utf16",
   "texto": "SELECT * FROM M_ProductoDetalle WHERE IdProducto  ="
  },
  {
   "off": "0xa217c",
   "cod": "utf16",
   "texto": "ORDER BY IdProductoDetalle DESC"
  },
  {
   "off": "0xa21fc",
   "cod": "utf16",
   "texto": "SELECT SUM(Cantidad) AS Total FROM M_ProductoDetalle WHERE IdProducto ="
  },
  {
   "off": "0xa2294",
   "cod": "utf16",
   "texto": "SELECT SUM(Cantidad * PrecioUnitario) AS Total FROM M_ProductoDetalle WHERE IdProducto ="
  },
  {
   "off": "0xa23dc",
   "cod": "utf16",
   "texto": "SELECT * FROM T_LibroBanco WHERE Fecha >= CAST('"
  },
  {
   "off": "0xa246c",
   "cod": "utf16",
   "texto": "SELECT * FROM M_CuentaBancaria"
  },
  {
   "off": "0xa24d8",
   "cod": "utf16",
   "texto": "SELECT * FROM T_LibroBanco WHERE Fecha > CAST('"
  },
  {
   "off": "0xa2604",
   "cod": "utf16",
   "texto": "SELECT Columna, 'Etiqueta' = CASE WHEN Alias IS NULL OR Alias ='' THEN Columna ELSE Alias End FROM dbo.S_Diccionario WHERE tabla = 'T_LibroBanco' AND Tipo <> 'I' ORDER BY Etiqueta"
  },
  {
   "off": "0xa27b4",
   "cod": "utf16",
   "texto": "SELECT Columna, 'Etiqueta' = CASE WHEN Alias IS NULL OR Alias ='' THEN Columna ELSE Alias End FROM dbo.S_Diccionario WHERE tabla = 'T_LibroBanco' AND Tipo <> 'I'  ORDER BY Etiqueta"
  },
  {
   "off": "0xa29a0",
   "cod": "utf16",
   "texto": "SELECT SUM(TotalRetiro) AS Total FROM T_LibroBanco WHERE IdCuentaBancaria ="
  },
  {
   "off": "0xa2a40",
   "cod": "utf16",
   "texto": "SELECT SUM(TotalDeposito) AS Total FROM T_LibroBanco WHERE IdCuentaBancaria ="
  },
  {
   "off": "0xa2c6c",
   "cod": "utf16",
   "texto": "SELECT * FROM V_VehiHist WHERE IdVehiculo ="
  },
  {
   "off": "0xa2ccc",
   "cod": "utf16",
   "texto": "SELECT SUM(Cantidad) AS Total FROM V_VehiHist  WHERE IdVehiculo ="
  },
  {
   "off": "0xa2d68",
   "cod": "utf16",
   "texto": "SELECT SUM(Cantidad * PrecioUnitario) AS Total FROM V_VehiHist  WHERE IdVehiculo ="
  },
  {
   "off": "0xa2e80",
   "cod": "utf16",
   "texto": "SELECT * FROM T_FacturaClienteDetalleCompuesto WHERE IdFacturaClienteDetalle ="
  },
  {
   "off": "0xa3130",
   "cod": "utf16",
   "texto": "SELECT SUM(Cantidad * PrecioUnitario) AS Total FROM T_FacturaClienteDetalleCompuesto WHERE IdFacturaClienteDetalle ="
  },
  {
   "off": "0xa35b0",
   "cod": "utf16",
   "texto": "SELECT IdDeposito, IdProducto, CantidadInventario FROM T_InventarioDetalle WHERE TipoActualizar = 'S' AND IdInventario ="
  },
  {
   "off": "0xa36d4",
   "cod": "utf16",
   "texto": "SELECT IdProducto, CantidadInventario, PrecioVenta, PrecioVentaMinimo FROM T_InventarioDetalle WHERE TipoActualizar = 'S' AND IdInventario ="
  },
  {
   "off": "0xa3950",
   "cod": "utf16",
   "texto": "WHERE IdInventarioDetalle ="
  },
  {
   "off": "0xa3a94",
   "cod": "utf16",
   "texto": "DELETE FROM T_Inventario WHERE IdInventario ="
  },
  {
   "off": "0xa3b3c",
   "cod": "utf16",
   "texto": "SELECT * FROM V_DepositoProducto WHERE IdDeposito ="
  },
  {
   "off": "0xa3c7c",
   "cod": "utf16",
   "texto": "SELECT IdProducto, CantidadSistema FROM V_InventarioDetalle WHERE IdProveedor = 1552 AND IdInventario ="
  },
  {
   "off": "0xa3e68",
   "cod": "utf16",
   "texto": "SELECT IdProducto, Cantidad FROM V_Ventas18082025"
  },
  {
   "off": "0xa3f48",
   "cod": "utf16",
   "texto": "SELECT IdProducto, Cantidad FROM V_Compras18082025"
  },
  {
   "off": "0xa4048",
   "cod": "utf16",
   "texto": "SELECT * FROM V_InventarioDetalle WHERE IdInventario  ="
  },
  {
   "off": "0xa417c",
   "cod": "utf16",
   "texto": "SELECT MAX(NroInventario) AS Ultimo FROM T_Inventario"
  },
  {
   "off": "0xa4224",
   "cod": "utf16",
   "texto": "SELECT IdProducto, CantidadActual, PrecioVenta, PrecioVentaMinimo, PrecioCompra FROM V_DepositoProducto WHERE IdDeposito="
  },
  {
   "off": "0xa431c",
   "cod": "utf16",
   "texto": "SELECT SUM(CantidadInventario) AS Total FROM T_InventarioDetalle WHERE IdInventario ="
  },
  {
   "off": "0xa4410",
   "cod": "utf16",
   "texto": "SELECT IdProducto, CantidadActual, PrecioVenta, PrecioVentaMinimo, PrecioCompra FROM M_Producto WHERE TipoEstado='A' OR TipoEstado='S'"
  },
  {
   "off": "0xa4524",
   "cod": "utf16",
   "texto": "SELECT * FROM T_Inventario WHERE IdInventario  ="
  },
  {
   "off": "0xa45f8",
   "cod": "utf16",
   "texto": "SELECT SUM(CantidadInventario * PrecioCompra) AS Total FROM T_InventarioDetalle WHERE IdInventario ="
  },
  {
   "off": "0xa4d24",
   "cod": "utf16",
   "texto": "SELECT * FROM V_Cocina WHERE IdTipoProducto = -2 ORDER BY IdPresupuestoDetalle DESC"
  },
  {
   "off": "0xa4dd0",
   "cod": "utf16",
   "texto": "SELECT SUM(Cantidad) AS Total FROM V_Cocina WHERE IdTipoProducto = -2 AND TipoEstado  = 'N'"
  },
  {
   "off": "0xa4efc",
   "cod": "utf16",
   "texto": "SELECT SUM(Cantidad * PrecioUnitario) AS Total FROM V_Cocina WHERE IdTipoProducto = -2 AND TipoEstado  = 'N'"
  },
  {
   "off": "0xa4fdc",
   "cod": "utf16",
   "texto": "SELECT * FROM V_Cocina WHERE IdTipoProducto = -2 AND TipoEstado  = 'N' ORDER BY IdPresupuestoDetalle DESC"
  },
  {
   "off": "0xa5528",
   "cod": "utf16",
   "texto": "WHERE IdTransferenciaDetalle ="
  },
  {
   "off": "0xa55ec",
   "cod": "utf16",
   "texto": "DELETE FROM T_Transferencia WHERE IdTransferencia ="
  },
  {
   "off": "0xa587c",
   "cod": "utf16",
   "texto": "SELECT MAX(NroTransferencia) AS Ultimo FROM T_Transferencia"
  },
  {
   "off": "0xa595c",
   "cod": "utf16",
   "texto": "SELECT dbo.T_TransferenciaDetalle.IdTransferenciaDetalle, dbo.T_TransferenciaDetalle.IdTransferencia, dbo.T_TransferenciaDetalle.IdProducto, dbo.M_Producto.CodigoBarra, dbo.M_Producto.Descripcion,"
  },
  {
   "off": "0xa5ea0",
   "cod": "utf16",
   "texto": "FROM     dbo.M_Deposito AS M_Deposito_1 INNER JOIN"
  },
  {
   "off": "0xa6104",
   "cod": "utf16",
   "texto": "SELECT MAX(IdTransferencia) AS Ultimo FROM T_Transferencia"
  },
  {
   "off": "0xa61ac",
   "cod": "utf16",
   "texto": "SELECT * FROM T_Transferencia WHERE IdTransferencia  ="
  },
  {
   "off": "0xa6220",
   "cod": "utf16",
   "texto": "SELECT * FROM V_TransferenciaDetalle WHERE IdTransferencia  ="
  },
  {
   "off": "0xa62ec",
   "cod": "utf16",
   "texto": "SELECT SUM(CantidadTransferir) AS Total FROM T_TransferenciaDetalle WHERE IdTransferencia ="
  },
  {
   "off": "0xa63ac",
   "cod": "utf16",
   "texto": "SELECT SUM(CantidadTransferir * PrecioUnitario) AS Total FROM T_TransferenciaDetalle WHERE IdTransferencia ="
  },
  {
   "off": "0xa6c44",
   "cod": "utf16",
   "texto": "SELECT TipoEstado FROM T_ReciboEquipo WHERE IdReciboEquipo ="
  },
  {
   "off": "0xa6ef4",
   "cod": "utf16",
   "texto": "SELECT TipoEstado, IdFacturaCliente From T_ReciboEquipo WHERE  IdReciboEquipo ="
  },
  {
   "off": "0xa6f9c",
   "cod": "utf16",
   "texto": "WHERE IdReciboEquipoDetalle ="
  },
  {
   "off": "0xa7070",
   "cod": "utf16",
   "texto": "SELECT IdReciboEquipo From T_ReciboEquipoDetalle WHERE  IdReciboEquipo ="
  },
  {
   "off": "0xa71fc",
   "cod": "utf16",
   "texto": "SELECT Fecha, MontoAbonar, CantidadCuotas, IntervaloDias From T_ReciboEquipo WHERE  IdReciboEquipo ="
  },
  {
   "off": "0xa72cc",
   "cod": "utf16",
   "texto": "DELETE FROM T_ReciboEquipo WHERE IdReciboEquipo ="
  },
  {
   "off": "0xa73b4",
   "cod": "utf16",
   "texto": "SELECT * FROM M_Tecnico"
  },
  {
   "off": "0xa73e8",
   "cod": "utf16",
   "texto": "SELECT * FROM M_Producto WHERE TipoEstado <> 'I' AND IdProducto > 0"
  },
  {
   "off": "0xa752c",
   "cod": "utf16",
   "texto": "SELECT MAX(NroReciboEquipo) AS Ultimo FROM T_ReciboEquipo"
  },
  {
   "off": "0xa76a4",
   "cod": "utf16",
   "texto": "SELECT * FROM T_ReciboEquipo WHERE IdReciboEquipo  ="
  },
  {
   "off": "0xa7714",
   "cod": "utf16",
   "texto": "SELECT * FROM T_ReciboEquipoDetalle WHERE IdReciboEquipo  ="
  },
  {
   "off": "0xa77a4",
   "cod": "utf16",
   "texto": "ORDER BY IdReciboEquipoDetalle"
  },
  {
   "off": "0xa77e8",
   "cod": "utf16",
   "texto": "SELECT SUM(Cantidad) AS Total FROM T_ReciboEquipoDetalle WHERE IdReciboEquipo ="
  },
  {
   "off": "0xa7890",
   "cod": "utf16",
   "texto": "SELECT SUM(Cantidad * PrecioUnitario) AS Total FROM T_ReciboEquipoDetalle WHERE IdReciboEquipo ="
  },
  {
   "off": "0xa79bc",
   "cod": "utf16",
   "texto": "SELECT * FROM T_OrdenCompra WHERE IdFacturaProveedor NOT IN (SELECT IdFacturaProveedor FROM T_FacturaProveedor WHERE TipoEstado <> 'A') AND T_OrdenCompra.TipoEstado <> 'A'"
  },
  {
   "off": "0xa7c24",
   "cod": "utf16",
   "texto": "SELECT TipoEstado FROM T_OrdenCompra WHERE IdOrdenCompra ="
  },
  {
   "off": "0xa7e64",
   "cod": "utf16",
   "texto": "SELECT TipoEstado, IdFacturaProveedor From T_OrdenCompra WHERE  IdOrdenCompra ="
  },
  {
   "off": "0xa7fb0",
   "cod": "utf16",
   "texto": "WHERE IdOrdenCompraDetalle ="
  },
  {
   "off": "0xa8048",
   "cod": "utf16",
   "texto": "SELECT IdOrdenCompra From T_OrdenCompraDetalle WHERE  IdOrdenCompra ="
  },
  {
   "off": "0xa81a0",
   "cod": "utf16",
   "texto": "SELECT Fecha, MontoAbonar, CantidadCuotas, IntervaloDias From T_OrdenCompra WHERE  IdOrdenCompra ="
  },
  {
   "off": "0xa826c",
   "cod": "utf16",
   "texto": "DELETE FROM T_OrdenCompra WHERE IdOrdenCompra ="
  },
  {
   "off": "0xa8384",
   "cod": "utf16",
   "texto": "SELECT MAX(NroOrdenCompra) AS Ultimo FROM T_OrdenCompra"
  },
  {
   "off": "0xa84d4",
   "cod": "utf16",
   "texto": "SELECT * FROM T_OrdenCompra WHERE IdOrdenCompra  ="
  },
  {
   "off": "0xa8540",
   "cod": "utf16",
   "texto": "SELECT * FROM T_OrdenCompraDetalle WHERE IdOrdenCompra  ="
  },
  {
   "off": "0xa85bc",
   "cod": "utf16",
   "texto": "SELECT SUM(Cantidad) AS Total FROM T_OrdenCompraDetalle WHERE IdOrdenCompra ="
  },
  {
   "off": "0xa86b8",
   "cod": "utf16",
   "texto": "SELECT SUM(Cantidad * PrecioUnitario) AS Total FROM T_OrdenCompraDetalle WHERE IdOrdenCompra ="
  },
  {
   "off": "0xa8994",
   "cod": "utf16",
   "texto": "SELECT * FROM V_Cocina WHERE IdTipoProducto = -2 AND TipoEstado = 'S' ORDER BY IdPresupuestoDetalle DESC"
  },
  {
   "off": "0xa8a68",
   "cod": "ascii",
   "texto": "Insert"
  },
  {
   "off": "0xa8a74",
   "cod": "utf16",
   "texto": "SELECT * FROM T_Presupuesto WHERE IdFacturaCliente NOT IN (SELECT IdFacturaCliente FROM T_FacturaCliente WHERE TipoEstado <> 'A') AND T_Presupuesto.TipoEstado <> 'A'"
  },
  {
   "off": "0xa8c68",
   "cod": "utf16",
   "texto": "SELECT * FROM V_PresupuestoDetalle WHERE IdPresupuesto ="
  },
  {
   "off": "0xa8ce0",
   "cod": "utf16",
   "texto": "SELECT TipoEstado FROM T_Presupuesto WHERE IdPresupuesto ="
  },
  {
   "off": "0xa8f7c",
   "cod": "utf16",
   "texto": "SELECT TipoEstado, IdFacturaCliente From T_Presupuesto WHERE  IdPresupuesto ="
  },
  {
   "off": "0xa94b0",
   "cod": "utf16",
   "texto": "SELECT IdTipoPrecio FROM M_Cliente WHERE IdCliente ="
  },
  {
   "off": "0xa9774",
   "cod": "utf16",
   "texto": "SELECT TipoPrecio FROM M_Cliente WHERE IdCliente ="
  },
  {
   "off": "0xa9a38",
   "cod": "utf16",
   "texto": "WHERE IdPresupuestoDetalle ="
  },
  {
   "off": "0xa9a78",
   "cod": "utf16",
   "texto": "WHERE IdPresupuestoDetalle ="
  },
  {
   "off": "0xa9b34",
   "cod": "utf16",
   "texto": "SELECT IdPresupuesto From T_PresupuestoDetalle WHERE  IdPresupuesto ="
  },
  {
   "off": "0xa9c4c",
   "cod": "utf16",
   "texto": "SELECT Fecha, MontoAbonar, CantidadCuotas, IntervaloDias From T_Presupuesto WHERE  IdPresupuesto ="
  },
  {
   "off": "0xa9d24",
   "cod": "utf16",
   "texto": "DELETE FROM T_Presupuesto WHERE IdPresupuesto ="
  },
  {
   "off": "0xa9f04",
   "cod": "utf16",
   "texto": "SELECT  dbo.T_PresupuestoDetalle.IdPresupuestoDetalle, dbo.T_PresupuestoDetalle.IdPresupuesto, dbo.T_PresupuestoDetalle.Cantidad, dbo.M_Producto.Descripcion, dbo.M_Impuesto.Descripcion AS IVA,"
  },
  {
   "off": "0xaa414",
   "cod": "utf16",
   "texto": "FROM dbo.M_Producto INNER JOIN"
  },
  {
   "off": "0xaa6cc",
   "cod": "utf16",
   "texto": "SELECT * FROM V_Cocina WHERE IdTipoProducto = -2 AND TipoEstado  = 'S' ORDER BY IdPresupuestoDetalle DESC"
  },
  {
   "off": "0xaa8b8",
   "cod": "utf16",
   "texto": "SELECT MAX(NroPresupuesto) AS Ultimo FROM T_Presupuesto"
  },
  {
   "off": "0xaa954",
   "cod": "utf16",
   "texto": "SELECT * FROM V_MesaDisponible"
  },
  {
   "off": "0xaaa44",
   "cod": "utf16",
   "texto": "SELECT * FROM M_Vehiculo WHERE IdCliente ="
  },
  {
   "off": "0xaaaec",
   "cod": "utf16",
   "texto": "SELECT * FROM T_Presupuesto WHERE IdPresupuesto  ="
  },
  {
   "off": "0xaab58",
   "cod": "utf16",
   "texto": "SELECT * FROM V_PresupuestoDetalle WHERE IdPresupuesto  ="
  },
  {
   "off": "0xaabd4",
   "cod": "utf16",
   "texto": "ORDER BY Descripcion, IdPresupuestoDetalle"
  },
  {
   "off": "0xaac30",
   "cod": "utf16",
   "texto": "ORDER BY IdPresupuestoDetalle"
  },
  {
   "off": "0xaac88",
   "cod": "utf16",
   "texto": "SELECT SUM(Cantidad) AS Total FROM T_PresupuestoDetalle WHERE IdPresupuesto ="
  },
  {
   "off": "0xaad2c",
   "cod": "utf16",
   "texto": "SELECT SUM(Cantidad * PrecioUnitario) AS Total FROM T_PresupuestoDetalle WHERE IdPresupuesto ="
  },
  {
   "off": "0xaae78",
   "cod": "utf16",
   "texto": "SELECT SUM(Cantidad * PrecioCompra) AS Total FROM T_PresupuestoDetalle WHERE IdPresupuesto ="
  },
  {
   "off": "0xab3ec",
   "cod": "utf16",
   "texto": "Update"
  },
  {
   "off": "0xab7b4",
   "cod": "utf16",
   "texto": "SELECT * FROM M_Producto WHERE TipoEstado <> 'I' AND IdTipoProducto = -9"
  },
  {
   "off": "0xab994",
   "cod": "utf16",
   "texto": "SELECT * FROM M_ProductoCombo WHERE IdProductoCombo ="
  },
  {
   "off": "0xabaa8",
   "cod": "utf16",
   "texto": "SELECT * FROM V_ProductoCombo WHERE IdProducto ="
  },
  {
   "off": "0xabb68",
   "cod": "utf16",
   "texto": "SELECT SUM(TotalCosto) AS Total FROM V_ProductoCombo WHERE IdProducto ="
  },
  {
   "off": "0xac2b4",
   "cod": "utf16",
   "texto": "SELECT * FROM V_FacturaClienteCheque WHERE Fecha > CAST('"
  },
  {
   "off": "0xac3e0",
   "cod": "utf16",
   "texto": "SELECT * FROM V_Cheque WHERE Fecha >= CAST('"
  },
  {
   "off": "0xac440",
   "cod": "utf16",
   "texto": "SELECT * FROM V_Cheque WHERE Fecha > CAST('"
  },
  {
   "off": "0xac59c",
   "cod": "utf16",
   "texto": "SELECT Columna, 'Etiqueta' = CASE WHEN Alias IS NULL OR Alias ='' THEN Columna ELSE Alias End FROM dbo.S_Diccionario WHERE tabla = 'V_Cheque' AND Tipo <> 'I' ORDER BY Etiqueta"
  },
  {
   "off": "0xac788",
   "cod": "utf16",
   "texto": "SELECT Columna, 'Etiqueta' = CASE WHEN Alias IS NULL OR Alias ='' THEN Columna ELSE Alias End FROM dbo.S_Diccionario WHERE tabla = 'V_Cheque' AND Tipo <> 'I'  ORDER BY Etiqueta"
  },
  {
   "off": "0xaca70",
   "cod": "utf16",
   "texto": "DELETE FROM T_PagoClienteTipoPago WHERE IdPagoClienteTipoPago ="
  },
  {
   "off": "0xacc44",
   "cod": "utf16",
   "texto": "SELECT * FROM V_PagoClienteTipoPago"
  },
  {
   "off": "0xacc90",
   "cod": "utf16",
   "texto": "SELECT * FROM T_PagoClienteTipoPago WHERE IdPagoCliente  ="
  },
  {
   "off": "0xacd0c",
   "cod": "utf16",
   "texto": "SELECT SUM(Importe + InteresMoratorio + InteresPunitorio) FROM T_PagoClienteFactura WHERE IdPagoCliente ="
  },
  {
   "off": "0xacde8",
   "cod": "utf16",
   "texto": "SELECT IdFacturaClienteCuota FROM T_PagoClienteFactura WHERE IdPagoCliente ="
  },
  {
   "off": "0xacefc",
   "cod": "utf16",
   "texto": "SELECT IdFacturaCliente, NroFacturaCliente, NroCuota, Importe, TipoEstado FROM V_FacturaClienteCuota WHERE IdPagoCliente ="
  },
  {
   "off": "0xad0cc",
   "cod": "utf16",
   "texto": "SELECT SUM(MontoCheque) AS ME FROM T_PagoClienteTipoPago WHERE IdPagoCliente  ="
  },
  {
   "off": "0xad174",
   "cod": "utf16",
   "texto": "SELECT SUM(Monto) FROM T_PagoClienteTipoPago WHERE IdPagoCliente ="
  },
  {
   "off": "0xad480",
   "cod": "utf16",
   "texto": "SELECT IdProducto, PrecioVenta, IdImpuesto, Descripcion, PrecioCompra, IdTipoProducto FROM M_Producto WHERE CodigoBarra = '"
  },
  {
   "off": "0xad64c",
   "cod": "utf16",
   "texto": "SELECT IdProducto, PrecioVenta, IdImpuesto, Descripcion, PrecioCompra, IdTipoProducto FROM M_Producto WHERE CodigoBarra LIKE '%"
  },
  {
   "off": "0xad764",
   "cod": "utf16",
   "texto": "SELECT IdFacturaClienteDetalle, Cantidad FROM T_FacturaClienteDetalle WHERE IdFacturaCliente ="
  },
  {
   "off": "0xad828",
   "cod": "utf16",
   "texto": "SELECT IdProducto, PrecioVenta, PrecioVentaMinimo, IdImpuesto, Descripcion, PrecioCompra FROM M_Producto WHERE CodigoBarra = '"
  },
  {
   "off": "0xada80",
   "cod": "utf16",
   "texto": "SELECT IdProducto, PrecioCompra, IdImpuesto FROM M_Producto WHERE CodigoBarra = '"
  },
  {
   "off": "0xadbe0",
   "cod": "utf16",
   "texto": "SELECT IdFacturaProveedorDetalle, Cantidad FROM T_FacturaProveedorDetalle WHERE IdFacturaProveedor ="
  },
  {
   "off": "0xadcb0",
   "cod": "utf16",
   "texto": "WHERE IdFacturaProveedorDetalle ="
  },
  {
   "off": "0xaddc0",
   "cod": "utf16",
   "texto": "SELECT CantidadActual, PrecioCompra FROM V_DepositoProductoCantidadTotal WHERE IdProducto ="
  },
  {
   "off": "0xade80",
   "cod": "utf16",
   "texto": "SELECT CantidadActual, PrecioCompra FROM M_Producto WHERE IdProducto ="
  },
  {
   "off": "0xae7dc",
   "cod": "utf16",
   "texto": "UPDATE [PUNTOV].[dbo].[M_Cliente] SET [RUC] = '0' WHERE Len(RUC) < 4 OR RUC = '44444401-7'"
  },
  {
   "off": "0xaecc0",
   "cod": "utf16",
   "texto": "INSERT INTO M_Producto (IdProducto, Descripcion,  PrecioVenta, PrecioCompra, IdUsuario, FechaReg) VALUES ( '"
  },
  {
   "off": "0xaee9c",
   "cod": "utf16",
   "texto": "SELECT SUM(Cantidad * PrecioUnitario) AS Total FROM T_FacturaClienteDetalle WHERE IdFacturaCliente ="
  },
  {
   "off": "0xaf064",
   "cod": "utf16",
   "texto": "SELECT NroFacturaCliente, TipoEstado, Fecha, LecturaFinal, IdTipoCliente, FechaNoti From V_FacturaClienteConsumo Where IdCliente ="
  },
  {
   "off": "0xaf824",
   "cod": "utf16",
   "texto": "SELECT * FROM M_CondicionVenta WHERE TipoFactura = 'R'"
  },
  {
   "off": "0xafd80",
   "cod": "utf16",
   "texto": "SELECT IdProducto, Cantidad FROM T_FacturaClienteDetalle  WHERE IdFacturaCliente ="
  },
  {
   "off": "0xafe2c",
   "cod": "utf16",
   "texto": "SELECT IdFacturaClienteCuota FROM T_FacturaClienteCuota WHERE IdFacturaCliente ="
  },
  {
   "off": "0xb0104",
   "cod": "utf16",
   "texto": "SELECT * FROM T_Presupuesto WHERE IdFacturaCliente NOT IN (SELECT IdFacturaCliente FROM T_FacturaCliente WHERE TipoEstado <> 'A')"
  },
  {
   "off": "0xb02e8",
   "cod": "utf16",
   "texto": "SELECT * FROM T_Presupuesto WHERE IdPresupuesto ="
  },
  {
   "off": "0xb03ec",
   "cod": "utf16",
   "texto": "SELECT MIN(NroFacturaCliente) AS Ultimo FROM T_FacturaCliente"
  },
  {
   "off": "0xb04b8",
   "cod": "utf16",
   "texto": "SELECT * FROM T_PresupuestoDetalle  WHERE IdPresupuesto ="
  },
  {
   "off": "0xb055c",
   "cod": "utf16",
   "texto": "SELECT * FROM V_AjusteNegativo"
  },
  {
   "off": "0xb05fc",
   "cod": "utf16",
   "texto": "SELECT * FROM V_AjusteNegativoDetalle WHERE IdAjusteNegativo ="
  },
  {
   "off": "0xb069c",
   "cod": "utf16",
   "texto": "SELECT PrecioCompra, PrecioVenta FROM M_Producto WHERE IdProducto ="
  },
  {
   "off": "0xb08f0",
   "cod": "utf16",
   "texto": "INSERT INTO T_FacturaClienteDetalle (IdFacturaCliente, Cantidad, IdProducto, IdImpuesto, PrecioUnitario, PrecioVenta, PrecioCompra, IdUsuario) SELECT TOP ("
  },
  {
   "off": "0xb0c34",
   "cod": "utf16",
   "texto": "SELECT * FROM V_NotaRemision WHERE IdCliente ="
  },
  {
   "off": "0xb0cc0",
   "cod": "utf16",
   "texto": "SELECT IdProducto, Cantidad, IdImpuesto, PrecioUnitario, PrecioVenta, PrecioCompra FROM T_NotaRemisionDetalle  WHERE IdNotaRemision ="
  },
  {
   "off": "0xb0e10",
   "cod": "utf16",
   "texto": "SELECT T_FacturaClienteDetalle.TipoEntregado FROM M_Producto INNER JOIN T_FacturaClienteDetalle ON M_Producto.IdProducto = T_FacturaClienteDetalle.IdProducto WHERE M_Producto.IdTipoProducto = -10 AND T_FacturaClienteDetalle.IdFacturaClienteDetalle ="
  },
  {
   "off": "0xb1088",
   "cod": "utf16",
   "texto": "WHERE IdNotaRemisionDetalle ="
  },
  {
   "off": "0xb10cc",
   "cod": "utf16",
   "texto": "WHERE IdFacturaClienteDetalle ="
  },
  {
   "off": "0xb11e4",
   "cod": "utf16",
   "texto": "SELECT TipoFactura FROM T_FacturaCliente WHERE IdFacturaCliente ="
  },
  {
   "off": "0xb1654",
   "cod": "utf16",
   "texto": "SELECT IdProducto, Cantidad, IdImpuesto, PrecioUnitario FROM T_FacturaClienteDetalle  WHERE IdFacturaCliente ="
  },
  {
   "off": "0xb1780",
   "cod": "utf16",
   "texto": "SELECT IdFacturaCliente, NroFacturaCliente, TipoFactura, Fecha, TotalGral, Cliente, Vendedor From V_FacturaCliente WHERE NroFacturaCliente <> 0"
  },
  {
   "off": "0xb1964",
   "cod": "utf16",
   "texto": "SELECT IdFacturaCliente, NroFacturaCliente, TipoFactura, Fecha, TotalGral From V_FacturaCliente WHERE NroFacturaCliente <> 0"
  },
  {
   "off": "0xb1b44",
   "cod": "utf16",
   "texto": "SELECT IdFacturaCliente, NroFacturaCliente, Fecha, Item, TotalFact, Cliente From V_FacturaClienteItem WHERE NroFacturaCliente < 0 AND TotalFact > 0"
  },
  {
   "off": "0xb1c74",
   "cod": "utf16",
   "texto": "DELETE FROM T_FacturaCliente WHERE IdFacturaCliente ="
  },
  {
   "off": "0xb24bc",
   "cod": "utf16",
   "texto": "SELECT * FROM V_ClienteCumpleaño WHERE Mes LIKE '%"
  },
  {
   "off": "0xb2784",
   "cod": "utf16",
   "texto": "SELECT * FROM V_ProductoRapida WHERE IdDeposito ="
  },
  {
   "off": "0xb27f0",
   "cod": "utf16",
   "texto": "SELECT * FROM V_ProductoRapida"
  },
  {
   "off": "0xb2940",
   "cod": "utf16",
   "texto": "SELECT CodigoBalanzaConPrecio FROM S_Parametro"
  },
  {
   "off": "0xb2a08",
   "cod": "utf16",
   "texto": "SELECT CodigoBalanza, NumeInicCodiProd, CantCaraCodiProd, NumeInicPrecTota, CantCaraPrecTota FROM S_Parametro"
  },
  {
   "off": "0xb3aa4",
   "cod": "utf16",
   "texto": "SELECT * FROM M_ClienteMascota WHERE IdCliente ="
  },
  {
   "off": "0xb402c",
   "cod": "utf16",
   "texto": "SELECT * FROM V_Producto WHERE TipoEstado <> 'I'"
  },
  {
   "off": "0xb4094",
   "cod": "utf16",
   "texto": "SELECT * FROM M_Producto WHERE TipoEstado <> 'I' AND IdTipoProducto <> -9"
  },
  {
   "off": "0xb4774",
   "cod": "utf16",
   "texto": "SELECT * FROM M_Producto WHERE TipoEstado <> 'I'"
  },
  {
   "off": "0xb4cf4",
   "cod": "utf16",
   "texto": "SELECT * FROM T_FacturaCliente"
  },
  {
   "off": "0xb4d78",
   "cod": "utf16",
   "texto": "SELECT MIN(NroFacturaCliente) AS Ultimo FROM T_FacturaCliente WHERE (Fecha > CONVERT(DATETIME,"
  },
  {
   "off": "0xb4f7c",
   "cod": "utf16",
   "texto": "SELECT * FROM M_ClienteSucursal WHERE IdCliente ="
  },
  {
   "off": "0xb504c",
   "cod": "utf16",
   "texto": "SELECT Plantilla FROM M_PlantillaTexto"
  },
  {
   "off": "0xb50e4",
   "cod": "utf16",
   "texto": "ORDER BY IdFacturaCliente DESC"
  },
  {
   "off": "0xb5180",
   "cod": "utf16",
   "texto": "SELECT MAX(IdFacturaCliente) FROM T_FacturaCliente WHERE CotiPeso > 0"
  },
  {
   "off": "0xb5214",
   "cod": "utf16",
   "texto": "SELECT CotiPeso FROM T_FacturaCliente WHERE IdFacturaCliente ="
  },
  {
   "off": "0xb5298",
   "cod": "utf16",
   "texto": "SELECT * FROM M_Periodo"
  },
  {
   "off": "0xb52e4",
   "cod": "utf16",
   "texto": "SELECT * FROM V_FacturaCliente WHERE IdPeriodo ="
  },
  {
   "off": "0xb5548",
   "cod": "utf16",
   "texto": "SELECT TipoImpresion, NroFacturaCliente, IdCliente, TipoFactura FROM T_FacturaCliente WHERE IdFacturaCliente ="
  },
  {
   "off": "0xb5734",
   "cod": "utf16",
   "texto": "SELECT COUNT(IdFacturaCliente) AS Cant FROM T_FacturaClienteDetalle WHERE IdFacturaCliente ="
  },
  {
   "off": "0xb594c",
   "cod": "utf16",
   "texto": "SELECT NroFacturaCliente FROM T_FacturaCliente WHERE TipoSucursal = '"
  },
  {
   "off": "0xb5fd0",
   "cod": "utf16",
   "texto": "SELECT SUM(Cantidad * PrecioVentaI) AS Total FROM T_FacturaClienteDetalle WHERE IdFacturaCliente ="
  },
  {
   "off": "0xb61c4",
   "cod": "utf16",
   "texto": "SELECT * FROM T_FacturaCliente WHERE IdFacturaCliente  ="
  },
  {
   "off": "0xb6248",
   "cod": "utf16",
   "texto": "SELECT * FROM V_FacturaClienteDetalleP WHERE IdFacturaCliente  ="
  },
  {
   "off": "0xb6344",
   "cod": "utf16",
   "texto": "SELECT DISTINCT T_NotaRemision.NroNotaRemision AS NR FROM T_NotaRemision INNER JOIN T_NotaRemisionDetalle ON T_NotaRemision.IdNotaRemision = T_NotaRemisionDetalle.IdNotaRemision RIGHT OUTER JOIN T_FacturaClienteDetalle ON T_NotaRemisionDetalle.IdNotaRemisionDetalle = T_FacturaClienteDetalle.IdNotaRemisionDetalle WHERE T_FacturaClienteDetalle.IdFacturaCliente ="
  },
  {
   "off": "0xb6620",
   "cod": "utf16",
   "texto": "ORDER BY IdFacturaClienteDetalle DESC"
  },
  {
   "off": "0xb6674",
   "cod": "utf16",
   "texto": "ORDER BY IdFacturaClienteDetalle"
  },
  {
   "off": "0xb66bc",
   "cod": "utf16",
   "texto": "SELECT TipoEstado, IdCliente, NroFacturaCliente FROM T_FacturaCliente WHERE IdFacturaCliente ="
  },
  {
   "off": "0xb6780",
   "cod": "utf16",
   "texto": "SELECT CantidadCuota FROM T_FacturaCliente WHERE IdFacturaCliente ="
  },
  {
   "off": "0xb6810",
   "cod": "utf16",
   "texto": "SELECT SUM(Cantidad * (PrecioVenta - PrecioUnitario)) AS Total FROM T_FacturaClienteDetalle WHERE IdFacturaCliente ="
  },
  {
   "off": "0xb6900",
   "cod": "utf16",
   "texto": "SELECT SUM(Cantidad) AS Total FROM T_FacturaClienteDetalle WHERE IdFacturaCliente ="
  },
  {
   "off": "0xb6a48",
   "cod": "utf16",
   "texto": "SELECT IdProducto, Cantidad, IdNotaRemisionDetalle FROM T_FacturaClienteDetalle  WHERE IdFacturaCliente ="
  },
  {
   "off": "0xb6bbc",
   "cod": "utf16",
   "texto": "SELECT Fecha FROM T_FacturaCliente WHERE IdFacturaCliente ="
  },
  {
   "off": "0xb6cdc",
   "cod": "utf16",
   "texto": "SELECT IdFacturaCliente FROM T_FacturaClienteCuota WHERE IdFacturaCliente ="
  },
  {
   "off": "0xb6e1c",
   "cod": "utf16",
   "texto": "SELECT TipoImpresion, TipoEstado FROM T_FacturaCliente WHERE IdFacturaCliente ="
  },
  {
   "off": "0xb707c",
   "cod": "utf16",
   "texto": "SELECT * FROM V_FacturaClienteSaldo WHERE IdFacturaCliente ="
  },
  {
   "off": "0xb7180",
   "cod": "utf16",
   "texto": "SELECT IdPagoCliente FROM T_PagoClienteFactura WHERE IdFacturaCliente ="
  },
  {
   "off": "0xb7218",
   "cod": "utf16",
   "texto": "ORDER BY IdPagoCliente DESC"
  },
  {
   "off": "0xb7860",
   "cod": "utf16",
   "texto": "SELECT TipoCaja, NroFacturaCliente FROM T_FacturaCliente WHERE TipoCaja = '"
  },
  {
   "off": "0xb7ad8",
   "cod": "utf16",
   "texto": "WHERE IdFacturaCliente IN (SELECT IdFacturaCliente FROM T_FacturaCliente WHERE IdPeriodo ="
  },
  {
   "off": "0xb7cb4",
   "cod": "utf16",
   "texto": "SELECT SUM(TotalGral) AS TTTT FROM V_FacturaProveedor WHERE TipoEstado <> 'A' AND IdPeriodo ="
  },
  {
   "off": "0xb7e18",
   "cod": "utf16",
   "texto": "SELECT DISTINCT([IdCliente] ) as IdClie FROM M_Unidad"
  },
  {
   "off": "0xb7ea0",
   "cod": "utf16",
   "texto": "SELECT Descripcion, Area, Porcentaje FROM M_Unidad WHERE IdCliente ="
  },
  {
   "off": "0xb825c",
   "cod": "utf16",
   "texto": "SELECT SUM(Cantidad * PrecioUnitario) AS ToTT FROM T_FacturaClienteDetalle WHERE IdFacturaCliente ="
  },
  {
   "off": "0xb833c",
   "cod": "utf16",
   "texto": "SELECT SUM(Monto) AS ToTT2 FROM T_FacturaClienteTipoPago WHERE IdFacturaCliente ="
  },
  {
   "off": "0xb8728",
   "cod": "utf16",
   "texto": "SELECT * FROM V_FacturaCliente WHERE IdFacturaCliente ="
  },
  {
   "off": "0xb87f0",
   "cod": "utf16",
   "texto": "SELECT COUNT(IdFacturaCliente) FROM V_FacturaClienteDetalle WHERE IdFacturaCliente ="
  },
  {
   "off": "0xb893c",
   "cod": "utf16",
   "texto": "SELECT * FROM V_FacturaClienteDetalleP WHERE IdFacturaCliente ="
  },
  {
   "off": "0xb89d0",
   "cod": "utf16",
   "texto": "SELECT IdCliente, IdTipoCliente FROM M_Cliente WHERE TipoSuspendido = 'N'"
  },
  {
   "off": "0xb8a68",
   "cod": "utf16",
   "texto": "SELECT ConsumoMinimo, CostoMinimo FROM M_TipoCliente WHERE IdTipoCliente ="
  },
  {
   "off": "0xb8b40",
   "cod": "utf16",
   "texto": "SELECT Lect FROM aaLimpio_UltiLect WHERE IdCliente ="
  },
  {
   "off": "0xb8c10",
   "cod": "utf16",
   "texto": "SELECT Descripcion, Direccion, UbicacionGPS, Telefono FROM M_Cliente WHERE IdCliente="
  },
  {
   "off": "0xb8cc0",
   "cod": "utf16",
   "texto": "SELECT NroFacturaCliente, Fecha, TotalGral, TipoImpresion FROM V_FacturaCliente WHERE IdFacturaCliente="
  },
  {
   "off": "0xb9344",
   "cod": "utf16",
   "texto": "FROM dbo.T_FacturaCliente INNER JOIN dbo.M_Cliente ON dbo.T_FacturaCliente.IdCliente = dbo.M_Cliente.IdCliente LEFT OUTER JOIN"
  },
  {
   "off": "0xb953c",
   "cod": "utf16",
   "texto": "GROUP BY dbo.T_FacturaCliente.IdCliente, dbo.T_FacturaCliente.Fecha, dbo.T_FacturaCliente.TipoFactura, dbo.T_FacturaCliente.NroFacturaCliente, dbo.T_FacturaCliente.IdFacturaCliente,"
  },
  {
   "off": "0xb9cf4",
   "cod": "utf16",
   "texto": "FROM dbo.T_NotaCreditoCliente INNER JOIN dbo.T_NotaCreditoClienteDetalle ON dbo.T_NotaCreditoCliente.IdNotaCreditoCliente = dbo.T_NotaCreditoClienteDetalle.IdNotaCreditoCliente INNER JOIN"
  },
  {
   "off": "0xb9ed4",
   "cod": "utf16",
   "texto": "GROUP BY dbo.T_NotaCreditoCliente.Fecha, dbo.T_NotaCreditoCliente.NroNotaCreditoCliente, dbo.T_NotaCreditoCliente.IdNotaCreditoCliente, dbo.T_NotaCreditoCliente.TipoEstado,"
  },
  {
   "off": "0xba034",
   "cod": "utf16",
   "texto": "SELECT * FROM dbo.V_NotaCreditoClienteVendedor"
  },
  {
   "off": "0xba2b8",
   "cod": "utf16",
   "texto": "SELECT COUNT(IdFacturaCliente) FROM V_FacturaClienteDetalleP WHERE IdFacturaCliente ="
  },
  {
   "off": "0xba394",
   "cod": "utf16",
   "texto": "SELECT COUNT(IdFacturaCliente) FROM T_FacturaClienteDetalle WHERE IdFacturaCliente ="
  },
  {
   "off": "0xba550",
   "cod": "utf16",
   "texto": "SELECT CantidadDias FROM M_CondicionVenta WHERE IdCondicionVenta ="
  },
  {
   "off": "0xba670",
   "cod": "utf16",
   "texto": "SELECT IdTipoCliente FROM M_Cliente WHERE IdCliente ="
  },
  {
   "off": "0xba6e4",
   "cod": "utf16",
   "texto": "SELECT * FROM M_TipoCliente WHERE IdTipoCliente ="
  },
  {
   "off": "0xbaa10",
   "cod": "utf16",
   "texto": "SELECT SUM(Cantidad * PrecioUnitario) AS Total FROM T_FacturaClienteDetalle WHERE IdFacturaClienteDetalle ="
  },
  {
   "off": "0xbab08",
   "cod": "utf16",
   "texto": "SELECT SUM(Cantidad * PrecioUnitario) AS Total FROM V_FacturaClienteDetalleP WHERE IdFacturaCliente ="
  },
  {
   "off": "0xbb4a0",
   "cod": "utf16",
   "texto": "WHERE Descripcion <> '9999999'"
  },
  {
   "off": "0xbb948",
   "cod": "utf16",
   "texto": "SELECT SUM(Cantidad * PrecioUnitario) AS Total FROM T_FacturaClienteDetalle WHERE IdImpuesto = 2 AND IdFacturaCliente ="
  },
  {
   "off": "0xbba80",
   "cod": "utf16",
   "texto": "SELECT SUM(Cantidad * PrecioUnitario) AS Total FROM T_FacturaClienteDetalle WHERE IdImpuesto = 3 AND IdFacturaCliente ="
  },
  {
   "off": "0xbbb78",
   "cod": "utf16",
   "texto": "SELECT SUM(Cantidad * PrecioUnitario) AS Total FROM T_FacturaClienteDetalle WHERE IdImpuesto = 1 AND IdFacturaCliente ="
  },
  {
   "off": "0xbc044",
   "cod": "utf16",
   "texto": "INSERT INTO M_NS (NroFacturaCompleto) VALUES (?)"
  },
  {
   "off": "0xbc350",
   "cod": "utf16",
   "texto": "SELECT * FROM T_OrdenCompra WHERE Fecha >= CAST('"
  },
  {
   "off": "0xbc3e0",
   "cod": "utf16",
   "texto": "SELECT * FROM T_OrdenCompra WHERE IdOrdenCompra ="
  },
  {
   "off": "0xbc4b4",
   "cod": "utf16",
   "texto": "SELECT * FROM T_OrdenCompraDetalle  WHERE IdOrdenCompra ="
  },
  {
   "off": "0xbc734",
   "cod": "utf16",
   "texto": "UPDATE [PUNTOV].[dbo].[M_Proveedor] SET [RUC] = '0' WHERE Len(RUC) < 4"
  },
  {
   "off": "0xbcb4c",
   "cod": "utf16",
   "texto": "WHERE IdFacturaProveedorDetalle ="
  },
  {
   "off": "0xbcb98",
   "cod": "utf16",
   "texto": "SELECT IdProducto, Cantidad FROM T_FacturaProveedorDetalle  WHERE IdFacturaProveedor ="
  },
  {
   "off": "0xbcda8",
   "cod": "utf16",
   "texto": "DELETE FROM T_FacturaProveedor WHERE IdFacturaProveedor ="
  },
  {
   "off": "0xbcec8",
   "cod": "utf16",
   "texto": "SELECT SUM(CantidadActual) AS CA FROM M_DepositoProducto WHERE IdProducto ="
  },
  {
   "off": "0xbcf68",
   "cod": "utf16",
   "texto": "SELECT PrecioCompra FROM M_Producto WHERE IdProducto ="
  },
  {
   "off": "0xbd638",
   "cod": "utf16",
   "texto": "FROM     dbo.M_Marca INNER JOIN dbo.M_Producto ON dbo.M_Marca.IdMarca = dbo.M_Producto.IdMarca INNER JOIN"
  },
  {
   "off": "0xbd964",
   "cod": "utf16",
   "texto": "WHERE  (dbo.M_Producto.TipoEstado = 'A')"
  },
  {
   "off": "0xbdd20",
   "cod": "utf16",
   "texto": "SELECT * FROM V_FacturaProveedorDetalle WHERE IdFacturaProveedor  ="
  },
  {
   "off": "0xbde54",
   "cod": "utf16",
   "texto": "FROM dbo.T_FacturaProveedor INNER JOIN dbo.T_FacturaProveedorDetalle ON dbo.T_FacturaProveedor.IdFacturaProveedor = dbo.T_FacturaProveedorDetalle.IdFacturaProveedor"
  },
  {
   "off": "0xbe118",
   "cod": "utf16",
   "texto": "SELECT * FROM T_FacturaProveedor WHERE IdFacturaProveedor  ="
  },
  {
   "off": "0xbe8ec",
   "cod": "utf16",
   "texto": "FROM  dbo.T_FacturaProveedor INNER JOIN dbo.T_FacturaProveedorDetalle ON dbo.T_FacturaProveedor.IdFacturaProveedor = dbo.T_FacturaProveedorDetalle.IdFacturaProveedor"
  },
  {
   "off": "0xbeca8",
   "cod": "utf16",
   "texto": "SELECT TipoEstado FROM T_FacturaProveedor WHERE IdFacturaProveedor ="
  },
  {
   "off": "0xbed38",
   "cod": "utf16",
   "texto": "SELECT SUM(Cantidad * PrecioUnitario) AS Total FROM V_FacturaProveedorDetalle WHERE IdFacturaProveedor ="
  },
  {
   "off": "0xbee10",
   "cod": "utf16",
   "texto": "SELECT SUM(Cantidad) AS Total FROM V_FacturaProveedorDetalle WHERE IdFacturaProveedor ="
  }
 ],
 "conexion": [
  {
   "off": "0x61320",
   "cod": "utf16",
   "texto": "Provider=SQLOLEDB.1;Persist Security Info=False;User ID="
  },
  {
   "off": "0x613b4",
   "cod": "utf16",
   "texto": ";Initial Catalog="
  },
  {
   "off": "0x6142c",
   "cod": "utf16",
   "texto": "';Initial Catalog=PUNTOV; Data Source="
  },
  {
   "off": "0x61480",
   "cod": "utf16",
   "texto": "Provider=SQLOLEDB.1;Integrated Security=SSPI;Persist Security Info=False; Initial Catalog=PUNTOV;Data Source="
  },
  {
   "off": "0x615b0",
   "cod": "utf16",
   "texto": "DSN=PUNTOV; UID="
  },
  {
   "off": "0x616e4",
   "cod": "utf16",
   "texto": "';Initial Catalog=PUNTOV-UISA;Data Source="
  },
  {
   "off": "0x61740",
   "cod": "utf16",
   "texto": "Provider=SQLOLEDB.1;Integrated Security=SSPI;Persist Security Info=False; Initial Catalog=PUNTOV-UISA;Data Source="
  },
  {
   "off": "0x61a30",
   "cod": "utf16",
   "texto": "';Initial Catalog=PUNTOV-UISA; Data Source="
  },
  {
   "off": "0x627c8",
   "cod": "utf16",
   "texto": "';Initial Catalog="
  },
  {
   "off": "0x627f4",
   "cod": "utf16",
   "texto": ";Data Source="
  },
  {
   "off": "0x62814",
   "cod": "utf16",
   "texto": "Provider=SQLOLEDB.1;Integrated Security=SSPI;Persist Security Info=False; Initial Catalog="
  },
  {
   "off": "0x628e8",
   "cod": "utf16",
   "texto": "; Data Source="
  },
  {
   "off": "0x6298c",
   "cod": "utf16",
   "texto": "Provider= SQLNCLI.1;Persist Security Info=False;Integrated Security=SSPI;Encrypt=True;TrustServerCertificate=True;User ID="
  },
  {
   "off": "0x62a88",
   "cod": "utf16",
   "texto": "Provider= SQLNCLI.1; Persist Security Info=False; Integrated Security=SSPI; Persist Security Info=False; Initial Catalog="
  },
  {
   "off": "0x62b84",
   "cod": "utf16",
   "texto": "Provider= SQLNCLI10.1;Integrated Security=SSPI;Persist Security Info=False;Initial Catalog="
  },
  {
   "off": "0x62c78",
   "cod": "utf16",
   "texto": "Provider=MSOLEDBSQL;Data Source="
  },
  {
   "off": "0x65eb8",
   "cod": "utf16",
   "texto": "DSN="
  },
  {
   "off": "0x76df0",
   "cod": "utf16",
   "texto": "Provider=SQLNCLI11;Data Source="
  },
  {
   "off": "0x76e60",
   "cod": "utf16",
   "texto": "Provider=SQLOLEDB.1;Integrated Security=SSPI;Persist Security Info=False;Initial Catalog="
  },
  {
   "off": "0x76f18",
   "cod": "utf16",
   "texto": "Provider= SQLNCLI.1;Persist Security Info=False; Integrated Security=SSPI; Persist Security Info=False; Initial Catalog="
  },
  {
   "off": "0x7704c",
   "cod": "utf16",
   "texto": "Provider=Microsoft.Jet.OLEDB.4.0;Data Source="
  },
  {
   "off": "0xae050",
   "cod": "utf16",
   "texto": "Provider=MSOLEDBSQL;Data Source=[IP-REDACTADA],1433;Initial Catalog=DAVORIO;User ID=sa;Password=[REDACTADO];Encrypt=Optional;TrustServerCertificate=yes;"
  }
 ],
 "mensajes": [
  {
   "off": "0x3f968",
   "cod": "utf16",
   "texto": "qhj ZtuQha;jdfn[iaetr"
  },
  {
   "off": "0x48470",
   "cod": "utf16",
   "texto": "Inutilizacion por Problema de Sistema"
  },
  {
   "off": "0x48e14",
   "cod": "utf16",
   "texto": "Este Modulo es Exclusivo del Administrador del Sistema"
  },
  {
   "off": "0x491cc",
   "cod": "utf16",
   "texto": "Tipo Producto:"
  },
  {
   "off": "0x49208",
   "cod": "utf16",
   "texto": "Introduzca Nro. Administrador"
  },
  {
   "off": "0x492c0",
   "cod": "utf16",
   "texto": "Luego de Aceptar este Mensaje, intruduzca su Clave y presione ENTER para continuar"
  },
  {
   "off": "0x4936c",
   "cod": "utf16",
   "texto": "Introduzca  Administrador"
  },
  {
   "off": "0x493c4",
   "cod": "utf16",
   "texto": "Adm. o Clave NO CORRESPONDEN"
  },
  {
   "off": "0x49954",
   "cod": "utf16",
   "texto": "Informes de las Vendedor - Comision"
  },
  {
   "off": "0x499a0",
   "cod": "utf16",
   "texto": "Informes de STOCK de Semen por Propietario, Producto y Fechas"
  },
  {
   "off": "0x49a68",
   "cod": "utf16",
   "texto": "Informes de Estado de Cuenta por Propietario, Producto y Fechas"
  },
  {
   "off": "0x49b7c",
   "cod": "utf16",
   "texto": "Informes de Existencia de Semen - Resumen por Propietario, Toro y Fechas"
  },
  {
   "off": "0x49ce0",
   "cod": "utf16",
   "texto": "Informes de las Vendedor - Cliente"
  },
  {
   "off": "0x4a018",
   "cod": "utf16",
   "texto": "Diccionario del Sistema"
  },
  {
   "off": "0x4a260",
   "cod": "utf16",
   "texto": "Este Modulo es de uso Exclusivo de los Administradores del Sistema"
  },
  {
   "off": "0x4a3e8",
   "cod": "utf16",
   "texto": "Informes de las Proveedor, Grupo y Fechas"
  },
  {
   "off": "0x4a470",
   "cod": "utf16",
   "texto": "Tipo de Egreso:"
  },
  {
   "off": "0x4a5c8",
   "cod": "utf16",
   "texto": "' AS datetime)"
  },
  {
   "off": "0x4a620",
   "cod": "utf16",
   "texto": "IdFacturaCliente ="
  },
  {
   "off": "0x4a674",
   "cod": "utf16",
   "texto": "Fecha <=  CAST('"
  },
  {
   "off": "0x4a69c",
   "cod": "utf16",
   "texto": "Preceso de Eliminacion Terminado... Hasta la Fecha ="
  },
  {
   "off": "0x4a790",
   "cod": "utf16",
   "texto": "Informes de Ingreso o Arqueo de Caja de las Ventas"
  },
  {
   "off": "0x4a82c",
   "cod": "utf16",
   "texto": "Informes Egresos"
  },
  {
   "off": "0x4a8a8",
   "cod": "utf16",
   "texto": "Informes de Ingresos y Egresos Detallado"
  },
  {
   "off": "0x4a968",
   "cod": "utf16",
   "texto": "Informes de Ingresos y Egresos Resumen"
  },
  {
   "off": "0x4ae68",
   "cod": "utf16",
   "texto": "Proceso finalizado con éxito."
  },
  {
   "off": "0x4aeac",
   "cod": "utf16",
   "texto": "RUCs nuevos importados:"
  },
  {
   "off": "0x4aee4",
   "cod": "utf16",
   "texto": "RUCs ya existentes omitidos:"
  },
  {
   "off": "0x4af24",
   "cod": "utf16",
   "texto": "Importación RUC"
  },
  {
   "off": "0x4af48",
   "cod": "utf16",
   "texto": "Ocurrió un error:"
  },
  {
   "off": "0x4aff8",
   "cod": "utf16",
   "texto": "Informes de los Ajustes Negativo y Fechas, Resumen"
  },
  {
   "off": "0x4b064",
   "cod": "utf16",
   "texto": "Tipo de Ajuste:"
  },
  {
   "off": "0x4b0fc",
   "cod": "utf16",
   "texto": "Informes de los Ajustes Positivo y Fechas, Resumen"
  },
  {
   "off": "0x4b1bc",
   "cod": "utf16",
   "texto": "Informes de las Facturas de Compras por Proveedor y Fechas"
  },
  {
   "off": "0x4b2ac",
   "cod": "utf16",
   "texto": "Informes de los Cheques Cliente y Fechas de Vencimiento"
  },
  {
   "off": "0x4b384",
   "cod": "utf16",
   "texto": "Informes de los Cheques Banco y Fechas de Vencimiento"
  },
  {
   "off": "0x4b3f4",
   "cod": "utf16",
   "texto": "Para Acceder a los Informes se requiere de"
  },
  {
   "off": "0x4b450",
   "cod": "utf16",
   "texto": "la aceptacion del Administrador del Sistema"
  },
  {
   "off": "0x4b508",
   "cod": "utf16",
   "texto": "Informes de las Factura No Canc. Ord. por Fecha Vencimiento (Con Util.)"
  },
  {
   "off": "0x4b5f4",
   "cod": "utf16",
   "texto": "Informes de las Vendedor Resumen"
  },
  {
   "off": "0x4b63c",
   "cod": "utf16",
   "texto": "Informes de las Factura Canc. Ord. por Nro. de Factura (Con Util.)"
  },
  {
   "off": "0x4b710",
   "cod": "utf16",
   "texto": "Informes de las Todas las Facturas Ord. por Nro. de Factura (Con Util.)"
  },
  {
   "off": "0x4b824",
   "cod": "utf16",
   "texto": "Informes de las Factura No Canc. Ord. por Fecha Vencimiento (Sin Util.)"
  },
  {
   "off": "0x4b914",
   "cod": "utf16",
   "texto": "Informes de las Factura Canc. Ord. por Nro. de Factura (Sin Util.)"
  },
  {
   "off": "0x4ba10",
   "cod": "utf16",
   "texto": "Informes de las Todas las Facturas Ord. por Nro. de Factura (Sin Util.)"
  },
  {
   "off": "0x4baf4",
   "cod": "utf16",
   "texto": "Informes de las Factura Anuladas Ord. por Nro. de Factura"
  },
  {
   "off": "0x4bbec",
   "cod": "utf16",
   "texto": "Deposito Origen:"
  },
  {
   "off": "0x4bc14",
   "cod": "utf16",
   "texto": "Deposito Destino:"
  },
  {
   "off": "0x4bc8c",
   "cod": "utf16",
   "texto": "Informes de las Transferencias por Depositos y Fechas, Detallado"
  },
  {
   "off": "0x4bdbc",
   "cod": "utf16",
   "texto": "Informes de las Transferencias por Depositos y Fechas, Resumen"
  },
  {
   "off": "0x4bebc",
   "cod": "utf16",
   "texto": "Informes de las Producto, Depocito, Transferencias y Fechas, Resumen"
  },
  {
   "off": "0x4c0a4",
   "cod": "utf16",
   "texto": "Informes de las Compras por Proveedor y Fechas, Detallado"
  },
  {
   "off": "0x4c17c",
   "cod": "utf16",
   "texto": "Informes de las Compras por Proveedor y Fechas, Resumen"
  },
  {
   "off": "0x4c230",
   "cod": "utf16",
   "texto": "Informes de las Compras por Productos y Fechas"
  },
  {
   "off": "0x4c364",
   "cod": "utf16",
   "texto": "Informes de las Internaciones por Paciente y Fechas"
  },
  {
   "off": "0x4c544",
   "cod": "utf16",
   "texto": "Informes de las Internaciones por Medico y Fechas"
  },
  {
   "off": "0x4c67c",
   "cod": "utf16",
   "texto": "Informes de las Internaciones por Plan y Fechas"
  },
  {
   "off": "0x4c820",
   "cod": "utf16",
   "texto": "Informes de las Internaciones por Procedimiento y Fechas"
  },
  {
   "off": "0x4c908",
   "cod": "utf16",
   "texto": "Informes de Ventas por Cliente/Producto y Fechas = TODAS LAS VENTAS - NOTA DE CREDITOS"
  },
  {
   "off": "0x4ca28",
   "cod": "utf16",
   "texto": "Informes de las Ventas por Ciudad - Totales por Productos"
  },
  {
   "off": "0x4cb40",
   "cod": "utf16",
   "texto": "Informes de Ventas por Cliente/Producto (-) y Fechas"
  },
  {
   "off": "0x4cbf4",
   "cod": "utf16",
   "texto": "Informes Completo - Fact., Nt.Cred., Egresos por Fechas"
  },
  {
   "off": "0x4cd24",
   "cod": "utf16",
   "texto": "Informes de las Proveedor, Marca, TipoProducto y Fechas Detalladas"
  },
  {
   "off": "0x4ce14",
   "cod": "utf16",
   "texto": "Informes de las Proveedor, Marca, TipoProducto y Fechas Resumen"
  },
  {
   "off": "0x4cf0c",
   "cod": "utf16",
   "texto": "Informes de las Cliente, Producto, Vendedor y Fechas Resumen"
  },
  {
   "off": "0x4cfec",
   "cod": "utf16",
   "texto": "Informes de las Proveedor, Cliente, Vendedor y Fechas"
  },
  {
   "off": "0x4d05c",
   "cod": "utf16",
   "texto": "Notas de Credito"
  },
  {
   "off": "0x4d0ec",
   "cod": "utf16",
   "texto": "Informes de las Cliente, Vendedor, Marca y Fechas"
  },
  {
   "off": "0x4d1b4",
   "cod": "utf16",
   "texto": "Informes de las Cliente, Vendedor, Tipo de Producto y Fechas"
  },
  {
   "off": "0x4d234",
   "cod": "utf16",
   "texto": "Tipo de Producto:"
  },
  {
   "off": "0x4d2dc",
   "cod": "utf16",
   "texto": "Tipo de Cliente:"
  },
  {
   "off": "0x4d3dc",
   "cod": "utf16",
   "texto": "Informes de Union Fact.NtCr. Vendedor y Fechas"
  },
  {
   "off": "0x4d454",
   "cod": "utf16",
   "texto": "Informes de las Ventas por Repartidor, Producto y por Fechas (Agrupados)"
  },
  {
   "off": "0x4d560",
   "cod": "utf16",
   "texto": "Informes de Union Fact.NtCr. Cliente, Vendedor y Fechas"
  },
  {
   "off": "0x4d6a4",
   "cod": "utf16",
   "texto": "Informes de Union Fact.NtCr. Tipo de Cliente y Fechas"
  },
  {
   "off": "0x4d76c",
   "cod": "utf16",
   "texto": "Informes de Ventas por Marca - Resumen Completo y Fechas"
  },
  {
   "off": "0x4d87c",
   "cod": "utf16",
   "texto": "Informes de las Cliente, Vendedor, Marca y Fechas Resumen"
  },
  {
   "off": "0x4da6c",
   "cod": "utf16",
   "texto": "Informes de Cliente, Tipo Cliente, Cadena y Fechas - Detallado"
  },
  {
   "off": "0x4db78",
   "cod": "utf16",
   "texto": "Informes de Propietario, Raza y Fechas"
  },
  {
   "off": "0x4dbdc",
   "cod": "utf16",
   "texto": "Informes de Producto, Marca, Tipo de Producto y Fechas - Detallado"
  },
  {
   "off": "0x4dcd8",
   "cod": "utf16",
   "texto": "Informes de Producto, Marca, Tipo de Producto y Fechas - Resumen"
  },
  {
   "off": "0x4dea4",
   "cod": "utf16",
   "texto": "Informes de los Facturas Detalladas Pendientes Cliente y Fechas"
  },
  {
   "off": "0x4dfa0",
   "cod": "utf16",
   "texto": "Informes de los Facturas Detalladas Cancelados Cliente y Fechas"
  },
  {
   "off": "0x4e040",
   "cod": "utf16",
   "texto": "dbo.T_NotaCreditoProveedorDetalle.IdNotaCreditoProveedorDetalle AS IdDeta, dbo.T_NotaCreditoProveedorDetalle.IdProducto, dbo.T_NotaCreditoProveedorDetalle.Cantidad"
  },
  {
   "off": "0x4e570",
   "cod": "utf16",
   "texto": "dbo.T_NotaCreditoProveedorDetalle ON dbo.T_NotaCreditoProveedor.IdNotaCreditoProveedor = dbo.T_NotaCreditoProveedorDetalle.IdNotaCreditoProveedor"
  },
  {
   "off": "0x4e944",
   "cod": "utf16",
   "texto": "dbo.T_NotaCreditoClienteDetalle.IdProducto, dbo.T_NotaCreditoClienteDetalle.Cantidad * - 1 AS Cantidad"
  },
  {
   "off": "0x4eb24",
   "cod": "utf16",
   "texto": "dbo.T_NotaCreditoClienteDetalle ON dbo.T_NotaCreditoCliente.IdNotaCreditoCliente = dbo.T_NotaCreditoClienteDetalle.IdNotaCreditoCliente"
  },
  {
   "off": "0x4ef08",
   "cod": "utf16",
   "texto": "dbo.T_FacturaProveedorDetalle.IdProducto, dbo.T_FacturaProveedorDetalle.Cantidad * - 1 AS Cantidad"
  },
  {
   "off": "0x4f038",
   "cod": "utf16",
   "texto": "dbo.T_FacturaClienteDetalle.IdProducto , dbo.T_FacturaClienteDetalle.Cantidad"
  },
  {
   "off": "0x4f0f4",
   "cod": "utf16",
   "texto": "dbo.T_FacturaProveedorDetalle ON dbo.T_FacturaProveedor.IdFacturaProveedor = dbo.T_FacturaProveedorDetalle.IdFacturaProveedor"
  },
  {
   "off": "0x4f4c0",
   "cod": "utf16",
   "texto": "dbo.T_FacturaClienteDetalle ON dbo.T_FacturaCliente.IdFacturaCliente = dbo.T_FacturaClienteDetalle.IdFacturaCliente"
  },
  {
   "off": "0x4f894",
   "cod": "utf16",
   "texto": "dbo.T_AjustePositivoDetalle.IdProducto, dbo.T_AjustePositivoDetalle.Cantidad * - 1 AS Cantidad"
  },
  {
   "off": "0x4fa78",
   "cod": "utf16",
   "texto": "dbo.T_AjustePositivoDetalle ON dbo.T_AjustePositivo.IdAjustePositivo = dbo.T_AjustePositivoDetalle.IdAjustePositivo"
  },
  {
   "off": "0x4fbc0",
   "cod": "utf16",
   "texto": "dbo.T_AjusteNegativoDetalle.IdProducto , dbo.T_AjusteNegativoDetalle.Cantidad"
  },
  {
   "off": "0x4fe54",
   "cod": "utf16",
   "texto": "dbo.T_AjusteNegativoDetalle ON dbo.T_AjusteNegativo.IdAjusteNegativo = dbo.T_AjusteNegativoDetalle.IdAjusteNegativo"
  },
  {
   "off": "0x4ff9c",
   "cod": "utf16",
   "texto": "Informes de Movimiento de Stock - Completo"
  },
  {
   "off": "0x5022c",
   "cod": "utf16",
   "texto": "Union All SELECT     *  From dbo.V_CantHistFactProv Union All SELECT     * From dbo.V_CantHistNtCrClie"
  },
  {
   "off": "0x50300",
   "cod": "utf16",
   "texto": "Union All SELECT     *  From dbo.V_CantHistNtCrProv Union All SELECT     * From V_CantHistProdActu"
  },
  {
   "off": "0x503cc",
   "cod": "utf16",
   "texto": "Stk a la Fecha:"
  },
  {
   "off": "0x50584",
   "cod": "utf16",
   "texto": "Informes de Stock Historico de Productos a la Fecha"
  },
  {
   "off": "0x50600",
   "cod": "utf16",
   "texto": "Informes de Movimiento de Stock - Solo con Movi."
  },
  {
   "off": "0x506c0",
   "cod": "utf16",
   "texto": "Informes del Stock por Marca y/o Tipo Producto con Pr. Venta"
  },
  {
   "off": "0x50794",
   "cod": "utf16",
   "texto": "Informes de Stock Valorizado Compra-Venta"
  },
  {
   "off": "0x5084c",
   "cod": "utf16",
   "texto": "Informes del Stock por Marca y/o Tipo Producto con Pr. Compra y Venta"
  },
  {
   "off": "0x50948",
   "cod": "utf16",
   "texto": "Impresion de Codigo de Barra"
  },
  {
   "off": "0x509d8",
   "cod": "utf16",
   "texto": "Informes del Stock por Marca y/o Tipo Producto con Pr. Compra y Venta (Resumen)"
  },
  {
   "off": "0x50b68",
   "cod": "utf16",
   "texto": "Informe en Desarrollo"
  },
  {
   "off": "0x50b9c",
   "cod": "utf16",
   "texto": "Desea Generar Totales de Todas las Facturas"
  },
  {
   "off": "0x50bf8",
   "cod": "utf16",
   "texto": "Ingresar Fecha desde"
  },
  {
   "off": "0x50c60",
   "cod": "utf16",
   "texto": "Fecha >= CAST('"
  },
  {
   "off": "0x50c84",
   "cod": "utf16",
   "texto": "' AS DateTime)"
  },
  {
   "off": "0x50e30",
   "cod": "utf16",
   "texto": "Usuarios del Sistema"
  },
  {
   "off": "0x50e90",
   "cod": "utf16",
   "texto": "¿Desea salir del Sistema?"
  },
  {
   "off": "0x50ef4",
   "cod": "utf16",
   "texto": "- Sistema en Demo"
  },
  {
   "off": "0x510e0",
   "cod": "utf16",
   "texto": "SOPORTE TECNICO REQUERIDO, SE DEBE DE AGREGAR 'TipoImpresion' y 'TipoCaja' (001) a 'T_FacturaCliente'. URGENTE, SINO EL SISTEMA PUNTOV NO FUNCIONARA, LLAMAR AL"
  },
  {
   "off": "0x512d8",
   "cod": "utf16",
   "texto": "SOPORTE TECNICO REQUERIDO, SE DEBE DE AGREGAR 'Timbrado' a 'T_FacturaCliente'. URGENTE, SINO EL SISTEMA PUNTOV NO FUNCIONARA, LLAMAR AL"
  },
  {
   "off": "0x514bc",
   "cod": "utf16",
   "texto": "SOPORTE TECNICO REQUERIDO, SE DEBE DE AGREGAR 'Timbrado' a 'T_NotaCreditoCliente'. URGENTE, SINO EL SISTEMA PUNTOV NO FUNCIONARA, LLAMAR AL"
  },
  {
   "off": "0x516a8",
   "cod": "utf16",
   "texto": "SOPORTE TECNICO REQUERIDO, SE DEBE DE AGREGAR 'TipoCaja' a 'T_NotaCreditoCliente'. URGENTE, SINO EL SISTEMA PUNTOV NO FUNCIONARA, LLAMAR AL"
  },
  {
   "off": "0x5190c",
   "cod": "utf16",
   "texto": "AGREGAR EN  T_FacturaClienteCuota - T_PagoClienteFactura. EN T_PagoClienteFactura = IdFacturaClienteCuota  >>> IdFacturaClienteCuota-InteresMoratorio-InteresPunitorio"
  },
  {
   "off": "0x51b58",
   "cod": "utf16",
   "texto": "NOT NULL,    [IdFacturaCliente] [int] NOT NULL, [NroCuota] [int] NOT NULL,    [Fecha] [datetime] NOT NULL,"
  },
  {
   "off": "0x51c60",
   "cod": "utf16",
   "texto": "[MontoCuota] [float] NOT NULL,    [SaldoCuota] [float] NOT NULL,    [PagoParcial] [float] NOT NULL, [TipoEstado]"
  },
  {
   "off": "0x51d48",
   "cod": "utf16",
   "texto": "[char](1) NOT NULL,    [InteresMoratorio] [float] NOT NULL,    [InteresPunitorio] [float] NOT NULL,"
  },
  {
   "off": "0x51e44",
   "cod": "utf16",
   "texto": "[IdUsuario] [int] NULL,    [FechaReg] [datetime] NULL, CONSTRAINT [PK_23T_FacturaClienteCuota]"
  },
  {
   "off": "0x51f08",
   "cod": "utf16",
   "texto": "dbo.T_FacturaClienteCuota.Fecha , dbo.T_FacturaClienteCuota.MontoCuota FROM dbo.T_FacturaClienteCuota LEFT OUTER JOIN"
  },
  {
   "off": "0x52034",
   "cod": "utf16",
   "texto": "PRIMARY KEY CLUSTERED ([IdFacturaClienteCuota] Asc)WITH (PAD_INDEX = OFF, STATISTICS_NORECOMPUTE = OFF, IGNORE_DUP_KEY = OFF, ALLOW_ROW_LOCKS = ON, ALLOW_PAGE_LOCKS = ON) ON [PRIMARY]) ON [PRIMARY]"
  },
  {
   "off": "0x52410",
   "cod": "utf16",
   "texto": "dbo.T_PagoClienteFactura.InteresMoratorio, dbo.T_PagoClienteFactura.InteresPunitorio, dbo.T_FacturaClienteCuota.IdFacturaClienteCuota, dbo.T_FacturaClienteCuota.NroCuota,"
  },
  {
   "off": "0x525f8",
   "cod": "utf16",
   "texto": "dbo.T_FacturaCliente ON dbo.T_FacturaClienteCuota.IdFacturaCliente = dbo.T_FacturaCliente.IdFacturaCliente LEFT OUTER JOIN"
  },
  {
   "off": "0x526f4",
   "cod": "utf16",
   "texto": "dbo.M_Producto ON dbo.T_FacturaClienteDetalle.IdProducto = dbo.M_Producto.IdProducto INNER JOIN"
  },
  {
   "off": "0x527e8",
   "cod": "utf16",
   "texto": "dbo.T_PagoClienteFactura ON dbo.T_FacturaClienteCuota.IdFacturaClienteCuota = dbo.T_PagoClienteFactura.IdFacturaClienteCuota"
  },
  {
   "off": "0x52bc0",
   "cod": "utf16",
   "texto": "dbo.M_Impuesto.Descripcion AS DescripcionImpuesto, dbo.T_FacturaClienteDetalle.PrecioUnitario, dbo.T_FacturaClienteDetalle.Cantidad * dbo.T_FacturaClienteDetalle.PrecioUnitario AS TotalGral,"
  },
  {
   "off": "0x52db4",
   "cod": "utf16",
   "texto": "dbo.T_FacturaClienteDetalle.IdNotaRemisionDetalle, dbo.T_FacturaClienteDetalle.IdProducto, dbo.T_FacturaClienteDetalle.IdImpuesto, dbo.T_FacturaClienteDetalle.IdUsuario,"
  },
  {
   "off": "0x52fa0",
   "cod": "utf16",
   "texto": "dbo.M_Impuesto ON dbo.T_FacturaClienteDetalle.IdImpuesto = dbo.M_Impuesto.IdImpuesto"
  },
  {
   "off": "0x530b0",
   "cod": "utf16",
   "texto": "dbo.M_TipoProducto ON dbo.M_Producto.IdTipoProducto = dbo.M_TipoProducto.IdTipoProducto LEFT OUTER JOIN"
  },
  {
   "off": "0x534b0",
   "cod": "utf16",
   "texto": "dbo.M_Marca.Descripcion AS Marca, dbo.M_TipoProducto.Descripcion AS TipoProducto, dbo.M_Proveedor.Descripcion AS Proveedor, dbo.M_Producto.TipoEstado, dbo.M_Producto.IdUsuario, dbo.M_Producto.FechaReg"
  },
  {
   "off": "0x536a8",
   "cod": "utf16",
   "texto": "dbo.M_Proveedor ON dbo.M_Producto.IdProveedor = dbo.M_Proveedor.IdProveedor LEFT OUTER JOIN"
  },
  {
   "off": "0x53768",
   "cod": "utf16",
   "texto": "dbo.M_Marca ON dbo.M_Producto.IdMarca = dbo.M_Marca.IdMarca LEFT OUTER JOIN"
  },
  {
   "off": "0x53808",
   "cod": "utf16",
   "texto": "dbo.M_Impuesto ON dbo.M_Producto.IdImpuesto = dbo.M_Impuesto.IdImpuesto"
  },
  {
   "off": "0x53f70",
   "cod": "utf16",
   "texto": "dbo.M_Producto.CantidadPromo, dbo.M_Producto.IdImpuesto, dbo.M_Impuesto.Descripcion AS IVA, dbo.M_Marca.Descripcion AS Marca, dbo.M_TipoProducto.Descripcion AS TipoProducto, dbo.M_Proveedor.Descripcion AS Proveedor,"
  },
  {
   "off": "0x54158",
   "cod": "utf16",
   "texto": "dbo.M_Producto.TipoEstado , dbo.M_Producto.IdUsuario, dbo.M_Producto.FechaReg"
  },
  {
   "off": "0x54348",
   "cod": "utf16",
   "texto": "dbo.M_Proveedor ON dbo.M_Producto.IdProveedor = dbo.M_Proveedor.IdProveedor LEFT OUTER JOIN"
  },
  {
   "off": "0x54408",
   "cod": "utf16",
   "texto": "dbo.M_Marca ON dbo.M_Producto.IdMarca = dbo.M_Marca.IdMarca LEFT OUTER JOIN"
  },
  {
   "off": "0x5452c",
   "cod": "utf16",
   "texto": "dbo.M_Impuesto ON dbo.M_Producto.IdImpuesto = dbo.M_Impuesto.IdImpuesto WHERE  (dbo.M_Producto.TipoEstado = 'A')"
  },
  {
   "off": "0x54a10",
   "cod": "utf16",
   "texto": "'109' AS TIPO_COMPROBANTE, dbo.T_FacturaCliente.Fecha, dbo.T_FacturaCliente.Timbrado, dbo.V_RG90_2.NUMERO,"
  },
  {
   "off": "0x54bec",
   "cod": "utf16",
   "texto": "From dbo.M_Cliente"
  },
  {
   "off": "0x54eb0",
   "cod": "utf16",
   "texto": "CASE dbo.T_FacturaCliente.TipoEstado WHEN 'A' THEN 0 ELSE (CASE dbo.T_FacturaClienteDetalle.IdImpuesto WHEN 1 THEN SUM(dbo.T_FacturaClienteDetalle.Cantidad * (dbo.T_FacturaClienteDetalle.PrecioUnitario)) ELSE 0 END)"
  },
  {
   "off": "0x55068",
   "cod": "utf16",
   "texto": "END AS TotalGral10,"
  },
  {
   "off": "0x55098",
   "cod": "utf16",
   "texto": "CASE dbo.T_FacturaCliente.TipoEstado WHEN 'A' THEN 0 ELSE (CASE dbo.T_FacturaClienteDetalle.IdImpuesto WHEN 3 THEN SUM(dbo.T_FacturaClienteDetalle.Cantidad * (dbo.T_FacturaClienteDetalle.PrecioUnitario)) ELSE 0 END)"
  },
  {
   "off": "0x55280",
   "cod": "utf16",
   "texto": "END AS TotalGral5, CASE dbo.T_FacturaCliente.TipoEstado WHEN 'A' THEN 0 ELSE (CASE dbo.T_FacturaClienteDetalle.IdImpuesto WHEN 2 THEN SUM(dbo.T_FacturaClienteDetalle.Cantidad * dbo.T_FacturaClienteDetalle.PrecioUnitario)"
  },
  {
   "off": "0x55470",
   "cod": "utf16",
   "texto": "ELSE 0 END) END AS TotalGralE, SUM(CASE dbo.T_FacturaCliente.TipoEstado WHEN 'A' THEN 0 ELSE (dbo.T_FacturaClienteDetalle.Cantidad * dbo.T_FacturaClienteDetalle.PrecioUnitario) END) AS TotalGral,"
  },
  {
   "off": "0x55654",
   "cod": "utf16",
   "texto": "CASE dbo.T_FacturaCliente.TipoFactura WHEN 'C' THEN 1 ELSE 2 END AS CondVenta, dbo.T_FacturaCliente.IdUsuario, dbo.T_FacturaCliente.FechaReg"
  },
  {
   "off": "0x55838",
   "cod": "utf16",
   "texto": "dbo.T_FacturaClienteDetalle ON dbo.T_FacturaCliente.IdFacturaCliente = dbo.T_FacturaClienteDetalle.IdFacturaCliente INNER JOIN"
  },
  {
   "off": "0x55940",
   "cod": "utf16",
   "texto": "dbo.V_RG90_2 ON dbo.T_FacturaCliente.IdFacturaCliente = dbo.V_RG90_2.IdFacturaCliente INNER JOIN"
  },
  {
   "off": "0x55a28",
   "cod": "utf16",
   "texto": "dbo.V_RG90_Cliente ON dbo.T_FacturaCliente.IdCliente = dbo.V_RG90_Cliente.IdCliente LEFT OUTER JOIN"
  },
  {
   "off": "0x55af8",
   "cod": "utf16",
   "texto": "dbo.M_Cliente ON dbo.T_FacturaCliente.IdCliente = dbo.M_Cliente.IdCliente"
  },
  {
   "off": "0x55b94",
   "cod": "utf16",
   "texto": "Having (dbo.T_NotaCreditoCliente.NroNotaCreditoCliente > 0)"
  },
  {
   "off": "0x55df8",
   "cod": "utf16",
   "texto": "dbo.M_Cliente.RUC, dbo.T_FacturaClienteDetalle.IdImpuesto, dbo.V_RG90_2.NUMERO, dbo.T_FacturaCliente.TipoEstado, dbo.T_FacturaCliente.IdUsuario, dbo.T_FacturaCliente.FechaReg, dbo.T_FacturaCliente.Timbrado,"
  },
  {
   "off": "0x55fe8",
   "cod": "utf16",
   "texto": "dbo.V_RG90_Cliente.RG90_RUC , dbo.V_RG90_Cliente.RG90_IDENTIFICADOR, dbo.V_RG90_Cliente.RG90_RAZONSOCIAL"
  },
  {
   "off": "0x560c4",
   "cod": "utf16",
   "texto": "Having (dbo.T_FacturaCliente.NroFacturaCliente > 0)"
  },
  {
   "off": "0x563b0",
   "cod": "utf16",
   "texto": "'110' AS TIPO_COMPROBANTE, dbo.T_NotaCreditoCliente.Fecha, dbo.T_NotaCreditoCliente.Timbrado, dbo.V_RG90_2n.NUMERO, CASE dbo.T_NotaCreditoCliente.TipoEstado WHEN 'A' THEN 0 ELSE (CASE dbo.T_NotaCreditoClienteDetalle.IdImpuesto WHEN 1 THEN SUM(dbo.T_NotaCreditoClienteDetalle.Cantidad * (dbo.T_NotaCreditoClienteDetalle.PrecioUnitario))"
  },
  {
   "off": "0x56658",
   "cod": "utf16",
   "texto": "ELSE 0 END) END AS TotalGral10, CASE dbo.T_NotaCreditoCliente.TipoEstado WHEN 'A' THEN 0 ELSE (CASE dbo.T_NotaCreditoClienteDetalle.IdImpuesto WHEN 3 THEN SUM(dbo.T_NotaCreditoClienteDetalle.Cantidad * (dbo.T_NotaCreditoClienteDetalle.PrecioUnitario))"
  },
  {
   "off": "0x56858",
   "cod": "utf16",
   "texto": "ELSE 0 END) END AS TotalGral5, CASE dbo.T_NotaCreditoCliente.TipoEstado WHEN 'A' THEN 0 ELSE (CASE dbo.T_NotaCreditoClienteDetalle.IdImpuesto WHEN 2 THEN SUM(dbo.T_NotaCreditoClienteDetalle.Cantidad * dbo.T_NotaCreditoClienteDetalle.PrecioUnitario)"
  },
  {
   "off": "0x56a54",
   "cod": "utf16",
   "texto": "ELSE 0 END) END AS TotalGralE, SUM(CASE dbo.T_NotaCreditoCliente.TipoEstado WHEN 'A' THEN 0 ELSE (dbo.T_NotaCreditoClienteDetalle.Cantidad * dbo.T_NotaCreditoClienteDetalle.PrecioUnitario) END) AS TotalGral, 3 AS CondVenta,"
  },
  {
   "off": "0x56c4c",
   "cod": "utf16",
   "texto": "dbo.V_RG90_2.NUMERO AS NroFactura, dbo.T_NotaCreditoCliente.IdUsuario, dbo.T_NotaCreditoCliente.FechaReg FROM dbo.T_NotaCreditoCliente INNER JOIN"
  },
  {
   "off": "0x56d78",
   "cod": "utf16",
   "texto": "dbo.T_NotaCreditoCliente.Timbrado , dbo.V_RG90_2.Numero, dbo.V_RG90_Cliente.RUC"
  },
  {
   "off": "0x56e38",
   "cod": "utf16",
   "texto": "dbo.T_NotaCreditoClienteDetalle ON dbo.T_NotaCreditoCliente.IdNotaCreditoCliente = dbo.T_NotaCreditoClienteDetalle.IdNotaCreditoCliente INNER JOIN"
  },
  {
   "off": "0x56f68",
   "cod": "utf16",
   "texto": "dbo.V_RG90_2 ON dbo.T_NotaCreditoCliente.IdFacturaCliente = dbo.V_RG90_2.IdFacturaCliente"
  },
  {
   "off": "0x57024",
   "cod": "utf16",
   "texto": "dbo.V_RG90_2n ON dbo.T_NotaCreditoCliente.IdNotaCreditoCliente = dbo.V_RG90_2n.IdNotaCreditoCliente LEFT OUTER JOIN"
  },
  {
   "off": "0x57114",
   "cod": "utf16",
   "texto": "dbo.V_RG90_Cliente ON dbo.T_NotaCreditoCliente.IdCliente = dbo.V_RG90_Cliente.IdCliente LEFT OUTER JOIN"
  },
  {
   "off": "0x57410",
   "cod": "utf16",
   "texto": "dbo.V_RG90_Cliente.Descripcion, dbo.T_NotaCreditoClienteDetalle.IdImpuesto, dbo.V_RG90_2n.NUMERO, dbo.T_NotaCreditoCliente.TipoEstado, dbo.T_NotaCreditoCliente.IdUsuario, dbo.T_NotaCreditoCliente.FechaReg,"
  },
  {
   "off": "0x577e0",
   "cod": "utf16",
   "texto": "dbo.V_ArqueoTotalGral.TotalGral, dbo.T_Arqueo.MontoApertura + dbo.V_ArqueoTotalGral.TotalGral AS MontoATotalG, dbo.T_Arqueo.Obs, dbo.T_Arqueo.TipoEstado, dbo.T_Arqueo.IdUsuarioArqueo,"
  },
  {
   "off": "0x57958",
   "cod": "utf16",
   "texto": "dbo.T_Arqueo.IdUsuario , dbo.T_Arqueo.FechaReg"
  },
  {
   "off": "0x579cc",
   "cod": "utf16",
   "texto": "dbo.V_ArqueoTotalGral ON dbo.T_Arqueo.IdArqueo = dbo.V_ArqueoTotalGral.IdArqueo LEFT OUTER JOIN"
  },
  {
   "off": "0x57a94",
   "cod": "utf16",
   "texto": "dbo.S_Usuario ON dbo.T_Arqueo.IdUsuarioArqueo = dbo.S_Usuario.IdUsuario"
  },
  {
   "off": "0x57d18",
   "cod": "utf16",
   "texto": "Mantenimiento de Clientes"
  },
  {
   "off": "0x57f8c",
   "cod": "utf16",
   "texto": "dbo.V_FacturaClienteTotalGral.TotalGral , dbo.T_FacturaCliente.IdUsuario, dbo.T_FacturaCliente.FechaReg"
  },
  {
   "off": "0x58170",
   "cod": "utf16",
   "texto": "dbo.V_FacturaClienteTotalGral ON dbo.T_FacturaCliente.IdFacturaCliente = dbo.V_FacturaClienteTotalGral.IdFacturaCliente"
  },
  {
   "off": "0x58264",
   "cod": "utf16",
   "texto": "Sistema de Gestión de Comercial"
  },
  {
   "off": "0x582ac",
   "cod": "utf16",
   "texto": "- Desarrollado por"
  },
  {
   "off": "0x58538",
   "cod": "utf16",
   "texto": "dbo.V_FacturaClienteSaldo.Saldo , dbo.V_FacturaCliente.IdCliente FROM         dbo.V_FacturaCliente INNER JOIN"
  },
  {
   "off": "0x5861c",
   "cod": "utf16",
   "texto": "V_FacturaClientePago CREADO  . . . ."
  },
  {
   "off": "0x58718",
   "cod": "utf16",
   "texto": "dbo.V_FacturaClienteSaldo ON dbo.V_FacturaCliente.IdFacturaCliente = dbo.V_FacturaClienteSaldo.IdFacturaCliente WHERE     (dbo.V_FacturaCliente.TipoEstado <> 'S') AND (dbo.V_FacturaCliente.TipoEstado <> 'A')"
  },
  {
   "off": "0x58af8",
   "cod": "utf16",
   "texto": "dbo.V_FacturaProveedorSaldo.Saldo , dbo.V_FacturaProveedor.IdProveedor FROM         dbo.V_FacturaProveedor INNER JOIN"
  },
  {
   "off": "0x58bec",
   "cod": "utf16",
   "texto": "V_FacturaProveedorPago CREADO  . . . ."
  },
  {
   "off": "0x58cdc",
   "cod": "utf16",
   "texto": "dbo.V_FacturaProveedorSaldo ON dbo.V_FacturaProveedor.IdFacturaProveedor = dbo.V_FacturaProveedorSaldo.IdFacturaProveedor WHERE     (dbo.V_FacturaProveedor.TipoEstado <> 'S') AND (dbo.V_FacturaProveedor.TipoEstado <> 'A')"
  },
  {
   "off": "0x59064",
   "cod": "utf16",
   "texto": "Esta Seguro de Generar un Nuevo Arqueo de Caja."
  },
  {
   "off": "0x590cc",
   "cod": "utf16",
   "texto": "dbo.M_Producto.Descripcion AS DescripcionProducto, dbo.M_Impuesto.Descripcion AS DescripcionImpuesto, dbo.T_FacturaClienteDetalle.PrecioVenta,"
  },
  {
   "off": "0x591f4",
   "cod": "utf16",
   "texto": "Agregar T_Presupuesto..... 'IdArqueo' 'FechaCanc' 'TipoImpresion'"
  },
  {
   "off": "0x59280",
   "cod": "utf16",
   "texto": "Introduzca  MF_Fecha"
  },
  {
   "off": "0x592b0",
   "cod": "utf16",
   "texto": "dbo.T_FacturaClienteDetalle.Cantidad * dbo.T_FacturaClienteDetalle.PrecioVenta AS TotaGral, dbo.T_FacturaClienteDetalle.IdUsuario,"
  },
  {
   "off": "0x59414",
   "cod": "utf16",
   "texto": "V_FacturaClienteDetalleP CREADO  . . . ."
  },
  {
   "off": "0x595c4",
   "cod": "utf16",
   "texto": "dbo.M_Impuesto ON dbo.T_FacturaClienteDetalle.IdImpuesto = dbo.M_Impuesto.IdImpuesto"
  },
  {
   "off": "0x59818",
   "cod": "utf16",
   "texto": "Registros Borrados"
  },
  {
   "off": "0x59844",
   "cod": "utf16",
   "texto": "Nuevo Arqueo de Caja"
  },
  {
   "off": "0x59874",
   "cod": "utf16",
   "texto": "dbo.M_Producto.Descripcion AS DescripcionProducto, dbo.M_Impuesto.Descripcion AS DescripcionImpuesto, dbo.T_FacturaClienteDetalle.PrecioUnitario,"
  },
  {
   "off": "0x599a4",
   "cod": "utf16",
   "texto": "dbo.M_Impuesto ON dbo.T_FacturaClienteDetalle.IdImpuesto = dbo.M_Impuesto.IdImpuesto"
  },
  {
   "off": "0x59a68",
   "cod": "utf16",
   "texto": "dbo.T_FacturaClienteDetalle.Cantidad * dbo.T_FacturaClienteDetalle.PrecioUnitario AS TotaGral, dbo.T_FacturaClienteDetalle.IdNotaRemisionDetalle,"
  },
  {
   "off": "0x59b98",
   "cod": "utf16",
   "texto": "dbo.M_Producto ON dbo.T_FacturaClienteDetalle.IdProducto = dbo.M_Producto.IdProducto INNER JOIN"
  },
  {
   "off": "0x59c60",
   "cod": "utf16",
   "texto": "dbo.T_FacturaClienteDetalle.IdProducto , dbo.T_FacturaClienteDetalle.IdUsuario, dbo.T_FacturaClienteDetalle.FechaReg"
  },
  {
   "off": "0x59dc8",
   "cod": "utf16",
   "texto": "V_FacturaClienteDetalleP MODIFICADO  . . . ."
  },
  {
   "off": "0x59f9c",
   "cod": "utf16",
   "texto": "dbo.T_Presupuesto.TipoEstado, dbo.T_Presupuesto.IdCliente,"
  },
  {
   "off": "0x5a038",
   "cod": "utf16",
   "texto": "CASE WHEN dbo.T_Presupuesto.TipoEstado = 'A' THEN 0 ELSE SUM(dbo.T_PresupuestoDetalle.Cantidad * dbo.T_PresupuestoDetalle.PrecioUnitario)"
  },
  {
   "off": "0x5a22c",
   "cod": "utf16",
   "texto": "END AS TotalGral, dbo.T_Presupuesto.FechaCanc, dbo.T_Presupuesto.IdCondicionVenta, dbo.M_Cliente.Descripcion, dbo.M_Cliente.RUC,"
  },
  {
   "off": "0x5a334",
   "cod": "utf16",
   "texto": "dbo.T_Presupuesto.Obs , dbo.T_Presupuesto.IdArqueo, dbo.T_Presupuesto.TipoImpresion, dbo.T_Presupuesto.IdUsuario"
  },
  {
   "off": "0x5a514",
   "cod": "utf16",
   "texto": "dbo.T_PresupuestoDetalle ON dbo.T_Presupuesto.IdPresupuesto = dbo.T_PresupuestoDetalle.IdPresupuesto"
  },
  {
   "off": "0x5a718",
   "cod": "utf16",
   "texto": "ELSE 0 END) END AS TotalGral5,"
  },
  {
   "off": "0x5a7d0",
   "cod": "utf16",
   "texto": "WHERE IdProducto ="
  },
  {
   "off": "0x5a800",
   "cod": "utf16",
   "texto": "dbo.T_Presupuesto.IdPresupuesto, dbo.T_Presupuesto.TipoEstado, dbo.T_Presupuesto.FechaCanc, dbo.T_Presupuesto.IdCondicionVenta,"
  },
  {
   "off": "0x5a908",
   "cod": "utf16",
   "texto": "'110' AS TIPO_COMPROBANTE, dbo.T_NotaCreditoCliente.Fecha, dbo.T_NotaCreditoCliente.Timbrado, dbo.V_RG90_2n.NUMERO,"
  },
  {
   "off": "0x5a9f8",
   "cod": "utf16",
   "texto": "dbo.T_Presupuesto.IdArqueo, dbo.M_Cliente.Descripcion, dbo.T_Presupuesto.Obs, dbo.M_Cliente.RUC, dbo.T_Presupuesto.TipoImpresion,"
  },
  {
   "off": "0x5ab9c",
   "cod": "utf16",
   "texto": "ELSE 0 END) END AS TotalGral10,"
  },
  {
   "off": "0x5add4",
   "cod": "utf16",
   "texto": "CASE dbo.T_NotaCreditoCliente.TipoEstado WHEN 'A' THEN 0 ELSE (CASE dbo.T_NotaCreditoClienteDetalle.IdImpuesto WHEN 2 THEN SUM(dbo.T_NotaCreditoClienteDetalle.Cantidad * (dbo.T_NotaCreditoClienteDetalle.PrecioUnitario))"
  },
  {
   "off": "0x5afb8",
   "cod": "utf16",
   "texto": "CASE dbo.T_NotaCreditoCliente.TipoEstado WHEN 'A' THEN 0 ELSE (CASE dbo.T_NotaCreditoClienteDetalle.IdImpuesto WHEN 3 THEN SUM(dbo.T_NotaCreditoClienteDetalle.Cantidad * (dbo.T_NotaCreditoClienteDetalle.PrecioUnitario))"
  },
  {
   "off": "0x5b178",
   "cod": "utf16",
   "texto": "Introduzca  TipoCaja"
  },
  {
   "off": "0x5b1a8",
   "cod": "utf16",
   "texto": "CASE dbo.T_NotaCreditoCliente.TipoEstado WHEN 'A' THEN 0 ELSE (CASE dbo.T_NotaCreditoClienteDetalle.IdImpuesto WHEN 1 THEN SUM(dbo.T_NotaCreditoClienteDetalle.Cantidad * dbo.T_NotaCreditoClienteDetalle.PrecioUnitario)"
  },
  {
   "off": "0x5b364",
   "cod": "utf16",
   "texto": "Introduzca  TipoSucu"
  },
  {
   "off": "0x5b394",
   "cod": "utf16",
   "texto": "ELSE 0 END) END AS TotalGralE, SUM(CASE dbo.T_NotaCreditoCliente.TipoEstado WHEN 'A' THEN 0 ELSE (dbo.T_NotaCreditoClienteDetalle.Cantidad * dbo.T_NotaCreditoClienteDetalle.PrecioUnitario) END) AS TotalGral,"
  },
  {
   "off": "0x5b53c",
   "cod": "utf16",
   "texto": "No Existen Registros"
  },
  {
   "off": "0x5b588",
   "cod": "utf16",
   "texto": "3 AS CondVenta, dbo.V_RG90_2.NUMERO AS NroFactura, dbo.T_NotaCreditoCliente.IdUsuario, dbo.T_NotaCreditoCliente.FechaReg"
  },
  {
   "off": "0x5b6e4",
   "cod": "utf16",
   "texto": "dbo.T_NotaCreditoCliente INNER JOIN"
  },
  {
   "off": "0x5b734",
   "cod": "utf16",
   "texto": "Exportación Terminada -"
  },
  {
   "off": "0x5b76c",
   "cod": "utf16",
   "texto": "dbo.T_NotaCreditoClienteDetalle ON dbo.T_NotaCreditoCliente.IdNotaCreditoCliente = dbo.T_NotaCreditoClienteDetalle.IdNotaCreditoCliente INNER JOIN"
  },
  {
   "off": "0x5b898",
   "cod": "utf16",
   "texto": "URGENTE agregar  T_FacturaCliente  TipoImpresion char(1) 'N'"
  },
  {
   "off": "0x5b958",
   "cod": "utf16",
   "texto": "dbo.V_RG90_2n ON dbo.T_NotaCreditoCliente.IdNotaCreditoCliente = dbo.V_RG90_2n.IdNotaCreditoCliente LEFT OUTER JOIN"
  },
  {
   "off": "0x5ba48",
   "cod": "utf16",
   "texto": "dbo.V_RG90_2.Numero , dbo.V_RG90_Cliente.RG90_IDENTIFICADOR, dbo.V_RG90_Cliente.RG90_RUC, dbo.V_RG90_Cliente.RG90_RAZONSOCIAL"
  },
  {
   "off": "0x5bb50",
   "cod": "utf16",
   "texto": "dbo.V_RG90_Cliente ON dbo.T_NotaCreditoCliente.IdCliente = dbo.V_RG90_Cliente.IdCliente ON dbo.V_RG90_2.IdFacturaCliente = dbo.T_NotaCreditoCliente.IdFacturaCliente"
  },
  {
   "off": "0x5bca0",
   "cod": "utf16",
   "texto": "URGENTE agregar  T_FacturaCliente  TipoCaja char(3) '001'"
  },
  {
   "off": "0x5bf34",
   "cod": "utf16",
   "texto": "dbo.T_NotaCreditoClienteDetalle.IdImpuesto, dbo.V_RG90_2n.NUMERO, dbo.T_NotaCreditoCliente.TipoEstado, dbo.T_NotaCreditoCliente.IdUsuario, dbo.T_NotaCreditoCliente.FechaReg, dbo.T_NotaCreditoCliente.Timbrado,"
  },
  {
   "off": "0x5c1fc",
   "cod": "utf16",
   "texto": "Verifique la existencia de del EXCEL para la Exportación"
  },
  {
   "off": "0x5c304",
   "cod": "utf16",
   "texto": "Introduzca DESDE NroFacturaCliente. IMPORTANTE: ESTE NroFacturaCliente DEBE DE SER EL PRIMER NRO DE MF_Fecha. SINO OCURRIRA ERRORES QUE YA NO PODRA CORREGIR. REALICE COPIA DE SEGURIDAD DE LA DB"
  },
  {
   "off": "0x5c4b4",
   "cod": "utf16",
   "texto": "Permisos del Sistema"
  },
  {
   "off": "0x5c5b8",
   "cod": "utf16",
   "texto": "' AND TipoCaja = '"
  },
  {
   "off": "0x5c5e4",
   "cod": "utf16",
   "texto": "' AND NroFacturaCliente > 0 AND Fecha >= '"
  },
  {
   "off": "0x5c640",
   "cod": "utf16",
   "texto": "' ORDER BY Fecha"
  },
  {
   "off": "0x5c668",
   "cod": "utf16",
   "texto": "WHERE IdFacturaCliente ="
  },
  {
   "off": "0x5caac",
   "cod": "utf16",
   "texto": "END AS IDENTIFICACION, dbo.M_Cliente.Descripcion AS RAZON_SOCIAL, '109' AS TIPO_COMPROBANTE, dbo.T_FacturaCliente.Fecha, dbo.T_FacturaCliente.Timbrado, dbo.V_RG90_2.NUMERO,"
  },
  {
   "off": "0x5cc8c",
   "cod": "utf16",
   "texto": "CASE dbo.T_FacturaCliente.TipoEstado WHEN 'A' THEN 0 ELSE (CASE dbo.T_FacturaClienteDetalle.IdImpuesto WHEN 2 THEN SUM(dbo.T_FacturaClienteDetalle.Cantidad * (dbo.T_FacturaClienteDetalle.PrecioUnitario)) ELSE 0 END)"
  },
  {
   "off": "0x5ce44",
   "cod": "utf16",
   "texto": "END AS TotalGral10,"
  },
  {
   "off": "0x5ce80",
   "cod": "utf16",
   "texto": "END AS TotalGral5, CASE dbo.T_FacturaCliente.TipoEstado WHEN 'A' THEN 0 ELSE (CASE dbo.T_FacturaClienteDetalle.IdImpuesto WHEN 1 THEN SUM(dbo.T_FacturaClienteDetalle.Cantidad * dbo.T_FacturaClienteDetalle.PrecioUnitario)"
  },
  {
   "off": "0x5d070",
   "cod": "utf16",
   "texto": "ELSE 0 END) END AS TotalGralE, SUM(CASE dbo.T_FacturaCliente.TipoEstado WHEN 'A' THEN 0 ELSE (dbo.T_FacturaClienteDetalle.Cantidad * dbo.T_FacturaClienteDetalle.PrecioUnitario) END) AS TotalGral,"
  },
  {
   "off": "0x5d260",
   "cod": "utf16",
   "texto": "CASE dbo.T_FacturaCliente.TipoFactura WHEN 'C' THEN 1 ELSE 2 END AS CondVenta, dbo.T_FacturaCliente.IdUsuario, dbo.T_FacturaCliente.FechaReg"
  },
  {
   "off": "0x5d448",
   "cod": "utf16",
   "texto": "dbo.T_FacturaClienteDetalle ON dbo.T_FacturaCliente.IdFacturaCliente = dbo.T_FacturaClienteDetalle.IdFacturaCliente INNER JOIN"
  },
  {
   "off": "0x5d54c",
   "cod": "utf16",
   "texto": "dbo.V_RG90_2 ON dbo.T_FacturaCliente.IdFacturaCliente = dbo.V_RG90_2.IdFacturaCliente LEFT OUTER JOIN"
  },
  {
   "off": "0x5d638",
   "cod": "utf16",
   "texto": "dbo.M_Cliente.RUC, dbo.M_Cliente.Descripcion, CASE WHEN LEN(dbo.M_Cliente.RUC) < 5 THEN '0' ELSE SUBSTRING(dbo.M_Cliente.RUC, 1, LEN(dbo.M_Cliente.RUC) - 2) END, dbo.T_FacturaClienteDetalle.IdImpuesto,"
  },
  {
   "off": "0x5d824",
   "cod": "utf16",
   "texto": "dbo.V_RG90_2.Numero , dbo.T_FacturaCliente.TipoEstado, dbo.T_FacturaCliente.IdUsuario, dbo.T_FacturaCliente.FechaReg, dbo.T_FacturaCliente.Timbrado"
  },
  {
   "off": "0x5d954",
   "cod": "utf16",
   "texto": "Desea cambiar las Vistas de IVA"
  },
  {
   "off": "0x5d998",
   "cod": "utf16",
   "texto": "Desea Cambiar las Vistas"
  },
  {
   "off": "0x5dbf8",
   "cod": "utf16",
   "texto": "dbo.T_NotaCreditoCliente.TipoEstado, dbo.T_NotaCreditoCliente.IdCliente, dbo.M_Cliente.IdTipoCliente, dbo.T_FacturaCliente.IdVendedor,"
  },
  {
   "off": "0x5dd0c",
   "cod": "utf16",
   "texto": "dbo.T_NotaCreditoCliente.IdFacturaCliente = dbo.T_FacturaClienteDetalle.IdFacturaCliente LEFT OUTER JOIN"
  },
  {
   "off": "0x5dde4",
   "cod": "utf16",
   "texto": "SUM(dbo.T_NotaCreditoClienteDetalle.Cantidad * dbo.T_NotaCreditoClienteDetalle.PrecioUnitario) * - 1 AS TotalGral,"
  },
  {
   "off": "0x5ded0",
   "cod": "utf16",
   "texto": "/ 1.1)) * - 1 WHEN 3 THEN SUM(dbo.T_NotaCreditoClienteDetalle.Cantidad * (dbo.T_FacturaClienteDetalle.PrecioCompra / 1.05))"
  },
  {
   "off": "0x5dfd0",
   "cod": "utf16",
   "texto": "TotalGral10 = CASE dbo.T_NotaCreditoClienteDetalle.IdImpuesto WHEN 1 THEN SUM(dbo.T_NotaCreditoClienteDetalle.Cantidad * (dbo.T_NotaCreditoClienteDetalle.PrecioUnitario"
  },
  {
   "off": "0x5e1b8",
   "cod": "utf16",
   "texto": "TotalGral5 = CASE dbo.T_NotaCreditoClienteDetalle.IdImpuesto WHEN 3 THEN SUM(dbo.T_NotaCreditoClienteDetalle.Cantidad * (dbo.T_NotaCreditoClienteDetalle.PrecioUnitario"
  },
  {
   "off": "0x5e35c",
   "cod": "utf16",
   "texto": "Depositos Productos"
  },
  {
   "off": "0x5e3a0",
   "cod": "utf16",
   "texto": "TotalGralE = CASE dbo.T_NotaCreditoClienteDetalle.IdImpuesto WHEN 2 THEN SUM(dbo.T_NotaCreditoClienteDetalle.Cantidad * dbo.T_NotaCreditoClienteDetalle.PrecioUnitario)"
  },
  {
   "off": "0x5e57c",
   "cod": "utf16",
   "texto": "TotalCosto = CASE dbo.T_NotaCreditoClienteDetalle.IdImpuesto WHEN 1 THEN SUM(dbo.T_NotaCreditoClienteDetalle.Cantidad * (dbo.T_FacturaClienteDetalle.PrecioCompra"
  },
  {
   "off": "0x5e6c8",
   "cod": "utf16",
   "texto": "Filtrado Especial de Movimientos de Productos - Historico"
  },
  {
   "off": "0x5e760",
   "cod": "utf16",
   "texto": "* - 1 WHEN 2 THEN SUM(dbo.T_NotaCreditoClienteDetalle.Cantidad * dbo.T_FacturaClienteDetalle.PrecioCompra) * - 1 ELSE 0 END"
  },
  {
   "off": "0x5e940",
   "cod": "utf16",
   "texto": "dbo.T_NotaCreditoCliente.IdNotaCreditoCliente = dbo.T_NotaCreditoClienteDetalle.IdNotaCreditoCliente LEFT OUTER JOIN"
  },
  {
   "off": "0x5ea30",
   "cod": "utf16",
   "texto": "dbo.T_FacturaClienteDetalle ON dbo.T_NotaCreditoClienteDetalle.IdProducto = dbo.T_FacturaClienteDetalle.IdProducto AND"
  },
  {
   "off": "0x5eb34",
   "cod": "utf16",
   "texto": "dbo.M_Cliente ON dbo.T_NotaCreditoCliente.IdCliente = dbo.M_Cliente.IdCliente LEFT OUTER JOIN"
  },
  {
   "off": "0x5ebf8",
   "cod": "utf16",
   "texto": "dbo.T_FacturaCliente ON dbo.T_NotaCreditoCliente.IdFacturaCliente = dbo.T_FacturaCliente.IdFacturaCliente"
  },
  {
   "off": "0x5ee24",
   "cod": "utf16",
   "texto": "WHEN 2 THEN SUM(dbo.T_FacturaClienteDetalle.Cantidad * dbo.T_FacturaClienteDetalle.PrecioCompra) ELSE 0 END"
  },
  {
   "off": "0x5ef18",
   "cod": "utf16",
   "texto": "dbo.T_NotaCreditoCliente.IdNotaCreditoCliente, dbo.T_NotaCreditoCliente.TipoEstado, dbo.M_Cliente.IdTipoCliente, dbo.T_FacturaCliente.IdVendedor,"
  },
  {
   "off": "0x5f280",
   "cod": "utf16",
   "texto": "Usted No esta Habilitado a Accecer a este Modulo."
  },
  {
   "off": "0x5f2ec",
   "cod": "utf16",
   "texto": "dbo.T_FacturaCliente.TipoEstado, dbo.T_FacturaCliente.IdCliente, dbo.M_Cliente.IdTipoCliente, dbo.T_FacturaCliente.IdVendedor, SUM(dbo.T_FacturaClienteDetalle.Cantidad * dbo.T_FacturaClienteDetalle.PrecioUnitario) AS TotalGral,"
  },
  {
   "off": "0x5f4e4",
   "cod": "utf16",
   "texto": "TotalGral10 = CASE dbo.T_FacturaClienteDetalle.IdImpuesto WHEN 1 THEN SUM(dbo.T_FacturaClienteDetalle.Cantidad * (dbo.T_FacturaClienteDetalle.PrecioUnitario / 1.1)) ELSE 0 END,"
  },
  {
   "off": "0x5f64c",
   "cod": "utf16",
   "texto": "' AND TipoPermiso = 'S'"
  },
  {
   "off": "0x5f6c8",
   "cod": "utf16",
   "texto": "TotalGral5 = CASE dbo.T_FacturaClienteDetalle.IdImpuesto WHEN 3 THEN SUM(dbo.T_FacturaClienteDetalle.Cantidad * (dbo.T_FacturaClienteDetalle.PrecioUnitario / 1.05)) ELSE 0 END,"
  },
  {
   "off": "0x5f894",
   "cod": "utf16",
   "texto": "IdProducto ="
  },
  {
   "off": "0x5f8b4",
   "cod": "utf16",
   "texto": "TotalGralE = CASE dbo.T_FacturaClienteDetalle.IdImpuesto WHEN 2 THEN SUM(dbo.T_FacturaClienteDetalle.Cantidad * dbo.T_FacturaClienteDetalle.PrecioUnitario) ELSE 0 END,"
  },
  {
   "off": "0x5fa9c",
   "cod": "utf16",
   "texto": "TotalCosto = CASE dbo.T_FacturaClienteDetalle.IdImpuesto WHEN 1 THEN SUM(dbo.T_FacturaClienteDetalle.Cantidad * (dbo.T_FacturaClienteDetalle.PrecioCompra / 1.1)) WHEN 3 THEN SUM(dbo.T_FacturaClienteDetalle.Cantidad * (dbo.T_FacturaClienteDetalle.PrecioCompra / 1.05))"
  },
  {
   "off": "0x5fcbc",
   "cod": "utf16",
   "texto": "dbo.T_FacturaClienteDetalle ON dbo.T_FacturaCliente.IdFacturaCliente = dbo.T_FacturaClienteDetalle.IdFacturaCliente LEFT OUTER JOIN"
  },
  {
   "off": "0x5fdcc",
   "cod": "utf16",
   "texto": "dbo.M_Cliente ON dbo.T_FacturaCliente.IdCliente = dbo.M_Cliente.IdCliente"
  },
  {
   "off": "0x60090",
   "cod": "utf16",
   "texto": "dbo.T_FacturaCliente.IdFacturaCliente, dbo.T_FacturaCliente.TipoEstado, dbo.M_Cliente.IdTipoCliente, dbo.T_FacturaCliente.IdVendedor,"
  },
  {
   "off": "0x601a4",
   "cod": "utf16",
   "texto": "Reportes del Sistema"
  },
  {
   "off": "0x6026c",
   "cod": "utf16",
   "texto": "dbo.T_FacturaClienteDetalle.Cantidad * dbo.T_FacturaClienteDetalle.PrecioUnitario, dbo.T_FacturaClienteDetalle.IdImpuesto"
  },
  {
   "off": "0x60368",
   "cod": "utf16",
   "texto": "Consulte Clave con el Proveedor del Sistema"
  },
  {
   "off": "0x603e4",
   "cod": "utf16",
   "texto": "Formularios del Sistema"
  },
  {
   "off": "0x6059c",
   "cod": "utf16",
   "texto": "Esta Seguro de Vaciar la Tabla"
  },
  {
   "off": "0x6080c",
   "cod": "utf16",
   "texto": "Para BLOQUEAR O DESBLOQUEAR STOCK (CANTIDAD ACTUAL) introduzca la clave Correspondiente para el NroSerial.:"
  },
  {
   "off": "0x608ec",
   "cod": "utf16",
   "texto": "Consulte Clave con"
  },
  {
   "off": "0x60934",
   "cod": "utf16",
   "texto": "Clave Incorrecta, consulte con"
  },
  {
   "off": "0x60b60",
   "cod": "utf16",
   "texto": "AND S_Formulario.NombreFormulario = '"
  },
  {
   "off": "0x60e4c",
   "cod": "utf16",
   "texto": "El Arqueo ACTUAL ABIERTO es el Nro.:"
  },
  {
   "off": "0x612a4",
   "cod": "utf16",
   "texto": "Informes de las Ventas por Productos y Fechas"
  },
  {
   "off": "0x61664",
   "cod": "utf16",
   "texto": "Informes de las Ventas por Cliente, Vendedor, Ciudad y Fechas"
  },
  {
   "off": "0x618ec",
   "cod": "utf16",
   "texto": "Busqueda o Filtrado Especial de Facturas Firmadas"
  },
  {
   "off": "0x61998",
   "cod": "utf16",
   "texto": "Busqueda o Filtrado Especial de Facturas Retiradas/Cobradas"
  },
  {
   "off": "0x61ac0",
   "cod": "utf16",
   "texto": "Desea Eliminar V_ProductoPrVentPrComp"
  },
  {
   "off": "0x61b68",
   "cod": "utf16",
   "texto": "Desea Crear V_ProductoPrVentPrComp"
  },
  {
   "off": "0x623f8",
   "cod": "utf16",
   "texto": "No reconosco este Formato de Numerico. Vuelva a Intentarlo."
  },
  {
   "off": "0x62474",
   "cod": "utf16",
   "texto": "No reconosco este Formato de Fecha. Vuelva a Intentarlo."
  },
  {
   "off": "0x62524",
   "cod": "utf16",
   "texto": "Saldo Parcial"
  },
  {
   "off": "0x6255c",
   "cod": "utf16",
   "texto": "Favor verificar si el Registro fue grabado correctamente"
  },
  {
   "off": "0x625d8",
   "cod": "utf16",
   "texto": "Al eliminar este Registro estará eliminando permanentemente este y todos los registros que se encuentran relacionados con el mismo. Esta seguro de Eliminar este Registro."
  },
  {
   "off": "0x62734",
   "cod": "utf16",
   "texto": "Eliminación de Registro"
  },
  {
   "off": "0x62768",
   "cod": "utf16",
   "texto": "Este Registro acaba de ser Eliminado"
  },
  {
   "off": "0x62d5c",
   "cod": "utf16",
   "texto": ";Integrated Security=SSPI;Encrypt=Optional;TrustServerCertificate=yes;"
  },
  {
   "off": "0x62e20",
   "cod": "utf16",
   "texto": "SET LANGUAGE Spanish"
  },
  {
   "off": "0x62e50",
   "cod": "utf16",
   "texto": "SET DATEFORMAT dmy"
  },
  {
   "off": "0x62e90",
   "cod": "utf16",
   "texto": ". Verificar la direccion de la Dase de Datos."
  },
  {
   "off": "0x62f8c",
   "cod": "utf16",
   "texto": "Este Valor No se puede aceptar porque exede el Valor Actual de:"
  },
  {
   "off": "0x63014",
   "cod": "utf16",
   "texto": "Código No Existe. Verificar"
  },
  {
   "off": "0x63050",
   "cod": "utf16",
   "texto": ". Favor verificar si la Transacción fue realizada correctamente"
  },
  {
   "off": "0x63178",
   "cod": "utf16",
   "texto": "AND TipoFactura = 'R'"
  },
  {
   "off": "0x631ac",
   "cod": "utf16",
   "texto": "Este Monto no es aceptado porque el Saldo Real de la Factura Nro.:"
  },
  {
   "off": "0x63250",
   "cod": "utf16",
   "texto": "Factuta No Existe. Fabor Verificar"
  },
  {
   "off": "0x63360",
   "cod": "utf16",
   "texto": "AND [Codigo del Proveedor] ="
  },
  {
   "off": "0x634a4",
   "cod": "utf16",
   "texto": "No se puede Aceptar este Valor porque superar el Limite"
  },
  {
   "off": "0x63a70",
   "cod": "utf16",
   "texto": "es Negativo. El Valor Actual es de:"
  },
  {
   "off": "0x63b5c",
   "cod": "utf16",
   "texto": ". No puede vender"
  },
  {
   "off": "0x63b88",
   "cod": "utf16",
   "texto": "Producto - Lote No Existen. Verificar"
  },
  {
   "off": "0x63c4c",
   "cod": "utf16",
   "texto": "Deposito No Existen. Verificar"
  },
  {
   "off": "0x63d00",
   "cod": "utf16",
   "texto": "Producto Lote No Existen. Verificar"
  },
  {
   "off": "0x63df8",
   "cod": "utf16",
   "texto": "AND IdProductoLote ="
  },
  {
   "off": "0x63ebc",
   "cod": "utf16",
   "texto": "Deposito o Producto - Lote No Existen. Verificar"
  },
  {
   "off": "0x63fbc",
   "cod": "utf16",
   "texto": "Con esta Transacción el StockActual es Negativo. El StockActual seria de:"
  },
  {
   "off": "0x641cc",
   "cod": "utf16",
   "texto": "Producto-Lote No Existen. Verificar"
  },
  {
   "off": "0x642ac",
   "cod": "utf16",
   "texto": "Este Combo No tiene Componentes. Verificar"
  },
  {
   "off": "0x64318",
   "cod": "utf16",
   "texto": "WHERE IdProducto ="
  },
  {
   "off": "0x64348",
   "cod": "utf16",
   "texto": "Con esta Transacción la Cantidad Actual seria Negativa."
  },
  {
   "off": "0x6444c",
   "cod": "utf16",
   "texto": "Con esta Transacción el Existencia es Negativo. La Existencia Actual es de:"
  },
  {
   "off": "0x645fc",
   "cod": "utf16",
   "texto": "AND IdProducto ="
  },
  {
   "off": "0x64654",
   "cod": "utf16",
   "texto": "WHERE IdDeposito ="
  },
  {
   "off": "0x64770",
   "cod": "utf16",
   "texto": "Cuenta Corriente No Existen. Verificar"
  },
  {
   "off": "0x647c4",
   "cod": "utf16",
   "texto": "Con esta Transacción el Monto Minimo de esta Cuenta es Superado. La Monto seria de:"
  },
  {
   "off": "0x64874",
   "cod": "utf16",
   "texto": "y el Minimo aceptado es de:"
  },
  {
   "off": "0x648b8",
   "cod": "utf16",
   "texto": "Con esta Transacción el Monto es Negativo. La Monto seria de:"
  },
  {
   "off": "0x649d4",
   "cod": "utf16",
   "texto": "Cuenta Bancaria No Existen. Verificar"
  },
  {
   "off": "0x64aa4",
   "cod": "utf16",
   "texto": "Con esta Transacción el Saldo de esta Cuenta es menor al Saldo Minimo Establecido. La Saldo Minimo seria de:"
  },
  {
   "off": "0x64b84",
   "cod": "utf16",
   "texto": "El Minimo aceptado es de:"
  },
  {
   "off": "0x64bc0",
   "cod": "utf16",
   "texto": ". Desea Continuar"
  },
  {
   "off": "0x64c14",
   "cod": "utf16",
   "texto": "WHERE IdCuentaBancaria ="
  },
  {
   "off": "0x65290",
   "cod": "utf16",
   "texto": "WHERE IdUsuario = -1"
  },
  {
   "off": "0x6541c",
   "cod": "utf16",
   "texto": "- Descripcion:"
  },
  {
   "off": "0x65440",
   "cod": "utf16",
   "texto": "Para registrar introduzca la clave Correspondiente para el NroSerial.:"
  },
  {
   "off": "0x6559c",
   "cod": "utf16",
   "texto": "El sistema ya se encuentra Habilitado, acceda de nuevo"
  },
  {
   "off": "0x65610",
   "cod": "utf16",
   "texto": "El sistema ya se encuentra Habilitado"
  },
  {
   "off": "0x6574c",
   "cod": "utf16",
   "texto": "esta IMPRESA"
  },
  {
   "off": "0x65770",
   "cod": "utf16",
   "texto": "No se puede Modificar esta Transaccion"
  },
  {
   "off": "0x657c4",
   "cod": "utf16",
   "texto": "porque fue Gravado hace mas"
  },
  {
   "off": "0x6589c",
   "cod": "utf16",
   "texto": "La Transacción"
  },
  {
   "off": "0x658e8",
   "cod": "utf16",
   "texto": "esta ANULADA"
  },
  {
   "off": "0x65b1c",
   "cod": "utf16",
   "texto": "Este documento PDF se guardó en la siguiente carpeta:"
  },
  {
   "off": "0x65b8c",
   "cod": "utf16",
   "texto": "Desea visualizar este PDF...?"
  },
  {
   "off": "0x65bcc",
   "cod": "utf16",
   "texto": "Documento PDF"
  },
  {
   "off": "0x65d20",
   "cod": "utf16",
   "texto": "Verificar la direccion de la Dase de Datos para la sentencia"
  },
  {
   "off": "0x65db0",
   "cod": "utf16",
   "texto": "Error al ejecutar la consulta:"
  },
  {
   "off": "0x65e68",
   "cod": "utf16",
   "texto": "' AND (xtype = 'U' OR xtype = 'V')"
  },
  {
   "off": "0x662fc",
   "cod": "utf16",
   "texto": "La clave de seguridad No es Correcta. Vuelva a Intentarlo"
  },
  {
   "off": "0x663bc",
   "cod": "utf16",
   "texto": "La clave de seguridad No puede ser Vacío"
  },
  {
   "off": "0x66414",
   "cod": "utf16",
   "texto": "Esta seguro de cambiar su clave de seguridad Si/No"
  },
  {
   "off": "0x66480",
   "cod": "utf16",
   "texto": "La clave de seguridad no es igual a la Nueva. Vuelva a Intentarlo"
  },
  {
   "off": "0x66508",
   "cod": "utf16",
   "texto": "Modulos solo para el Soporte Tecnico"
  },
  {
   "off": "0x66d28",
   "cod": "utf16",
   "texto": "dbo.T_FacturaCliente.IdFacturaCliente = dbo.T_FacturaClienteDetalle.IdFacturaCliente INNER JOIN dbo.M_Cliente ON dbo.T_FacturaCliente.IdCliente = dbo.M_Cliente.IdCliente INNER JOIN dbo.M_Producto ON dbo.T_FacturaClienteDetalle.IdProducto = dbo.M_Producto.IdProducto LEFT OUTER JOIN dbo.M_CondicionVenta ON dbo.T_FacturaCliente.IdCondicionVenta = dbo.M_CondicionVenta.IdCondicionVenta LEFT OUTER JOIN dbo.S_Usuario ON dbo.T_FacturaCliente.IdUsuario = dbo.S_Usuario.IdUsuario LEFT OUTER JOIN dbo.M_Vendedor ON dbo.T_FacturaCliente.IdVendedor = dbo.M_Vendedor.IdVendedor LEFT OUTER JOIN dbo.M_TipoProducto ON dbo.M_Producto.IdTipoProducto = dbo.M_TipoProducto.IdTipoProducto LEFT OUTER JOIN dbo.M_Marca ON dbo.M_Producto.IdMarca = dbo.M_Marca.IdMarca"
  },
  {
   "off": "0x6765c",
   "cod": "utf16",
   "texto": "WHEN 'A' THEN 0 ELSE dbo.T_FacturaProveedorDetalle.Cantidad * dbo.T_FacturaProveedorDetalle.PrecioUnitario END, dbo.S_Usuario.Descripcion AS Usuario, dbo.M_TipoProducto.Descripcion AS TipoProducto, dbo.M_Marca.Descripcion AS Marca, dbo.M_CondicionVenta.Descripcion AS CondicionVenta, dbo.T_FacturaProveedor.TipoEstado, dbo.T_FacturaProveedor.FechaCanc, dbo.M_Proveedor.RUC, dbo.M_Proveedor.Direccion, dbo.M_Proveedor.Telefono, dbo.T_FacturaProveedor.IdUsuario, dbo.T_FacturaProveedor.FechaReg FROM         dbo.T_FacturaProveedor INNER JOIN dbo.T_FacturaProveedorDetalle ON"
  },
  {
   "off": "0x67adc",
   "cod": "utf16",
   "texto": "dbo.T_FacturaProveedor.IdFacturaProveedor = dbo.T_FacturaProveedorDetalle.IdFacturaProveedor INNER JOIN dbo.M_Producto ON dbo.T_FacturaProveedorDetalle.IdProducto = dbo.M_Producto.IdProducto INNER JOIN dbo.M_Proveedor ON dbo.T_FacturaProveedor.IdProveedor = dbo.M_Proveedor.IdProveedor INNER JOIN dbo.S_Usuario ON dbo.T_FacturaProveedor.IdUsuario = dbo.S_Usuario.IdUsuario LEFT OUTER JOIN dbo.M_TipoProducto ON dbo.M_Producto.IdTipoProducto = dbo.M_TipoProducto.IdTipoProducto LEFT OUTER JOIN dbo.M_Marca ON dbo.M_Producto.IdMarca = dbo.M_Marca.IdMarca LEFT OUTER JOIN dbo.M_CondicionVenta ON dbo.T_FacturaProveedor.IdCondicionVenta = dbo.M_CondicionVenta.IdCondicionVenta"
  },
  {
   "off": "0x681a8",
   "cod": "utf16",
   "texto": "dbo.T_NotaRemision LEFT OUTER JOIN"
  },
  {
   "off": "0x68218",
   "cod": "utf16",
   "texto": "dbo.M_Cliente.Descripcion AS Cliente, dbo.M_Producto.Descripcion AS Producto, dbo.T_NotaRemisionDetalle.Cantidad, dbo.T_NotaRemisionDetalle.PrecioUnitario,"
  },
  {
   "off": "0x68358",
   "cod": "utf16",
   "texto": "dbo.S_Usuario RIGHT OUTER JOIN"
  },
  {
   "off": "0x6839c",
   "cod": "utf16",
   "texto": "dbo.M_Cliente RIGHT OUTER JOIN"
  },
  {
   "off": "0x68404",
   "cod": "utf16",
   "texto": "CASE dbo.T_NotaRemision.TipoEstado WHEN 'A' THEN 0 ELSE dbo.T_NotaRemisionDetalle.Cantidad * dbo.T_NotaRemisionDetalle.PrecioUnitario END AS TotalGral,"
  },
  {
   "off": "0x6853c",
   "cod": "utf16",
   "texto": "dbo.M_Marca ON dbo.M_Producto.IdMarca = dbo.M_Marca.IdMarca RIGHT OUTER JOIN"
  },
  {
   "off": "0x685f8",
   "cod": "utf16",
   "texto": "dbo.S_Usuario.Descripcion AS Usuario, dbo.M_Repartidor.Descripcion AS Repatidor, dbo.M_TipoProducto.Descripcion AS TipoProducto,"
  },
  {
   "off": "0x68700",
   "cod": "utf16",
   "texto": "dbo.M_Producto ON dbo.M_TipoProducto.IdTipoProducto = dbo.M_Producto.IdTipoProducto LEFT OUTER JOIN"
  },
  {
   "off": "0x687ec",
   "cod": "utf16",
   "texto": "dbo.M_Marca.Descripcion AS Marca, dbo.T_NotaRemision.TipoEstado, dbo.T_NotaRemision.FechaReg, dbo.M_Cliente.RUC, dbo.M_Cliente.Telefono,"
  },
  {
   "off": "0x689d8",
   "cod": "utf16",
   "texto": "dbo.M_TipoRemision ON dbo.T_NotaRemision.IdTipoRemision = dbo.M_TipoRemision.IdTipoRemision ON"
  },
  {
   "off": "0x68a9c",
   "cod": "utf16",
   "texto": "dbo.M_Cliente.IdCliente = dbo.T_NotaRemision.IdCliente LEFT OUTER JOIN"
  },
  {
   "off": "0x68b30",
   "cod": "utf16",
   "texto": "[NroNotaRemision] [int] NOT NULL,[Fecha] [datetime] NOT NULL,"
  },
  {
   "off": "0x68bc8",
   "cod": "utf16",
   "texto": "dbo.M_Repartidor ON dbo.T_NotaRemision.IdRepartidor = dbo.M_Repartidor.IdRepartidor RIGHT OUTER JOIN"
  },
  {
   "off": "0x68c98",
   "cod": "utf16",
   "texto": "dbo.T_NotaRemisionDetalle ON dbo.T_NotaRemision.IdNotaRemision = dbo.T_NotaRemisionDetalle.IdNotaRemision ON"
  },
  {
   "off": "0x68db8",
   "cod": "utf16",
   "texto": "dbo.S_Usuario.IdUsuario = dbo.T_NotaRemision.IdUsuario ON dbo.M_Producto.IdProducto = dbo.T_NotaRemisionDetalle.IdProducto"
  },
  {
   "off": "0x68fa8",
   "cod": "utf16",
   "texto": "[IdCliente] [int] NULL, [IdRepartidor] [int] NULL,"
  },
  {
   "off": "0x69014",
   "cod": "utf16",
   "texto": "[IdTipoRemision] [int] NULL, [TipoTransaccion] [nchar](1) NULL,"
  },
  {
   "off": "0x6909c",
   "cod": "utf16",
   "texto": "[Receptor] [nvarchar](150) NULL,[TipoEstado] [char](1) NULL,"
  },
  {
   "off": "0x6911c",
   "cod": "utf16",
   "texto": "[Obs] [nvarchar](150) NULL, [IdUsuario] [int] NULL,"
  },
  {
   "off": "0x6918c",
   "cod": "utf16",
   "texto": "[FechaReg] [datetime] NULL, CONSTRAINT [PK_T_NotaRemision] PRIMARY KEY CLUSTERED"
  },
  {
   "off": "0x69234",
   "cod": "utf16",
   "texto": "GO ALTER TABLE [dbo].[T_NotaRemision]  WITH NOCHECK ADD  CONSTRAINT [FK_T_NotaRemision_M_Cliente] FOREIGN KEY([IdCliente])"
  },
  {
   "off": "0x69348",
   "cod": "utf16",
   "texto": "([IdNotaRemision] Asc)WITH (PAD_INDEX  = OFF, STATISTICS_NORECOMPUTE  = OFF, IGNORE_DUP_KEY = OFF, ALLOW_ROW_LOCKS  = ON, ALLOW_PAGE_LOCKS  = ON) ON [PRIMARY] ON [PRIMARY] GO SET ANSI_PADDING OFF"
  },
  {
   "off": "0x694d8",
   "cod": "utf16",
   "texto": "References [dbo].[M_Cliente]([IdCliente])"
  },
  {
   "off": "0x69534",
   "cod": "utf16",
   "texto": "GO ALTER TABLE [dbo].[T_NotaRemision] CHECK CONSTRAINT [FK_T_NotaRemision_M_Cliente]"
  },
  {
   "off": "0x695e4",
   "cod": "utf16",
   "texto": "GO ALTER TABLE [dbo].[T_NotaRemision]  WITH NOCHECK ADD  CONSTRAINT [FK_T_NotaRemision_M_Repartidor] FOREIGN KEY([IdRepartidor])"
  },
  {
   "off": "0x696ec",
   "cod": "utf16",
   "texto": "References [dbo].[M_Repartidor]([IdRepartidor])"
  },
  {
   "off": "0x69754",
   "cod": "utf16",
   "texto": "GO ALTER TABLE [dbo].[T_NotaRemision] CHECK CONSTRAINT [FK_T_NotaRemision_M_Repartidor]"
  },
  {
   "off": "0x6980c",
   "cod": "utf16",
   "texto": "GO ALTER TABLE [dbo].[T_NotaRemision] CHECK CONSTRAINT [FK_T_NotaRemision_M_TipoRemision]"
  },
  {
   "off": "0x698dc",
   "cod": "utf16",
   "texto": "GO ALTER TABLE [dbo].[T_NotaRemision]  WITH NOCHECK ADD  CONSTRAINT [FK_T_NotaRemision_M_TipoRemision] FOREIGN KEY([IdTipoRemision])"
  },
  {
   "off": "0x699ec",
   "cod": "utf16",
   "texto": "References [dbo].[M_TipoRemision]([IdTipoRemision])"
  },
  {
   "off": "0x69a5c",
   "cod": "utf16",
   "texto": "Numero de Usuario No Existe"
  },
  {
   "off": "0x69ac8",
   "cod": "utf16",
   "texto": "GO ALTER TABLE [dbo].[T_NotaRemision]  WITH NOCHECK ADD  CONSTRAINT [FK_T_NotaRemision_T_NotaRemision] FOREIGN KEY([IdNotaRemision])"
  },
  {
   "off": "0x69bd8",
   "cod": "utf16",
   "texto": "References [dbo].[T_NotaRemision]([IdNotaRemision])"
  },
  {
   "off": "0x69cb8",
   "cod": "utf16",
   "texto": "GO ALTER TABLE [dbo].[T_NotaRemision] CHECK CONSTRAINT [FK_T_NotaRemision_T_NotaRemision]"
  },
  {
   "off": "0x69eac",
   "cod": "utf16",
   "texto": "[IdNotaRemision] [int] NOT NULL, [Cantidad] [float] NOT NULL,"
  },
  {
   "off": "0x69f30",
   "cod": "utf16",
   "texto": "[IdProducto] [int] NOT NULL, [IdImpuesto] [int] NOT NULL,"
  },
  {
   "off": "0x69fac",
   "cod": "utf16",
   "texto": "[PrecioUnitario] [float] NOT NULL, [PrecioVenta] [float] NULL,"
  },
  {
   "off": "0x6a030",
   "cod": "utf16",
   "texto": "Ingresar CodigoRBD del PIN ="
  },
  {
   "off": "0x6a094",
   "cod": "utf16",
   "texto": "[PrecioCompra] [float] NULL, [TipoEstado] [char](1) NULL,"
  },
  {
   "off": "0x6a110",
   "cod": "utf16",
   "texto": "[IdUsuario] [int] NULL, [FechaReg] [datetime] NULL,"
  },
  {
   "off": "0x6a180",
   "cod": "utf16",
   "texto": "CONSTRAINT [PK_T_NotaRemisionDetalle] PRIMARY KEY CLUSTERED"
  },
  {
   "off": "0x6a280",
   "cod": "utf16",
   "texto": "([IdNotaRemisionDetalle] Asc)WITH (PAD_INDEX  = OFF, STATISTICS_NORECOMPUTE  = OFF, IGNORE_DUP_KEY = OFF, ALLOW_ROW_LOCKS  = ON, ALLOW_PAGE_LOCKS  = ON) ON [PRIMARY]"
  },
  {
   "off": "0x6a584",
   "cod": "utf16",
   "texto": "dbo.T_PagoCliente ON dbo.T_PagoClienteCheque.IdPagoCliente = dbo.T_PagoCliente.IdPagoCliente"
  },
  {
   "off": "0x6a664",
   "cod": "utf16",
   "texto": "References [dbo].[M_Impuesto]([IdImpuesto])GO ALTER TABLE [dbo].[T_NotaRemisionDetalle] CHECK CONSTRAINT [FK_T_NotaRemisionDetalle_M_Impuesto]"
  },
  {
   "off": "0x6a84c",
   "cod": "utf16",
   "texto": "GO ALTER TABLE [dbo].[T_NotaRemisionDetalle]  WITH NOCHECK ADD  CONSTRAINT [FK_T_NotaRemisionDetalle_M_Producto] FOREIGN KEY([IdProducto])"
  },
  {
   "off": "0x6a968",
   "cod": "utf16",
   "texto": "dbo.M_TipoProducto ON dbo.M_Producto.IdTipoProducto = dbo.M_TipoProducto.IdTipoProducto"
  },
  {
   "off": "0x6aa20",
   "cod": "utf16",
   "texto": "IdDeposito ="
  },
  {
   "off": "0x6aa40",
   "cod": "utf16",
   "texto": "References [dbo].[M_Producto]([IdProducto]) GO ALTER TABLE [dbo].[T_NotaRemisionDetalle] CHECK CONSTRAINT [FK_T_NotaRemisionDetalle_M_Producto]"
  },
  {
   "off": "0x6ab68",
   "cod": "utf16",
   "texto": "dbo.S_Usuario ON dbo.T_NotaRemisionDetalleSerial.IdUsuario = dbo.S_Usuario.IdUsuario LEFT OUTER JOIN"
  },
  {
   "off": "0x6ac38",
   "cod": "utf16",
   "texto": "GO ALTER TABLE [dbo].[T_NotaRemisionDetalle]  WITH NOCHECK ADD  CONSTRAINT [FK_T_NotaRemisionDetalle_T_NotaRemision] FOREIGN KEY([IdNotaRemision])"
  },
  {
   "off": "0x6add8",
   "cod": "utf16",
   "texto": "La aplicacion ha sido cancelada"
  },
  {
   "off": "0x6ae28",
   "cod": "utf16",
   "texto": "References [dbo].[T_NotaRemision]([IdNotaRemision]) GO ALTER TABLE [dbo].[T_NotaRemisionDetalle] CHECK CONSTRAINT [FK_T_NotaRemisionDetalle_T_NotaRemision]"
  },
  {
   "off": "0x6b1a0",
   "cod": "utf16",
   "texto": "esta es la version de este sistema"
  },
  {
   "off": "0x6b400",
   "cod": "utf16",
   "texto": "dbo.M_TipoProducto.Descripcion AS DescripcionTipoProducto, dbo.T_NotaRemisionDetalleSerial.Serial, dbo.T_NotaRemisionDetalleSerial.Obs,"
  },
  {
   "off": "0x6b518",
   "cod": "utf16",
   "texto": "dbo.M_TipoRemision ON dbo.T_NotaRemision.IdTipoRemision = dbo.M_TipoRemision.IdTipoRemision INNER JOIN"
  },
  {
   "off": "0x6b5ec",
   "cod": "utf16",
   "texto": "dbo.M_TipoRemision.Descripcion AS DescripcionTipoRemision, dbo.T_NotaRemision.TipoEstado, dbo.M_Cliente.Descripcion AS DescripcionCliente,"
  },
  {
   "off": "0x6b708",
   "cod": "utf16",
   "texto": "dbo.M_Producto ON dbo.T_NotaRemisionDetalle.IdProducto = dbo.M_Producto.IdProducto INNER JOIN"
  },
  {
   "off": "0x6b7e0",
   "cod": "utf16",
   "texto": "dbo.M_Cliente.RUC, dbo.M_Cliente.Direccion, dbo.M_Cliente.Telefono, 1 AS Cantidad, dbo.T_NotaRemisionDetalle.PrecioUnitario,"
  },
  {
   "off": "0x6b8e0",
   "cod": "utf16",
   "texto": "dbo.T_NotaRemision ON dbo.T_NotaRemisionDetalle.IdNotaRemision = dbo.T_NotaRemision.IdNotaRemision INNER JOIN"
  },
  {
   "off": "0x6b9d4",
   "cod": "utf16",
   "texto": "1 * dbo.T_NotaRemisionDetalle.PrecioUnitario AS TotalGral, dbo.M_Marca.Descripcion AS DescripcionMarca, dbo.T_NotaRemision.FechaReg,"
  },
  {
   "off": "0x6bbc0",
   "cod": "utf16",
   "texto": "dbo.T_NotaRemisionDetalle ON dbo.T_NotaRemisionDetalleSerial.IdNotaRemisionDetalle = dbo.T_NotaRemisionDetalle.IdNotaRemisionDetalle INNER JOIN"
  },
  {
   "off": "0x6bce8",
   "cod": "utf16",
   "texto": "dbo.M_Cliente ON dbo.T_NotaRemision.IdCliente = dbo.M_Cliente.IdCliente INNER JOIN"
  },
  {
   "off": "0x6bf0c",
   "cod": "utf16",
   "texto": "ESTA COMPLETAMENTE SEGURO DE EJECUTAR ESTOS CAMBIOS desde el PRECIOS DE COSTO"
  },
  {
   "off": "0x6bfac",
   "cod": "utf16",
   "texto": "dbo.T_PagoClienteCheque.FechaVenc , dbo.T_PagoClienteCheque.MontoCheque FROM dbo.T_PagoClienteCheque INNER JOIN dbo.M_Banco ON dbo.T_PagoClienteCheque.IdBanco = dbo.M_Banco.IdBanco INNER JOIN"
  },
  {
   "off": "0x6c134",
   "cod": "utf16",
   "texto": "No se puede conectar con la Base de Datos"
  },
  {
   "off": "0x6c2f8",
   "cod": "utf16",
   "texto": ")), 0), PrecioVentaMinimo = ROUND((PrecioVenta + (PrecioVenta *"
  },
  {
   "off": "0x6c518",
   "cod": "utf16",
   "texto": "Esta Seguro de CREAR/RESTAURAR la Base de Datos"
  },
  {
   "off": "0x6c588",
   "cod": "utf16",
   "texto": "dbo.V_PagoClienteFactura.Fecha , dbo.V_FacturaCliente.TotalGral FROM dbo.V_PagoClienteFactura INNER JOIN dbo.V_FacturaCliente ON dbo.V_PagoClienteFactura.IdFacturaCliente = dbo.V_FacturaCliente.IdFacturaCliente"
  },
  {
   "off": "0x6c910",
   "cod": "utf16",
   "texto": "Versión del Sistema:"
  },
  {
   "off": "0x6c964",
   "cod": "utf16",
   "texto": "dbo.V_NotaCreditoCliente.NroNotaCreditoCliente AS Descripcion, dbo.V_NotaCreditoCliente.Fecha, dbo.V_NotaCreditoCliente.TotalGral FROM dbo.V_NotaCreditoCliente INNER JOIN dbo.T_PagoClienteNotaCredito ON dbo.V_NotaCreditoCliente.IdNotaCreditoCliente = dbo.T_PagoClienteNotaCredito.IdNotaCreditoCliente"
  },
  {
   "off": "0x6cfb4",
   "cod": "utf16",
   "texto": "dbo.M_Cliente.Descripcion AS Cliente, dbo.M_Producto.CodigoBarra , dbo.M_Producto.Descripcion AS Producto, dbo.T_FacturaClienteDetalle.Cantidad,"
  },
  {
   "off": "0x6d0dc",
   "cod": "utf16",
   "texto": "dbo.M_Producto ON dbo.T_FacturaClienteDetalle.IdProducto = dbo.M_Producto.IdProducto LEFT OUTER JOIN"
  },
  {
   "off": "0x6d1ac",
   "cod": "utf16",
   "texto": "dbo.T_FacturaClienteDetalle.PrecioUnitario, TotalGral = CASE dbo.T_FacturaCliente.TipoEstado WHEN 'A' THEN 0 ELSE dbo.T_FacturaClienteDetalle.Cantidad * dbo.T_FacturaClienteDetalle.PrecioUnitario END,"
  },
  {
   "off": "0x6d344",
   "cod": "utf16",
   "texto": "Esta Seguro de CREAR Nueva Base de Datos"
  },
  {
   "off": "0x6d39c",
   "cod": "utf16",
   "texto": "dbo.S_Usuario.Descripcion AS Usuario, dbo.M_Vendedor.Descripcion AS Vendedor, dbo.M_TipoProducto.Descripcion AS TipoProducto,"
  },
  {
   "off": "0x6d4a0",
   "cod": "utf16",
   "texto": "dbo.M_Cliente ON dbo.T_FacturaCliente.IdCliente = dbo.M_Cliente.IdCliente INNER JOIN"
  },
  {
   "off": "0x6d588",
   "cod": "utf16",
   "texto": "dbo.M_Marca.Descripcion AS Marca, dbo.T_FacturaCliente.TipoEstado, dbo.T_FacturaCliente.FechaCanc, dbo.T_FacturaCliente.FechaReg,"
  },
  {
   "off": "0x6d6e4",
   "cod": "utf16",
   "texto": "dbo.M_Marca ON dbo.M_Producto.IdMarca = dbo.M_Marca.IdMarca"
  },
  {
   "off": "0x6d778",
   "cod": "utf16",
   "texto": "dbo.M_Cliente.RUC, dbo.M_Cliente.Telefono, dbo.M_Cliente.Direccion, dbo.M_CondicionVenta.Descripcion AS CondicionVenta, dbo.T_FacturaClienteDetalle.IdProducto, dbo.T_FacturaCliente.IdCliente, dbo.T_FacturaCliente.IdVendedor"
  },
  {
   "off": "0x6d970",
   "cod": "utf16",
   "texto": "dbo.M_CondicionVenta ON dbo.T_FacturaCliente.IdCondicionVenta = dbo.M_CondicionVenta.IdCondicionVenta LEFT OUTER JOIN"
  },
  {
   "off": "0x6da64",
   "cod": "utf16",
   "texto": "dbo.S_Usuario ON dbo.T_FacturaCliente.IdUsuario = dbo.S_Usuario.IdUsuario LEFT OUTER JOIN"
  },
  {
   "off": "0x6db20",
   "cod": "utf16",
   "texto": "se Creo Correctamente,"
  },
  {
   "off": "0x6db60",
   "cod": "utf16",
   "texto": "dbo.M_Vendedor ON dbo.T_FacturaCliente.IdVendedor = dbo.M_Vendedor.IdVendedor LEFT OUTER JOIN"
  },
  {
   "off": "0x6dc24",
   "cod": "utf16",
   "texto": "dbo.M_TipoProducto ON dbo.M_Producto.IdTipoProducto = dbo.M_TipoProducto.IdTipoProducto LEFT OUTER JOIN"
  },
  {
   "off": "0x6de64",
   "cod": "utf16",
   "texto": "dbo.M_Proveedor.RUC, dbo.M_Proveedor.Direccion, dbo.M_Proveedor.Telefono, dbo.T_FacturaProveedor.IdUsuario,"
  },
  {
   "off": "0x6df48",
   "cod": "utf16",
   "texto": "dbo.T_FacturaProveedor.Fecha, dbo.M_Proveedor.Descripcion,  dbo.M_Producto.CodigoBarra, dbo.M_Producto.Descripcion AS Producto, dbo.T_FacturaProveedorDetalle.Cantidad,"
  },
  {
   "off": "0x6e0a0",
   "cod": "utf16",
   "texto": "dbo.T_FacturaCliente.TipoEstado, dbo.T_FacturaCliente.IdCliente,"
  },
  {
   "off": "0x6e13c",
   "cod": "utf16",
   "texto": "dbo.T_FacturaProveedorDetalle.PrecioUnitario, TotalGral = CASE dbo.T_FacturaProveedor.TipoEstado WHEN 'A' THEN 0 ELSE dbo.T_FacturaProveedorDetalle.Cantidad * dbo.T_FacturaProveedorDetalle.PrecioUnitario END,"
  },
  {
   "off": "0x6e2e4",
   "cod": "utf16",
   "texto": "La Base de Datos"
  },
  {
   "off": "0x6e328",
   "cod": "utf16",
   "texto": "dbo.S_Usuario.Descripcion AS Usuario, dbo.M_TipoProducto.Descripcion AS TipoProducto, dbo.M_Marca.Descripcion AS Marca,"
  },
  {
   "off": "0x6e420",
   "cod": "utf16",
   "texto": "dbo.M_CondicionVenta.Descripcion AS CondicionVenta, dbo.T_FacturaProveedor.TipoEstado, dbo.T_FacturaProveedor.FechaCanc,"
  },
  {
   "off": "0x6e518",
   "cod": "utf16",
   "texto": "dbo.T_FacturaProveedor.FechaReg, dbo.T_FacturaProveedor.IdProveedor, dbo.T_FacturaProveedorDetalle.IdProducto"
  },
  {
   "off": "0x6e5fc",
   "cod": "utf16",
   "texto": "dbo.M_Proveedor ON dbo.T_FacturaProveedor.IdProveedor = dbo.M_Proveedor.IdProveedor INNER JOIN"
  },
  {
   "off": "0x6e704",
   "cod": "utf16",
   "texto": "dbo.T_FacturaProveedorDetalle ON dbo.T_FacturaProveedor.IdFacturaProveedor = dbo.T_FacturaProveedorDetalle.IdFacturaProveedor INNER JOIN"
  },
  {
   "off": "0x6e81c",
   "cod": "utf16",
   "texto": "dbo.M_Producto ON dbo.T_FacturaProveedorDetalle.IdProducto = dbo.M_Producto.IdProducto INNER JOIN"
  },
  {
   "off": "0x6e8f8",
   "cod": "utf16",
   "texto": "dbo.S_Usuario ON dbo.T_FacturaProveedor.IdUsuario = dbo.S_Usuario.IdUsuario LEFT OUTER JOIN"
  },
  {
   "off": "0x6e9b8",
   "cod": "utf16",
   "texto": "dbo.M_CondicionVenta ON dbo.T_FacturaProveedor.IdCondicionVenta = dbo.M_CondicionVenta.IdCondicionVenta"
  },
  {
   "off": "0x6ec60",
   "cod": "utf16",
   "texto": "PrecioVenta = ROUND((PrecioCompra + (PrecioCompra *"
  },
  {
   "off": "0x6ecdc",
   "cod": "utf16",
   "texto": "SUM(dbo.T_FacturaClienteDetalle.Cantidad * dbo.T_FacturaClienteDetalle.PrecioUnitario) AS TotalGral, dbo.T_FacturaCliente.FechaCanc,"
  },
  {
   "off": "0x6edec",
   "cod": "utf16",
   "texto": "dbo.T_FacturaCliente.IdCondicionVenta , dbo.T_FacturaCliente.IdVendedor"
  },
  {
   "off": "0x6f0c0",
   "cod": "utf16",
   "texto": "dbo.T_FacturaCliente.IdFacturaCliente, dbo.T_FacturaCliente.TipoEstado, dbo.T_FacturaCliente.FechaCanc, dbo.T_FacturaCliente.IdCondicionVenta,"
  },
  {
   "off": "0x6f4a0",
   "cod": "utf16",
   "texto": "dbo.T_FacturaCliente.TipoEstado , dbo.T_FacturaCliente.IdCliente, Sum(dbo.T_FacturaClienteDetalle.Cantidad * dbo.T_FacturaClienteDetalle.PrecioUnitario)"
  },
  {
   "off": "0x6f690",
   "cod": "utf16",
   "texto": "AS TotalGral, dbo.T_FacturaCliente.FechaCanc, dbo.T_FacturaCliente.IdCondicionVenta, dbo.T_FacturaCliente.Cotizacion"
  },
  {
   "off": "0x6f7e8",
   "cod": "utf16",
   "texto": "CONSTRAINT [PK_2T_FacturaClienteCuota] PRIMARY KEY CLUSTERED"
  },
  {
   "off": "0x6f874",
   "cod": "utf16",
   "texto": "dbo.T_FacturaClienteDetalle ON dbo.T_FacturaCliente.IdFacturaCliente = dbo.T_FacturaClienteDetalle.IdFacturaCliente"
  },
  {
   "off": "0x6f964",
   "cod": "utf16",
   "texto": "AS TotalGral, dbo.T_FacturaCliente.FechaCanc, dbo.T_FacturaCliente.IdCondicionVenta"
  },
  {
   "off": "0x6fa14",
   "cod": "utf16",
   "texto": "[TipoEstado] [char](1) NOT NULL,"
  },
  {
   "off": "0x6fbf0",
   "cod": "utf16",
   "texto": "[FechaReg] [datetime] NULL,"
  },
  {
   "off": "0x6fc4c",
   "cod": "utf16",
   "texto": "dbo.T_FacturaCliente.IdFacturaCliente, dbo.T_FacturaCliente.TipoEstado, dbo.T_FacturaCliente.FechaCanc, dbo.T_FacturaCliente.IdCondicionVenta,"
  },
  {
   "off": "0x6fd74",
   "cod": "utf16",
   "texto": "dbo.T_FacturaCliente.Cotizacion, dbo.T_FacturaCliente.IdVendedor"
  },
  {
   "off": "0x6fe00",
   "cod": "utf16",
   "texto": "[IdFacturaClienteCuota] Asc"
  },
  {
   "off": "0x6fe40",
   "cod": "utf16",
   "texto": "dbo.T_FacturaCliente.IdFacturaCliente, dbo.T_FacturaCliente.TipoEstado, dbo.T_FacturaCliente.FechaCanc, dbo.T_FacturaCliente.IdCondicionVenta"
  },
  {
   "off": "0x70144",
   "cod": "utf16",
   "texto": "dbo.V_FacturaCliente ON dbo.T_PagoClienteFactura.IdFacturaCliente = dbo.V_FacturaCliente.IdFacturaCliente"
  },
  {
   "off": "0x7021c",
   "cod": "utf16",
   "texto": "dbo.T_PagoClienteFactura.Importe AS TotalGral, dbo.V_FacturaCliente.NroFacturaCliente, dbo.V_FacturaCliente.Fecha AS FechaFactura,"
  },
  {
   "off": "0x70328",
   "cod": "utf16",
   "texto": "dbo.T_PagoCliente.FechaReg, 1 AS Cantidad, dbo.T_PagoCliente.IdCliente, dbo.V_FacturaCliente.IdVendedor"
  },
  {
   "off": "0x70410",
   "cod": "utf16",
   "texto": "dbo.V_FacturaCliente.TipoEstado, dbo.V_FacturaCliente.TotalGral AS TotalGralFactura, dbo.V_FacturaCliente.FechaCanc, dbo.T_PagoCliente.IdUsuario,"
  },
  {
   "off": "0x705f8",
   "cod": "utf16",
   "texto": "dbo.T_PagoClienteFactura ON dbo.T_PagoCliente.IdPagoCliente = dbo.T_PagoClienteFactura.IdPagoCliente INNER JOIN"
  },
  {
   "off": "0x706e0",
   "cod": "utf16",
   "texto": "dbo.M_Cliente ON dbo.T_PagoCliente.IdCliente = dbo.M_Cliente.IdCliente INNER JOIN"
  },
  {
   "off": "0x70918",
   "cod": "utf16",
   "texto": "dbo.S_Usuario ON dbo.T_FacturaCompraCliente.IdUsuario = dbo.S_Usuario.IdUsuario LEFT OUTER JOIN"
  },
  {
   "off": "0x709e0",
   "cod": "utf16",
   "texto": "dbo.T_PagoProveedorFactura.Importe AS TotalGral, dbo.V_FacturaProveedor.NroFacturaProveedor, dbo.V_FacturaProveedor.Fecha AS FechaFactura,"
  },
  {
   "off": "0x70b5c",
   "cod": "utf16",
   "texto": "[IdFacturaCliente] [int] NOT NULL,"
  },
  {
   "off": "0x70bc8",
   "cod": "utf16",
   "texto": "dbo.V_FacturaProveedor.TipoEstado, dbo.V_FacturaProveedor.TotalGral AS TotalGralFactura, dbo.V_FacturaProveedor.FechaCanc,"
  },
  {
   "off": "0x70cc4",
   "cod": "utf16",
   "texto": "dbo.T_PagoProveedor.IdUsuario, dbo.T_PagoProveedor.FechaReg, 1 AS Cantidad, dbo.T_PagoProveedor.IdProveedor"
  },
  {
   "off": "0x70dbc",
   "cod": "utf16",
   "texto": "dbo.T_PagoProveedorFactura ON dbo.T_PagoProveedor.IdPagoProveedor = dbo.T_PagoProveedorFactura.IdPagoProveedor INNER JOIN"
  },
  {
   "off": "0x70eb8",
   "cod": "utf16",
   "texto": "dbo.M_Proveedor ON dbo.T_PagoProveedor.IdProveedor = dbo.M_Proveedor.IdProveedor INNER JOIN"
  },
  {
   "off": "0x70f78",
   "cod": "utf16",
   "texto": "[IdUsuario] [int] NULL,"
  },
  {
   "off": "0x70fb0",
   "cod": "utf16",
   "texto": "dbo.V_FacturaProveedor ON dbo.T_PagoProveedorFactura.IdFacturaProveedor = dbo.V_FacturaProveedor.IdFacturaProveedor"
  },
  {
   "off": "0x7115c",
   "cod": "utf16",
   "texto": "[MontoCuota] [float] NOT NULL,"
  },
  {
   "off": "0x7128c",
   "cod": "utf16",
   "texto": "dbo.T_FacturaCompraCliente.TipoFactura, dbo.T_FacturaCompraCliente.Fecha, dbo.M_Cliente.Descripcion, dbo.M_Producto.CodigoBarra,"
  },
  {
   "off": "0x71398",
   "cod": "utf16",
   "texto": "dbo.M_Producto.Descripcion AS Producto, dbo.T_FacturaCompraClienteDetalle.Cantidad, dbo.T_FacturaCompraClienteDetalle.PrecioUnitario,"
  },
  {
   "off": "0x714ac",
   "cod": "utf16",
   "texto": "dbo.M_Cliente ON dbo.T_FacturaCompraCliente.IdCliente = dbo.M_Cliente.IdCliente INNER JOIN"
  },
  {
   "off": "0x7158c",
   "cod": "utf16",
   "texto": "TotalGral = CASE dbo.T_FacturaCompraCliente.TipoEstado WHEN 'A' THEN 0 ELSE dbo.T_FacturaCompraClienteDetalle.Cantidad * dbo.T_FacturaCompraClienteDetalle.PrecioUnitario"
  },
  {
   "off": "0x716e8",
   "cod": "utf16",
   "texto": "dbo.T_FacturaCompraClienteDetalle ON"
  },
  {
   "off": "0x71738",
   "cod": "utf16",
   "texto": "[Fecha] [datetime] NOT NULL,"
  },
  {
   "off": "0x71778",
   "cod": "utf16",
   "texto": "END, dbo.S_Usuario.Descripcion AS Usuario, dbo.M_TipoProducto.Descripcion AS TipoProducto, dbo.M_Marca.Descripcion AS Marca,"
  },
  {
   "off": "0x71960",
   "cod": "utf16",
   "texto": "dbo.M_CondicionVenta.Descripcion AS CondicionVenta, dbo.T_FacturaCompraCliente.TipoEstado, dbo.T_FacturaCompraCliente.FechaCanc,"
  },
  {
   "off": "0x71a68",
   "cod": "utf16",
   "texto": "dbo.M_Cliente.RUC, dbo.M_Cliente.Direccion, dbo.M_Cliente.Telefono, dbo.T_FacturaCompraCliente.IdUsuario,"
  },
  {
   "off": "0x71b54",
   "cod": "utf16",
   "texto": "dbo.T_FacturaCompraCliente.IdFacturaCompraCliente = dbo.T_FacturaCompraClienteDetalle.IdFacturaCompraCliente INNER JOIN"
  },
  {
   "off": "0x71c4c",
   "cod": "utf16",
   "texto": "dbo.M_Producto ON dbo.T_FacturaCompraClienteDetalle.IdProducto = dbo.M_Producto.IdProducto INNER JOIN"
  },
  {
   "off": "0x71d48",
   "cod": "utf16",
   "texto": "dbo.M_CondicionVenta ON dbo.T_FacturaCompraCliente.IdCondicionVenta = dbo.M_CondicionVenta.IdCondicionVenta"
  },
  {
   "off": "0x71e84",
   "cod": "utf16",
   "texto": "[IdFacturaClienteCuota] [int] IDENTITY(1,1) NOT NULL,"
  },
  {
   "off": "0x71ef8",
   "cod": "utf16",
   "texto": "[NroCuota] [int] NOT NULL,"
  },
  {
   "off": "0x7224c",
   "cod": "utf16",
   "texto": "References [dbo].[T_FacturaCliente]([IdFacturaCliente])"
  },
  {
   "off": "0x72424",
   "cod": "utf16",
   "texto": "C:\\Program Files (x86)\\Seagate Software\\Crystal Reports\\"
  },
  {
   "off": "0x724f8",
   "cod": "utf16",
   "texto": "dbo.V_FacturaCliente.NroFacturaCliente, dbo.V_FacturaCliente.Fecha, dbo.V_FacturaClienteSaldo.TotalGral, dbo.V_FacturaClienteSaldo.TotalPagado,"
  },
  {
   "off": "0x726e0",
   "cod": "utf16",
   "texto": "dbo.V_FacturaClienteSaldo.Saldo, dbo.T_PagoClienteFactura.Importe, dbo.T_PagoClienteFactura.IdUsuario, dbo.T_PagoClienteFactura.FechaReg,"
  },
  {
   "off": "0x7289c",
   "cod": "utf16",
   "texto": "Fechas Invalidas"
  },
  {
   "off": "0x728d0",
   "cod": "utf16",
   "texto": "dbo.T_PagoClienteFactura.IdFacturaClienteCuota, dbo.T_FacturaClienteCuota.NroCuota, dbo.T_FacturaClienteCuota.Fecha AS FechaVencCuota"
  },
  {
   "off": "0x72ac0",
   "cod": "utf16",
   "texto": "dbo.T_PagoClienteFactura ON dbo.V_FacturaCliente.IdFacturaCliente = dbo.T_PagoClienteFactura.IdFacturaCliente LEFT OUTER JOIN"
  },
  {
   "off": "0x72bc4",
   "cod": "utf16",
   "texto": "dbo.V_FacturaClienteSaldo ON dbo.T_PagoClienteFactura.IdFacturaCliente = dbo.V_FacturaClienteSaldo.IdFacturaCliente"
  },
  {
   "off": "0x72cb8",
   "cod": "utf16",
   "texto": "dbo.T_FacturaClienteCuota ON dbo.T_PagoClienteFactura.IdFacturaClienteCuota = dbo.T_FacturaClienteCuota.IdFacturaClienteCuota LEFT OUTER JOIN"
  },
  {
   "off": "0x73090",
   "cod": "utf16",
   "texto": "dbo.T_FacturaCliente.IdCliente, dbo.T_FacturaClienteCuota.NroCuota, dbo.T_FacturaClienteCuota.Fecha, dbo.T_FacturaClienteCuota.MontoCuota,"
  },
  {
   "off": "0x73280",
   "cod": "utf16",
   "texto": "dbo.T_FacturaClienteCuota ON dbo.T_FacturaCliente.IdFacturaCliente = dbo.T_FacturaClienteCuota.IdFacturaCliente"
  },
  {
   "off": "0x73434",
   "cod": "utf16",
   "texto": "GROUP BY IdProducto"
  },
  {
   "off": "0x73b94",
   "cod": "utf16",
   "texto": "From dbo.V_ProductoSalida"
  },
  {
   "off": "0x73e1c",
   "cod": "utf16",
   "texto": "dbo.V_ProductoSalidaTotal.TotalG AS TotalSalida, dbo.V_ProductoEntradaTotal.TotalG - dbo.V_ProductoSalidaTotal.TotalG AS TotalES,"
  },
  {
   "off": "0x73f28",
   "cod": "utf16",
   "texto": "dbo.M_Producto.CantidadActual FROM         dbo.M_Producto LEFT OUTER JOIN"
  },
  {
   "off": "0x74004",
   "cod": "utf16",
   "texto": "dbo.V_ProductoSalidaTotal ON dbo.M_Producto.IdProducto = dbo.V_ProductoSalidaTotal.IdProducto LEFT OUTER JOIN"
  },
  {
   "off": "0x740e8",
   "cod": "utf16",
   "texto": "dbo.V_ProductoEntradaTotal ON dbo.M_Producto.IdProducto = dbo.V_ProductoEntradaTotal.IdProducto"
  },
  {
   "off": "0x742e4",
   "cod": "utf16",
   "texto": "(dbo.V_ProductoEntradaTotal.TotalG - dbo.V_ProductoSalidaTotal.TotalG IS NOT NULL)"
  },
  {
   "off": "0x744d0",
   "cod": "utf16",
   "texto": "dbo.T_AjusteNegativoDetalle ON dbo.T_AjusteNegativo.IdAjusteNegativo = dbo.T_AjusteNegativoDetalle.IdAjusteNegativo INNER JOIN"
  },
  {
   "off": "0x745d4",
   "cod": "utf16",
   "texto": "dbo.M_TipoAjusteNegativo.Descripcion AS DescTipoAjusNegativo, dbo.T_AjusteNegativo.Descripcion, dbo.T_AjusteNegativoDetalle.Cantidad,"
  },
  {
   "off": "0x746e8",
   "cod": "utf16",
   "texto": "dbo.M_Producto.Descripcion AS Producto, dbo.T_AjusteNegativoDetalle.PrecioUnitario,"
  },
  {
   "off": "0x747c4",
   "cod": "utf16",
   "texto": "dbo.T_AjusteNegativoDetalle.Cantidad * dbo.T_AjusteNegativoDetalle.PrecioUnitario AS TotalGral, dbo.T_AjusteNegativoDetalle.IdImpuesto,"
  },
  {
   "off": "0x749b4",
   "cod": "utf16",
   "texto": "dbo.M_TipoAjusteNegativo ON dbo.T_AjusteNegativo.IdTipoAjusteNegativo = dbo.M_TipoAjusteNegativo.IdTipoAjusteNegativo INNER JOIN"
  },
  {
   "off": "0x74abc",
   "cod": "utf16",
   "texto": "dbo.M_Producto ON dbo.T_AjusteNegativoDetalle.IdProducto = dbo.M_Producto.IdProducto"
  },
  {
   "off": "0x74c94",
   "cod": "utf16",
   "texto": "dbo.T_AjustePositivoDetalle ON dbo.T_AjustePositivo.IdAjustePositivo = dbo.T_AjustePositivoDetalle.IdAjustePositivo INNER JOIN"
  },
  {
   "off": "0x74d98",
   "cod": "utf16",
   "texto": "dbo.M_TipoAjustePositivo.Descripcion AS DescTipoAjusPositivo, dbo.T_AjustePositivo.Descripcion, dbo.T_AjustePositivoDetalle.Cantidad,"
  },
  {
   "off": "0x74eac",
   "cod": "utf16",
   "texto": "dbo.M_Producto.Descripcion AS Producto, dbo.T_AjustePositivoDetalle.PrecioUnitario,"
  },
  {
   "off": "0x74f8c",
   "cod": "utf16",
   "texto": "dbo.T_AjustePositivoDetalle.Cantidad * dbo.T_AjustePositivoDetalle.PrecioUnitario AS TotalGral, dbo.T_AjustePositivoDetalle.IdImpuesto,"
  },
  {
   "off": "0x75174",
   "cod": "utf16",
   "texto": "dbo.M_TipoAjustePositivo ON dbo.T_AjustePositivo.IdTipoAjustePositivo = dbo.M_TipoAjustePositivo.IdTipoAjustePositivo INNER JOIN"
  },
  {
   "off": "0x7527c",
   "cod": "utf16",
   "texto": "dbo.M_Producto ON dbo.T_AjustePositivoDetalle.IdProducto = dbo.M_Producto.IdProducto"
  },
  {
   "off": "0x7532c",
   "cod": "utf16",
   "texto": "Rangos='Desde el"
  },
  {
   "off": "0x75424",
   "cod": "utf16",
   "texto": "') AND [Fecha] <= DateValue('"
  },
  {
   "off": "0x7550c",
   "cod": "utf16",
   "texto": "ESTA COMPLETAMENTE SEGURO DE EJECUTAR ESTOS CAMBIOS desde los PRECIOS DE VENTA ESTANDAR/MINIMO"
  },
  {
   "off": "0x75610",
   "cod": "utf16",
   "texto": "AND IdMarca ="
  },
  {
   "off": "0x75634",
   "cod": "utf16",
   "texto": "AND IdTipoProducto ="
  },
  {
   "off": "0x75668",
   "cod": "utf16",
   "texto": "PrecioVenta = ROUND((PrecioVentaMinimo + (PrecioVentaMinimo *"
  },
  {
   "off": "0x756f0",
   "cod": "utf16",
   "texto": ")), 0), PrecioVentaMinimo = ROUND((PrecioCompra + (PrecioCompra *"
  },
  {
   "off": "0x75870",
   "cod": "utf16",
   "texto": "Windows no puede iniciar esta la Base de Datos esta incompleta o dañada (en el registro), desea a restaurala. (Código del Error:"
  },
  {
   "off": "0x75978",
   "cod": "utf16",
   "texto": "Windows no puede iniciar esta la Base de Datos esta incompleta o dañada"
  },
  {
   "off": "0x75a0c",
   "cod": "utf16",
   "texto": "Error del Windows"
  },
  {
   "off": "0x75a5c",
   "cod": "utf16",
   "texto": "El Administrador de servicios de la Base de Datos se encuentra DETENIDO, Iniciar el Servicio y intentar denuevo la Conexión"
  },
  {
   "off": "0x75b58",
   "cod": "utf16",
   "texto": "Desarrollado por"
  },
  {
   "off": "0x75b80",
   "cod": "utf16",
   "texto": "- Telef/WhatsApp:"
  },
  {
   "off": "0x75be4",
   "cod": "utf16",
   "texto": "IdUsuario - IdUsuario"
  },
  {
   "off": "0x75e14",
   "cod": "utf16",
   "texto": "Clave de Seguridad Incorrecta. Intentelo de Nuevo"
  },
  {
   "off": "0x75e7c",
   "cod": "utf16",
   "texto": "Se recomienda que Cambie su Clave de Seguridad. Para ello Ingrese en Utilidades/Clave de Seguridad"
  },
  {
   "off": "0x75ffc",
   "cod": "utf16",
   "texto": "Base de Datos solo Aceptara 100 Facturaciones."
  },
  {
   "off": "0x76138",
   "cod": "utf16",
   "texto": "Seleccionar Estancia"
  },
  {
   "off": "0x761a4",
   "cod": "utf16",
   "texto": "No existe Ninguna Estancia Configurada"
  },
  {
   "off": "0x762dc",
   "cod": "utf16",
   "texto": "Cambio nombre S_Usuario  x S_Usuario"
  },
  {
   "off": "0x764b0",
   "cod": "utf16",
   "texto": "Cambio nombre S_Formulario  x S_Formulario"
  },
  {
   "off": "0x76608",
   "cod": "utf16",
   "texto": "Cambio nombre S_Parametros  x S_Parametro"
  },
  {
   "off": "0x76764",
   "cod": "utf16",
   "texto": "Cambio nombre S_RegistrosBorrados  x S_RegistroBorrado"
  },
  {
   "off": "0x768e0",
   "cod": "utf16",
   "texto": "Cambio nombre S_Permiso  x S_Permiso"
  },
  {
   "off": "0x76a34",
   "cod": "utf16",
   "texto": "Cambio nombre S_Reportes  x S_Reporte"
  },
  {
   "off": "0x76b94",
   "cod": "utf16",
   "texto": "Cambio nombre S_Diccionarios  x S_Diccionario"
  },
  {
   "off": "0x76d70",
   "cod": "utf16",
   "texto": "' AS datetime)  AND (TipoEstado = 'N' OR TipoEstado IS NULL)"
  },
  {
   "off": "0x77144",
   "cod": "utf16",
   "texto": ". DB.ConnectionString:"
  },
  {
   "off": "0x77178",
   "cod": "utf16",
   "texto": ". Error Numero:"
  },
  {
   "off": "0x7721c",
   "cod": "utf16",
   "texto": "Descripción del Error:"
  },
  {
   "off": "0x77250",
   "cod": "utf16",
   "texto": "Número de Error:"
  },
  {
   "off": "0x77278",
   "cod": "utf16",
   "texto": "SQL que falló:"
  },
  {
   "off": "0x7729c",
   "cod": "utf16",
   "texto": "Error en EjecutaSQL"
  },
  {
   "off": "0x77444",
   "cod": "utf16",
   "texto": "and grupo in (0,"
  },
  {
   "off": "0x775ec",
   "cod": "utf16",
   "texto": "' AND columna = '"
  },
  {
   "off": "0x776ac",
   "cod": "utf16",
   "texto": "REG -> Usuario"
  },
  {
   "off": "0x776f4",
   "cod": "utf16",
   "texto": ", Descripcion FROM M_"
  },
  {
   "off": "0x77724",
   "cod": "utf16",
   "texto": "ORDER BY Descripcion"
  },
  {
   "off": "0x7775c",
   "cod": "utf16",
   "texto": "REG -> Fecha"
  },
  {
   "off": "0x777f8",
   "cod": "utf16",
   "texto": "S/Cancelado#N/No Cancelado#A/Anulado"
  },
  {
   "off": "0x77858",
   "cod": "utf16",
   "texto": "S/Cancelado#N/No Cancelado"
  },
  {
   "off": "0x7796c",
   "cod": "utf16",
   "texto": "Verificar Diccionario del Sistema con la Tabla"
  },
  {
   "off": "0x77a04",
   "cod": "utf16",
   "texto": "WHERE Tabla = '"
  },
  {
   "off": "0x77a28",
   "cod": "utf16",
   "texto": "' AND Columna = '"
  },
  {
   "off": "0x77de0",
   "cod": "utf16",
   "texto": "' order by grupo"
  },
  {
   "off": "0x77e90",
   "cod": "utf16",
   "texto": "Error: Diccionario.TablaVista y GridDiccionario.RecordSource NO son Iguales"
  },
  {
   "off": "0x77f2c",
   "cod": "utf16",
   "texto": ". Problema con Tabla/Columna: ["
  },
  {
   "off": "0x77ff0",
   "cod": "utf16",
   "texto": "en su PC, esta opción es inválida...Continúa?"
  },
  {
   "off": "0x781ac",
   "cod": "utf16",
   "texto": "Texto buscado?"
  },
  {
   "off": "0x781d0",
   "cod": "utf16",
   "texto": "Copiar imagen a WORD?...Si no posee"
  },
  {
   "off": "0x78234",
   "cod": "utf16",
   "texto": "Exportando a"
  },
  {
   "off": "0x78254",
   "cod": "utf16",
   "texto": "... aguarde..."
  },
  {
   "off": "0x782d4",
   "cod": "utf16",
   "texto": "mapa de bits"
  },
  {
   "off": "0x78394",
   "cod": "utf16",
   "texto": "Error de impresión..."
  },
  {
   "off": "0x783c4",
   "cod": "utf16",
   "texto": "PARAMAP - Mensajes"
  },
  {
   "off": "0x784c8",
   "cod": "utf16",
   "texto": "Error al generar el Nro de Factura:"
  },
  {
   "off": "0x78c0c",
   "cod": "utf16",
   "texto": "Este Modulo es exclusivo para el Soporte Tecnico del Sistema"
  },
  {
   "off": "0x78cb4",
   "cod": "utf16",
   "texto": "Luego de la Exportación, precione el boton"
  },
  {
   "off": "0x78d10",
   "cod": "utf16",
   "texto": "'F12' para 'Guardar Como' con el Formato Tipo 'Libro de Exel'"
  },
  {
   "off": "0x78e64",
   "cod": "utf16",
   "texto": "Total Gral.:"
  },
  {
   "off": "0x78ec8",
   "cod": "utf16",
   "texto": "ORigin:=xlWindows, StartRow:=1, DataType:=xlDelimited, TextQualifier:="
  },
  {
   "off": "0x78f88",
   "cod": "utf16",
   "texto": "xlDoubleQuote , ConsecutiveDelimiter:=False, Tab:=True, Semicolon:=False,"
  },
  {
   "off": "0x79020",
   "cod": "utf16",
   "texto": "Comma:=False, Space:=False, Other:=False, FieldInfo:="
  },
  {
   "off": "0x797fc",
   "cod": "utf16",
   "texto": "AND Fecha = CAST('"
  },
  {
   "off": "0x79ab0",
   "cod": "utf16",
   "texto": "No se puede abrir el Formulario"
  },
  {
   "off": "0x79b84",
   "cod": "utf16",
   "texto": "No se ha hallado el form indicado por"
  },
  {
   "off": "0x7a010",
   "cod": "utf16",
   "texto": "El Administrador de Servicios SQL Server se encuentra detenido o Verifique la existencia de la BD"
  },
  {
   "off": "0x7a0dc",
   "cod": "utf16",
   "texto": ". Error nro."
  },
  {
   "off": "0x7a25c",
   "cod": "utf16",
   "texto": "IdEstancia ="
  },
  {
   "off": "0x7a35c",
   "cod": "utf16",
   "texto": "- Filtrar Por:"
  },
  {
   "off": "0x7a560",
   "cod": "utf16",
   "texto": "Se ha encontrado coincidencia!!"
  },
  {
   "off": "0x7a5c0",
   "cod": "utf16",
   "texto": "No se ha encontrado coincidencia!!"
  },
  {
   "off": "0x7a60c",
   "cod": "utf16",
   "texto": "Fin de la búsqueda."
  },
  {
   "off": "0x7a76c",
   "cod": "utf16",
   "texto": "Match Not Found"
  },
  {
   "off": "0x7a7b4",
   "cod": "utf16",
   "texto": "This process will begin at the top"
  },
  {
   "off": "0x7a800",
   "cod": "utf16",
   "texto": "of your document"
  },
  {
   "off": "0x7a828",
   "cod": "utf16",
   "texto": "and replace everything."
  },
  {
   "off": "0x7a860",
   "cod": "utf16",
   "texto": "Do you want to continue?"
  },
  {
   "off": "0x7a89c",
   "cod": "utf16",
   "texto": "Are You Sure?"
  },
  {
   "off": "0x7ab68",
   "cod": "utf16",
   "texto": "¿Salir de todas maneras?"
  },
  {
   "off": "0x7abc8",
   "cod": "utf16",
   "texto": "Seleccionar por lo menos un filtro"
  },
  {
   "off": "0x7ac5c",
   "cod": "utf16",
   "texto": "La tabla básica está vacía..."
  },
  {
   "off": "0x7ac9c",
   "cod": "utf16",
   "texto": "Cantidad de registros:"
  },
  {
   "off": "0x7acd0",
   "cod": "utf16",
   "texto": "No existen registros con los filtros definidos"
  },
  {
   "off": "0x7ae7c",
   "cod": "utf16",
   "texto": ",'dd/mm/yyyy') like"
  },
  {
   "off": "0x7aeac",
   "cod": "utf16",
   "texto": "Filtro en columna"
  },
  {
   "off": "0x7b180",
   "cod": "utf16",
   "texto": "Fonts and other"
  },
  {
   "off": "0x7b1c8",
   "cod": "utf16",
   "texto": "View settings"
  },
  {
   "off": "0x7b338",
   "cod": "utf16",
   "texto": "Ajustes Negativos"
  },
  {
   "off": "0x7b360",
   "cod": "utf16",
   "texto": "Ajustes Positivos"
  },
  {
   "off": "0x7b388",
   "cod": "utf16",
   "texto": "Datos Incompletos no se puede realizar este"
  },
  {
   "off": "0x7b3e8",
   "cod": "utf16",
   "texto": "Esta Seguro de Realizar este"
  },
  {
   "off": "0x7b428",
   "cod": "utf16",
   "texto": "No se podrá realizar este"
  },
  {
   "off": "0x7b464",
   "cod": "utf16",
   "texto": ", porque exede en"
  },
  {
   "off": "0x7b490",
   "cod": "utf16",
   "texto": "el Stock Actual"
  },
  {
   "off": "0x7b4c8",
   "cod": "utf16",
   "texto": "Esta seguro de Eliminar este Registro"
  },
  {
   "off": "0x7b548",
   "cod": "utf16",
   "texto": "Para Filtrar debe colocarse en alguna Columna"
  },
  {
   "off": "0x7b614",
   "cod": "utf16",
   "texto": "where upper(tabla) = '"
  },
  {
   "off": "0x7b648",
   "cod": "utf16",
   "texto": "' and upper(columna) = '"
  },
  {
   "off": "0x7b728",
   "cod": "utf16",
   "texto": "Este Sistema de Aplicación fue desarrollado para el/la"
  },
  {
   "off": "0x7b7cc",
   "cod": "utf16",
   "texto": ". Y se autoriza el uso de este producto solo a esta Firma."
  },
  {
   "off": "0x7b868",
   "cod": "utf16",
   "texto": "System Information Is Unavailable At This Time"
  },
  {
   "off": "0x7b98c",
   "cod": "utf16",
   "texto": "Debe especificar una ruta y nombre de archivo válido."
  },
  {
   "off": "0x7b9fc",
   "cod": "utf16",
   "texto": "Ruta de destino inválida."
  },
  {
   "off": "0x7ba68",
   "cod": "utf16",
   "texto": "Generando copia de seguridad en el servidor..."
  },
  {
   "off": "0x7bbec",
   "cod": "utf16",
   "texto": "', SINGLE_BLOB) AS ArchivoBak"
  },
  {
   "off": "0x7bc6c",
   "cod": "utf16",
   "texto": "Copia guardada en:"
  },
  {
   "off": "0x7bcd8",
   "cod": "utf16",
   "texto": "Copia de Seguridad realizada y guardada con éxito en:"
  },
  {
   "off": "0x7bd48",
   "cod": "utf16",
   "texto": "Error al realizar la copia de seguridad:"
  },
  {
   "off": "0x7be04",
   "cod": "utf16",
   "texto": "Guardar Copia de Seguridad en:"
  },
  {
   "off": "0x7beac",
   "cod": "utf16",
   "texto": "Introduzca Cantidad de Impresion en la Hoja"
  },
  {
   "off": "0x7bf0c",
   "cod": "utf16",
   "texto": "del 1 hasta el 8:"
  },
  {
   "off": "0x7bf38",
   "cod": "utf16",
   "texto": "Codigo de Barra"
  },
  {
   "off": "0x7c028",
   "cod": "utf16",
   "texto": "CodigoBarra, PrecioVenta"
  },
  {
   "off": "0x7c1b4",
   "cod": "utf16",
   "texto": "Fecha >= CAST('"
  },
  {
   "off": "0x7c1dc",
   "cod": "utf16",
   "texto": "'  AS DateTime)  AND Fecha <= CAST('"
  },
  {
   "off": "0x7c22c",
   "cod": "utf16",
   "texto": "'  AS DateTime) AND"
  },
  {
   "off": "0x7c25c",
   "cod": "utf16",
   "texto": "'  AS DateTime)"
  },
  {
   "off": "0x7c284",
   "cod": "utf16",
   "texto": "Desea Imprimir el Grafico"
  },
  {
   "off": "0x7c3f8",
   "cod": "utf16",
   "texto": "IdCliente, Descripcion"
  },
  {
   "off": "0x7c488",
   "cod": "utf16",
   "texto": "Cliente - Ventas"
  },
  {
   "off": "0x7c57c",
   "cod": "utf16",
   "texto": "Cliente - T_NotaRemision"
  },
  {
   "off": "0x7c5b4",
   "cod": "utf16",
   "texto": "Cliente - T_Presupuesto"
  },
  {
   "off": "0x7c5e8",
   "cod": "utf16",
   "texto": "Nota de Credito Cliente - Cliente"
  },
  {
   "off": "0x7c630",
   "cod": "utf16",
   "texto": "M_Cliente - M_Alumno"
  },
  {
   "off": "0x7c660",
   "cod": "utf16",
   "texto": "IdProveedor, Descripcion"
  },
  {
   "off": "0x7c698",
   "cod": "utf16",
   "texto": "Proveedor - Compras"
  },
  {
   "off": "0x7c77c",
   "cod": "utf16",
   "texto": "Proveedor - T_NotaRemision"
  },
  {
   "off": "0x7c7b8",
   "cod": "utf16",
   "texto": "Proveedor - T_Presupuesto"
  },
  {
   "off": "0x7c7f0",
   "cod": "utf16",
   "texto": "IdProveedor - T_OrdenCompra"
  },
  {
   "off": "0x7c82c",
   "cod": "utf16",
   "texto": "IdProveedorEgreso, Descripcion"
  },
  {
   "off": "0x7c898",
   "cod": "utf16",
   "texto": "T_NotaCreditoProveedor - T_PagoProveedor"
  },
  {
   "off": "0x7ca1c",
   "cod": "utf16",
   "texto": "Descripcion del RUC:"
  },
  {
   "off": "0x7ca7c",
   "cod": "utf16",
   "texto": "T_Importacion - M_Producto"
  },
  {
   "off": "0x7cab8",
   "cod": "utf16",
   "texto": "T_Importacion - M_Proveedor"
  },
  {
   "off": "0x7cb18",
   "cod": "utf16",
   "texto": "T_FacturaClienteDetalleCompuesto - IdProducto"
  },
  {
   "off": "0x7cc0c",
   "cod": "utf16",
   "texto": "T_PagoClienteTipoPago - M_Banco"
  },
  {
   "off": "0x7cc64",
   "cod": "utf16",
   "texto": "T_PagoClienteTipoPago - M_TipoPago"
  },
  {
   "off": "0x7ccd8",
   "cod": "utf16",
   "texto": "T_FacturaCliente - V_NotaRemision"
  },
  {
   "off": "0x7cd44",
   "cod": "utf16",
   "texto": "M_CuentaBancaria - T_LibroBanco"
  },
  {
   "off": "0x7cdb0",
   "cod": "utf16",
   "texto": "T_FacturaProveedor - T_OrdenCompra"
  },
  {
   "off": "0x7ce1c",
   "cod": "utf16",
   "texto": "T_FacturaClienteTipoPago - M_TipoPago"
  },
  {
   "off": "0x7ceac",
   "cod": "utf16",
   "texto": "T_FacturaClienteTipoPago - M_Banco"
  },
  {
   "off": "0x7cef8",
   "cod": "utf16",
   "texto": "T_FacturaClienteTipoPago - M_Tarjeta"
  },
  {
   "off": "0x7cf60",
   "cod": "utf16",
   "texto": "T_FacturaCliente - M_Banco"
  },
  {
   "off": "0x7cf9c",
   "cod": "utf16",
   "texto": "T_FacturaCliente - M_Tarjeta"
  },
  {
   "off": "0x7cfdc",
   "cod": "utf16",
   "texto": "M_Grado - M_Alumno"
  },
  {
   "off": "0x7d01c",
   "cod": "utf16",
   "texto": "IdCliente - T_ReciboEquipo"
  },
  {
   "off": "0x7d070",
   "cod": "utf16",
   "texto": "IdTecnico - T_ReciboEquipo"
  },
  {
   "off": "0x7d0c4",
   "cod": "utf16",
   "texto": "T_Presupuesto - M_Vendedor"
  },
  {
   "off": "0x7d11c",
   "cod": "utf16",
   "texto": "IdProducto - T_OrdenPago"
  },
  {
   "off": "0x7d154",
   "cod": "utf16",
   "texto": "IdProducto - T_OrdenCompra"
  },
  {
   "off": "0x7d190",
   "cod": "utf16",
   "texto": "IdProveedor - T_OrdenPago"
  },
  {
   "off": "0x7d1c8",
   "cod": "utf16",
   "texto": "IdFacturaProveedor - T_OrdenPago"
  },
  {
   "off": "0x7d23c",
   "cod": "utf16",
   "texto": "M_Deposito - IdDepositoLFDC"
  },
  {
   "off": "0x7d278",
   "cod": "utf16",
   "texto": "V_ProductoLote - V_ProductoLote"
  },
  {
   "off": "0x7d2bc",
   "cod": "utf16",
   "texto": "M_Deposito - T_FacturaProveedor"
  },
  {
   "off": "0x7d310",
   "cod": "utf16",
   "texto": "Deposito - T_Inventario"
  },
  {
   "off": "0x7d344",
   "cod": "utf16",
   "texto": "Deposito - T_AjusteNegativo"
  },
  {
   "off": "0x7d380",
   "cod": "utf16",
   "texto": "M_Vehiculo - T_FacturaCliente"
  },
  {
   "off": "0x7d3dc",
   "cod": "utf16",
   "texto": "IdMesa - T_Presupuesto"
  },
  {
   "off": "0x7d410",
   "cod": "utf16",
   "texto": "Descripcion del Vehi/Nombre:"
  },
  {
   "off": "0x7d4d8",
   "cod": "utf16",
   "texto": "M_ClienteMascota - T_FacturaCliente"
  },
  {
   "off": "0x7d54c",
   "cod": "utf16",
   "texto": "Descripcion del Mascota:"
  },
  {
   "off": "0x7d680",
   "cod": "utf16",
   "texto": "IdItinerario - T_Viaje"
  },
  {
   "off": "0x7d6d4",
   "cod": "utf16",
   "texto": "T_FacturaCliente - M_Vendedor"
  },
  {
   "off": "0x7d714",
   "cod": "utf16",
   "texto": "T_Transferencia - V_DepositoProducto"
  },
  {
   "off": "0x7d77c",
   "cod": "utf16",
   "texto": "T_Presupuesto - COMANDA"
  },
  {
   "off": "0x7d7b0",
   "cod": "utf16",
   "texto": "DepositoEntrada - T_Transferencia"
  },
  {
   "off": "0x7d7f8",
   "cod": "utf16",
   "texto": "DepositoSalida - T_Transferencia"
  },
  {
   "off": "0x7d840",
   "cod": "utf16",
   "texto": "DepositoProducto - T_FacturaCliente"
  },
  {
   "off": "0x7d88c",
   "cod": "utf16",
   "texto": "Deposito - T_FacturaCliente"
  },
  {
   "off": "0x7d8c8",
   "cod": "utf16",
   "texto": "T_NotaCreditoCliente - T_PagoCliente"
  },
  {
   "off": "0x7d948",
   "cod": "utf16",
   "texto": "Periodo - T_FacturaCliente"
  },
  {
   "off": "0x7d984",
   "cod": "utf16",
   "texto": "Periodo - T_FacturaProveedor"
  },
  {
   "off": "0x7d9c4",
   "cod": "utf16",
   "texto": "IdBancoC - T_Cheque"
  },
  {
   "off": "0x7d9f0",
   "cod": "utf16",
   "texto": "IdFacturaClienteC - T_Cheque"
  },
  {
   "off": "0x7da30",
   "cod": "utf16",
   "texto": "T_FacturaCliente - M_CondicionVenta"
  },
  {
   "off": "0x7db24",
   "cod": "utf16",
   "texto": "Ingresar CodigoBarra"
  },
  {
   "off": "0x7db54",
   "cod": "utf16",
   "texto": "M_Cliente - M_ClienteSucursal"
  },
  {
   "off": "0x7db94",
   "cod": "utf16",
   "texto": "M_ClienteSucursal - T_FacturaCliente"
  },
  {
   "off": "0x7dc0c",
   "cod": "utf16",
   "texto": "Descripcion del Producto:"
  },
  {
   "off": "0x7dd14",
   "cod": "utf16",
   "texto": "Sentencia SQL:"
  },
  {
   "off": "0x7dd38",
   "cod": "utf16",
   "texto": "M_Producto - M_TipoGastoProducto"
  },
  {
   "off": "0x7de00",
   "cod": "utf16",
   "texto": "T_Arqueo - T_Arqueo"
  },
  {
   "off": "0x7de2c",
   "cod": "utf16",
   "texto": "Producto - T_AjustePositivo"
  },
  {
   "off": "0x7de68",
   "cod": "utf16",
   "texto": "Cabecera de la transacción '"
  },
  {
   "off": "0x7df04",
   "cod": "utf16",
   "texto": "Precio de Venta del Producto"
  },
  {
   "off": "0x7df44",
   "cod": "utf16",
   "texto": "Precio de Venta"
  },
  {
   "off": "0x7df68",
   "cod": "utf16",
   "texto": "Precio de Costo del Producto"
  },
  {
   "off": "0x7dfa8",
   "cod": "utf16",
   "texto": "Precio de Compra"
  },
  {
   "off": "0x7dfd0",
   "cod": "utf16",
   "texto": "Cantidad ACTUAL del Producto/Servicio"
  },
  {
   "off": "0x7e020",
   "cod": "utf16",
   "texto": "Cantidad ACTUAL"
  },
  {
   "off": "0x7e0d0",
   "cod": "utf16",
   "texto": "M_Cliente - T_SolicitudCredito"
  },
  {
   "off": "0x7e114",
   "cod": "utf16",
   "texto": "IdVendedor - T_Presupuesto"
  },
  {
   "off": "0x7e150",
   "cod": "utf16",
   "texto": "M_Tarjeta - T_PagoCliente"
  },
  {
   "off": "0x7e188",
   "cod": "utf16",
   "texto": "Mozo - T_NotaRemision"
  },
  {
   "off": "0x7e1b8",
   "cod": "utf16",
   "texto": "Mesas - Remision"
  },
  {
   "off": "0x7e298",
   "cod": "utf16",
   "texto": "Mesa - T_NotaRemision"
  },
  {
   "off": "0x7e2c8",
   "cod": "utf16",
   "texto": "M_TipoProductoCosto - T_ProductoCosto"
  },
  {
   "off": "0x7e3b8",
   "cod": "utf16",
   "texto": "Ingresar M_TipoProductoCosto"
  },
  {
   "off": "0x7e50c",
   "cod": "utf16",
   "texto": "T_FacturaCliente - T_Presupuesto"
  },
  {
   "off": "0x7e56c",
   "cod": "utf16",
   "texto": "Esta SEGURO de Cerrar:"
  },
  {
   "off": "0x7e5b0",
   "cod": "utf16",
   "texto": "Producto - Presupuesto"
  },
  {
   "off": "0x7e69c",
   "cod": "utf16",
   "texto": "ObsDetalle - T_Presupuesto"
  },
  {
   "off": "0x7e7a0",
   "cod": "utf16",
   "texto": "Obs. a ser Adjuntada al Detalle del Producto/Servicio"
  },
  {
   "off": "0x7e810",
   "cod": "utf16",
   "texto": "Este Producto No Existe, Desea Agregarlo"
  },
  {
   "off": "0x7e8cc",
   "cod": "utf16",
   "texto": "IdImpuesto, PrecioVenta, PrecioCompra, PrecioVentaMinimo"
  },
  {
   "off": "0x7e944",
   "cod": "utf16",
   "texto": "T_PagoCliente - V_FacturaClienteCuota"
  },
  {
   "off": "0x7e9dc",
   "cod": "utf16",
   "texto": "T_FacturaCliente - V_AjusteNegativo"
  },
  {
   "off": "0x7ea50",
   "cod": "utf16",
   "texto": "T_FacturaCliente - V_AjusteNegativoDetalle"
  },
  {
   "off": "0x7eae0",
   "cod": "utf16",
   "texto": "Factura - T_PagoProveedor"
  },
  {
   "off": "0x7eb18",
   "cod": "utf16",
   "texto": "Factura - T_PagoCliente"
  },
  {
   "off": "0x7eb4c",
   "cod": "utf16",
   "texto": "Zona - T_NotaRemision"
  },
  {
   "off": "0x7eb98",
   "cod": "utf16",
   "texto": "M_Producto - T_FacturaCliente"
  },
  {
   "off": "0x7ebd8",
   "cod": "utf16",
   "texto": "Producto Suscriptores - T_NotaRemision"
  },
  {
   "off": "0x7ec2c",
   "cod": "utf16",
   "texto": "Esta seguro de Realizar la entrega de esta Suscripción"
  },
  {
   "off": "0x7eca0",
   "cod": "utf16",
   "texto": "TipoProducto - T_FacturaCliente"
  },
  {
   "off": "0x7ed08",
   "cod": "utf16",
   "texto": "ClienteDirecciones - Ventas"
  },
  {
   "off": "0x7ed78",
   "cod": "utf16",
   "texto": "ClienteDirecciones - T_NotaRemision"
  },
  {
   "off": "0x7edf0",
   "cod": "utf16",
   "texto": "Dirección del Cliente:"
  },
  {
   "off": "0x7ee24",
   "cod": "utf16",
   "texto": "Dirección del Cliente"
  },
  {
   "off": "0x7ef08",
   "cod": "utf16",
   "texto": "Cuotas - T_PagoCliente"
  },
  {
   "off": "0x7f004",
   "cod": "utf16",
   "texto": "TipoRemision - T_NotaRemision"
  },
  {
   "off": "0x7f08c",
   "cod": "utf16",
   "texto": "Producto - V_NotaRemisionProducto"
  },
  {
   "off": "0x7f0ec",
   "cod": "utf16",
   "texto": "Producto - T_NotaRemision"
  },
  {
   "off": "0x7f124",
   "cod": "utf16",
   "texto": "Producto - Produccion"
  },
  {
   "off": "0x7f154",
   "cod": "utf16",
   "texto": "T_PagoCliente - M_TipoPago"
  },
  {
   "off": "0x7f190",
   "cod": "utf16",
   "texto": "ProductoMP - Produccion"
  },
  {
   "off": "0x7f1c4",
   "cod": "utf16",
   "texto": "Banco - T_PagoCliente"
  },
  {
   "off": "0x7f1f4",
   "cod": "utf16",
   "texto": "Banco - T_FacturaCliente"
  },
  {
   "off": "0x7f22c",
   "cod": "utf16",
   "texto": "Banco - T_PagoProveedor"
  },
  {
   "off": "0x7f260",
   "cod": "utf16",
   "texto": "Proveedor - T_PagoProveedor"
  },
  {
   "off": "0x7f29c",
   "cod": "utf16",
   "texto": "Cliente - T_PagoCliente"
  },
  {
   "off": "0x7f2d0",
   "cod": "utf16",
   "texto": "Proveedores - Egreso"
  },
  {
   "off": "0x7f300",
   "cod": "utf16",
   "texto": "Producto - T_FacturaCompraCliente"
  },
  {
   "off": "0x7f348",
   "cod": "utf16",
   "texto": "Marca - M_ProductoCompuesto"
  },
  {
   "off": "0x7f45c",
   "cod": "utf16",
   "texto": "TipoProducto - M_ProductoCompuesto"
  },
  {
   "off": "0x7f4d0",
   "cod": "utf16",
   "texto": "M_ProveedorProductoCosto - T_ProductoCosto"
  },
  {
   "off": "0x7f564",
   "cod": "utf16",
   "texto": "Nombre/Descripcion del Proveedor:"
  },
  {
   "off": "0x7f5ac",
   "cod": "utf16",
   "texto": "Ingresar Nuevo Proveedor"
  },
  {
   "off": "0x7f5e4",
   "cod": "utf16",
   "texto": "RUC del Proveedor:"
  },
  {
   "off": "0x7f610",
   "cod": "utf16",
   "texto": "Direccion del Proveedor:"
  },
  {
   "off": "0x7f648",
   "cod": "utf16",
   "texto": "Vendedor - Ventas"
  },
  {
   "off": "0x7f670",
   "cod": "utf16",
   "texto": "WHERE IdFacturaCliente ="
  },
  {
   "off": "0x7f8b4",
   "cod": "utf16",
   "texto": "Nombre/Descripcion del Cliente:"
  },
  {
   "off": "0x7f8f8",
   "cod": "utf16",
   "texto": "Ingresar Nuevo Cliente"
  },
  {
   "off": "0x7fa10",
   "cod": "utf16",
   "texto": "Direccion del Cliente:"
  },
  {
   "off": "0x7fb2c",
   "cod": "utf16",
   "texto": "El RUC de este Cliente fue Corregido:"
  },
  {
   "off": "0x7fb80",
   "cod": "utf16",
   "texto": "RUC del Cliente:"
  },
  {
   "off": "0x7fba8",
   "cod": "utf16",
   "texto": "RUC del Cliente INVALIDO"
  },
  {
   "off": "0x7fbe0",
   "cod": "utf16",
   "texto": "Teléfono del Cliente:"
  },
  {
   "off": "0x7fde4",
   "cod": "utf16",
   "texto": "Proveedor - PagoProveedor"
  },
  {
   "off": "0x7fe1c",
   "cod": "utf16",
   "texto": "Nota de Credito Cliente - Producto U."
  },
  {
   "off": "0x7fe6c",
   "cod": "utf16",
   "texto": "Nota de Credito Cliente - Producto"
  },
  {
   "off": "0x7ff88",
   "cod": "utf16",
   "texto": "Nota de Credito Cliente - Factura Cliente"
  },
  {
   "off": "0x80004",
   "cod": "utf16",
   "texto": "Nota de Credito Proveedor - Producto"
  },
  {
   "off": "0x80054",
   "cod": "utf16",
   "texto": "Nota de Credito Proveedor - Proveedor"
  },
  {
   "off": "0x800a4",
   "cod": "utf16",
   "texto": "Nota de Credito Proveedor - Factura Proveedor"
  },
  {
   "off": "0x80104",
   "cod": "utf16",
   "texto": "Producto - Ajuste Positivo"
  },
  {
   "off": "0x80140",
   "cod": "utf16",
   "texto": "Producto - Ajuste Negativo"
  },
  {
   "off": "0x8017c",
   "cod": "utf16",
   "texto": "Cliente - PagoCliente"
  },
  {
   "off": "0x801ac",
   "cod": "utf16",
   "texto": "WHERE IdPagoCliente ="
  },
  {
   "off": "0x801e0",
   "cod": "utf16",
   "texto": "WHERE IdPagoProveedor ="
  },
  {
   "off": "0x80254",
   "cod": "utf16",
   "texto": "Producto - Cambio"
  },
  {
   "off": "0x8027c",
   "cod": "utf16",
   "texto": "Producto - Devolucion"
  },
  {
   "off": "0x802ac",
   "cod": "utf16",
   "texto": "Producto - M_ProductoCombo"
  },
  {
   "off": "0x80344",
   "cod": "utf16",
   "texto": "Producto - Ventas"
  },
  {
   "off": "0x8039c",
   "cod": "utf16",
   "texto": "ObsDetalle - T_FacturaCliente"
  },
  {
   "off": "0x8045c",
   "cod": "utf16",
   "texto": "Producto - T_Produccion"
  },
  {
   "off": "0x80490",
   "cod": "utf16",
   "texto": "IdVehiculo - T_Presupuesto"
  },
  {
   "off": "0x804cc",
   "cod": "utf16",
   "texto": "Descripcion del Vehiculo:"
  },
  {
   "off": "0x80504",
   "cod": "utf16",
   "texto": "% de Compra/Costo"
  },
  {
   "off": "0x805f8",
   "cod": "utf16",
   "texto": "Producto - Compras"
  },
  {
   "off": "0x80624",
   "cod": "utf16",
   "texto": "Precio de Compra/Costo del Producto"
  },
  {
   "off": "0x80670",
   "cod": "utf16",
   "texto": "Precio de Compra/Costo"
  },
  {
   "off": "0x806a4",
   "cod": "utf16",
   "texto": "% de aumento al Precio de Compra/Costo"
  },
  {
   "off": "0x806f8",
   "cod": "utf16",
   "texto": "para establecer el Precio de Venta"
  },
  {
   "off": "0x80744",
   "cod": "utf16",
   "texto": "Pacientes - Internaciones"
  },
  {
   "off": "0x8077c",
   "cod": "utf16",
   "texto": "SUM(Saldo) AS SS"
  },
  {
   "off": "0x807a4",
   "cod": "utf16",
   "texto": "IdProveedor ="
  },
  {
   "off": "0x808c0",
   "cod": "utf16",
   "texto": "Cliente a Facturar"
  },
  {
   "off": "0x808f0",
   "cod": "utf16",
   "texto": "Se requiere de la Direccion del Cliente"
  },
  {
   "off": "0x809c0",
   "cod": "utf16",
   "texto": "AND CodigoBarra ='"
  },
  {
   "off": "0x809ec",
   "cod": "utf16",
   "texto": "AND CodigoBarra LIKE '%"
  },
  {
   "off": "0x80a20",
   "cod": "utf16",
   "texto": "AND Producto LIKE '%"
  },
  {
   "off": "0x80a7c",
   "cod": "utf16",
   "texto": "Modifiar Dicionario de '"
  },
  {
   "off": "0x80ab4",
   "cod": "utf16",
   "texto": "' ORDER BY grupo"
  },
  {
   "off": "0x80adc",
   "cod": "utf16",
   "texto": "' AND  sqlaux LIKE '%"
  },
  {
   "off": "0x80b0c",
   "cod": "utf16",
   "texto": "%' ORDER BY grupo"
  },
  {
   "off": "0x80bbc",
   "cod": "utf16",
   "texto": "Sumar Porcentaje"
  },
  {
   "off": "0x80c44",
   "cod": "utf16",
   "texto": "Esta seguro de Cambiar los 4 Precios de Venta"
  },
  {
   "off": "0x80ca4",
   "cod": "utf16",
   "texto": "Cambiar los Precios"
  },
  {
   "off": "0x80cd0",
   "cod": "utf16",
   "texto": "IdProducto > 1"
  },
  {
   "off": "0x80e00",
   "cod": "utf16",
   "texto": "Pegar = Click en No"
  },
  {
   "off": "0x80f3c",
   "cod": "utf16",
   "texto": ",[PrecioVenta] = [PrecioVentaUSD] *"
  },
  {
   "off": "0x80f8c",
   "cod": "utf16",
   "texto": ",[PrecioVentaMinimo] = [PrecioVentaMinimoUSD] *"
  },
  {
   "off": "0x81128",
   "cod": "utf16",
   "texto": ", [PrecioVenta2] = [PrecioVenta2USD] *"
  },
  {
   "off": "0x8117c",
   "cod": "utf16",
   "texto": ", [PrecioVenta3] = [PrecioVenta3USD] *"
  },
  {
   "off": "0x811d0",
   "cod": "utf16",
   "texto": "WHERE TipoDolar = 'S'"
  },
  {
   "off": "0x813bc",
   "cod": "utf16",
   "texto": "Precio de Costo:"
  },
  {
   "off": "0x814cc",
   "cod": "utf16",
   "texto": "Actualización Terminada"
  },
  {
   "off": "0x81500",
   "cod": "utf16",
   "texto": "Ingresar Tipo de Cambio del Dia:"
  },
  {
   "off": "0x81548",
   "cod": "utf16",
   "texto": "Dolar Americano"
  },
  {
   "off": "0x8156c",
   "cod": "utf16",
   "texto": "Esta seguro de Cambiar los Precios con TC:"
  },
  {
   "off": "0x815c8",
   "cod": "utf16",
   "texto": "Este Producto No se Puede Eliminar porque tiene Stock"
  },
  {
   "off": "0x81638",
   "cod": "utf16",
   "texto": "No se puede Eliminar"
  },
  {
   "off": "0x81668",
   "cod": "utf16",
   "texto": "Esta seguro de Eliminar este(os) Registro(s)"
  },
  {
   "off": "0x81798",
   "cod": "utf16",
   "texto": "Informes de Avisos y Fechas, Detallado"
  },
  {
   "off": "0x8189c",
   "cod": "utf16",
   "texto": "Obs. de la Solicitud Credito:"
  },
  {
   "off": "0x81934",
   "cod": "utf16",
   "texto": "Descripcion de la Sucursal:"
  },
  {
   "off": "0x81970",
   "cod": "utf16",
   "texto": "Desea Agregar Nuevo Producto o Lote"
  },
  {
   "off": "0x819bc",
   "cod": "utf16",
   "texto": "1 = Nuevo Lote"
  },
  {
   "off": "0x819e4",
   "cod": "utf16",
   "texto": "2 = Nuevo Producto"
  },
  {
   "off": "0x81a14",
   "cod": "utf16",
   "texto": "Introduzca un número del 1 a 2"
  },
  {
   "off": "0x81a98",
   "cod": "utf16",
   "texto": "Descripcion = '"
  },
  {
   "off": "0x81abc",
   "cod": "utf16",
   "texto": "Lote Nuevo del Producto:"
  },
  {
   "off": "0x81b10",
   "cod": "utf16",
   "texto": "Ingresar FechaVenc"
  },
  {
   "off": "0x81b3c",
   "cod": "utf16",
   "texto": "Cantidad ACTUAL del Producto/Lote"
  },
  {
   "off": "0x81c4c",
   "cod": "utf16",
   "texto": "Precio de Compra/Costo en USD"
  },
  {
   "off": "0x81c8c",
   "cod": "utf16",
   "texto": "Peso en Gramos"
  },
  {
   "off": "0x81cb0",
   "cod": "utf16",
   "texto": "Establezca Precio de Venta"
  },
  {
   "off": "0x81cec",
   "cod": "utf16",
   "texto": "Cantidad ACTUAL del Producto"
  },
  {
   "off": "0x81d48",
   "cod": "utf16",
   "texto": "Ingresar Descripcion del Nuevo"
  },
  {
   "off": "0x81d9c",
   "cod": "utf16",
   "texto": "Ingresar RUC"
  },
  {
   "off": "0x81dd8",
   "cod": "utf16",
   "texto": "Ingresar Direccion"
  },
  {
   "off": "0x81e6c",
   "cod": "utf16",
   "texto": "Usted desea Desplegar en Pantalla???"
  },
  {
   "off": "0x81f34",
   "cod": "utf16",
   "texto": "ORDER BY CodigoBarra"
  },
  {
   "off": "0x81fc0",
   "cod": "utf16",
   "texto": "Para modificar los Datos del Cliente se requiere de"
  },
  {
   "off": "0x82030",
   "cod": "utf16",
   "texto": "No se puede Guardar, porque la Descripcion esta Vacia"
  },
  {
   "off": "0x821b0",
   "cod": "utf16",
   "texto": "' AND Tipo <> 'I' ORDER BY Etiqueta"
  },
  {
   "off": "0x821fc",
   "cod": "utf16",
   "texto": "' AND Tipo <> 'I'  ORDER BY Etiqueta"
  },
  {
   "off": "0x8226c",
   "cod": "utf16",
   "texto": "No se pueden modificar estos Datos, Solo Soporte Tecnico"
  },
  {
   "off": "0x822e4",
   "cod": "utf16",
   "texto": "No se pueden Borrar estos Datos, Solo Soporte Tecnico"
  },
  {
   "off": "0x8237c",
   "cod": "utf16",
   "texto": "Esta SEGURO de Guargar este Registro"
  },
  {
   "off": "0x823cc",
   "cod": "utf16",
   "texto": "Guargar este Registro"
  },
  {
   "off": "0x823fc",
   "cod": "utf16",
   "texto": "Cliente-Padre / Alumnos"
  },
  {
   "off": "0x8251c",
   "cod": "utf16",
   "texto": "1 = Datos del Cliente"
  },
  {
   "off": "0x82550",
   "cod": "utf16",
   "texto": "2 = Movimiento del Cliente"
  },
  {
   "off": "0x825dc",
   "cod": "utf16",
   "texto": "Nota de Credito"
  },
  {
   "off": "0x82600",
   "cod": "utf16",
   "texto": "Si = Ventas y Compras de este Articulo"
  },
  {
   "off": "0x82654",
   "cod": "utf16",
   "texto": "No = Trabajos Realizados de este Articulo"
  },
  {
   "off": "0x826ac",
   "cod": "utf16",
   "texto": "Imprimir o Desplegar"
  },
  {
   "off": "0x826dc",
   "cod": "utf16",
   "texto": "Trab.Real. de:"
  },
  {
   "off": "0x82784",
   "cod": "utf16",
   "texto": "Copiar = Click en Si"
  },
  {
   "off": "0x827d8",
   "cod": "utf16",
   "texto": "(IdTipoProducto = -8 OR IdTipoProducto = -10) AND IdProducto ="
  },
  {
   "off": "0x828dc",
   "cod": "utf16",
   "texto": "Lote, FechaVenc"
  },
  {
   "off": "0x82900",
   "cod": "utf16",
   "texto": "Lote del Producto:"
  },
  {
   "off": "0x829ec",
   "cod": "utf16",
   "texto": "' AND SUBSTRING(sqlaux, 1, 6) = 'SELECT'"
  },
  {
   "off": "0x82a98",
   "cod": "utf16",
   "texto": "WHERE CodigoBarra = '"
  },
  {
   "off": "0x82acc",
   "cod": "utf16",
   "texto": "Usted desea Copiar o Pegar la UbicacionGPS del Cliente???"
  },
  {
   "off": "0x82b44",
   "cod": "utf16",
   "texto": "Esta Transacción No tiene Detalle. Desea Eliminarla"
  },
  {
   "off": "0x82c2c",
   "cod": "utf16",
   "texto": "Cantidad de Producto"
  },
  {
   "off": "0x82cac",
   "cod": "utf16",
   "texto": "Nro. Factura:"
  },
  {
   "off": "0x82d1c",
   "cod": "utf16",
   "texto": "Precio Unitario del Producto"
  },
  {
   "off": "0x82d5c",
   "cod": "utf16",
   "texto": "El Precio de Venta es Menor al Precio de Venta Minimo:"
  },
  {
   "off": "0x82dd0",
   "cod": "utf16",
   "texto": "Este precio es Aceptado por al Administrador del Sistema"
  },
  {
   "off": "0x82ec0",
   "cod": "utf16",
   "texto": "AND ClaveSeguridad = '"
  },
  {
   "off": "0x83174",
   "cod": "utf16",
   "texto": "Esta Transacción no es Correcta, favor verificar. Desea Continuar"
  },
  {
   "off": "0x831fc",
   "cod": "utf16",
   "texto": "Esta Seguro de Eliminar este Producto"
  },
  {
   "off": "0x832f0",
   "cod": "utf16",
   "texto": "Ingresar nuevo Número de Transacción:"
  },
  {
   "off": "0x833fc",
   "cod": "utf16",
   "texto": "Movimientos de Devoluciones"
  },
  {
   "off": "0x83438",
   "cod": "utf16",
   "texto": "Nro Devolucion Cliente:"
  },
  {
   "off": "0x8346c",
   "cod": "utf16",
   "texto": "Para Continuar con la Eliminación debe de vaciar el Detalle de esta TRANSACCION"
  },
  {
   "off": "0x83510",
   "cod": "utf16",
   "texto": "Esta Seguro de Eliminar esta Transacción"
  },
  {
   "off": "0x83580",
   "cod": "utf16",
   "texto": "Seleccione Tipo de Impresión"
  },
  {
   "off": "0x83604",
   "cod": "utf16",
   "texto": "Introduzca un número del 1 a 4"
  },
  {
   "off": "0x837cc",
   "cod": "utf16",
   "texto": "ORDER BY FechaReg DESC"
  },
  {
   "off": "0x83b7c",
   "cod": "utf16",
   "texto": "Movimientos de Ventas"
  },
  {
   "off": "0x83bac",
   "cod": "utf16",
   "texto": "T_Importacion - T_Importacion"
  },
  {
   "off": "0x83c0c",
   "cod": "utf16",
   "texto": "T_OrdenCompra - T_OrdenCompra"
  },
  {
   "off": "0x83c4c",
   "cod": "utf16",
   "texto": "T_OrdenPago - T_OrdenPago"
  },
  {
   "off": "0x83ca0",
   "cod": "utf16",
   "texto": "T_Inventario - T_Inventario"
  },
  {
   "off": "0x83cfc",
   "cod": "utf16",
   "texto": "T_Transferencia - T_Transferencia"
  },
  {
   "off": "0x83d84",
   "cod": "utf16",
   "texto": "Movimientos de ProductoDetalle"
  },
  {
   "off": "0x83dc8",
   "cod": "utf16",
   "texto": "Movimientos de ResumenFactura"
  },
  {
   "off": "0x83e30",
   "cod": "utf16",
   "texto": "V_Presupuesto - Clonar"
  },
  {
   "off": "0x83e64",
   "cod": "utf16",
   "texto": "Movimientos de Presupuesto"
  },
  {
   "off": "0x83ec4",
   "cod": "utf16",
   "texto": "Movimientos de T_NotaRemision"
  },
  {
   "off": "0x83f24",
   "cod": "utf16",
   "texto": "Movimientos de Compras"
  },
  {
   "off": "0x83f58",
   "cod": "utf16",
   "texto": "Movimientos de T_FacturaCompraCliente"
  },
  {
   "off": "0x83fdc",
   "cod": "utf16",
   "texto": "Movimientos de Prestamo"
  },
  {
   "off": "0x8402c",
   "cod": "utf16",
   "texto": "Ajuste Positivo"
  },
  {
   "off": "0x84078",
   "cod": "utf16",
   "texto": "Ajuste Negativo"
  },
  {
   "off": "0x8409c",
   "cod": "utf16",
   "texto": "Nota de Credito Proveedor"
  },
  {
   "off": "0x840d4",
   "cod": "utf16",
   "texto": "Nota de Credito Cliente"
  },
  {
   "off": "0x8412c",
   "cod": "utf16",
   "texto": "ORDER BY CodigoInterno"
  },
  {
   "off": "0x84160",
   "cod": "utf16",
   "texto": "WHERE Fecha >= CAST('"
  },
  {
   "off": "0x84194",
   "cod": "utf16",
   "texto": "' AS datetime) AND  Fecha <= CAST('"
  },
  {
   "off": "0x841e0",
   "cod": "utf16",
   "texto": "' AS datetime) ORDER BY Fecha DESC"
  },
  {
   "off": "0x8422c",
   "cod": "utf16",
   "texto": "' AS datetime) ORDER BY"
  },
  {
   "off": "0x8428c",
   "cod": "utf16",
   "texto": "' AS datetime)"
  },
  {
   "off": "0x842b0",
   "cod": "utf16",
   "texto": "AND Descripcion LIKE '%"
  },
  {
   "off": "0x8432c",
   "cod": "utf16",
   "texto": "AND Vehiculo LIKE '%"
  },
  {
   "off": "0x8435c",
   "cod": "utf16",
   "texto": "Busqueda o Filtrado Especial de Facturas Proveedor (Compras)"
  },
  {
   "off": "0x84568",
   "cod": "utf16",
   "texto": "Esta Factura ya esta Anulada"
  },
  {
   "off": "0x845a8",
   "cod": "utf16",
   "texto": "Esta seguro de Anular esta Factura."
  },
  {
   "off": "0x845f4",
   "cod": "utf16",
   "texto": "Despues No podra Modificar de ninguna Forma la misma."
  },
  {
   "off": "0x84668",
   "cod": "utf16",
   "texto": "Desea Anularla"
  },
  {
   "off": "0x84a08",
   "cod": "utf16",
   "texto": "Cliente - T_FacturaCompraCliente"
  },
  {
   "off": "0x84b04",
   "cod": "utf16",
   "texto": "Nro Factura Proveedor:"
  },
  {
   "off": "0x8502c",
   "cod": "utf16",
   "texto": "Debe de Seleccionar un Deposito"
  },
  {
   "off": "0x85170",
   "cod": "utf16",
   "texto": "'  AS DateTime)"
  },
  {
   "off": "0x851b4",
   "cod": "utf16",
   "texto": "Porcentaje de Telefono"
  },
  {
   "off": "0x85388",
   "cod": "utf16",
   "texto": "({T_FacturaCliente.TipoEntregado} = 'N' AND {T_FacturaCliente.TipoEstado} <> 'A' AND {T_FacturaCliente.TipoImpresion} = 'S') AND ({M_ZonaVenta.IdZonaVenta} = -1"
  },
  {
   "off": "0x854d0",
   "cod": "utf16",
   "texto": "OR {M_ZonaVenta.IdZonaVenta} ="
  },
  {
   "off": "0x85720",
   "cod": "utf16",
   "texto": "Ingresar Monto DESCUENTO:"
  },
  {
   "off": "0x8588c",
   "cod": "utf16",
   "texto": "OR IdZonaVenta ="
  },
  {
   "off": "0x858ec",
   "cod": "utf16",
   "texto": "Ingresar Monto"
  },
  {
   "off": "0x85b1c",
   "cod": "utf16",
   "texto": "Esta TRANSACCION ya fue Anulada, no se pueden eliminar los Productos/Servicios"
  },
  {
   "off": "0x85c5c",
   "cod": "utf16",
   "texto": "Busqueda o Filtrado Especial de Nota de Credito Cliente"
  },
  {
   "off": "0x85cd0",
   "cod": "utf16",
   "texto": "Nota Credito de Cliente"
  },
  {
   "off": "0x85d08",
   "cod": "utf16",
   "texto": "Esta Nota de Credito ya esta Anulada"
  },
  {
   "off": "0x85f84",
   "cod": "utf16",
   "texto": "No se Puede Modificar el Cliente porque tiene Productos Cargados"
  },
  {
   "off": "0x8600c",
   "cod": "utf16",
   "texto": "Cliente No Seleccionado"
  },
  {
   "off": "0x86160",
   "cod": "utf16",
   "texto": "Opcion No Valida"
  },
  {
   "off": "0x86188",
   "cod": "utf16",
   "texto": "Este Producto de esta misma Factura Cliente"
  },
  {
   "off": "0x861e4",
   "cod": "utf16",
   "texto": "ya fue registrador en la Nota de Credito Nro:"
  },
  {
   "off": "0x86248",
   "cod": "utf16",
   "texto": "Cantidad del Producto a Devolver."
  },
  {
   "off": "0x86498",
   "cod": "utf16",
   "texto": "Precio Unitario del Producto."
  },
  {
   "off": "0x86580",
   "cod": "utf16",
   "texto": "No debe ser Mayor a"
  },
  {
   "off": "0x865b0",
   "cod": "utf16",
   "texto": "Cantidad No Valida"
  },
  {
   "off": "0x865dc",
   "cod": "utf16",
   "texto": "Precio Unitario del Producto:"
  },
  {
   "off": "0x866b4",
   "cod": "utf16",
   "texto": "Costo por Diferencia de Precio"
  },
  {
   "off": "0x866f8",
   "cod": "utf16",
   "texto": "PrecioUnitario No Valida"
  },
  {
   "off": "0x86730",
   "cod": "utf16",
   "texto": "Tipo de Impuesto:"
  },
  {
   "off": "0x867b0",
   "cod": "utf16",
   "texto": "Tipo de Impuesto"
  },
  {
   "off": "0x874e4",
   "cod": "utf16",
   "texto": "dbo.T_NotaCreditoCliente.TipoEstado, SUM(dbo.T_NotaCreditoClienteDetalle.Cantidad * dbo.T_NotaCreditoClienteDetalle.PrecioUnitario) AS TotalGral, dbo.T_NotaCreditoCliente.IdUsuario,"
  },
  {
   "off": "0x87658",
   "cod": "utf16",
   "texto": "La Salida de Dinero se hara desde el Arqueo Abierto"
  },
  {
   "off": "0x876d8",
   "cod": "utf16",
   "texto": "dbo.T_NotaCreditoCliente.IdArqueo , dbo.M_Cliente.Descripcion, dbo.M_Cliente.RUC, dbo.T_FacturaCliente.IdVendedor, dbo.T_NotaCreditoCliente.IdFacturaCliente"
  },
  {
   "off": "0x87818",
   "cod": "utf16",
   "texto": "dbo.M_Cliente ON dbo.T_NotaCreditoCliente.IdCliente = dbo.M_Cliente.IdCliente INNER JOIN"
  },
  {
   "off": "0x878d0",
   "cod": "utf16",
   "texto": "dbo.T_FacturaCliente ON dbo.T_NotaCreditoCliente.IdFacturaCliente = dbo.T_FacturaCliente.IdFacturaCliente"
  },
  {
   "off": "0x87a6c",
   "cod": "utf16",
   "texto": "' AND  TipoCaja = '"
  },
  {
   "off": "0x87c3c",
   "cod": "utf16",
   "texto": "Factura No Seleccionado"
  },
  {
   "off": "0x87ca0",
   "cod": "utf16",
   "texto": "dbo.T_NotaCreditoCliente.TipoEstado, dbo.T_NotaCreditoCliente.IdUsuario, dbo.T_NotaCreditoCliente.IdArqueo, dbo.M_Cliente.Descripcion, dbo.M_Cliente.RUC, dbo.T_FacturaCliente.IdVendedor,"
  },
  {
   "off": "0x87f4c",
   "cod": "utf16",
   "texto": "Usuario con mas de 1 Arqueo Activo, Verificar en el Modulo ARQUEO de CAJA para cerrar el no corresponde."
  },
  {
   "off": "0x88024",
   "cod": "utf16",
   "texto": ") es Mayor a la Factura ("
  },
  {
   "off": "0x8805c",
   "cod": "utf16",
   "texto": "1 = Pantalla"
  },
  {
   "off": "0x88120",
   "cod": "utf16",
   "texto": "ORDER BY IdArqueo DESC"
  },
  {
   "off": "0x88154",
   "cod": "utf16",
   "texto": "IdNotaCreditoCliente ="
  },
  {
   "off": "0x88188",
   "cod": "utf16",
   "texto": "Nro. Nota de Credito Cliente:"
  },
  {
   "off": "0x881c8",
   "cod": "utf16",
   "texto": "Inconsistencia!!!. El Total de esta Nota de Credito ("
  },
  {
   "off": "0x88238",
   "cod": "utf16",
   "texto": "2 = Impresora"
  },
  {
   "off": "0x88260",
   "cod": "utf16",
   "texto": "FE_CDC, IdCliente, NroNotaCreditoCliente"
  },
  {
   "off": "0x882f0",
   "cod": "utf16",
   "texto": "Nota de Credito"
  },
  {
   "off": "0x88748",
   "cod": "utf16",
   "texto": "IdParametro <> -999"
  },
  {
   "off": "0x88790",
   "cod": "utf16",
   "texto": "NtCrura No Existe"
  },
  {
   "off": "0x88a2c",
   "cod": "utf16",
   "texto": "IdProducto, Descripcion, Cantidad, PrecioUnitario, IdImpuesto"
  },
  {
   "off": "0x88da8",
   "cod": "utf16",
   "texto": "Busqueda o Filtrado Especial de Nota de Credito Proveedor"
  },
  {
   "off": "0x890cc",
   "cod": "utf16",
   "texto": "No se Puede Modificar el Proveedor porque tiene Productos Cargados"
  },
  {
   "off": "0x89190",
   "cod": "utf16",
   "texto": "Proveedor No Seleccionado"
  },
  {
   "off": "0x89320",
   "cod": "utf16",
   "texto": "Este Producto de esta misma Factura Proveedor"
  },
  {
   "off": "0x89380",
   "cod": "utf16",
   "texto": "Cantidad de Producto."
  },
  {
   "off": "0x896d8",
   "cod": "utf16",
   "texto": "dbo.T_NotaCreditoProveedor.TipoEstado , dbo.T_NotaCreditoProveedor.IdFacturaProveedor, Sum(dbo.T_NotaCreditoProveedorDetalle.Cantidad * dbo.T_NotaCreditoProveedorDetalle.PrecioUnitario) AS TotalGral"
  },
  {
   "off": "0x89c34",
   "cod": "utf16",
   "texto": "dbo.T_NotaCreditoProveedor.TipoEstado , dbo.T_NotaCreditoProveedor.IdFacturaProveedor"
  },
  {
   "off": "0x89db0",
   "cod": "utf16",
   "texto": "Informe del Movimiento General del Cliente"
  },
  {
   "off": "0x89ea4",
   "cod": "utf16",
   "texto": "Nro. Nota de Credito Proveedor:"
  },
  {
   "off": "0x89fb4",
   "cod": "utf16",
   "texto": "IdPagoCliente ="
  },
  {
   "off": "0x8a150",
   "cod": "utf16",
   "texto": "No exite ningún  Cobro Registrado establecido"
  },
  {
   "off": "0x8a3b4",
   "cod": "utf16",
   "texto": "Busqueda o Filtrado Especial de Cheque"
  },
  {
   "off": "0x8a408",
   "cod": "utf16",
   "texto": "Esta Seguro de ANULAR este Recibo de Dinero"
  },
  {
   "off": "0x8a464",
   "cod": "utf16",
   "texto": "Luego de ANULARLO no podra Modificarlo, Solo el Administrador del Sistema podra HABILITARLO"
  },
  {
   "off": "0x8a580",
   "cod": "utf16",
   "texto": "Para anular este Recibo de Dinero tiene que Borrar las Facturas"
  },
  {
   "off": "0x8a604",
   "cod": "utf16",
   "texto": "SUM(Importe) AS TTT"
  },
  {
   "off": "0x8a660",
   "cod": "utf16",
   "texto": "Ingrese el Monto en Efectivo"
  },
  {
   "off": "0x8a6f0",
   "cod": "utf16",
   "texto": "Esta Seguro de Eliminar esta Tarjeta"
  },
  {
   "off": "0x8a810",
   "cod": "utf16",
   "texto": "Ingrese el Tipo de Tarjeta"
  },
  {
   "off": "0x8a84c",
   "cod": "utf16",
   "texto": "1 = Tarjeta de Credito"
  },
  {
   "off": "0x8a880",
   "cod": "utf16",
   "texto": "2 = Tarjeta de Debito"
  },
  {
   "off": "0x8a8b0",
   "cod": "utf16",
   "texto": "Tarjeta de Credito o Debito"
  },
  {
   "off": "0x8a93c",
   "cod": "utf16",
   "texto": "Ingrese el NroTarjeta"
  },
  {
   "off": "0x8a96c",
   "cod": "utf16",
   "texto": "NroTarjeta de Credito o Debito"
  },
  {
   "off": "0x8a9b0",
   "cod": "utf16",
   "texto": "Ingrese el NroBoleta"
  },
  {
   "off": "0x8a9e0",
   "cod": "utf16",
   "texto": "NroBoleta de la Tarjeta de Credito o Debito"
  },
  {
   "off": "0x8aa3c",
   "cod": "utf16",
   "texto": "Ingrese el Monto"
  },
  {
   "off": "0x8ab14",
   "cod": "utf16",
   "texto": "Informes de las Cuotas Vencidas con sus Intereses hasta la Fecha Actual"
  },
  {
   "off": "0x8abd8",
   "cod": "utf16",
   "texto": "Busqueda o Filtrado Especial de Cuotas"
  },
  {
   "off": "0x8ac2c",
   "cod": "utf16",
   "texto": "Esta Seguro de Eliminar el Pago de Esta Factura"
  },
  {
   "off": "0x8ac90",
   "cod": "utf16",
   "texto": "Ingresar Nro. Cheque del Cheque:"
  },
  {
   "off": "0x8acd8",
   "cod": "utf16",
   "texto": "Saldo Cuota:"
  },
  {
   "off": "0x8ad80",
   "cod": "utf16",
   "texto": "Esta Seguro de Eliminar este Cheque"
  },
  {
   "off": "0x8ae78",
   "cod": "utf16",
   "texto": "Esta Seguro de Eliminar esta Nota de Credito"
  },
  {
   "off": "0x8afd4",
   "cod": "utf16",
   "texto": "Para ingresar un Cheque debe de Seleccionar un Banco"
  },
  {
   "off": "0x8b044",
   "cod": "utf16",
   "texto": "Ingresar Nro. Cuenta del Cheque:"
  },
  {
   "off": "0x8b0c0",
   "cod": "utf16",
   "texto": "Ingresar FechaVenc del Cheque:"
  },
  {
   "off": "0x8b104",
   "cod": "utf16",
   "texto": "Ingresar Librador del Cheque:"
  },
  {
   "off": "0x8b144",
   "cod": "utf16",
   "texto": "Ingresar Monto del Cheque:"
  },
  {
   "off": "0x8b210",
   "cod": "utf16",
   "texto": "Ingresar Tipo de Arqueo de Caja de Pagos de Clientes"
  },
  {
   "off": "0x8b280",
   "cod": "utf16",
   "texto": "D = Detallado por Documentos"
  },
  {
   "off": "0x8b2c0",
   "cod": "utf16",
   "texto": "F = Agrupado por Recibo"
  },
  {
   "off": "0x8b36c",
   "cod": "utf16",
   "texto": "Informes de Ventas por Usuario - ARQUEO DE CAJA de Pagos de Clientes"
  },
  {
   "off": "0x8b44c",
   "cod": "utf16",
   "texto": "Busqueda o Filtrado Especial de Pagos de Clientes (Pagos)"
  },
  {
   "off": "0x8b5b0",
   "cod": "utf16",
   "texto": "AND TipoEstado = 'N'"
  },
  {
   "off": "0x8b7b8",
   "cod": "utf16",
   "texto": "Ingrese el Importe a Pagar"
  },
  {
   "off": "0x8b8a4",
   "cod": "utf16",
   "texto": "Importe mayor al Saldo. Para Corregirlo debe borrar este pago y Cargarlo de Nuevo"
  },
  {
   "off": "0x8b960",
   "cod": "utf16",
   "texto": "AND TipoEstado = 'S'"
  },
  {
   "off": "0x8b994",
   "cod": "utf16",
   "texto": "Creditos de Clientes - MoviCobr"
  },
  {
   "off": "0x8badc",
   "cod": "utf16",
   "texto": "AND MontoAcreditar > 0 AND CreditoUtilizado = 0"
  },
  {
   "off": "0x8bb5c",
   "cod": "utf16",
   "texto": "La Base de Datos no esta Pregarada para Cuotas"
  },
  {
   "off": "0x8bc58",
   "cod": "utf16",
   "texto": "Ingresar Tipo de de pago de esta Cuota"
  },
  {
   "off": "0x8bcac",
   "cod": "utf16",
   "texto": "1 = Pago Total"
  },
  {
   "off": "0x8bcd0",
   "cod": "utf16",
   "texto": "2 = Pago Parcial"
  },
  {
   "off": "0x8bcf8",
   "cod": "utf16",
   "texto": "Ingrese Fecha de Pago"
  },
  {
   "off": "0x8bd50",
   "cod": "utf16",
   "texto": "Ingresar Pago Parcial de esta Cuota."
  },
  {
   "off": "0x8be2c",
   "cod": "utf16",
   "texto": "Error Cuota no Existe"
  },
  {
   "off": "0x8be64",
   "cod": "utf16",
   "texto": "Esta Cuota se encuentra con"
  },
  {
   "off": "0x8bea4",
   "cod": "utf16",
   "texto": "dias de Atraso."
  },
  {
   "off": "0x8becc",
   "cod": "utf16",
   "texto": "Se le cobraran los Intereses?"
  },
  {
   "off": "0x8bf34",
   "cod": "utf16",
   "texto": "Monto Cuota:"
  },
  {
   "off": "0x8bf54",
   "cod": "utf16",
   "texto": "Pago Parcial:"
  },
  {
   "off": "0x8bf7c",
   "cod": "utf16",
   "texto": "Los Pagos Parciales son mayores al Monto de la Cuota"
  },
  {
   "off": "0x8c138",
   "cod": "utf16",
   "texto": "3 Por Nro. Cheque"
  },
  {
   "off": "0x8c258",
   "cod": "utf16",
   "texto": "Esta Transacción no es Correcta, favor Verificar, aún desea Cerrar"
  },
  {
   "off": "0x8c2e4",
   "cod": "utf16",
   "texto": "1 Por Nro. Recibo"
  },
  {
   "off": "0x8c310",
   "cod": "utf16",
   "texto": "2 Por Nro. Factura"
  },
  {
   "off": "0x8c458",
   "cod": "utf16",
   "texto": "La Entrada de Dinero se hara desde el Arqueo Abierto"
  },
  {
   "off": "0x8c4e0",
   "cod": "utf16",
   "texto": "Seleccione Tipo de Busqueda"
  },
  {
   "off": "0x8c520",
   "cod": "utf16",
   "texto": "Introduzca un número del 1 a 3"
  },
  {
   "off": "0x8c700",
   "cod": "utf16",
   "texto": "Para Continuar con la Eliminación debe de vaciar la Notas de Credito y las Factura"
  },
  {
   "off": "0x8c7ac",
   "cod": "utf16",
   "texto": "Esta Seguro de Eliminar este Cobro"
  },
  {
   "off": "0x8c85c",
   "cod": "utf16",
   "texto": "Esta Seguro de Imprimir este Recibo de Dinero"
  },
  {
   "off": "0x8c8e4",
   "cod": "utf16",
   "texto": "Luego de Imprimirlo no podra Modificarlo, Solo el Administrador del Sistema podra Anularlo"
  },
  {
   "off": "0x8ca6c",
   "cod": "utf16",
   "texto": "2 = Pantalla"
  },
  {
   "off": "0x8cc28",
   "cod": "utf16",
   "texto": "Pago Parcial Fact.Cred.N°:"
  },
  {
   "off": "0x8cc64",
   "cod": "utf16",
   "texto": "EnConceptoDe= '"
  },
  {
   "off": "0x8cde4",
   "cod": "utf16",
   "texto": "SUM(Saldo) as SSS"
  },
  {
   "off": "0x8ce20",
   "cod": "utf16",
   "texto": "1 = Impresora"
  },
  {
   "off": "0x8d41c",
   "cod": "utf16",
   "texto": "AND FechaVenc >= CAST('"
  },
  {
   "off": "0x8d454",
   "cod": "utf16",
   "texto": "WHERE IdFacturaCliente="
  },
  {
   "off": "0x8d790",
   "cod": "utf16",
   "texto": "WHERE IdFacturaCliente  ="
  },
  {
   "off": "0x8d7cc",
   "cod": "utf16",
   "texto": "No se puede Eliminar. El Recibo de Dinero esta ANULADA"
  },
  {
   "off": "0x8df48",
   "cod": "utf16",
   "texto": "WHERE IdPagoCliente ="
  },
  {
   "off": "0x8e068",
   "cod": "utf16",
   "texto": "No se puede Eliminar. El Recibo de Dinero esta IMPRESA  y ANULADA"
  },
  {
   "off": "0x8e0f0",
   "cod": "utf16",
   "texto": "No se puede Eliminar. El Recibo de Dinero esta IMPRESA"
  },
  {
   "off": "0x8e174",
   "cod": "utf16",
   "texto": "Busqueda o Filtrado Especial de Pagos de Proveedores Cheque (Pagos)"
  },
  {
   "off": "0x8e4e4",
   "cod": "utf16",
   "texto": "WHERE IdPagoProveedor ="
  },
  {
   "off": "0x8e53c",
   "cod": "utf16",
   "texto": "Busqueda o Filtrado Especial de Pagos de Proveedores (Pagos)"
  },
  {
   "off": "0x8ea5c",
   "cod": "utf16",
   "texto": "Creditos de Proveedor - MoviCobr"
  },
  {
   "off": "0x8ee38",
   "cod": "utf16",
   "texto": "' AND Fecha <= '"
  },
  {
   "off": "0x8efb0",
   "cod": "utf16",
   "texto": "Desea ingresar nuevo Nro.de Recibo?. Defina la descripcion o identificación del mismo"
  },
  {
   "off": "0x8f204",
   "cod": "utf16",
   "texto": "AND Cliente LIKE '%"
  },
  {
   "off": "0x8f518",
   "cod": "utf16",
   "texto": "Ingresar Tipo de Arqueo de Caja"
  },
  {
   "off": "0x8f55c",
   "cod": "utf16",
   "texto": "R = Resumén por Factura"
  },
  {
   "off": "0x8f590",
   "cod": "utf16",
   "texto": "D = Detallado por Producto"
  },
  {
   "off": "0x8f60c",
   "cod": "utf16",
   "texto": "Informes de Ventas por Usuario por Factura- ARQUEO DE CAJA"
  },
  {
   "off": "0x8f6c4",
   "cod": "utf16",
   "texto": "Informes de Ventas por Usuario por Produncto - ARQUEO DE CAJA"
  },
  {
   "off": "0x8f798",
   "cod": "utf16",
   "texto": "AND Vendedor LIKE '%"
  },
  {
   "off": "0x8f7c8",
   "cod": "utf16",
   "texto": "AND Fecha >= '"
  },
  {
   "off": "0x8fa30",
   "cod": "utf16",
   "texto": "Nro Ajuste Negativo:"
  },
  {
   "off": "0x8fcb0",
   "cod": "utf16",
   "texto": "La Cantidad Seleccionada ES DIFERENTE Cantidad Ediciones ESTABLECIDAS"
  },
  {
   "off": "0x9000c",
   "cod": "utf16",
   "texto": "Nro.Fact. - Fecha - TotalGral - Saldo"
  },
  {
   "off": "0x90224",
   "cod": "utf16",
   "texto": "' ORDER BY Fecha DESC, NroFacturaCliente"
  },
  {
   "off": "0x902c4",
   "cod": "utf16",
   "texto": "Cantidad de Facturas Filtadas ="
  },
  {
   "off": "0x9030c",
   "cod": "utf16",
   "texto": "Tipo Cliente:"
  },
  {
   "off": "0x90430",
   "cod": "utf16",
   "texto": "Busqueda o Filtrado Especial de Ajuste Positivos"
  },
  {
   "off": "0x905b4",
   "cod": "utf16",
   "texto": "Ingresar Nombre de la Marca Nueva:"
  },
  {
   "off": "0x90740",
   "cod": "utf16",
   "texto": "Nro Ajuste Positivo:"
  },
  {
   "off": "0x90ba8",
   "cod": "utf16",
   "texto": "WHERE Producto = '"
  },
  {
   "off": "0x90cf4",
   "cod": "utf16",
   "texto": "Ingresar Nombre de la TipoProducto Nueva:"
  },
  {
   "off": "0x90ee4",
   "cod": "utf16",
   "texto": "Ingresar Nombre del Producto Compuesto Nuevo:"
  },
  {
   "off": "0x91160",
   "cod": "utf16",
   "texto": "' AND Fecha >= CAST('"
  },
  {
   "off": "0x91190",
   "cod": "utf16",
   "texto": "' AS datetime)  AND TipoEstado <> 'A' ORDER BY FechaReg DESC"
  },
  {
   "off": "0x91220",
   "cod": "utf16",
   "texto": "WHERE Cliente = '"
  },
  {
   "off": "0x9125c",
   "cod": "utf16",
   "texto": "WHERE Descripcion = '"
  },
  {
   "off": "0x91290",
   "cod": "utf16",
   "texto": "WHERE Proveedor = '"
  },
  {
   "off": "0x912d0",
   "cod": "utf16",
   "texto": "WHERE Vendedor = '"
  },
  {
   "off": "0x91758",
   "cod": "utf16",
   "texto": "' AS datetime) ORDER BY FechaReg DESC"
  },
  {
   "off": "0x91844",
   "cod": "utf16",
   "texto": "Ingrese Fecha de Entrega de Factura:"
  },
  {
   "off": "0x91910",
   "cod": "utf16",
   "texto": ":00' AS datetime) AND Fecha <= CAST('"
  },
  {
   "off": "0x91960",
   "cod": "utf16",
   "texto": ":59' AS datetime) ORDER BY NUMERO"
  },
  {
   "off": "0x919f8",
   "cod": "utf16",
   "texto": ":59' AS datetime)"
  },
  {
   "off": "0x91a20",
   "cod": "utf16",
   "texto": ":59' AS datetime) ORDER BY Fecha DESC"
  },
  {
   "off": "0x91f64",
   "cod": "utf16",
   "texto": "AND TipoEstado <> 'A'"
  },
  {
   "off": "0x922d0",
   "cod": "utf16",
   "texto": "'  AS DateTime) AND Fecha <= CAST('"
  },
  {
   "off": "0x9231c",
   "cod": "utf16",
   "texto": "'  AS DateTime) AND TipoEstado <> 'A'"
  },
  {
   "off": "0x92370",
   "cod": "utf16",
   "texto": "Ingresar RUC del Proveedor:"
  },
  {
   "off": "0x923c8",
   "cod": "utf16",
   "texto": "Total Exenta:"
  },
  {
   "off": "0x924c4",
   "cod": "utf16",
   "texto": "'  AS DateTime) AND Fecha <= CAST('31/12/"
  },
  {
   "off": "0x92520",
   "cod": "utf16",
   "texto": "'  AS DateTime)  AND TipoEstado <> 'A'"
  },
  {
   "off": "0x92574",
   "cod": "utf16",
   "texto": "Ingresar RUC del este Cliente:"
  },
  {
   "off": "0x9278c",
   "cod": "utf16",
   "texto": "AND IdVendedor ="
  },
  {
   "off": "0x92964",
   "cod": "utf16",
   "texto": "AND IdCliente ="
  },
  {
   "off": "0x929ac",
   "cod": "utf16",
   "texto": "AND (IdProducto IN (SELECT IdProducto FROM M_Producto WHERE IdTipoProducto ="
  },
  {
   "off": "0x92a5c",
   "cod": "utf16",
   "texto": "AND (IdProducto IN (SELECT IdProducto FROM M_Producto WHERE IdRaza ="
  },
  {
   "off": "0x92af0",
   "cod": "utf16",
   "texto": "AND (IdProducto IN (SELECT IdProducto FROM M_Producto WHERE IdPropietario ="
  },
  {
   "off": "0x92b90",
   "cod": "utf16",
   "texto": "AND (IdProducto IN (SELECT IdProducto FROM M_Producto WHERE IdMarca ="
  },
  {
   "off": "0x92c24",
   "cod": "utf16",
   "texto": "AND (IdProducto IN (SELECT IdProducto FROM M_Cliente WHERE IdTipoCliente ="
  },
  {
   "off": "0x92d04",
   "cod": "utf16",
   "texto": "Ingresar Nombre del"
  },
  {
   "off": "0x92ed0",
   "cod": "utf16",
   "texto": "Desea agregar este nuevo Proveedor en esta Venta"
  },
  {
   "off": "0x92f38",
   "cod": "utf16",
   "texto": "Tipo Egreso:"
  },
  {
   "off": "0x92ff0",
   "cod": "utf16",
   "texto": "WHERE IdProductoCosto ="
  },
  {
   "off": "0x93028",
   "cod": "utf16",
   "texto": "Nro. Transacción:"
  },
  {
   "off": "0x93050",
   "cod": "utf16",
   "texto": "Fecha de la Factura:"
  },
  {
   "off": "0x93178",
   "cod": "utf16",
   "texto": "Busqueda o Filtrado Especial de ProductoCosto"
  },
  {
   "off": "0x931d8",
   "cod": "utf16",
   "texto": "E = Solo Egresos"
  },
  {
   "off": "0x93200",
   "cod": "utf16",
   "texto": "C = Completo (Egresos/Ingresos)"
  },
  {
   "off": "0x93244",
   "cod": "utf16",
   "texto": "Informe de Todos los Otros Egresos por Fechas"
  },
  {
   "off": "0x932a4",
   "cod": "utf16",
   "texto": "IdProducto ="
  },
  {
   "off": "0x932c8",
   "cod": "utf16",
   "texto": "AND NroComprobante LIKE '%"
  },
  {
   "off": "0x93488",
   "cod": "utf16",
   "texto": "AND Fecha >= CAST('"
  },
  {
   "off": "0x934dc",
   "cod": "utf16",
   "texto": "AND Producto LIKE '%"
  },
  {
   "off": "0x9350c",
   "cod": "utf16",
   "texto": "AND ProveedorProductoCosto LIKE '%"
  },
  {
   "off": "0x93558",
   "cod": "utf16",
   "texto": "AND TipoProductoCosto LIKE '%"
  },
  {
   "off": "0x93730",
   "cod": "utf16",
   "texto": "WHERE IdProducto >= 0"
  },
  {
   "off": "0x93a04",
   "cod": "utf16",
   "texto": "'  AS DateTime)) GROUP BY IdProducto HAVING (IdProducto ="
  },
  {
   "off": "0x93a80",
   "cod": "utf16",
   "texto": "DepositoProducto - Consulta"
  },
  {
   "off": "0x93b04",
   "cod": "utf16",
   "texto": "No se puede Cambiar de Deposito, existén Transacciones"
  },
  {
   "off": "0x93b78",
   "cod": "utf16",
   "texto": "Deposito - T_Importacion"
  },
  {
   "off": "0x93bb0",
   "cod": "utf16",
   "texto": "WHERE IdImportacion ="
  },
  {
   "off": "0x93c94",
   "cod": "utf16",
   "texto": "Busqueda o Filtrado Especial de Ajuste Negativos"
  },
  {
   "off": "0x93dc8",
   "cod": "utf16",
   "texto": "Cantidad de Producto a Ajustar DIRECTO"
  },
  {
   "off": "0x93f88",
   "cod": "utf16",
   "texto": "Nro. Importacion:"
  },
  {
   "off": "0x94098",
   "cod": "utf16",
   "texto": "IdImportacion  ="
  },
  {
   "off": "0x94354",
   "cod": "utf16",
   "texto": "Esta Seguro de Generar estas Facturas. DESDE ="
  },
  {
   "off": "0x943b8",
   "cod": "utf16",
   "texto": "Generar Facturas"
  },
  {
   "off": "0x943e0",
   "cod": "utf16",
   "texto": "En esta Transacción se han Generado las Facturas del"
  },
  {
   "off": "0x94460",
   "cod": "utf16",
   "texto": "Se han Generado las Facturas del"
  },
  {
   "off": "0x944a8",
   "cod": "utf16",
   "texto": ". Desea Imprimirlas Ahora"
  },
  {
   "off": "0x944e0",
   "cod": "utf16",
   "texto": "Introduzca Nro. Factura Inicial"
  },
  {
   "off": "0x94524",
   "cod": "utf16",
   "texto": "Introduzca Nro. Factura Final"
  },
  {
   "off": "0x946a8",
   "cod": "utf16",
   "texto": "AND NroFacturaCliente <="
  },
  {
   "off": "0x946e4",
   "cod": "utf16",
   "texto": "Desea Imprimir la Factura Nro."
  },
  {
   "off": "0x94728",
   "cod": "utf16",
   "texto": "Imprimir Facturas"
  },
  {
   "off": "0x94750",
   "cod": "utf16",
   "texto": "No existen Facturas en este Rango"
  },
  {
   "off": "0x94798",
   "cod": "utf16",
   "texto": "FILTRAR por Tipo de Cliente"
  },
  {
   "off": "0x94970",
   "cod": "utf16",
   "texto": "No puede Borrar esta Venta, despues de 2 dia"
  },
  {
   "off": "0x94b44",
   "cod": "utf16",
   "texto": "AND S_Formulario.NombreFormulario = 'T_PagoCliente' AND TipoPermiso = 'S'"
  },
  {
   "off": "0x94be0",
   "cod": "utf16",
   "texto": "Usted No esta Habilitado a Accecer a este Modulo. T_PagoCliente"
  },
  {
   "off": "0x94c64",
   "cod": "utf16",
   "texto": "Producto - Consulta"
  },
  {
   "off": "0x94ccc",
   "cod": "utf16",
   "texto": "Sist. desarrollado por"
  },
  {
   "off": "0x94d00",
   "cod": "utf16",
   "texto": "TipoEstado = 'C'"
  },
  {
   "off": "0x94d2c",
   "cod": "utf16",
   "texto": "Busqueda o Filtrado Especial de Produccions Clientes (Produccion)"
  },
  {
   "off": "0x94db4",
   "cod": "utf16",
   "texto": "F = Agrupado por Produccion"
  },
  {
   "off": "0x94e7c",
   "cod": "utf16",
   "texto": "Informes de Produccion por Usuario - ARQUEO DE CAJA"
  },
  {
   "off": "0x94ee8",
   "cod": "utf16",
   "texto": "Produccion de"
  },
  {
   "off": "0x94f74",
   "cod": "utf16",
   "texto": "Informes de las Produccion No Canc. Ord. por Fecha Vencimiento (Sin Util.)"
  },
  {
   "off": "0x95010",
   "cod": "utf16",
   "texto": "Ingrese el Monto Total Recibido"
  },
  {
   "off": "0x95070",
   "cod": "utf16",
   "texto": "El Monto Recibido es menor a lo Producciondo"
  },
  {
   "off": "0x950e8",
   "cod": "utf16",
   "texto": "Al cambiar de Nro. esta Produccion esta sera Anulada."
  },
  {
   "off": "0x95158",
   "cod": "utf16",
   "texto": "¿Desea Continuar?"
  },
  {
   "off": "0x95180",
   "cod": "utf16",
   "texto": "WHERE IdProduccion ="
  },
  {
   "off": "0x95248",
   "cod": "utf16",
   "texto": "Ingresar Nro. de la Produccion:"
  },
  {
   "off": "0x9528c",
   "cod": "utf16",
   "texto": "WHERE TipoSeleccion = 'S'"
  },
  {
   "off": "0x955d8",
   "cod": "utf16",
   "texto": "Esta Produccion ya esta Anulada"
  },
  {
   "off": "0x95730",
   "cod": "utf16",
   "texto": "Cantidad del Combo"
  },
  {
   "off": "0x95770",
   "cod": "utf16",
   "texto": "Nro Produccion Cliente:"
  },
  {
   "off": "0x957a4",
   "cod": "utf16",
   "texto": "Esta Seguro de Eliminar esta Completamente esta Produccion"
  },
  {
   "off": "0x958fc",
   "cod": "utf16",
   "texto": "WHERE IdProduccion ="
  },
  {
   "off": "0x95a0c",
   "cod": "utf16",
   "texto": "Imprimir Estiquer Id.Hasta"
  },
  {
   "off": "0x95bbc",
   "cod": "utf16",
   "texto": "Imprimir Estiquer Id.Desde"
  },
  {
   "off": "0x95cd8",
   "cod": "utf16",
   "texto": "Esta seguro de Anular esta Produccion."
  },
  {
   "off": "0x95d78",
   "cod": "utf16",
   "texto": "Pantalla = 0; Impresora = 1"
  },
  {
   "off": "0x95db4",
   "cod": "utf16",
   "texto": "Imprimir Estiquer por"
  },
  {
   "off": "0x95fd0",
   "cod": "utf16",
   "texto": "AND IdZonaVenta ="
  },
  {
   "off": "0x961d4",
   "cod": "utf16",
   "texto": "Informes de Remision por Usuario - ARQUEO DE CAJA de Pagos de Clientes"
  },
  {
   "off": "0x962a8",
   "cod": "utf16",
   "texto": "Busqueda o Filtrado Especial de Remisiones Clientes"
  },
  {
   "off": "0x96360",
   "cod": "utf16",
   "texto": "El Monto Recibido es menor a lo Remisiondo"
  },
  {
   "off": "0x963c0",
   "cod": "utf16",
   "texto": "Busqueda o Filtrado Especial de Remisiones Clientes (Seriales)"
  },
  {
   "off": "0x964fc",
   "cod": "utf16",
   "texto": "Informes de Remision por Usuario - ARQUEO DE CAJA"
  },
  {
   "off": "0x9659c",
   "cod": "utf16",
   "texto": "Al cambiar de Nro. esta Remision esta sera Anulada."
  },
  {
   "off": "0x96608",
   "cod": "utf16",
   "texto": "WHERE IdNotaRemision ="
  },
  {
   "off": "0x966dc",
   "cod": "utf16",
   "texto": "Ingresar Nro. de la Remision:"
  },
  {
   "off": "0x9671c",
   "cod": "utf16",
   "texto": "Vendedor - Remision"
  },
  {
   "off": "0x969bc",
   "cod": "utf16",
   "texto": "Precio Estandar - R ="
  },
  {
   "off": "0x969f0",
   "cod": "utf16",
   "texto": "Precio Minimo - C ="
  },
  {
   "off": "0x96a20",
   "cod": "utf16",
   "texto": "Precio Total del Producto"
  },
  {
   "off": "0x96ab8",
   "cod": "utf16",
   "texto": "Entrega de Revistas"
  },
  {
   "off": "0x96b28",
   "cod": "utf16",
   "texto": "Sistema desarrollado por '"
  },
  {
   "off": "0x96b74",
   "cod": "utf16",
   "texto": "Toma de Ordenes y Pedidos"
  },
  {
   "off": "0x96bd4",
   "cod": "utf16",
   "texto": "No puede Borrar esta Venta, despues de 1 dia"
  },
  {
   "off": "0x96cd4",
   "cod": "utf16",
   "texto": "Mesa - V_MesaInActiva"
  },
  {
   "off": "0x96e50",
   "cod": "utf16",
   "texto": "Nro Remision Cliente:"
  },
  {
   "off": "0x96ed4",
   "cod": "utf16",
   "texto": "Esta Seguro de Eliminar esta Completamente esta Remision"
  },
  {
   "off": "0x96f4c",
   "cod": "utf16",
   "texto": "No se puede Eliminar esta Remision porque tiene Detalle de Productos"
  },
  {
   "off": "0x96fdc",
   "cod": "utf16",
   "texto": "WHERE IdNotaRemision ="
  },
  {
   "off": "0x97010",
   "cod": "utf16",
   "texto": "Seleccione el Tipo de Impresión:"
  },
  {
   "off": "0x97078",
   "cod": "utf16",
   "texto": "2- Impresora"
  },
  {
   "off": "0x970ac",
   "cod": "utf16",
   "texto": "V_NroRemisionCompleto NO EXISTE"
  },
  {
   "off": "0x970f0",
   "cod": "utf16",
   "texto": "IdNotaRemision  ="
  },
  {
   "off": "0x9723c",
   "cod": "utf16",
   "texto": "Esta Remision ya esta Anulada"
  },
  {
   "off": "0x97484",
   "cod": "utf16",
   "texto": "Esta seguro de Anular esta Remision."
  },
  {
   "off": "0x97528",
   "cod": "utf16",
   "texto": "Tipo de Pago:"
  },
  {
   "off": "0x97548",
   "cod": "utf16",
   "texto": "Total de Pago Invalido, desea Eliminar Todos los Pagos"
  },
  {
   "off": "0x97660",
   "cod": "utf16",
   "texto": "Esta seguro de Eliminar este Pago"
  },
  {
   "off": "0x976a8",
   "cod": "utf16",
   "texto": "IdFacturaClienteTipoPago ="
  },
  {
   "off": "0x97844",
   "cod": "utf16",
   "texto": "Pagos Diferentes al Total"
  },
  {
   "off": "0x97928",
   "cod": "utf16",
   "texto": "Esta seguro de Vaciar esta Fila"
  },
  {
   "off": "0x9796c",
   "cod": "utf16",
   "texto": "Vaciar de Registro"
  },
  {
   "off": "0x97998",
   "cod": "utf16",
   "texto": "Ingresar Cuota Refuerzo1:"
  },
  {
   "off": "0x979d0",
   "cod": "utf16",
   "texto": "Ingresar Monto Refuerzo1:"
  },
  {
   "off": "0x97b2c",
   "cod": "utf16",
   "texto": "Esta seguro de Vaciar Todo"
  },
  {
   "off": "0x97b68",
   "cod": "utf16",
   "texto": "Vaciar de Todo"
  },
  {
   "off": "0x97b8c",
   "cod": "utf16",
   "texto": "De la Factura Credito Nro."
  },
  {
   "off": "0x97be0",
   "cod": "utf16",
   "texto": "Missing '}':"
  },
  {
   "off": "0x97d60",
   "cod": "utf16",
   "texto": "No se Pueden eliminar Todos las Cuotas, porque existen cuotas Pagadas"
  },
  {
   "off": "0x9806c",
   "cod": "utf16",
   "texto": "Monto Total de las Cuotas es Invalido. Diferencia :"
  },
  {
   "off": "0x980dc",
   "cod": "utf16",
   "texto": "Desea Eliminar Todas las Cuotas"
  },
  {
   "off": "0x98188",
   "cod": "utf16",
   "texto": "( {\"Records\": ["
  },
  {
   "off": "0x982f4",
   "cod": "utf16",
   "texto": "Para Crear de nuevo las Cuotas, se Cerrara este Modulo y debe de Abrirlo de nuevo"
  },
  {
   "off": "0x98480",
   "cod": "utf16",
   "texto": "Desea Imprimir el Pagare/Cuota"
  },
  {
   "off": "0x984c4",
   "cod": "utf16",
   "texto": "Imprimir Pagare"
  },
  {
   "off": "0x9850c",
   "cod": "utf16",
   "texto": "La Cuota Nro."
  },
  {
   "off": "0x98530",
   "cod": "utf16",
   "texto": "de la Factura Credito Nro."
  },
  {
   "off": "0x98804",
   "cod": "utf16",
   "texto": "Esta Factura ya tiene Pagos Realizados. No se podra realizar Ningun Cambio"
  },
  {
   "off": "0x98920",
   "cod": "utf16",
   "texto": "Ingresar Entrega Inicial:"
  },
  {
   "off": "0x98c9c",
   "cod": "utf16",
   "texto": "Ingresar Cantidad de Cuotas:"
  },
  {
   "off": "0x98cdc",
   "cod": "utf16",
   "texto": "Cantidad de Cuotas Invalidas. Debe Cerrar el modulo y Abrirlo de nuevo"
  },
  {
   "off": "0x98d70",
   "cod": "utf16",
   "texto": "Con Entrega Inicial Diferenciada y Refuerzos"
  },
  {
   "off": "0x98ddc",
   "cod": "utf16",
   "texto": "Ingresar Cuota Refuerzo2:"
  },
  {
   "off": "0x98e14",
   "cod": "utf16",
   "texto": "Ingresar Monto Refuerzo2:"
  },
  {
   "off": "0x98e4c",
   "cod": "utf16",
   "texto": "CuotaRefuerzo2 existe y NO CuotaRefuerzo1... ERROR"
  },
  {
   "off": "0x98f00",
   "cod": "utf16",
   "texto": "(Dias del 1 a 28):"
  },
  {
   "off": "0x98f44",
   "cod": "utf16",
   "texto": "Fecha Cuota INVALIDA"
  },
  {
   "off": "0x98f74",
   "cod": "utf16",
   "texto": "WHERE IdAjusteNegativo ="
  },
  {
   "off": "0x98fb0",
   "cod": "utf16",
   "texto": "Cantidad de Dias Cuota Invalidas. Debe Cerrar el modulo y Abrirlo de nuevo"
  },
  {
   "off": "0x990b0",
   "cod": "utf16",
   "texto": "AND (TipoEstado = 'S' OR PagoParcial > 0)"
  },
  {
   "off": "0x9910c",
   "cod": "utf16",
   "texto": "Dato ingresado no es Correcto"
  },
  {
   "off": "0x99190",
   "cod": "utf16",
   "texto": "No se pueden Modificar las Facturas pues ya existen pagos de esta Factura"
  },
  {
   "off": "0x992e8",
   "cod": "utf16",
   "texto": "Modificar Fecha de la Cuota Nro.:"
  },
  {
   "off": "0x99334",
   "cod": "utf16",
   "texto": "Modificar Monto de la Cuota Nro.:"
  },
  {
   "off": "0x9947c",
   "cod": "utf16",
   "texto": "Ajuste de Stock (- +)"
  },
  {
   "off": "0x994f0",
   "cod": "utf16",
   "texto": "Ingresar Tipo de Prestamo"
  },
  {
   "off": "0x9952c",
   "cod": "utf16",
   "texto": "E = Efectivo"
  },
  {
   "off": "0x997c4",
   "cod": "utf16",
   "texto": "IdAjusteNegativo  ="
  },
  {
   "off": "0x998fc",
   "cod": "utf16",
   "texto": "P = Prendario"
  },
  {
   "off": "0x999d4",
   "cod": "utf16",
   "texto": "Esta Prestamo ya esta Anulada"
  },
  {
   "off": "0x99a14",
   "cod": "utf16",
   "texto": "Esta seguro de Anular esta Prestamo."
  },
  {
   "off": "0x99a64",
   "cod": "utf16",
   "texto": "WHERE IdPrestamo ="
  },
  {
   "off": "0x99b84",
   "cod": "utf16",
   "texto": "Ya existen pagares en este Prestamos. No se pueden Calcular"
  },
  {
   "off": "0x99ce8",
   "cod": "utf16",
   "texto": "No se puede calcular los Pagares porque MontoAbonar = 0, o CantidadCuotas = 0, o IntervaloDias = 0"
  },
  {
   "off": "0x99ecc",
   "cod": "utf16",
   "texto": "Tipo de Prestamo No Valida"
  },
  {
   "off": "0x9a014",
   "cod": "utf16",
   "texto": "Nro Prestamo Cliente:"
  },
  {
   "off": "0x9a114",
   "cod": "utf16",
   "texto": "ORDER BY NroCuota"
  },
  {
   "off": "0x9a2f4",
   "cod": "utf16",
   "texto": "Descripcion de la PlantillaTexto"
  },
  {
   "off": "0x9a568",
   "cod": "utf16",
   "texto": "WHERE IdOtroEgreso ="
  },
  {
   "off": "0x9a640",
   "cod": "utf16",
   "texto": "Desea Imprimir el Recibo de Dinero"
  },
  {
   "off": "0x9a68c",
   "cod": "utf16",
   "texto": "IdOtroEgreso ="
  },
  {
   "off": "0x9a738",
   "cod": "utf16",
   "texto": "AND Proveedor LIKE '%"
  },
  {
   "off": "0x9a76c",
   "cod": "utf16",
   "texto": "AND TipoGrupoEgreso LIKE '%"
  },
  {
   "off": "0x9a7ac",
   "cod": "utf16",
   "texto": "AND TipoEgreso LIKE '%"
  },
  {
   "off": "0x9a7e0",
   "cod": "utf16",
   "texto": "Esta seguro de Borrar Todo"
  },
  {
   "off": "0x9a8dc",
   "cod": "utf16",
   "texto": "({T_FacturaCliente.TipoEstado}<> 'A' AND {T_FacturaCliente.Fecha}  >= Date("
  },
  {
   "off": "0x9a978",
   "cod": "utf16",
   "texto": ") AND {T_FacturaCliente.Fecha}  <= Date("
  },
  {
   "off": "0x9a9d0",
   "cod": "utf16",
   "texto": "2 = Solo Totales"
  },
  {
   "off": "0x9aa00",
   "cod": "utf16",
   "texto": ")) AND ({M_Cliente.IdCliente} = 0"
  },
  {
   "off": "0x9aa4c",
   "cod": "utf16",
   "texto": "OR  {M_Cliente.IdCliente} ="
  },
  {
   "off": "0x9aae0",
   "cod": "utf16",
   "texto": "({V_UnionFacturaNotaCreditoIVA.TipoFactura}= 'N' AND {V_UnionFacturaNotaCreditoIVA.Fecha}  >= Date("
  },
  {
   "off": "0x9abac",
   "cod": "utf16",
   "texto": "Monto Apertura"
  },
  {
   "off": "0x9abe4",
   "cod": "utf16",
   "texto": ") AND {V_UnionFacturaNotaCreditoIVA.Fecha} <= Date("
  },
  {
   "off": "0x9ac50",
   "cod": "utf16",
   "texto": ")) AND ({V_UnionFacturaNotaCreditoIVA.IdCliente} = 0"
  },
  {
   "off": "0x9acc0",
   "cod": "utf16",
   "texto": "OR  {V_UnionFacturaNotaCreditoIVA.IdCliente} ="
  },
  {
   "off": "0x9ad98",
   "cod": "utf16",
   "texto": "Monto Apertura de Caja"
  },
  {
   "off": "0x9af98",
   "cod": "utf16",
   "texto": "Presione SI = Para CERRAR este ARQUEO,"
  },
  {
   "off": "0x9afec",
   "cod": "utf16",
   "texto": "Luego no Podra Abrirlo, Tendra que hacer uno Nuevo"
  },
  {
   "off": "0x9b058",
   "cod": "utf16",
   "texto": "Presione No = Solo para Desplegar en Pantalla."
  },
  {
   "off": "0x9b0bc",
   "cod": "utf16",
   "texto": "CERRAR Arqueo de Caja"
  },
  {
   "off": "0x9b0ec",
   "cod": "utf16",
   "texto": "IdUsuarioArqueo ="
  },
  {
   "off": "0x9b13c",
   "cod": "utf16",
   "texto": "1 = Con Tipos Pagos"
  },
  {
   "off": "0x9b260",
   "cod": "utf16",
   "texto": "FechaHoraInicial= '"
  },
  {
   "off": "0x9b300",
   "cod": "utf16",
   "texto": "Seleccione Tipo de Reporte Arqueo"
  },
  {
   "off": "0x9b3f0",
   "cod": "utf16",
   "texto": "Solo para Administradores del Sistema"
  },
  {
   "off": "0x9b4e4",
   "cod": "utf16",
   "texto": "Esta seguro de Anular esta OrdenPago."
  },
  {
   "off": "0x9b72c",
   "cod": "utf16",
   "texto": "dbo.S_Usuario ON dbo.T_Arqueo.IdUsuarioArqueo = dbo.S_Usuario.IdUsuario GROUP BY dbo.T_Arqueo.IdArqueo, dbo.V_FacturaCliente.TipoEstado"
  },
  {
   "off": "0x9b844",
   "cod": "utf16",
   "texto": "HAVING (dbo.V_FacturaCliente.TipoEstado <> 'A')"
  },
  {
   "off": "0x9b8a8",
   "cod": "utf16",
   "texto": "ORDER BY IdArqueo DESC"
  },
  {
   "off": "0x9b8dc",
   "cod": "utf16",
   "texto": "Cheques con sus Facturas"
  },
  {
   "off": "0x9bb04",
   "cod": "utf16",
   "texto": "dbo.T_Arqueo.MontoApertura, dbo.V_ArqueoTotalGral.TotalGral, dbo.T_Arqueo.MontoApertura + dbo.V_ArqueoTotalGral.TotalGral AS MontoATotalG, dbo.T_Arqueo.Obs, dbo.T_Arqueo.TipoEstado, dbo.T_Arqueo.IdUsuarioArqueo, dbo.T_Arqueo.IdUsuario"
  },
  {
   "off": "0x9bdfc",
   "cod": "utf16",
   "texto": "dbo.S_Usuario ON dbo.T_Arqueo.IdUsuarioArqueo = dbo.S_Usuario.IdUsuario"
  },
  {
   "off": "0x9c25c",
   "cod": "utf16",
   "texto": "Ocurrió un error al actualizar las vistas:"
  },
  {
   "off": "0x9c4a8",
   "cod": "utf16",
   "texto": "IF NOT EXISTS (SELECT 1 FROM sys.indexes WHERE name = 'IX_T_FacturaCliente_IdArqueo' AND object_id = OBJECT_ID('dbo.T_FacturaCliente'))"
  },
  {
   "off": "0x9c698",
   "cod": "utf16",
   "texto": "INCLUDE (IdFacturaCliente, NroFacturaCliente, TipoFactura, Fecha, TipoEstado, IdCliente, IdCondicionVenta, Obs, TipoImpresion, IdUsuario, IdVendedor, FechaCanc, TipoPago)"
  },
  {
   "off": "0x9c7f4",
   "cod": "utf16",
   "texto": "ven.Descripcion AS Vendedor, fc.IdUsuario, fc.TipoPago"
  },
  {
   "off": "0x9c888",
   "cod": "utf16",
   "texto": "IF NOT EXISTS (SELECT 1 FROM sys.indexes WHERE name = 'IX_T_OtroEgreso_IdArqueo' AND object_id = OBJECT_ID('dbo.T_OtroEgreso'))"
  },
  {
   "off": "0x9ca3c",
   "cod": "utf16",
   "texto": "NroOrdenPago, IdProveedor"
  },
  {
   "off": "0x9ca74",
   "cod": "utf16",
   "texto": "INCLUDE (IdOtroEgreso, NroComprobante, Fecha, IdProveedorEgreso, IdTipoEgreso, TotalE, Total5, Total10, Obs, TipoEstado, IdUsuario, FechaReg)"
  },
  {
   "off": "0x9cb94",
   "cod": "utf16",
   "texto": "IF OBJECT_ID('dbo.fn_ArqueoIE', 'IF') IS NOT NULL DROP FUNCTION dbo.fn_ArqueoIE"
  },
  {
   "off": "0x9cc68",
   "cod": "utf16",
   "texto": "IF NOT EXISTS (SELECT 1 FROM sys.indexes WHERE name = 'IX_T_FacturaClienteDetalle_IdFacturaCliente' AND object_id = OBJECT_ID('dbo.T_FacturaClienteDetalle'))"
  },
  {
   "off": "0x9cdac",
   "cod": "utf16",
   "texto": "IF OBJECT_ID('dbo.V_FacturaCliente', 'V') IS NOT NULL DROP VIEW dbo.V_FacturaCliente"
  },
  {
   "off": "0x9cf58",
   "cod": "utf16",
   "texto": "INCLUDE (Cantidad, PrecioUnitario)"
  },
  {
   "off": "0x9cfa4",
   "cod": "utf16",
   "texto": "INCLUDE (IdTipoEgreso, Descripcion)"
  },
  {
   "off": "0x9d04c",
   "cod": "utf16",
   "texto": "IF NOT EXISTS (SELECT 1 FROM sys.indexes WHERE name = 'IX_M_TipoEgreso_IdTipoGrupoEgreso' AND object_id = OBJECT_ID('dbo.M_TipoEgreso'))"
  },
  {
   "off": "0x9d240",
   "cod": "utf16",
   "texto": "IF NOT EXISTS (SELECT 1 FROM sys.indexes WHERE name = 'IX_M_ProveedorEgreso_IdProveedorEgreso' AND object_id = OBJECT_ID('dbo.M_ProveedorEgreso'))"
  },
  {
   "off": "0x9d36c",
   "cod": "utf16",
   "texto": "IF OBJECT_ID('dbo.V_OtroEgreso', 'V') IS NOT NULL DROP VIEW dbo.V_OtroEgreso"
  },
  {
   "off": "0x9d514",
   "cod": "utf16",
   "texto": "INCLUDE (Descripcion, RUC)"
  },
  {
   "off": "0x9d550",
   "cod": "utf16",
   "texto": "IF OBJECT_ID('dbo.V_ArqueoIE', 'V') IS NOT NULL DROP VIEW dbo.V_ArqueoIE"
  },
  {
   "off": "0x9d5e8",
   "cod": "utf16",
   "texto": "Nro OrdenPago Proveedor:"
  },
  {
   "off": "0x9d620",
   "cod": "utf16",
   "texto": "CASE WHEN fc.TipoEstado = 'A' THEN 0 ELSE ISNULL(det.TotalDetalle, 0) END AS TotalGral,"
  },
  {
   "off": "0x9d6d8",
   "cod": "utf16",
   "texto": "fc.FechaCanc, fc.IdCondicionVenta, cli.Descripcion, cli.RUC, fc.Obs, fc.IdArqueo, fc.TipoImpresion,"
  },
  {
   "off": "0x9d9f4",
   "cod": "utf16",
   "texto": "OUTER APPLY (SELECT SUM(d.Cantidad * d.PrecioUnitario) AS TotalDetalle FROM dbo.T_FacturaClienteDetalle d WHERE d.IdFacturaCliente = fc.IdFacturaCliente) det"
  },
  {
   "off": "0x9dbe0",
   "cod": "utf16",
   "texto": "tg.IdTipoGrupoEgreso, tg.Descripcion AS TipoGrupoEgreso, oe.IdTipoEgreso, te.Descripcion AS TipoEgreso,"
  },
  {
   "off": "0x9dcb8",
   "cod": "utf16",
   "texto": "oe.TotalE, oe.Total5, oe.Total10, (oe.TotalE + oe.Total5 + oe.Total10) AS TotalGral,"
  },
  {
   "off": "0x9ddd4",
   "cod": "utf16",
   "texto": "oe.Obs, oe.TipoEstado, oe.IdArqueo, oe.IdUsuario, oe.FechaReg"
  },
  {
   "off": "0x9de58",
   "cod": "utf16",
   "texto": "FROM dbo.T_OtroEgreso oe"
  },
  {
   "off": "0x9e398",
   "cod": "utf16",
   "texto": "oe.TotalGral * -1 AS TotalFactura, oe.TotalGral * -1 AS TotalGral, 'C' AS TipoFactura, oe.Obs, oe.TipoEstado, 'S' AS TipoImpresion, oe.IdUsuario,"
  },
  {
   "off": "0x9e4c4",
   "cod": "utf16",
   "texto": "NULL AS TipoPago"
  },
  {
   "off": "0x9e4ec",
   "cod": "utf16",
   "texto": "FROM dbo.V_OtroEgreso oe"
  },
  {
   "off": "0x9e578",
   "cod": "utf16",
   "texto": "fc.TotalGral AS TotalFactura, CASE WHEN fc.TipoFactura = 'C' THEN fc.TotalGral ELSE 0 END AS TotalGral,"
  },
  {
   "off": "0x9e650",
   "cod": "utf16",
   "texto": "fc.TipoFactura, fc.Obs, fc.TipoEstado, fc.TipoImpresion, fc.IdUsuario,"
  },
  {
   "off": "0x9ea98",
   "cod": "utf16",
   "texto": "? Estructura de Arqueo actualizada y optimizada correctamente."
  },
  {
   "off": "0x9eeb4",
   "cod": "utf16",
   "texto": "T_OrdenPago - COMANDA"
  },
  {
   "off": "0x9f0e8",
   "cod": "utf16",
   "texto": "Informe de Pedidos NroDesde - NroHasta"
  },
  {
   "off": "0x9f13c",
   "cod": "utf16",
   "texto": "Este Listado de Nesecidad es en Base a TODOS los PEDIDOS ACTIVOS"
  },
  {
   "off": "0x9f210",
   "cod": "utf16",
   "texto": "Informe de Nesecidad"
  },
  {
   "off": "0x9f2c4",
   "cod": "utf16",
   "texto": "No puede HABILITAR esta Nota de Pedido porque usted no es Administrador del Sistema"
  },
  {
   "off": "0x9f370",
   "cod": "utf16",
   "texto": "WHERE IdOrdenPago ="
  },
  {
   "off": "0x9f3a0",
   "cod": "utf16",
   "texto": "Esta seguro de CERRAR esta Nota de Pedido"
  },
  {
   "off": "0x9f3f8",
   "cod": "utf16",
   "texto": "CERRAR esta Nota de Pedido"
  },
  {
   "off": "0x9f434",
   "cod": "utf16",
   "texto": "Esta seguro pasar este 'OrdenPago' a 'ORDEN DE TRABAJO'"
  },
  {
   "off": "0x9f4a8",
   "cod": "utf16",
   "texto": "Esta seguro pasar esta 'ORDEN DE TRABAJO' a 'OrdenPago'"
  },
  {
   "off": "0x9f554",
   "cod": "utf16",
   "texto": "Busqueda o Filtrado Especial de OrdenPago"
  },
  {
   "off": "0x9f68c",
   "cod": "utf16",
   "texto": "Esta Nota de Pedido ya se encuentra CERRADA, consultar con un Administrador"
  },
  {
   "off": "0x9f728",
   "cod": "utf16",
   "texto": "Esta Nota de Pedido ya se encuentra FACTURADA"
  },
  {
   "off": "0x9f788",
   "cod": "utf16",
   "texto": "Esta OrdenPago ya esta Anulada"
  },
  {
   "off": "0x9f7cc",
   "cod": "utf16",
   "texto": "Precio Unitario"
  },
  {
   "off": "0x9f7f0",
   "cod": "utf16",
   "texto": "Orden Compra"
  },
  {
   "off": "0x9f8f4",
   "cod": "utf16",
   "texto": "Ya existen pagares en este OrdenPagos. No se pueden Calcular"
  },
  {
   "off": "0x9fdf0",
   "cod": "utf16",
   "texto": "Esta Factura Fue COBRADA."
  },
  {
   "off": "0x9ff8c",
   "cod": "utf16",
   "texto": "Este ResumenCobranza esta CERRADO"
  },
  {
   "off": "0xa000c",
   "cod": "utf16",
   "texto": "No puede HABILITAR este ResumenCobranza porque usted no es Administrador del Sistema"
  },
  {
   "off": "0xa00bc",
   "cod": "utf16",
   "texto": "WHERE IdResumenCobranza ="
  },
  {
   "off": "0xa00f8",
   "cod": "utf16",
   "texto": "Esta seguro de CERRAR este ResumenCobranza"
  },
  {
   "off": "0xa0154",
   "cod": "utf16",
   "texto": "CERRAR este ResumenCobranza"
  },
  {
   "off": "0xa0258",
   "cod": "utf16",
   "texto": "Esta Factura ya Fue Entregada"
  },
  {
   "off": "0xa0298",
   "cod": "utf16",
   "texto": "Esta seguro de que esta Factura FUE ENTREGADA Y FIRMADA"
  },
  {
   "off": "0xa0368",
   "cod": "utf16",
   "texto": "Esta Factura NO Fue Entregada"
  },
  {
   "off": "0xa03a8",
   "cod": "utf16",
   "texto": "Nro. Inventario:"
  },
  {
   "off": "0xa03d0",
   "cod": "utf16",
   "texto": "Para determinar que esta Factura 'NO Fue Entregada,'"
  },
  {
   "off": "0xa0440",
   "cod": "utf16",
   "texto": "Primero debe de Borrar sus Cobranzas."
  },
  {
   "off": "0xa0490",
   "cod": "utf16",
   "texto": "Esta seguro de que esta Factura NO FUE ENTREGADA"
  },
  {
   "off": "0xa0518",
   "cod": "utf16",
   "texto": "Esta Factura Fue Entregada, No Puede ser Eliminada"
  },
  {
   "off": "0xa0584",
   "cod": "utf16",
   "texto": "IdInventario ="
  },
  {
   "off": "0xa05b4",
   "cod": "utf16",
   "texto": "Esta Factura Fue COBRADA, No Puede ser Eliminada"
  },
  {
   "off": "0xa061c",
   "cod": "utf16",
   "texto": "Esta seguro de Eliminar esta Factura a ser Entregada"
  },
  {
   "off": "0xa068c",
   "cod": "utf16",
   "texto": "Factura a ser Entregada"
  },
  {
   "off": "0xa0704",
   "cod": "utf16",
   "texto": "Busqueda o Filtrado Especial de ResumenCobranza"
  },
  {
   "off": "0xa07dc",
   "cod": "utf16",
   "texto": "Movimientos de ResumenCobranza"
  },
  {
   "off": "0xa0820",
   "cod": "utf16",
   "texto": "Nro ResumenCobranza Cliente:"
  },
  {
   "off": "0xa0950",
   "cod": "utf16",
   "texto": "WHERE IdLibroBanco ="
  },
  {
   "off": "0xa0cbc",
   "cod": "utf16",
   "texto": "Este ResumenFactura esta CERRADO"
  },
  {
   "off": "0xa0d58",
   "cod": "utf16",
   "texto": "No puede HABILITAR este ResumenFactura porque usted no es Administrador del Sistema"
  },
  {
   "off": "0xa0e04",
   "cod": "utf16",
   "texto": "WHERE IdResumenFactura ="
  },
  {
   "off": "0xa0e40",
   "cod": "utf16",
   "texto": "Esta seguro de CERRAR este ResumenFactura"
  },
  {
   "off": "0xa0e98",
   "cod": "utf16",
   "texto": "CERRAR este ResumenFactura"
  },
  {
   "off": "0xa0f38",
   "cod": "utf16",
   "texto": "Busqueda o Filtrado Especial de ResumenFactura"
  },
  {
   "off": "0xa1014",
   "cod": "utf16",
   "texto": "Nro ResumenFactura Cliente:"
  },
  {
   "off": "0xa10c0",
   "cod": "utf16",
   "texto": "WHERE IdViajeDetalle ="
  },
  {
   "off": "0xa13f8",
   "cod": "utf16",
   "texto": "Busqueda o Filtrado Especial de Tranferencias"
  },
  {
   "off": "0xa14ec",
   "cod": "utf16",
   "texto": "No se puede Cambiar de Ciudad, existén Transacciones"
  },
  {
   "off": "0xa155c",
   "cod": "utf16",
   "texto": "CiudadOrigen - T_Viaje"
  },
  {
   "off": "0xa15c4",
   "cod": "utf16",
   "texto": "Debe seleccionar un Ciudad"
  },
  {
   "off": "0xa1600",
   "cod": "utf16",
   "texto": "CiudadOrigen = CiudadOrigen"
  },
  {
   "off": "0xa163c",
   "cod": "utf16",
   "texto": "WHERE IdViaje ="
  },
  {
   "off": "0xa1688",
   "cod": "utf16",
   "texto": "CiudadDestino - T_Viaje"
  },
  {
   "off": "0xa1714",
   "cod": "utf16",
   "texto": "T_Viaje - V_CiudadProducto"
  },
  {
   "off": "0xa1a04",
   "cod": "utf16",
   "texto": "T_Viaje - T_Viaje"
  },
  {
   "off": "0xa1da8",
   "cod": "utf16",
   "texto": "Busqueda o Filtrado Especial de ProductoDetalle"
  },
  {
   "off": "0xa1eb0",
   "cod": "utf16",
   "texto": "Precio Unitario del Gasto"
  },
  {
   "off": "0xa1ee8",
   "cod": "utf16",
   "texto": "Obs Detalle del Gasto"
  },
  {
   "off": "0xa1fb0",
   "cod": "utf16",
   "texto": "WHERE IdProductoDetalle ="
  },
  {
   "off": "0xa234c",
   "cod": "utf16",
   "texto": "Nro. Cheque o Comprobante:"
  },
  {
   "off": "0xa2444",
   "cod": "utf16",
   "texto": "'  AS datetime)"
  },
  {
   "off": "0xa24b0",
   "cod": "utf16",
   "texto": "Cuenta Bancaria:"
  },
  {
   "off": "0xa253c",
   "cod": "utf16",
   "texto": "' AS datetime) AND IdCuentaBancaria ="
  },
  {
   "off": "0xa2590",
   "cod": "utf16",
   "texto": "ORDER BY Fecha DESC"
  },
  {
   "off": "0xa25c0",
   "cod": "utf16",
   "texto": "FacturaClienteC - T_LibroBanco"
  },
  {
   "off": "0xa2924",
   "cod": "utf16",
   "texto": "Historial del Vehiculo"
  },
  {
   "off": "0xa2b2c",
   "cod": "utf16",
   "texto": "Historico Medico de la Mascota"
  },
  {
   "off": "0xa2b88",
   "cod": "utf16",
   "texto": "Esta Seguro de Guardar los cambios en esta Ficha"
  },
  {
   "off": "0xa2bf0",
   "cod": "utf16",
   "texto": "Paciente - M_Paciente"
  },
  {
   "off": "0xa2e14",
   "cod": "utf16",
   "texto": "Nros. Invalidos"
  },
  {
   "off": "0xa2f50",
   "cod": "utf16",
   "texto": "Esta seguro de Eliminar este Producto"
  },
  {
   "off": "0xa2fa0",
   "cod": "utf16",
   "texto": "IdFacturaClienteDetalleCompuesto ="
  },
  {
   "off": "0xa3034",
   "cod": "utf16",
   "texto": "Esta seguro de Eliminar TODOS los Producto"
  },
  {
   "off": "0xa3090",
   "cod": "utf16",
   "texto": "IdFacturaClienteDetalle ="
  },
  {
   "off": "0xa3304",
   "cod": "utf16",
   "texto": "AND TipoInventario = 'S'"
  },
  {
   "off": "0xa3368",
   "cod": "utf16",
   "texto": "Este Inventario ya esta CERRARDO"
  },
  {
   "off": "0xa33d4",
   "cod": "utf16",
   "texto": "AND TipoInventario='C'"
  },
  {
   "off": "0xa344c",
   "cod": "utf16",
   "texto": "Esta seguro de REALIZAR LAS ACTUALIZACIONES DE ESTE INVENTARIO"
  },
  {
   "off": "0xa38bc",
   "cod": "utf16",
   "texto": "Informes de Inventarios Entre Depositos por Fechas"
  },
  {
   "off": "0xa3990",
   "cod": "utf16",
   "texto": "DepositoEntrada - T_Inventario"
  },
  {
   "off": "0xa39d4",
   "cod": "utf16",
   "texto": "WHERE IdInventario ="
  },
  {
   "off": "0xa3a08",
   "cod": "utf16",
   "texto": "DepositoSalida - T_Inventario"
  },
  {
   "off": "0xa3af4",
   "cod": "utf16",
   "texto": "T_Inventario - V_DepositoProducto"
  },
  {
   "off": "0xa3bac",
   "cod": "utf16",
   "texto": "Esta Seguro de V_InventarioDetalle.IdProveedor = 1552 ==>> M_Producto.CantidadActual"
  },
  {
   "off": "0xa3d74",
   "cod": "utf16",
   "texto": "T_InventarioDetalle.CantidadSistema ==>> IdProveedor = 1552...... TERMINADA"
  },
  {
   "off": "0xa3e10",
   "cod": "utf16",
   "texto": "Esta Seguro de V_Ventas18082025"
  },
  {
   "off": "0xa3ed0",
   "cod": "utf16",
   "texto": "FIN V_Ventas18082025"
  },
  {
   "off": "0xa3f00",
   "cod": "utf16",
   "texto": "Esta Seguro de V_Compras18082025"
  },
  {
   "off": "0xa3fb4",
   "cod": "utf16",
   "texto": "FIN V_Compras18082025"
  },
  {
   "off": "0xa40c0",
   "cod": "utf16",
   "texto": "AND CodigoBarra LIKE '%"
  },
  {
   "off": "0xa40f8",
   "cod": "utf16",
   "texto": "ORDER BY Producto"
  },
  {
   "off": "0xa4124",
   "cod": "utf16",
   "texto": "Esta Seguro de Crear un Nuevo Inventario"
  },
  {
   "off": "0xa4b50",
   "cod": "utf16",
   "texto": "Esta Seguro de que este Pedido ya fue Realizado"
  },
  {
   "off": "0xa4bcc",
   "cod": "utf16",
   "texto": "IdPresupuestoDetalle ="
  },
  {
   "off": "0xa4c30",
   "cod": "utf16",
   "texto": "Esta Seguro de que este Pedido NO fue Realizado"
  },
  {
   "off": "0xa4cac",
   "cod": "utf16",
   "texto": "No esta autorizado para anular la Factura"
  },
  {
   "off": "0xa4eb4",
   "cod": "utf16",
   "texto": "' AND Tipo = 'A'"
  },
  {
   "off": "0xa521c",
   "cod": "utf16",
   "texto": "Desea Actualizar la IMAGEN"
  },
  {
   "off": "0xa5258",
   "cod": "utf16",
   "texto": "NroPresupuesto, Foto1"
  },
  {
   "off": "0xa5288",
   "cod": "utf16",
   "texto": "IdPresupuesto ="
  },
  {
   "off": "0xa531c",
   "cod": "utf16",
   "texto": "Informes de stock por Deposito"
  },
  {
   "off": "0xa5360",
   "cod": "utf16",
   "texto": "WHERE IdTransferencia ="
  },
  {
   "off": "0xa545c",
   "cod": "utf16",
   "texto": "Informes de Transferencias Entre Depositos por Fechas"
  },
  {
   "off": "0xa55a4",
   "cod": "utf16",
   "texto": "DepositoEntrada = DepositoEntrada"
  },
  {
   "off": "0xa5658",
   "cod": "utf16",
   "texto": "DepositoEntrada = DepositoSalida"
  },
  {
   "off": "0xa56a0",
   "cod": "utf16",
   "texto": "Cantidad a Tranferir de"
  },
  {
   "off": "0xa56d8",
   "cod": "utf16",
   "texto": "IdDeposito ="
  },
  {
   "off": "0xa56f8",
   "cod": "utf16",
   "texto": "AND IdProducto ="
  },
  {
   "off": "0xa5720",
   "cod": "utf16",
   "texto": "IdTransferenciaDetalle ="
  },
  {
   "off": "0xa5758",
   "cod": "utf16",
   "texto": "2 = Sin Fotos"
  },
  {
   "off": "0xa580c",
   "cod": "utf16",
   "texto": "dbo.M_Deposito INNER JOIN dbo.M_Producto INNER JOIN"
  },
  {
   "off": "0xa5aec",
   "cod": "utf16",
   "texto": "Introduzca 8 o 13 caracteres numéricos."
  },
  {
   "off": "0xa5b50",
   "cod": "utf16",
   "texto": "dbo.T_TransferenciaDetalle.CantidadTransferir, dbo.T_TransferenciaDetalle.PrecioUnitario, dbo.T_TransferenciaDetalle.PrecioVenta, dbo.T_TransferenciaDetalle.IdDepositoEntrada, dbo.M_Deposito.Descripcion AS DepositoEntrada,"
  },
  {
   "off": "0xa5d14",
   "cod": "utf16",
   "texto": "dbo.T_TransferenciaDetalle.IdDepositoSalida, M_Deposito_1.Descripcion AS DepositoSalida, dbo.T_TransferenciaDetalle.Obs, dbo.T_TransferenciaDetalle.IdUsuario, dbo.T_TransferenciaDetalle.FechaReg"
  },
  {
   "off": "0xa5f0c",
   "cod": "utf16",
   "texto": "dbo.T_TransferenciaDetalle ON dbo.M_Producto.IdProducto = dbo.T_TransferenciaDetalle.IdProducto ON dbo.M_Deposito.IdDeposito = dbo.T_TransferenciaDetalle.IdDepositoEntrada ON"
  },
  {
   "off": "0xa6074",
   "cod": "utf16",
   "texto": "M_Deposito_1.IdDeposito = dbo.T_TransferenciaDetalle.IdDepositoSalida"
  },
  {
   "off": "0xa6180",
   "cod": "utf16",
   "texto": "Nro. Transferencia:"
  },
  {
   "off": "0xa62a4",
   "cod": "utf16",
   "texto": "ProductoCodigoBarra 1 o X"
  },
  {
   "off": "0xa64ac",
   "cod": "utf16",
   "texto": "Reporte No Existe"
  },
  {
   "off": "0xa64d4",
   "cod": "utf16",
   "texto": "Desea Guardar este Codigo de Barra a este Producto"
  },
  {
   "off": "0xa6540",
   "cod": "utf16",
   "texto": "Introduzca sólo números."
  },
  {
   "off": "0xa6578",
   "cod": "utf16",
   "texto": "Se ha producido un error al intentar"
  },
  {
   "off": "0xa65c8",
   "cod": "utf16",
   "texto": "generar el código de barras:"
  },
  {
   "off": "0xa6654",
   "cod": "utf16",
   "texto": "Seleccione cantidad de Filas a Imprimir"
  },
  {
   "off": "0xa6700",
   "cod": "utf16",
   "texto": "CodigoBarra, CodigoBarraG"
  },
  {
   "off": "0xa6758",
   "cod": "utf16",
   "texto": "CodigoBarra, CodigoBarraG, Descripcion"
  },
  {
   "off": "0xa67e4",
   "cod": "utf16",
   "texto": "Código de barras EAN guardado:"
  },
  {
   "off": "0xa6828",
   "cod": "utf16",
   "texto": "No hay código de barras EAN para guardar."
  },
  {
   "off": "0xa6880",
   "cod": "utf16",
   "texto": "No ha generado código de barras para imprimir."
  },
  {
   "off": "0xa6900",
   "cod": "utf16",
   "texto": "Código de Barras EAN:"
  },
  {
   "off": "0xa6934",
   "cod": "utf16",
   "texto": "Imprimiendo código de barras EAN:"
  },
  {
   "off": "0xa6998",
   "cod": "utf16",
   "texto": "Se ha producido un error al intetar imprimir el código de barras:"
  },
  {
   "off": "0xa6a38",
   "cod": "utf16",
   "texto": "1 = Con Fotos"
  },
  {
   "off": "0xa6cc4",
   "cod": "utf16",
   "texto": "WHERE IdReciboEquipo ="
  },
  {
   "off": "0xa6cfc",
   "cod": "utf16",
   "texto": "Esta seguro pasar este 'ReciboEquipo' a 'ORDEN DE TRABAJO'"
  },
  {
   "off": "0xa6d78",
   "cod": "utf16",
   "texto": "Esta seguro pasar esta 'ORDEN DE TRABAJO' a 'ReciboEquipo'"
  },
  {
   "off": "0xa6df4",
   "cod": "utf16",
   "texto": "Movimientos de ReciboEquipo"
  },
  {
   "off": "0xa6e70",
   "cod": "utf16",
   "texto": "Busqueda o Filtrado Especial de ReciboEquipo"
  },
  {
   "off": "0xa6fe0",
   "cod": "utf16",
   "texto": "Nro ReciboEquipo Cliente:"
  },
  {
   "off": "0xa7018",
   "cod": "utf16",
   "texto": "Esta seguro de Anular esta ReciboEquipo."
  },
  {
   "off": "0xa7108",
   "cod": "utf16",
   "texto": "Ya existen pagares en este ReciboEquipos. No se pueden Calcular"
  },
  {
   "off": "0xa7380",
   "cod": "utf16",
   "texto": "Producto - ReciboEquipo"
  },
  {
   "off": "0xa7474",
   "cod": "utf16",
   "texto": "PrecioVenta, PrecioVentaMinimo, PrecioCompra, IdImpuesto"
  },
  {
   "off": "0xa7614",
   "cod": "utf16",
   "texto": "NroReciboEquipo, IdCliente"
  },
  {
   "off": "0xa7988",
   "cod": "utf16",
   "texto": "T_OrdenCompra - COMANDA"
  },
  {
   "off": "0xa7b3c",
   "cod": "utf16",
   "texto": "Nro Presupuesto Cliente:"
  },
  {
   "off": "0xa7ca0",
   "cod": "utf16",
   "texto": "WHERE IdOrdenCompra ="
  },
  {
   "off": "0xa7cd4",
   "cod": "utf16",
   "texto": "Esta seguro pasar este 'OrdenCompra' a 'ORDEN DE TRABAJO'"
  },
  {
   "off": "0xa7d54",
   "cod": "utf16",
   "texto": "Esta seguro pasar esta 'ORDEN DE TRABAJO' a 'OrdenCompra'"
  },
  {
   "off": "0xa7e08",
   "cod": "utf16",
   "texto": "Busqueda o Filtrado Especial de OrdenCompra"
  },
  {
   "off": "0xa7f38",
   "cod": "utf16",
   "texto": "Esta OrdenCompra ya esta Anulada"
  },
  {
   "off": "0xa7ff4",
   "cod": "utf16",
   "texto": "Esta seguro de Anular esta OrdenCompra."
  },
  {
   "off": "0xa80dc",
   "cod": "utf16",
   "texto": "NroPresupuesto, Foto2"
  },
  {
   "off": "0xa811c",
   "cod": "utf16",
   "texto": "Ya existen pagares en este OrdenCompras. No se pueden Calcular"
  },
  {
   "off": "0xa83f8",
   "cod": "utf16",
   "texto": "Nro OrdenCompra Proveedor:"
  },
  {
   "off": "0xa8434",
   "cod": "utf16",
   "texto": "NroOrdenCompra, IdProveedor"
  },
  {
   "off": "0xa8660",
   "cod": "utf16",
   "texto": "AND Vehiculo LIKE '%"
  },
  {
   "off": "0xa884c",
   "cod": "utf16",
   "texto": "Codigo Interno:"
  },
  {
   "off": "0xa8888",
   "cod": "utf16",
   "texto": "Descripcion, CodigoBarra, Foto"
  },
  {
   "off": "0xa88cc",
   "cod": "utf16",
   "texto": "Esta Seguro de que este Pedido ya fue ENTREGADO"
  },
  {
   "off": "0xa8930",
   "cod": "utf16",
   "texto": "Esta Seguro de que este Pedido NO fue entregado"
  },
  {
   "off": "0xa8c20",
   "cod": "utf16",
   "texto": "Presupuesto No esta Habilitado"
  },
  {
   "off": "0xa8d5c",
   "cod": "utf16",
   "texto": "WHERE IdPresupuesto ="
  },
  {
   "off": "0xa8d90",
   "cod": "utf16",
   "texto": "Esta seguro pasar este 'PRESUPUESTO' a 'ORDEN DE TRABAJO'"
  },
  {
   "off": "0xa8e08",
   "cod": "utf16",
   "texto": "Esta Presupuesto ya esta Anulada"
  },
  {
   "off": "0xa8e54",
   "cod": "utf16",
   "texto": "Esta seguro pasar esta 'ORDEN DE TRABAJO' a 'PRESUPUESTO'"
  },
  {
   "off": "0xa8f20",
   "cod": "utf16",
   "texto": "Busqueda o Filtrado Especial de Presupuesto"
  },
  {
   "off": "0xa903c",
   "cod": "utf16",
   "texto": "Cantidad de Producto - Presupuesto"
  },
  {
   "off": "0xa90a4",
   "cod": "utf16",
   "texto": "Precio Unitario de Producto"
  },
  {
   "off": "0xa90e0",
   "cod": "utf16",
   "texto": "Precio Unitario - Presupuesto"
  },
  {
   "off": "0xa920c",
   "cod": "utf16",
   "texto": "Precios de Venta Historicos del Producto"
  },
  {
   "off": "0xa9264",
   "cod": "utf16",
   "texto": "Precio Unitario del Producto de Venta:"
  },
  {
   "off": "0xa92b8",
   "cod": "utf16",
   "texto": "1- Precio Defensores ="
  },
  {
   "off": "0xa92ec",
   "cod": "utf16",
   "texto": "2- Precio Credito ="
  },
  {
   "off": "0xa931c",
   "cod": "utf16",
   "texto": "3- Precio Contado ="
  },
  {
   "off": "0xa934c",
   "cod": "utf16",
   "texto": "4- Precio Mayorista ="
  },
  {
   "off": "0xa9380",
   "cod": "utf16",
   "texto": "5- Precio REAL ="
  },
  {
   "off": "0xa93a8",
   "cod": "utf16",
   "texto": "Ingresar Cantidad de Cuotas"
  },
  {
   "off": "0xa93e4",
   "cod": "utf16",
   "texto": "0 => Fact. Credito Normal (sin cuotas)"
  },
  {
   "off": "0xa9438",
   "cod": "utf16",
   "texto": "Cantidad de Cuotas"
  },
  {
   "off": "0xa9570",
   "cod": "utf16",
   "texto": "Precio Lista Nro.:"
  },
  {
   "off": "0xa95b0",
   "cod": "utf16",
   "texto": "Ingrese Precio Venta Unitario:"
  },
  {
   "off": "0xa9614",
   "cod": "utf16",
   "texto": "Tipo de Descuento ="
  },
  {
   "off": "0xa9644",
   "cod": "utf16",
   "texto": "0 = Sin Desc."
  },
  {
   "off": "0xa9704",
   "cod": "utf16",
   "texto": "9 = Precio Directo"
  },
  {
   "off": "0xa9730",
   "cod": "utf16",
   "texto": "Ingrese Precio Directo:"
  },
  {
   "off": "0xa97f4",
   "cod": "utf16",
   "texto": "Este Cliente Tiene Precio de"
  },
  {
   "off": "0xa9834",
   "cod": "utf16",
   "texto": "Precio Venta ="
  },
  {
   "off": "0xa9858",
   "cod": "utf16",
   "texto": "B = Bonificacion"
  },
  {
   "off": "0xa9880",
   "cod": "utf16",
   "texto": "Sino Ingrese Precio de Venta Asignado. El Precio establecido para este Cliente es"
  },
  {
   "off": "0xa9950",
   "cod": "utf16",
   "texto": "Precio de Venta Normal, Bonificación o Descuento"
  },
  {
   "off": "0xa99b8",
   "cod": "utf16",
   "texto": "Precio Unitario es Menor al Precio de Costo:"
  },
  {
   "off": "0xa9abc",
   "cod": "utf16",
   "texto": "Esta seguro de Anular esta Presupuesto."
  },
  {
   "off": "0xa9b10",
   "cod": "utf16",
   "texto": "IdPresupuesto ="
  },
  {
   "off": "0xa9bc8",
   "cod": "utf16",
   "texto": "Ya existen pagares en este Presupuestos. No se pueden Calcular"
  },
  {
   "off": "0xa9e48",
   "cod": "utf16",
   "texto": "cccc cccc dddd"
  },
  {
   "off": "0xa9ecc",
   "cod": "utf16",
   "texto": "3 = Trabajo Realizado"
  },
  {
   "off": "0xaa08c",
   "cod": "utf16",
   "texto": "1 = Prespuesto"
  },
  {
   "off": "0xaa0b4",
   "cod": "utf16",
   "texto": "2 = Orden de Trabajo"
  },
  {
   "off": "0xaa0f4",
   "cod": "utf16",
   "texto": "dbo.T_PresupuestoDetalle.PrecioUnitario, dbo.T_PresupuestoDetalle.PrecioUnitario * dbo.T_PresupuestoDetalle.Cantidad AS Total, dbo.T_PresupuestoDetalle.PrecioCompra, dbo.T_PresupuestoDetalle.PrecioVenta,"
  },
  {
   "off": "0xaa294",
   "cod": "utf16",
   "texto": "Seleccione Tipo de Transaccion"
  },
  {
   "off": "0xaa2e8",
   "cod": "utf16",
   "texto": "dbo.T_PresupuestoDetalle.IdProducto , dbo.T_PresupuestoDetalle.IdImpuesto , dbo.T_PresupuestoDetalle.IdUsuario , dbo.T_PresupuestoDetalle.FechaReg"
  },
  {
   "off": "0xaa458",
   "cod": "utf16",
   "texto": "IdProducto<=-101 AND IdProducto>=-130 ORDER BY IdProducto DESC"
  },
  {
   "off": "0xaa4dc",
   "cod": "utf16",
   "texto": "dbo.T_PresupuestoDetalle ON dbo.M_Producto.IdProducto = dbo.T_PresupuestoDetalle.IdProducto INNER JOIN"
  },
  {
   "off": "0xaa5b4",
   "cod": "utf16",
   "texto": "dbo.M_Impuesto ON dbo.T_PresupuestoDetalle.IdImpuesto = dbo.M_Impuesto.IdImpuesto"
  },
  {
   "off": "0xaa7e0",
   "cod": "utf16",
   "texto": "Comandas / Consumos / Entregas / Pedidos"
  },
  {
   "off": "0xaa838",
   "cod": "utf16",
   "texto": "Notificaciones de la Cocina"
  },
  {
   "off": "0xaa998",
   "cod": "utf16",
   "texto": "AND IdFacturaCliente = 0"
  },
  {
   "off": "0xaa9d0",
   "cod": "utf16",
   "texto": "Esta Mesa o Barra esta ABIERTA en el Nro. de Comanda ="
  },
  {
   "off": "0xab48c",
   "cod": "utf16",
   "texto": "Parser Error"
  },
  {
   "off": "0xab4ac",
   "cod": "utf16",
   "texto": "ERROR: Nesting level exceeded."
  },
  {
   "off": "0xab534",
   "cod": "utf16",
   "texto": "Invalid JSON"
  },
  {
   "off": "0xab554",
   "cod": "utf16",
   "texto": "Invalid Object at position"
  },
  {
   "off": "0xab5a0",
   "cod": "utf16",
   "texto": "Invalid Array at position"
  },
  {
   "off": "0xab5dc",
   "cod": "utf16",
   "texto": "Missing ']':"
  },
  {
   "off": "0xab660",
   "cod": "utf16",
   "texto": "Invalid Boolean at position"
  },
  {
   "off": "0xab6a0",
   "cod": "utf16",
   "texto": "Invalid null value at position"
  },
  {
   "off": "0xab6e4",
   "cod": "utf16",
   "texto": "Invalid Key at position"
  },
  {
   "off": "0xab84c",
   "cod": "utf16",
   "texto": "Producto p/Combo:"
  },
  {
   "off": "0xab874",
   "cod": "utf16",
   "texto": "Cantidad de Producto p/este Combo"
  },
  {
   "off": "0xab8f0",
   "cod": "utf16",
   "texto": "Esta seguro de Eliminar este ProductoCombo"
  },
  {
   "off": "0xaba2c",
   "cod": "utf16",
   "texto": "No se puede borrar, porque No Existe"
  },
  {
   "off": "0xaba7c",
   "cod": "utf16",
   "texto": "IdProductoCombo ="
  },
  {
   "off": "0xabb34",
   "cod": "utf16",
   "texto": "Content-Type: image/png"
  },
  {
   "off": "0xabe1c",
   "cod": "utf16",
   "texto": "Content-Type: multipart/form-data; boundary="
  },
  {
   "off": "0xabe88",
   "cod": "utf16",
   "texto": "Content-Disposition: form-data; name="
  },
  {
   "off": "0xac228",
   "cod": "utf16",
   "texto": "Nro. Cheque:"
  },
  {
   "off": "0xac248",
   "cod": "utf16",
   "texto": "Nro. Cuenta:"
  },
  {
   "off": "0xac348",
   "cod": "utf16",
   "texto": "WHERE IdCheque ="
  },
  {
   "off": "0xac370",
   "cod": "utf16",
   "texto": "AND (TipoEstado = 'P'"
  },
  {
   "off": "0xac3b8",
   "cod": "utf16",
   "texto": "TipoEstado = 'R'"
  },
  {
   "off": "0xac4b4",
   "cod": "utf16",
   "texto": "FacturaClienteC - V_Cheque"
  },
  {
   "off": "0xac4f0",
   "cod": "utf16",
   "texto": "1 = Con sus Intereses hasta la Fecha Actual"
  },
  {
   "off": "0xac54c",
   "cod": "utf16",
   "texto": "Ingresar Fecha de Cobro del Cheque:"
  },
  {
   "off": "0xac700",
   "cod": "utf16",
   "texto": "Ingresar Tipo de Informes de Cuotas Vencidas"
  },
  {
   "off": "0xac760",
   "cod": "utf16",
   "texto": "Consumo Total:"
  },
  {
   "off": "0xac93c",
   "cod": "utf16",
   "texto": "Precio Minimo/Contado ="
  },
  {
   "off": "0xac974",
   "cod": "utf16",
   "texto": "2 = Con sus Intereses por Rango Fechas"
  },
  {
   "off": "0xaca0c",
   "cod": "utf16",
   "texto": "Informes de las Cuotas Vencidas con Rango Fecha"
  },
  {
   "off": "0xacb44",
   "cod": "utf16",
   "texto": "Ingresar Nro. Cuenta Bancaria:"
  },
  {
   "off": "0xacb88",
   "cod": "utf16",
   "texto": "Ingresar Nro. Cheque:"
  },
  {
   "off": "0xace88",
   "cod": "utf16",
   "texto": "Consulte Clave con este Id.:"
  },
  {
   "off": "0xacec8",
   "cod": "utf16",
   "texto": "Ingresar Cantidad de"
  },
  {
   "off": "0xad04c",
   "cod": "utf16",
   "texto": "Cancelación Fact.N°"
  },
  {
   "off": "0xad07c",
   "cod": "utf16",
   "texto": "Pago Parcial Fact.N°"
  },
  {
   "off": "0xad218",
   "cod": "utf16",
   "texto": "Usted No esta Autorizado para Realizar ANILAR/DESANULACION"
  },
  {
   "off": "0xad2b0",
   "cod": "utf16",
   "texto": "Consulte Clave con el Administrador del Sistema"
  },
  {
   "off": "0xad314",
   "cod": "utf16",
   "texto": "Clave Incorrecta!!!"
  },
  {
   "off": "0xad340",
   "cod": "utf16",
   "texto": "Item para esta Factura ya esta Superada"
  },
  {
   "off": "0xad454",
   "cod": "utf16",
   "texto": "Precio Unitario de"
  },
  {
   "off": "0xad94c",
   "cod": "utf16",
   "texto": "Ingresar Cantidad"
  },
  {
   "off": "0xad974",
   "cod": "utf16",
   "texto": "Descripcion, PrecioVenta, PrecioVentaMinimo, PrecioCompra, CantidadPromo"
  },
  {
   "off": "0xada0c",
   "cod": "utf16",
   "texto": "Precio Estandar/Credito ="
  },
  {
   "off": "0xada48",
   "cod": "utf16",
   "texto": "Descripcion del Producto"
  },
  {
   "off": "0xadb28",
   "cod": "utf16",
   "texto": "Precio Compra de Producto"
  },
  {
   "off": "0xadd34",
   "cod": "utf16",
   "texto": "Usted No esta Autorizado para Realizar el DESBLOQUEO."
  },
  {
   "off": "0xadf14",
   "cod": "utf16",
   "texto": "Precio de Costo Nuevo:"
  },
  {
   "off": "0xadf48",
   "cod": "utf16",
   "texto": ". Sistema Desarrollado por '"
  },
  {
   "off": "0xae024",
   "cod": "utf16",
   "texto": "TipoInsertado = 'N'"
  },
  {
   "off": "0xae188",
   "cod": "utf16",
   "texto": "Fin de la Importacion de Clientes Fieles."
  },
  {
   "off": "0xae1e4",
   "cod": "utf16",
   "texto": "Cantidad Total de Cliente Fieles:"
  },
  {
   "off": "0xae22c",
   "cod": "utf16",
   "texto": "Esta Factura ya fue Impresa, No puede ser modificada"
  },
  {
   "off": "0xae29c",
   "cod": "utf16",
   "texto": "Solo para Facturacion Electronica"
  },
  {
   "off": "0xae310",
   "cod": "utf16",
   "texto": "TipoImpresion, NroFacturaCliente, TipoFactura"
  },
  {
   "off": "0xae4ac",
   "cod": "utf16",
   "texto": "La Factura fue Impresa, No puede ser modificada"
  },
  {
   "off": "0xae510",
   "cod": "utf16",
   "texto": "Ingresar % de AUMENTO x POS :"
  },
  {
   "off": "0xae550",
   "cod": "utf16",
   "texto": "Esta Factura Legal ya fue Impresa, No puede ser modificada"
  },
  {
   "off": "0xae5e0",
   "cod": "utf16",
   "texto": "Desea Actualizar el Precio Unitario a esta Venta"
  },
  {
   "off": "0xae648",
   "cod": "utf16",
   "texto": "Desea Atualizar Precio Unitario"
  },
  {
   "off": "0xae68c",
   "cod": "utf16",
   "texto": "Factura ya fue Impresa"
  },
  {
   "off": "0xae6c0",
   "cod": "utf16",
   "texto": "AND IdFacturaCliente="
  },
  {
   "off": "0xae6f4",
   "cod": "utf16",
   "texto": "Cliente Sin Nombre"
  },
  {
   "off": "0xae730",
   "cod": "utf16",
   "texto": "Facturas = Firmadas - Retiradas/Cobradas"
  },
  {
   "off": "0xae788",
   "cod": "utf16",
   "texto": "1 = Firmadas"
  },
  {
   "off": "0xae7a8",
   "cod": "utf16",
   "texto": "2 = Retiradas/Cobradas"
  },
  {
   "off": "0xae8b0",
   "cod": "utf16",
   "texto": "FACTURAS DE VENTAS - Formato Libro Venta CS"
  },
  {
   "off": "0xaea18",
   "cod": "utf16",
   "texto": "Generar RG90 o Generar LibroVenta CS"
  },
  {
   "off": "0xaea68",
   "cod": "utf16",
   "texto": "1 = Generar RG90"
  },
  {
   "off": "0xaea90",
   "cod": "utf16",
   "texto": "2 = Generar LibroVenta CS"
  },
  {
   "off": "0xaead8",
   "cod": "utf16",
   "texto": "Esta Seguro de Eliminar los Datos de Fact. Electronica"
  },
  {
   "off": "0xaeb4c",
   "cod": "utf16",
   "texto": "Para Generar de nuevo el CDC debe de Reimprimir esta Factura"
  },
  {
   "off": "0xaebcc",
   "cod": "utf16",
   "texto": "Busqueda o Filtrado Especial de RG90"
  },
  {
   "off": "0xaec40",
   "cod": "utf16",
   "texto": "PRECIO UNITARIO del PRODUCTOS VARIOS:"
  },
  {
   "off": "0xaedc0",
   "cod": "utf16",
   "texto": "La Preferida"
  },
  {
   "off": "0xaede0",
   "cod": "utf16",
   "texto": "Seleccionar Tipo de PRODUCTOS VARIOS"
  },
  {
   "off": "0xaef78",
   "cod": "utf16",
   "texto": "Ingresar % de AUMENTO x CREDITO :"
  },
  {
   "off": "0xaf004",
   "cod": "utf16",
   "texto": "LecturaUltima ="
  },
  {
   "off": "0xaf02c",
   "cod": "utf16",
   "texto": "Modificar Ultima Lectura"
  },
  {
   "off": "0xaf170",
   "cod": "utf16",
   "texto": "AND LecturaFinal > 0 ORDER BY IdFacturaCliente DESC"
  },
  {
   "off": "0xaf1e0",
   "cod": "utf16",
   "texto": "Ultima Factura:"
  },
  {
   "off": "0xaf204",
   "cod": "utf16",
   "texto": "NroFacturaCliente ="
  },
  {
   "off": "0xaf250",
   "cod": "utf16",
   "texto": "Tipo de Cliente no Valido"
  },
  {
   "off": "0xaf288",
   "cod": "utf16",
   "texto": "Lectura Actual"
  },
  {
   "off": "0xaf2ac",
   "cod": "utf16",
   "texto": "LecturaUltima > LecturaActual"
  },
  {
   "off": "0xaf2ec",
   "cod": "utf16",
   "texto": "CostoMinimo, CostoExedente, CostoMulta"
  },
  {
   "off": "0xaf340",
   "cod": "utf16",
   "texto": "IdTipoCliente ="
  },
  {
   "off": "0xaf368",
   "cod": "utf16",
   "texto": "mt³. Lectura Anterior:"
  },
  {
   "off": "0xaf3a0",
   "cod": "utf16",
   "texto": "mt³ - Lectura Actual:"
  },
  {
   "off": "0xaf420",
   "cod": "utf16",
   "texto": "mt³ -  Consumo Minimo:"
  },
  {
   "off": "0xaf458",
   "cod": "utf16",
   "texto": "mt³ =  Exedente:"
  },
  {
   "off": "0xaf4d4",
   "cod": "utf16",
   "texto": "AND TipoEstado = 'N' AND TotalGral > 0 AND IdFacturaCliente <>"
  },
  {
   "off": "0xaf56c",
   "cod": "utf16",
   "texto": ". Notif. Nro.:"
  },
  {
   "off": "0xaf5c0",
   "cod": "utf16",
   "texto": "- Fecha Venc.:"
  },
  {
   "off": "0xaf5e4",
   "cod": "utf16",
   "texto": "AND TotalGral > 0 AND Fecha > CAST('01/10/2023' AS DateTime) AND NroFacturaCliente < 0 AND IdFacturaCliente <>"
  },
  {
   "off": "0xaf6cc",
   "cod": "utf16",
   "texto": "- Fecha Venc.: 05/"
  },
  {
   "off": "0xaf6f8",
   "cod": "utf16",
   "texto": "Cambiar Tipo de Factura - ESTA SEGURO DE CONTINUAR"
  },
  {
   "off": "0xaf764",
   "cod": "utf16",
   "texto": "Consulte con el SOPORTE TECNICO"
  },
  {
   "off": "0xaf7a8",
   "cod": "utf16",
   "texto": "Total Saldo:"
  },
  {
   "off": "0xaf7c8",
   "cod": "utf16",
   "texto": "Para ser Credito debe de Cambiar el Cliente"
  },
  {
   "off": "0xaf898",
   "cod": "utf16",
   "texto": "Condicion de Venta:"
  },
  {
   "off": "0xaf8e4",
   "cod": "utf16",
   "texto": "SUM(Saldo) AS TotalSaldo"
  },
  {
   "off": "0xaf938",
   "cod": "utf16",
   "texto": "Limite de Credito Superado"
  },
  {
   "off": "0xaf974",
   "cod": "utf16",
   "texto": "Limite Credito:"
  },
  {
   "off": "0xaf99c",
   "cod": "utf16",
   "texto": "Cantidad de Cuotas:"
  },
  {
   "off": "0xaf9c8",
   "cod": "utf16",
   "texto": "Cantidad de Cuota"
  },
  {
   "off": "0xafa08",
   "cod": "utf16",
   "texto": "Cantidad de Dias entre Cuotas:"
  },
  {
   "off": "0xafa4c",
   "cod": "utf16",
   "texto": "Cantidad de Dias entre Cuotas"
  },
  {
   "off": "0xafa8c",
   "cod": "utf16",
   "texto": "Usuario Nro."
  },
  {
   "off": "0xafaac",
   "cod": "utf16",
   "texto": "esta SEGURO de Entregar en este Arqueo Nro."
  },
  {
   "off": "0xafb0c",
   "cod": "utf16",
   "texto": "Monto a Entregar por el Arqueo Nro. ="
  },
  {
   "off": "0xafb88",
   "cod": "utf16",
   "texto": "Contraseña del Administrador NO Valido"
  },
  {
   "off": "0xafbdc",
   "cod": "utf16",
   "texto": "Ingresar Monto Entrada P.E.:"
  },
  {
   "off": "0xafc1c",
   "cod": "utf16",
   "texto": "Ingresar Nro P.E.:"
  },
  {
   "off": "0xafc58",
   "cod": "utf16",
   "texto": "Ingresar Monto Salida  P.E.:"
  },
  {
   "off": "0xafca4",
   "cod": "utf16",
   "texto": "Esta seguro de Inactivar esta Factura y Recuperar estas Mercaderia"
  },
  {
   "off": "0xafd30",
   "cod": "utf16",
   "texto": "Recuperar Mercaderia"
  },
  {
   "off": "0xafed4",
   "cod": "utf16",
   "texto": "AND Fecha > CAST('"
  },
  {
   "off": "0xaff50",
   "cod": "utf16",
   "texto": "Facturas Entregadas a Contabilidad (Universo)"
  },
  {
   "off": "0xaffb0",
   "cod": "utf16",
   "texto": "Para Soporte Tecnico -> Agregar a la Tabla T_Presupuesto, las columnas IdCondicionVenta, TipoFactura, IdVendedor, IdRepartidor"
  },
  {
   "off": "0xb00b4",
   "cod": "utf16",
   "texto": "2 = Facturas por Cliente"
  },
  {
   "off": "0xb020c",
   "cod": "utf16",
   "texto": "Presupuestos desde &"
  },
  {
   "off": "0xb023c",
   "cod": "utf16",
   "texto": "-> Nro. Presupuesto:"
  },
  {
   "off": "0xb026c",
   "cod": "utf16",
   "texto": "Nro. Presupuesto:"
  },
  {
   "off": "0xb0354",
   "cod": "utf16",
   "texto": "Este Pres/Pedido ya fue FACTURADO, Desea volver a Facturarlo"
  },
  {
   "off": "0xb046c",
   "cod": "utf16",
   "texto": "WHERE IdPresupuesto ="
  },
  {
   "off": "0xb05a0",
   "cod": "utf16",
   "texto": "Ajuste Negativo:"
  },
  {
   "off": "0xb072c",
   "cod": "utf16",
   "texto": "Precio Credito ="
  },
  {
   "off": "0xb0754",
   "cod": "utf16",
   "texto": "Precio Mayorista ="
  },
  {
   "off": "0xb0780",
   "cod": "utf16",
   "texto": "Precio Contado ="
  },
  {
   "off": "0xb07a8",
   "cod": "utf16",
   "texto": "Para Realizar un Suscripcion la Factura debe de estar Vacia"
  },
  {
   "off": "0xb0824",
   "cod": "utf16",
   "texto": "Cantidad Ediciones"
  },
  {
   "off": "0xb0874",
   "cod": "utf16",
   "texto": "CantidadEdicion o MontoTotal no son Validos"
  },
  {
   "off": "0xb0a50",
   "cod": "utf16",
   "texto": "AS IdFC, 1 AS C, IdProducto, IdImpuesto,"
  },
  {
   "off": "0xb0aac",
   "cod": "utf16",
   "texto": "AS PU, PrecioVenta, PrecioCompra,"
  },
  {
   "off": "0xb0af8",
   "cod": "utf16",
   "texto": "AS USU FROM M_Producto WHERE IdTipoProducto = -10 AND TipoEstado = 'A' AND IdProducto >="
  },
  {
   "off": "0xb0bb4",
   "cod": "utf16",
   "texto": "ORDER BY IdProducto"
  },
  {
   "off": "0xb0be4",
   "cod": "utf16",
   "texto": "Esta Factura Cliente ya esta Anulada"
  },
  {
   "off": "0xb0dd4",
   "cod": "utf16",
   "texto": "1 = Facturas por Repartidor"
  },
  {
   "off": "0xb100c",
   "cod": "utf16",
   "texto": "Esta Revista no Puede Ser Eliminada porque ya Fue Eliminada"
  },
  {
   "off": "0xb1114",
   "cod": "utf16",
   "texto": "La Base de Datos No esta preparada para Generar Cuotas"
  },
  {
   "off": "0xb1188",
   "cod": "utf16",
   "texto": "Informes de las Facturas Pendiente Resumen"
  },
  {
   "off": "0xb1270",
   "cod": "utf16",
   "texto": "La Factura no es Credito"
  },
  {
   "off": "0xb12b8",
   "cod": "utf16",
   "texto": "Ingresar Tipo de Informe"
  },
  {
   "off": "0xb12f0",
   "cod": "utf16",
   "texto": "1 = Por Cuotas"
  },
  {
   "off": "0xb1314",
   "cod": "utf16",
   "texto": "2 = Por Facturas"
  },
  {
   "off": "0xb13c4",
   "cod": "utf16",
   "texto": "Informes de las Cuotas Pendientes Ord. por Cliente / Fecha Vencimiento"
  },
  {
   "off": "0xb1458",
   "cod": "utf16",
   "texto": "Ingresar Tipo de Informe Facturas"
  },
  {
   "off": "0xb14a0",
   "cod": "utf16",
   "texto": "1 = Detallado"
  },
  {
   "off": "0xb1524",
   "cod": "utf16",
   "texto": "Informes de las Facturas Pendiente Detallado"
  },
  {
   "off": "0xb1584",
   "cod": "utf16",
   "texto": ". Arqueo Nro.:"
  },
  {
   "off": "0xb15a8",
   "cod": "utf16",
   "texto": "Al cambiar de Nro. esta Factura esta sera Anulada."
  },
  {
   "off": "0xb1614",
   "cod": "utf16",
   "texto": "Ingresar Nro. de la Factura:"
  },
  {
   "off": "0xb1738",
   "cod": "utf16",
   "texto": "Seleccionar Facturas para Reparto"
  },
  {
   "off": "0xb18a8",
   "cod": "utf16",
   "texto": "1 = Impresora"
  },
  {
   "off": "0xb18c8",
   "cod": "utf16",
   "texto": "2 = Pantalla"
  },
  {
   "off": "0xb1904",
   "cod": "utf16",
   "texto": "Ingresar Tipo de Orden"
  },
  {
   "off": "0xb1a64",
   "cod": "utf16",
   "texto": "La Factura NO EXISTE"
  },
  {
   "off": "0xb1a94",
   "cod": "utf16",
   "texto": "La Factura fue Impresa, No puede CONTINUAR"
  },
  {
   "off": "0xb1b10",
   "cod": "utf16",
   "texto": "Desplegar Factura por:"
  },
  {
   "off": "0xb1d38",
   "cod": "utf16",
   "texto": "1 = Ordenado por Descripcion"
  },
  {
   "off": "0xb1d78",
   "cod": "utf16",
   "texto": "2 = Ordenado por Codigo"
  },
  {
   "off": "0xb1dac",
   "cod": "utf16",
   "texto": "3 = Stock Valorizado"
  },
  {
   "off": "0xb1ddc",
   "cod": "utf16",
   "texto": "4 = Por Deposito/Tipo Producto"
  },
  {
   "off": "0xb1e20",
   "cod": "utf16",
   "texto": "5 = Por Deposito/Marca"
  },
  {
   "off": "0xb1e54",
   "cod": "utf16",
   "texto": "6 = Stock Minimo"
  },
  {
   "off": "0xb1edc",
   "cod": "utf16",
   "texto": "Ingresar PuntExpe:"
  },
  {
   "off": "0xb1fb4",
   "cod": "utf16",
   "texto": "Filtro Especial de Ventas"
  },
  {
   "off": "0xb1fec",
   "cod": "utf16",
   "texto": "2 = Agrupado por Productos"
  },
  {
   "off": "0xb2028",
   "cod": "utf16",
   "texto": "3 = Notificaciones de Proximos Serv."
  },
  {
   "off": "0xb2078",
   "cod": "utf16",
   "texto": "4 = Con Columnas Especiales MOX"
  },
  {
   "off": "0xb20d4",
   "cod": "utf16",
   "texto": "Busqueda o Filtrado Especial de Facturas Clientes (Ventas)"
  },
  {
   "off": "0xb2150",
   "cod": "utf16",
   "texto": "Busqueda o Filtrado Especial Agrupado por Productos"
  },
  {
   "off": "0xb2204",
   "cod": "utf16",
   "texto": "IdProducto, Descripcion, IdTipoProducto"
  },
  {
   "off": "0xb2288",
   "cod": "utf16",
   "texto": "Ingresar Establec:"
  },
  {
   "off": "0xb22b4",
   "cod": "utf16",
   "texto": "Ingresar Factura NroInicial:"
  },
  {
   "off": "0xb2310",
   "cod": "utf16",
   "texto": "Ingresar Factura NroFinal:"
  },
  {
   "off": "0xb2364",
   "cod": "utf16",
   "texto": "Esta Seguro de Inutilizar Nro.Fact. FE"
  },
  {
   "off": "0xb2430",
   "cod": "utf16",
   "texto": "Ingresar mes de Cumpleaños"
  },
  {
   "off": "0xb248c",
   "cod": "utf16",
   "texto": "Clientes - Cumpleaños"
  },
  {
   "off": "0xb2534",
   "cod": "utf16",
   "texto": "TipoEstado = 'C' AND IdArqueo ="
  },
  {
   "off": "0xb25e8",
   "cod": "utf16",
   "texto": "con Fecha de Vigencia:"
  },
  {
   "off": "0xb2620",
   "cod": "utf16",
   "texto": "esta VENCIDO."
  },
  {
   "off": "0xb265c",
   "cod": "utf16",
   "texto": "El Sistema se Cerrara, debe de Actualizar el TIMBRADO para volver a Facturar."
  },
  {
   "off": "0xb26fc",
   "cod": "utf16",
   "texto": "esta POR VENCER. Solicite ya Nuevo TIMBRADO."
  },
  {
   "off": "0xb2834",
   "cod": "utf16",
   "texto": "Orden de Trabajo"
  },
  {
   "off": "0xb285c",
   "cod": "utf16",
   "texto": "IdProducto<-100 AND IdProducto>=-130 ORDER BY IdProducto DESC"
  },
  {
   "off": "0xb29a4",
   "cod": "utf16",
   "texto": "Factura ya fue Impresa, no se puede Modificar."
  },
  {
   "off": "0xb2bbc",
   "cod": "utf16",
   "texto": "TOP 1 Cotizacion"
  },
  {
   "off": "0xb2be4",
   "cod": "utf16",
   "texto": "Presione ESC para cancelar."
  },
  {
   "off": "0xb2c24",
   "cod": "utf16",
   "texto": "Ingresar Tipo de Informe de Ventas"
  },
  {
   "off": "0xb2c70",
   "cod": "utf16",
   "texto": "1 = Resumén, Filtro Usuario"
  },
  {
   "off": "0xb2cac",
   "cod": "utf16",
   "texto": "2 = Detallado, Filtro Usuario"
  },
  {
   "off": "0xb2cec",
   "cod": "utf16",
   "texto": "3 = Total por Productos, Filtro TipoProd/Marca"
  },
  {
   "off": "0xb2d50",
   "cod": "utf16",
   "texto": "4 = Total y Filtro Profesional/Vend."
  },
  {
   "off": "0xb2dbc",
   "cod": "utf16",
   "texto": "5 = Total y Filtro Producto"
  },
  {
   "off": "0xb2df8",
   "cod": "utf16",
   "texto": "6 = Total y Filtro Cliente"
  },
  {
   "off": "0xb2e40",
   "cod": "utf16",
   "texto": "= Total - Filtro Cliente y Marca"
  },
  {
   "off": "0xb2e88",
   "cod": "utf16",
   "texto": "8 = Extracto de Movimientos del Cliente"
  },
  {
   "off": "0xb2edc",
   "cod": "utf16",
   "texto": "9 = Listado de Facturas por Cliente"
  },
  {
   "off": "0xb2f28",
   "cod": "utf16",
   "texto": "10 = Por Deposito - Usuario"
  },
  {
   "off": "0xb2f9c",
   "cod": "utf16",
   "texto": "11 = Por Cliente - Vendedor - Usuario"
  },
  {
   "off": "0xb2fec",
   "cod": "utf16",
   "texto": "12 = Utilidad Bruta por Deposito - Cliente - Producto"
  },
  {
   "off": "0xb305c",
   "cod": "utf16",
   "texto": "13 = Por Cliente - Factura Detallada con Ganancias"
  },
  {
   "off": "0xb30c8",
   "cod": "utf16",
   "texto": "14 = Por Contador - Factura por Contador/Cliente"
  },
  {
   "off": "0xb3130",
   "cod": "utf16",
   "texto": "15 = Por Producto Componente"
  },
  {
   "off": "0xb3170",
   "cod": "utf16",
   "texto": "16 = Solo Por Producto Componente - Resumen/Utilidad"
  },
  {
   "off": "0xb3270",
   "cod": "utf16",
   "texto": "Informes de Ventas por Solo Producto Componente - Resumen/Utilidad"
  },
  {
   "off": "0xb32fc",
   "cod": "utf16",
   "texto": "Producto Componente:"
  },
  {
   "off": "0xb339c",
   "cod": "utf16",
   "texto": "Informes de Ventas por Usuario por Factura/Tipo de Pago"
  },
  {
   "off": "0xb3494",
   "cod": "utf16",
   "texto": "Informes de Ventas por ContadorAF"
  },
  {
   "off": "0xb3570",
   "cod": "utf16",
   "texto": "Informes de Ventas por Cliente"
  },
  {
   "off": "0xb35b4",
   "cod": "utf16",
   "texto": "Informes de Ventas por Usuario por Factura"
  },
  {
   "off": "0xb3610",
   "cod": "utf16",
   "texto": "Informes de Ventas por Producto"
  },
  {
   "off": "0xb36e8",
   "cod": "utf16",
   "texto": "Informes de Ventas por Profesional/Vendedor por Factura"
  },
  {
   "off": "0xb3800",
   "cod": "utf16",
   "texto": "Informes de Ventas por Cliente y/o Marca"
  },
  {
   "off": "0xb3900",
   "cod": "utf16",
   "texto": "Informes de Extracto de Movimientos del Cliente"
  },
  {
   "off": "0xb39b0",
   "cod": "utf16",
   "texto": "Listado de Facturas por Cliente"
  },
  {
   "off": "0xb39f4",
   "cod": "utf16",
   "texto": "Listado de Facturas por Contador/Cliente"
  },
  {
   "off": "0xb3a64",
   "cod": "utf16",
   "texto": "Seleccionar Servicio FLETE"
  },
  {
   "off": "0xb3b24",
   "cod": "utf16",
   "texto": "AVISOS a Realizar"
  },
  {
   "off": "0xb3b4c",
   "cod": "utf16",
   "texto": "1 = Agregar Aviso"
  },
  {
   "off": "0xb3b74",
   "cod": "utf16",
   "texto": "2 = Listar Avisos"
  },
  {
   "off": "0xb3b9c",
   "cod": "utf16",
   "texto": "Agregar/Listar o Reporte de AVISOS"
  },
  {
   "off": "0xb3be8",
   "cod": "utf16",
   "texto": "Fecha del Aviso"
  },
  {
   "off": "0xb3ed8",
   "cod": "utf16",
   "texto": "3 = Otros Servicios/Productos"
  },
  {
   "off": "0xb3f18",
   "cod": "utf16",
   "texto": "Precio FLETE INTERNACIONAL MARITINO"
  },
  {
   "off": "0xb3f64",
   "cod": "utf16",
   "texto": "Precio Total:"
  },
  {
   "off": "0xb3fe4",
   "cod": "utf16",
   "texto": "Precio FLETE INTERNACIONAL AEREO"
  },
  {
   "off": "0xb4130",
   "cod": "utf16",
   "texto": "AND IdProducto="
  },
  {
   "off": "0xb4158",
   "cod": "utf16",
   "texto": "Este producto ya Existe"
  },
  {
   "off": "0xb418c",
   "cod": "utf16",
   "texto": "Descripcion, PrecioVenta, PrecioVentaMinimo, PrecioCompra"
  },
  {
   "off": "0xb4204",
   "cod": "utf16",
   "texto": "La Cantidad a Vender es Mayor al Stock Actual ="
  },
  {
   "off": "0xb426c",
   "cod": "utf16",
   "texto": ", Desea Continuar"
  },
  {
   "off": "0xb436c",
   "cod": "utf16",
   "texto": "Precio Credito a"
  },
  {
   "off": "0xb43d4",
   "cod": "utf16",
   "texto": "Precio Defensores 1 ="
  },
  {
   "off": "0xb4408",
   "cod": "utf16",
   "texto": "Precio Credito 2 ="
  },
  {
   "off": "0xb4434",
   "cod": "utf16",
   "texto": "Precio Contado 3 ="
  },
  {
   "off": "0xb4460",
   "cod": "utf16",
   "texto": "Precio Mayorista 4 ="
  },
  {
   "off": "0xb4490",
   "cod": "utf16",
   "texto": "Precio FarmReal 5 ="
  },
  {
   "off": "0xb44c0",
   "cod": "utf16",
   "texto": "Precio Venta2 ="
  },
  {
   "off": "0xb44e8",
   "cod": "utf16",
   "texto": "Precio Venta3 ="
  },
  {
   "off": "0xb4510",
   "cod": "utf16",
   "texto": "Precio Maximo ="
  },
  {
   "off": "0xb4538",
   "cod": "utf16",
   "texto": "Pr.Estandar ="
  },
  {
   "off": "0xb455c",
   "cod": "utf16",
   "texto": "- Pr.Minimo ="
  },
  {
   "off": "0xb45a0",
   "cod": "utf16",
   "texto": "El Precio es Menor al Minimo ->"
  },
  {
   "off": "0xb45e8",
   "cod": "utf16",
   "texto": "Consulte PIN con este Id.:"
  },
  {
   "off": "0xb4624",
   "cod": "utf16",
   "texto": "con el Administrador"
  },
  {
   "off": "0xb4654",
   "cod": "utf16",
   "texto": "para que esta Transacción sea Aceptada."
  },
  {
   "off": "0xb46a8",
   "cod": "utf16",
   "texto": "Consulte PIN con el Administrador"
  },
  {
   "off": "0xb46f0",
   "cod": "utf16",
   "texto": "PIN Incorrecto!!!"
  },
  {
   "off": "0xb4718",
   "cod": "utf16",
   "texto": "El Precio Unitario mayor al Precio Maximo ("
  },
  {
   "off": "0xb47dc",
   "cod": "utf16",
   "texto": "Ingresar Cantidad:"
  },
  {
   "off": "0xb4808",
   "cod": "utf16",
   "texto": "IdImpuesto, PrecioVenta, PrecioVentaMinimo, PrecioCompra"
  },
  {
   "off": "0xb4880",
   "cod": "utf16",
   "texto": "IdProducto ="
  },
  {
   "off": "0xb48b8",
   "cod": "utf16",
   "texto": "Descuento > PrecioUnitario"
  },
  {
   "off": "0xb4910",
   "cod": "utf16",
   "texto": "Precio Especial 3 ="
  },
  {
   "off": "0xb4940",
   "cod": "utf16",
   "texto": "IdImpuesto, PrecioVenta, PrecioVenta2, PrecioVenta3, PrecioVentaMinimo, PrecioCompra"
  },
  {
   "off": "0xb49f0",
   "cod": "utf16",
   "texto": "IdImpuesto, PrecioVenta, PrecioVentaMinimo, PrecioCompra, IdTipoProducto"
  },
  {
   "off": "0xb4a9c",
   "cod": "utf16",
   "texto": "Cliente Fiel"
  },
  {
   "off": "0xb4abc",
   "cod": "utf16",
   "texto": "Precio de Venta:"
  },
  {
   "off": "0xb4ae4",
   "cod": "utf16",
   "texto": "Precio Especial 2 ="
  },
  {
   "off": "0xb4b14",
   "cod": "utf16",
   "texto": "Usted No esta Autorizado para Realizar el Descuento."
  },
  {
   "off": "0xb4b84",
   "cod": "utf16",
   "texto": "Usted es ADMINISTRADOR y pueda aceptar este"
  },
  {
   "off": "0xb4be4",
   "cod": "utf16",
   "texto": "Precio de Venta que es menor al Precio Minimo"
  },
  {
   "off": "0xb4c44",
   "cod": "utf16",
   "texto": "Desea Aceptarlo. Gs."
  },
  {
   "off": "0xb4cd4",
   "cod": "utf16",
   "texto": "PrecioVenta I"
  },
  {
   "off": "0xb4d38",
   "cod": "utf16",
   "texto": "Solo Puede 100 facturaciones"
  },
  {
   "off": "0xb4e8c",
   "cod": "utf16",
   "texto": "Ingresar Tipo de Factura"
  },
  {
   "off": "0xb4ed8",
   "cod": "utf16",
   "texto": "Tipo de Factura No Valida"
  },
  {
   "off": "0xb4f10",
   "cod": "utf16",
   "texto": "Factura Credito No puede ser para Cliente Ocacional"
  },
  {
   "off": "0xb50b8",
   "cod": "utf16",
   "texto": "IdFacturaCliente >"
  },
  {
   "off": "0xb512c",
   "cod": "utf16",
   "texto": "Ultima Cotizacion"
  },
  {
   "off": "0xb5154",
   "cod": "utf16",
   "texto": "Ingresar Cotizacion"
  },
  {
   "off": "0xb534c",
   "cod": "utf16",
   "texto": "Nro Factura Cliente:"
  },
  {
   "off": "0xb53e8",
   "cod": "utf16",
   "texto": "RUC, Descripcion"
  },
  {
   "off": "0xb5418",
   "cod": "utf16",
   "texto": "Este Numero de Factura"
  },
  {
   "off": "0xb5468",
   "cod": "utf16",
   "texto": "Esta Factura tiene un Monto Total Elevado, debe de tener NOMBRE del CLIENTE y RUC (o CI)"
  },
  {
   "off": "0xb562c",
   "cod": "utf16",
   "texto": "IdProducto = -31"
  },
  {
   "off": "0xb5654",
   "cod": "utf16",
   "texto": "Esta Factura Credito No Puede ser Cliente Ocacional."
  },
  {
   "off": "0xb56c4",
   "cod": "utf16",
   "texto": "Cambie de Cliente para Imprimir Esta Factura Credito."
  },
  {
   "off": "0xb57f4",
   "cod": "utf16",
   "texto": "' AND IdFacturaCliente <>"
  },
  {
   "off": "0xb5840",
   "cod": "utf16",
   "texto": "La Cantidad Item en esta Factura es superior a"
  },
  {
   "off": "0xb58a4",
   "cod": "utf16",
   "texto": "Borre los Item de mas y Haga otra Factura con los mismos."
  },
  {
   "off": "0xb59dc",
   "cod": "utf16",
   "texto": "AND TipoCaja = '"
  },
  {
   "off": "0xb5a18",
   "cod": "utf16",
   "texto": "' AND (NroFacturaCliente > 0) AND Fecha >= CAST('"
  },
  {
   "off": "0xb5a80",
   "cod": "utf16",
   "texto": "' AS DateTime) ORDER BY NroFacturaCliente DESC"
  },
  {
   "off": "0xb5ae4",
   "cod": "utf16",
   "texto": "Error al obtener el número de factura del servidor."
  },
  {
   "off": "0xb5b50",
   "cod": "utf16",
   "texto": "Ingresar Nro. de la Factura"
  },
  {
   "off": "0xb5bbc",
   "cod": "utf16",
   "texto": "AND TipoSucursal = '"
  },
  {
   "off": "0xb5bfc",
   "cod": "utf16",
   "texto": "Desea continuar con este Numero"
  },
  {
   "off": "0xb5c40",
   "cod": "utf16",
   "texto": "Esta Factura esta Impresa. Si desea imprimirla dele click en 'SI'"
  },
  {
   "off": "0xb5cc8",
   "cod": "utf16",
   "texto": "Si desea imprimirla con un Nuevo Nro. dele Click en 'NO'"
  },
  {
   "off": "0xb5d40",
   "cod": "utf16",
   "texto": "y luego dele Click 'Cambiar Nro'"
  },
  {
   "off": "0xb5d88",
   "cod": "utf16",
   "texto": "Esta Factura No Existe"
  },
  {
   "off": "0xb5dd4",
   "cod": "utf16",
   "texto": "Verificar suma de Tipos Pagos"
  },
  {
   "off": "0xb5e14",
   "cod": "utf16",
   "texto": "Verificar Tipos de Pagos"
  },
  {
   "off": "0xb5e7c",
   "cod": "utf16",
   "texto": "Imprimir por Impresora o PDF"
  },
  {
   "off": "0xb5edc",
   "cod": "utf16",
   "texto": "TipoMoneda, CotizacionDia"
  },
  {
   "off": "0xb60c8",
   "cod": "utf16",
   "texto": "Aceptar para Imprimir la Sgte. Factura"
  },
  {
   "off": "0xb62d0",
   "cod": "utf16",
   "texto": "ORDER BY FechaReg"
  },
  {
   "off": "0xb69e0",
   "cod": "utf16",
   "texto": "Esta Factura ya esta Anulada, y ya fue a la SIFEN"
  },
  {
   "off": "0xb6b24",
   "cod": "utf16",
   "texto": "IdFacturaCliente ="
  },
  {
   "off": "0xb6b6c",
   "cod": "utf16",
   "texto": "Tipo de Ingreso al Modulo de Cobranza"
  },
  {
   "off": "0xb6c3c",
   "cod": "utf16",
   "texto": "No se puede Modificar esta Factura,"
  },
  {
   "off": "0xb6c8c",
   "cod": "utf16",
   "texto": "porque fue Facturado hace mas 6 horas"
  },
  {
   "off": "0xb6da8",
   "cod": "utf16",
   "texto": "No se puede Eliminar. La Factura tiene Cuotas Generadas"
  },
  {
   "off": "0xb6ec4",
   "cod": "utf16",
   "texto": "No se puede Modificar/Eliminar. La Factura esta IMPRESA  y ANULADA"
  },
  {
   "off": "0xb6f50",
   "cod": "utf16",
   "texto": "6 = Pago PARCIAL"
  },
  {
   "off": "0xb6f94",
   "cod": "utf16",
   "texto": "No se puede Modificar/Eliminar. La Factura esta IMPRESA"
  },
  {
   "off": "0xb7008",
   "cod": "utf16",
   "texto": "No se puede Modificar/Eliminar. La Factura esta ANULADA"
  },
  {
   "off": "0xb70fc",
   "cod": "utf16",
   "texto": "Esta Factura ya esta Cancelada."
  },
  {
   "off": "0xb7140",
   "cod": "utf16",
   "texto": "Desea Ver su Ultima Cobranza"
  },
  {
   "off": "0xb7258",
   "cod": "utf16",
   "texto": "Modulo de Pago Cliente (Recibos de Dinero)"
  },
  {
   "off": "0xb72b4",
   "cod": "utf16",
   "texto": "1 = Abrir el Ultimo Pago de esta Factura"
  },
  {
   "off": "0xb730c",
   "cod": "utf16",
   "texto": "2 = Generar NUEVO Pago de esta Factura"
  },
  {
   "off": "0xb7360",
   "cod": "utf16",
   "texto": "Tipo de Pago de esta Factura Contado"
  },
  {
   "off": "0xb73c8",
   "cod": "utf16",
   "texto": "1 = Pago TOTAL en Efectivo"
  },
  {
   "off": "0xb7404",
   "cod": "utf16",
   "texto": "2 = Pago TOTAL con 1 Tarjeta de Credito"
  },
  {
   "off": "0xb7458",
   "cod": "utf16",
   "texto": "3 = Pago TOTAL con 1 Tarjeta de Debito"
  },
  {
   "off": "0xb74ac",
   "cod": "utf16",
   "texto": "4 = Pago TOTAL con 1 Cheque"
  },
  {
   "off": "0xb74e8",
   "cod": "utf16",
   "texto": "5 = Pago TOTAL Combinado o de Varias Formas"
  },
  {
   "off": "0xb7544",
   "cod": "utf16",
   "texto": "Para ingresar un Cheque debe completar los datos de Banco, NroCuenta, NroCheque y FechaVenc"
  },
  {
   "off": "0xb7600",
   "cod": "utf16",
   "texto": "El Saldo de esta Factura es de"
  },
  {
   "off": "0xb7644",
   "cod": "utf16",
   "texto": "Monto Parcial a Pagar:"
  },
  {
   "off": "0xb7678",
   "cod": "utf16",
   "texto": "El monto a Pagar es mayor a Saldo de esta Factura, que es de"
  },
  {
   "off": "0xb76f8",
   "cod": "utf16",
   "texto": "Tarjeta de Credito:"
  },
  {
   "off": "0xb7724",
   "cod": "utf16",
   "texto": "El Pago Total fue Realizado Exitosamente. Nro Recibo Dinero:"
  },
  {
   "off": "0xb77a4",
   "cod": "utf16",
   "texto": "¿Desea IMPRIMIRLO?"
  },
  {
   "off": "0xb77d0",
   "cod": "utf16",
   "texto": "Cancelación de la Factura Credito Nro.:"
  },
  {
   "off": "0xb78fc",
   "cod": "utf16",
   "texto": "' AND NroFacturaCliente ="
  },
  {
   "off": "0xb7938",
   "cod": "utf16",
   "texto": "Esta Factura con el Nro 001-"
  },
  {
   "off": "0xb79b4",
   "cod": "utf16",
   "texto": "TipoImpresion, TipoEstado"
  },
  {
   "off": "0xb7a0c",
   "cod": "utf16",
   "texto": "Esta Seguro de BORRAR las Facturas de"
  },
  {
   "off": "0xb7a60",
   "cod": "utf16",
   "texto": "Esta Seguro de Generar estas Facturas de"
  },
  {
   "off": "0xb7b94",
   "cod": "utf16",
   "texto": "WHERE IdPeriodo ="
  },
  {
   "off": "0xb7bd4",
   "cod": "utf16",
   "texto": "El Periodo asignado para generar todas las Facturas es el"
  },
  {
   "off": "0xb7c50",
   "cod": "utf16",
   "texto": "IdPeriodo = '"
  },
  {
   "off": "0xb7c70",
   "cod": "utf16",
   "texto": "Desea Editar los Tipos de PAGOS"
  },
  {
   "off": "0xb7d78",
   "cod": "utf16",
   "texto": "TotalCostoExpensa ="
  },
  {
   "off": "0xb7da8",
   "cod": "utf16",
   "texto": ". Esta Seguro de CONTINUAR Generar estas Facturas de"
  },
  {
   "off": "0xb7f60",
   "cod": "utf16",
   "texto": "Se han Generado las Facturas del Periodo"
  },
  {
   "off": "0xb7fb8",
   "cod": "utf16",
   "texto": "Desde el nro."
  },
  {
   "off": "0xb7fdc",
   "cod": "utf16",
   "texto": "TipoEstado = 'N' AND IdCliente ="
  },
  {
   "off": "0xb8024",
   "cod": "utf16",
   "texto": "AND IdFacturaCliente <>"
  },
  {
   "off": "0xb8074",
   "cod": "utf16",
   "texto": "Este Cliente tiene Facturas Pendientes, Desea Imprimirlas"
  },
  {
   "off": "0xb80ec",
   "cod": "utf16",
   "texto": "Rangos='FACTURA PENDIENTES HASTA LA FECHA ACTUAL'"
  },
  {
   "off": "0xb8170",
   "cod": "utf16",
   "texto": "TipoFactura, TipoImpresion"
  },
  {
   "off": "0xb81ac",
   "cod": "utf16",
   "texto": "Tipo de Pago Incorrecto, para continuar lo debe de corregir."
  },
  {
   "off": "0xb822c",
   "cod": "utf16",
   "texto": "7 = Otros/Combinados"
  },
  {
   "off": "0xb83f8",
   "cod": "utf16",
   "texto": "Tipo de Pago"
  },
  {
   "off": "0xb8418",
   "cod": "utf16",
   "texto": "Tarjeta de Debito:"
  },
  {
   "off": "0xb8444",
   "cod": "utf16",
   "texto": "Tipo de Pago TOTAL de esta Factura CONTADO"
  },
  {
   "off": "0xb84a0",
   "cod": "utf16",
   "texto": "1 = TOTAL en Efectivo"
  },
  {
   "off": "0xb84d0",
   "cod": "utf16",
   "texto": "2 = TOTAL con 1 Tarj. Credito/QR"
  },
  {
   "off": "0xb8518",
   "cod": "utf16",
   "texto": "3 = TOTAL con 1 Tarj. Debito/QR"
  },
  {
   "off": "0xb855c",
   "cod": "utf16",
   "texto": "4 = TOTAL con 1 Cheque"
  },
  {
   "off": "0xb8590",
   "cod": "utf16",
   "texto": "5 = TOTAL con 1 Transferencia"
  },
  {
   "off": "0xb85d0",
   "cod": "utf16",
   "texto": "6 = TOTAL con 1 Promoción"
  },
  {
   "off": "0xb8624",
   "cod": "utf16",
   "texto": "Introduzca NroCheque"
  },
  {
   "off": "0xb8684",
   "cod": "utf16",
   "texto": "Introduzca Nro/Obs. del Comprobante"
  },
  {
   "off": "0xb86d0",
   "cod": "utf16",
   "texto": "Obs. Tipo de Pago"
  },
  {
   "off": "0xb87a0",
   "cod": "utf16",
   "texto": "Factura No Existe"
  },
  {
   "off": "0xb8bb0",
   "cod": "utf16",
   "texto": "Se han Generado las Facturas Aguateria"
  },
  {
   "off": "0xb8d94",
   "cod": "utf16",
   "texto": "La Factura debe ser Impresa"
  },
  {
   "off": "0xb8edc",
   "cod": "utf16",
   "texto": "Informe Ventas con Utilidad Bruta por Deposito - Cliente - Producto"
  },
  {
   "off": "0xb9158",
   "cod": "utf16",
   "texto": "dbo.T_FacturaCliente.IdCliente, dbo.T_FacturaCliente.IdVendedor, CASE WHEN dbo.T_FacturaCliente.TipoEstado = 'A' THEN 0 ELSE (SUM(dbo.T_FacturaClienteDetalle.Cantidad * dbo.T_FacturaClienteDetalle.PrecioUnitario)) END AS TotalGral"
  },
  {
   "off": "0xb944c",
   "cod": "utf16",
   "texto": "dbo.T_FacturaClienteDetalle ON dbo.T_FacturaCliente.IdFacturaCliente = dbo.T_FacturaClienteDetalle.IdFacturaCliente"
  },
  {
   "off": "0xb9720",
   "cod": "utf16",
   "texto": "dbo.T_FacturaCliente.TipoEstado , dbo.T_FacturaCliente.TipoImpresion, dbo.T_FacturaCliente.IdVendedor"
  },
  {
   "off": "0xb97f4",
   "cod": "utf16",
   "texto": "HAVING (dbo.T_FacturaCliente.TipoImpresion = 'S')"
  },
  {
   "off": "0xb985c",
   "cod": "utf16",
   "texto": "Informes Ventas por Cliente - Vendedor - Usuario"
  },
  {
   "off": "0xb98c4",
   "cod": "utf16",
   "texto": "% de Descuento para:"
  },
  {
   "off": "0xb9b04",
   "cod": "utf16",
   "texto": "dbo.T_NotaCreditoCliente.TipoEstado, dbo.T_NotaCreditoCliente.IdCliente, dbo.T_FacturaCliente.IdVendedor,"
  },
  {
   "off": "0xb9be0",
   "cod": "utf16",
   "texto": "(SUM(dbo.T_NotaCreditoClienteDetalle.Cantidad * dbo.T_NotaCreditoClienteDetalle.PrecioUnitario)) * -1 As TotalGral"
  },
  {
   "off": "0xba0c4",
   "cod": "utf16",
   "texto": "dbo.T_FacturaCliente.IdVendedor , dbo.T_FacturaCliente.TipoFactura, dbo.T_NotaCreditoCliente.IdCliente"
  },
  {
   "off": "0xba264",
   "cod": "utf16",
   "texto": "Informes Ventas por Deposito/Usuario"
  },
  {
   "off": "0xba444",
   "cod": "utf16",
   "texto": "Ingresar Tipo de DESCUENTO:"
  },
  {
   "off": "0xba60c",
   "cod": "utf16",
   "texto": "IdVendedor ="
  },
  {
   "off": "0xba8f0",
   "cod": "utf16",
   "texto": "El Monto Recibido es menor a lo Facturado"
  },
  {
   "off": "0xba9e4",
   "cod": "utf16",
   "texto": "AND IdMarca = 185"
  },
  {
   "off": "0xbabfc",
   "cod": "utf16",
   "texto": "13 = Ingresar Monto"
  },
  {
   "off": "0xbac28",
   "cod": "utf16",
   "texto": "IdProducto = -11"
  },
  {
   "off": "0xbac88",
   "cod": "utf16",
   "texto": "IdCondicionVenta ="
  },
  {
   "off": "0xbadb8",
   "cod": "utf16",
   "texto": "FE_CDC, FechaAnul"
  },
  {
   "off": "0xbae3c",
   "cod": "utf16",
   "texto": "IdTipoPago, Monto, IdTarjeta, TipoProcedimiento, IdBanco, NroCheque, Obs"
  },
  {
   "off": "0xbb188",
   "cod": "utf16",
   "texto": "No se obtuvo resultados"
  },
  {
   "off": "0xbb1d8",
   "cod": "utf16",
   "texto": "Error API REST."
  },
  {
   "off": "0xbb1fc",
   "cod": "utf16",
   "texto": "La factura No fue Registrada en la SIFEN"
  },
  {
   "off": "0xbb254",
   "cod": "utf16",
   "texto": "Cancelacion de factura enviada"
  },
  {
   "off": "0xbb298",
   "cod": "utf16",
   "texto": "La factura No fue Anulada en la SIFEN"
  },
  {
   "off": "0xbb2e8",
   "cod": "utf16",
   "texto": "AND CodigoBarra ='00"
  },
  {
   "off": "0xbb318",
   "cod": "utf16",
   "texto": "La Nota de Credito No fue Registrada en la SIFEN"
  },
  {
   "off": "0xbb4e8",
   "cod": "utf16",
   "texto": "La Inutilización No fue Registrada en la SIFEN"
  },
  {
   "off": "0xbb54c",
   "cod": "utf16",
   "texto": "CONSULTAS a Realizar"
  },
  {
   "off": "0xbb57c",
   "cod": "utf16",
   "texto": "1 = Agregar Consulta"
  },
  {
   "off": "0xbb5ac",
   "cod": "utf16",
   "texto": "2 = Listar Consultas"
  },
  {
   "off": "0xbb5dc",
   "cod": "utf16",
   "texto": "Agregar/Listar o Reporte de Consultas"
  },
  {
   "off": "0xbb694",
   "cod": "utf16",
   "texto": "AND Descripcion LIKE '%"
  },
  {
   "off": "0xbb6c8",
   "cod": "utf16",
   "texto": "Informes de Consultas o Historial por Mascota/Cliente y Fechas, Detallado"
  },
  {
   "off": "0xbb78c",
   "cod": "utf16",
   "texto": "FechaNaci, Telefono"
  },
  {
   "off": "0xbb7b8",
   "cod": "utf16",
   "texto": "Ingresar Fecha de Nacimiento:"
  },
  {
   "off": "0xbb7f8",
   "cod": "utf16",
   "texto": "Ingresar Telefono WS:"
  },
  {
   "off": "0xbb894",
   "cod": "utf16",
   "texto": "PrecioVenta, PrecioVenta2, PrecioVenta3, PrecioVentaMinimo, PrecioCompra"
  },
  {
   "off": "0xbbc70",
   "cod": "utf16",
   "texto": "Precio de Venta ="
  },
  {
   "off": "0xbbc9c",
   "cod": "utf16",
   "texto": "Precio de Venta M. ="
  },
  {
   "off": "0xbbccc",
   "cod": "utf16",
   "texto": "IdFacturaClienteDetalle ="
  },
  {
   "off": "0xbbd24",
   "cod": "utf16",
   "texto": "Falta la columna vigenciainicio en S_Parametro"
  },
  {
   "off": "0xbbd88",
   "cod": "utf16",
   "texto": "No se encontraron parámetros en S_Parametro"
  },
  {
   "off": "0xbbe3c",
   "cod": "utf16",
   "texto": "Inutilización NO Enviada a la SIFEN... ERROR"
  },
  {
   "off": "0xbbee4",
   "cod": "utf16",
   "texto": "Archivos Excel (*.xls;*.xlsx)|*.xls;*.xlsx|Todos (*.*)|*.*"
  },
  {
   "off": "0xbc174",
   "cod": "utf16",
   "texto": "Importación finalizada."
  },
  {
   "off": "0xbc1a8",
   "cod": "utf16",
   "texto": "Registros importados:"
  },
  {
   "off": "0xbc1dc",
   "cod": "utf16",
   "texto": "Registros omitidos:"
  },
  {
   "off": "0xbc210",
   "cod": "utf16",
   "texto": "Importar NUMERO"
  },
  {
   "off": "0xbc270",
   "cod": "utf16",
   "texto": "Error en la importación"
  },
  {
   "off": "0xbc2e0",
   "cod": "utf16",
   "texto": "Usted No esta Autorizado para modificar esta Factura."
  },
  {
   "off": "0xbc3b8",
   "cod": "utf16",
   "texto": "Nro. OrdenCompra:"
  },
  {
   "off": "0xbc44c",
   "cod": "utf16",
   "texto": "WHERE IdOrdenCompra ="
  },
  {
   "off": "0xbc678",
   "cod": "utf16",
   "texto": "Ingresar Monto del Gasto:"
  },
  {
   "off": "0xbc6cc",
   "cod": "utf16",
   "texto": "Obs. del Gasto:"
  },
  {
   "off": "0xbc704",
   "cod": "utf16",
   "texto": "IdFacturaProveedor ="
  },
  {
   "off": "0xbc7e0",
   "cod": "utf16",
   "texto": "1 = Por Proveedor Detallado"
  },
  {
   "off": "0xbc928",
   "cod": "utf16",
   "texto": "Usted No esta Autorizado para Realizar esta Anulación."
  },
  {
   "off": "0xbc99c",
   "cod": "utf16",
   "texto": "Seleccionar Tipo de Informe de Compras"
  },
  {
   "off": "0xbc9f0",
   "cod": "utf16",
   "texto": "2 = Por Proveedor Resumen"
  },
  {
   "off": "0xbca28",
   "cod": "utf16",
   "texto": "3 = Por Producto"
  },
  {
   "off": "0xbca50",
   "cod": "utf16",
   "texto": "4 = Por Periodo"
  },
  {
   "off": "0xbcab0",
   "cod": "utf16",
   "texto": "Informes de los Gastos por Periodo y Fechas"
  },
  {
   "off": "0xbcb0c",
   "cod": "utf16",
   "texto": "IdFacturaProveedorDetalle ="
  },
  {
   "off": "0xbcc4c",
   "cod": "utf16",
   "texto": "Informes de las Facturas Proveedor (Compras) No Canc. Ord. por Fecha Vencimiento (Sin Util.)"
  },
  {
   "off": "0xbcd0c",
   "cod": "utf16",
   "texto": "Esta Factura ya fue Anulada, no se pueden eliminar los Productos/Servicios"
  },
  {
   "off": "0xbce20",
   "cod": "utf16",
   "texto": "Precio de Costo Anterior ="
  },
  {
   "off": "0xbce5c",
   "cod": "utf16",
   "texto": "Precio de Costo"
  },
  {
   "off": "0xbcfdc",
   "cod": "utf16",
   "texto": "IdFacturaProveedorDetalle ="
  },
  {
   "off": "0xbd018",
   "cod": "utf16",
   "texto": "IdProducto, Cantidad"
  },
  {
   "off": "0xbd288",
   "cod": "utf16",
   "texto": "dbo.M_Producto.CodigoBarra, dbo.M_Producto.PrecioVenta, dbo.M_Producto.PrecioVentaMinimo, dbo.M_Producto.PrecioCompra, dbo.M_DepositoProducto.CantidadActual, dbo.M_Producto.TipoEstado, dbo.M_Producto.IdTipoProducto,"
  },
  {
   "off": "0xbd440",
   "cod": "utf16",
   "texto": "dbo.M_Producto.IdMarca, dbo.M_Marca.Descripcion AS Marca, dbo.M_TipoProducto.Descripcion AS TipoProducto, dbo.M_DepositoProducto.IdUsuario, dbo.M_DepositoProducto.FechaReg, dbo.M_Producto.IdImpuesto"
  },
  {
   "off": "0xbd714",
   "cod": "utf16",
   "texto": "dbo.M_TipoProducto ON dbo.M_Producto.IdTipoProducto = dbo.M_TipoProducto.IdTipoProducto RIGHT OUTER JOIN"
  },
  {
   "off": "0xbd7ec",
   "cod": "utf16",
   "texto": "dbo.M_Deposito RIGHT OUTER JOIN dbo.M_DepositoProducto ON dbo.M_Deposito.IdDeposito = dbo.M_DepositoProducto.IdDeposito ON dbo.M_Producto.IdProducto = dbo.M_DepositoProducto.IdProducto"
  },
  {
   "off": "0xbd9bc",
   "cod": "utf16",
   "texto": "AS SELECT dbo.T_FacturaProveedorDetalle.IdFacturaProveedorDetalle, dbo.T_FacturaProveedor.IdFacturaProveedor, dbo.T_FacturaProveedor.NroFacturaProveedor, dbo.T_FacturaProveedor.TipoFactura, dbo.T_FacturaProveedor.Fecha, dbo.T_FacturaProveedor.IdProveedor,"
  },
  {
   "off": "0xbdbc4",
   "cod": "utf16",
   "texto": "dbo.T_FacturaProveedorDetalle.Cantidad, dbo.T_FacturaProveedorDetalle.IdProducto, dbo.T_FacturaProveedorDetalle.IdImpuesto, dbo.T_FacturaProveedorDetalle.PrecioUnitario,"
  },
  {
   "off": "0xbddb0",
   "cod": "utf16",
   "texto": "dbo.T_FacturaProveedor.TipoEstado, dbo.T_FacturaProveedorDetalle.IdDeposito,"
  },
  {
   "off": "0xbdfa8",
   "cod": "utf16",
   "texto": "dbo.T_FacturaProveedorDetalle.Cantidad * dbo.T_FacturaProveedorDetalle.PrecioUnitario AS TotalGral, dbo.T_FacturaProveedorDetalle.IdUsuario, dbo.T_FacturaProveedorDetalle.FechaReg"
  },
  {
   "off": "0xbe378",
   "cod": "utf16",
   "texto": "dbo.T_FacturaProveedor.Fecha, dbo.T_FacturaProveedor.IdProveedor, dbo.T_FacturaProveedorDetalle.Cantidad, dbo.T_FacturaProveedorDetalle.IdProducto,"
  },
  {
   "off": "0xbe4a8",
   "cod": "utf16",
   "texto": "ArqueoCompraGastoConDeposito = EN V_FacturaProveedor AGREGAR IdArqueo"
  },
  {
   "off": "0xbe538",
   "cod": "utf16",
   "texto": "dbo.T_FacturaProveedorDetalle.IdImpuesto, dbo.T_FacturaProveedorDetalle.PrecioUnitario, dbo.T_FacturaProveedor.TipoEstado,"
  },
  {
   "off": "0xbe634",
   "cod": "utf16",
   "texto": "Columna 'TipoImpresion' agregar a Tabla 'T_FacturaProveedor', para continuar"
  },
  {
   "off": "0xbe71c",
   "cod": "utf16",
   "texto": "dbo.T_FacturaProveedorDetalle.Cantidad * dbo.T_FacturaProveedorDetalle.PrecioUnitario AS TotalGrall, dbo.T_FacturaProveedorDetalle.IdUsuario, dbo.T_FacturaProveedorDetalle.FechaReg"
  },
  {
   "off": "0xbe88c",
   "cod": "utf16",
   "texto": "El Periodo asignado para este Factura es el"
  },
  {
   "off": "0xbea98",
   "cod": "utf16",
   "texto": "Ingresar TIPO de Factura"
  },
  {
   "off": "0xbead0",
   "cod": "utf16",
   "texto": "AGREGAR IdArqueo EN T_NotaCreditoCliente Y EN V_NotaCreditoCliente => IdArqueo, M_CLIENTE.Descricion,RUC"
  },
  {
   "off": "0xbeba8",
   "cod": "utf16",
   "texto": "Ingresar Número de TIMBRADO:"
  },
  {
   "off": "0xbebe8",
   "cod": "utf16",
   "texto": "Ingresar Número de SUCURSAL:"
  },
  {
   "off": "0xbec28",
   "cod": "utf16",
   "texto": "Ingresar Número de CAJA:"
  },
  {
   "off": "0xbec60",
   "cod": "utf16",
   "texto": "Ingresar nuevo Número de FACTURA:"
  },
  {
   "off": "0xbeec8",
   "cod": "utf16",
   "texto": "La Factura Actual No fue Impresa, No se puede Cerrar."
  },
  {
   "off": "0xbef38",
   "cod": "utf16",
   "texto": "Debe de Imprimirla, Anularla o Eliminarla."
  },
  {
   "off": "0xc281b",
   "cod": "utf16",
   "texto": "Abrir fotografia"
  },
  {
   "off": "0xc2da3",
   "cod": "utf16",
   "texto": "Abrir fotografia"
  },
  {
   "off": "0xc39d3",
   "cod": "utf16",
   "texto": "Page Set&up..."
  },
  {
   "off": "0xc3ea0",
   "cod": "utf16",
   "texto": "Abrir fotografia"
  },
  {
   "off": "0xc71bb",
   "cod": "utf16",
   "texto": "Enter 7+ digits"
  },
  {
   "off": "0xd174a",
   "cod": "utf16",
   "texto": "MS Sans Serif"
  },
  {
   "off": "0xd280b",
   "cod": "utf16",
   "texto": "MS Sans Serif"
  },
  {
   "off": "0xd392f",
   "cod": "utf16",
   "texto": "MS Sans Serif"
  },
  {
   "off": "0xd46b5",
   "cod": "utf16",
   "texto": "Para agrupar por columnas, arrastre la cabecera hasta aqui y suelte."
  },
  {
   "off": "0xd5ebf",
   "cod": "utf16",
   "texto": "MS Sans Serif"
  },
  {
   "off": "0xd6c6f",
   "cod": "utf16",
   "texto": "Para agrupar por columnas, arrastre la cabecera hasta aqui y suelte."
  },
  {
   "off": "0xd82a5",
   "cod": "utf16",
   "texto": "MS Sans Serif"
  },
  {
   "off": "0xd9298",
   "cod": "utf16",
   "texto": "Para agrupar por columnas, arrastre la cabecera hasta aqui y suelte."
  },
  {
   "off": "0xdaa3b",
   "cod": "utf16",
   "texto": "MS Sans Serif"
  },
  {
   "off": "0xdc267",
   "cod": "utf16",
   "texto": "MS Sans Serif"
  },
  {
   "off": "0xe03b5",
   "cod": "utf16",
   "texto": "MS Sans Serif"
  },
  {
   "off": "0xe1aa3",
   "cod": "utf16",
   "texto": "MS Sans Serif"
  },
  {
   "off": "0xe2ccb",
   "cod": "utf16",
   "texto": "Registro Nro.:|de"
  },
  {
   "off": "0xe2fb1",
   "cod": "utf16",
   "texto": "Arrastrar un campo para agupar valores"
  },
  {
   "off": "0xe5bd6",
   "cod": "utf16",
   "texto": "MS Sans Serif"
  },
  {
   "off": "0xe79c9",
   "cod": "utf16",
   "texto": "MS Sans Serif"
  },
  {
   "off": "0xe992b",
   "cod": "utf16",
   "texto": "MS Sans Serif"
  },
  {
   "off": "0xeae56",
   "cod": "utf16",
   "texto": "Registro Nro.:|de"
  },
  {
   "off": "0xeb110",
   "cod": "utf16",
   "texto": "Arrastrar un campo para agupar valores"
  },
  {
   "off": "0xece91",
   "cod": "utf16",
   "texto": "MS Sans Serif"
  },
  {
   "off": "0xedd6c",
   "cod": "utf16",
   "texto": "MS Sans Serif"
  },
  {
   "off": "0xef9a4",
   "cod": "utf16",
   "texto": "Registro Nro.:|de"
  },
  {
   "off": "0xefc5e",
   "cod": "utf16",
   "texto": "Arrastrar un campo para agupar valores"
  },
  {
   "off": "0xf404d",
   "cod": "utf16",
   "texto": "Lista de filtros seleccionados"
  },
  {
   "off": "0xf40b7",
   "cod": "utf16",
   "texto": "Registros resultantes"
  },
  {
   "off": "0xf4117",
   "cod": "utf16",
   "texto": "Linea de comando SQL"
  },
  {
   "off": "0xf7361",
   "cod": "utf16",
   "texto": "MS Sans Serif"
  },
  {
   "off": "0xf7bff",
   "cod": "utf16",
   "texto": "Registro Nuevo"
  },
  {
   "off": "0xf7c1f",
   "cod": "utf16",
   "texto": "Registro Nuevo"
  },
  {
   "off": "0xf7d8c",
   "cod": "utf16",
   "texto": "Agregar Nueva Transacción"
  },
  {
   "off": "0xf7e1a",
   "cod": "utf16",
   "texto": "Borrar esta Transacción"
  },
  {
   "off": "0xf7e9c",
   "cod": "utf16",
   "texto": "Buscar Transacción"
  },
  {
   "off": "0xf7f14",
   "cod": "utf16",
   "texto": "Imprimir esta Transacción"
  },
  {
   "off": "0x103caf",
   "cod": "utf16",
   "texto": "Registro Nuevo"
  },
  {
   "off": "0x103ccf",
   "cod": "utf16",
   "texto": "Registro Nuevo"
  },
  {
   "off": "0x103e3c",
   "cod": "utf16",
   "texto": "Agregar Nueva Transacción"
  },
  {
   "off": "0x103eca",
   "cod": "utf16",
   "texto": "Borrar esta Transacción"
  },
  {
   "off": "0x103f54",
   "cod": "utf16",
   "texto": "Buscar Transacción"
  },
  {
   "off": "0x103fcc",
   "cod": "utf16",
   "texto": "Imprimir esta Transacción"
  },
  {
   "off": "0x10fdad",
   "cod": "utf16",
   "texto": "Seleccionar Columnas"
  },
  {
   "off": "0x10fe03",
   "cod": "utf16",
   "texto": "Formatos de la Grilla y Diccionario de Datos"
  },
  {
   "off": "0x10fe8f",
   "cod": "utf16",
   "texto": "Actualizar Datos de la Grilla"
  },
  {
   "off": "0x10fef5",
   "cod": "utf16",
   "texto": "Exportar a archivo"
  },
  {
   "off": "0x10ffad",
   "cod": "utf16",
   "texto": "Impirmir el Contenido de la Grilla"
  },
  {
   "off": "0x110029",
   "cod": "utf16",
   "texto": "Vista Preliminar del Contenido de la Grilla"
  },
  {
   "off": "0x1100a9",
   "cod": "utf16",
   "texto": "Agrupar por columnas los Datos de la Grilla"
  },
  {
   "off": "0x110127",
   "cod": "utf16",
   "texto": "Ordenar por columnas los Datos de la Grilla"
  },
  {
   "off": "0x1101b9",
   "cod": "utf16",
   "texto": "Agrupa las columnas con Click sostenido"
  },
  {
   "off": "0x110267",
   "cod": "utf16",
   "texto": "Ejecutar filtro en el Grilla"
  },
  {
   "off": "0x12a282",
   "cod": "utf16",
   "texto": "Agregar Nueva Transacción"
  },
  {
   "off": "0x12a376",
   "cod": "utf16",
   "texto": "Buscar Transacción"
  },
  {
   "off": "0x12a3f0",
   "cod": "utf16",
   "texto": "Imprimir esta Transacción"
  },
  {
   "off": "0x138440",
   "cod": "utf16",
   "texto": "Agregar Nueva Transacción"
  },
  {
   "off": "0x138534",
   "cod": "utf16",
   "texto": "Buscar Transacción"
  },
  {
   "off": "0x1385ae",
   "cod": "utf16",
   "texto": "Imprimir esta Transacción"
  },
  {
   "off": "0x1467be",
   "cod": "utf16",
   "texto": "Agregar Nueva Transacción"
  },
  {
   "off": "0x1468b2",
   "cod": "utf16",
   "texto": "Buscar Transacción"
  },
  {
   "off": "0x14692c",
   "cod": "utf16",
   "texto": "Imprimir esta Transacción"
  },
  {
   "off": "0x172900",
   "cod": "utf16",
   "texto": "Agregar Nueva Transacción"
  },
  {
   "off": "0x1729f4",
   "cod": "utf16",
   "texto": "Buscar Transacción"
  },
  {
   "off": "0x172a6e",
   "cod": "utf16",
   "texto": "Imprimir esta Transacción"
  },
  {
   "off": "0x1811c4",
   "cod": "utf16",
   "texto": "Agregar Nueva Transacción"
  },
  {
   "off": "0x1812b8",
   "cod": "utf16",
   "texto": "Buscar Transacción"
  },
  {
   "off": "0x181332",
   "cod": "utf16",
   "texto": "Imprimir esta Transacción"
  },
  {
   "off": "0x19139b",
   "cod": "utf16",
   "texto": "Agregar Nueva Transacción"
  },
  {
   "off": "0x19148f",
   "cod": "utf16",
   "texto": "Buscar Transacción"
  },
  {
   "off": "0x191509",
   "cod": "utf16",
   "texto": "Imprimir esta Transacción"
  },
  {
   "off": "0x1a0e14",
   "cod": "utf16",
   "texto": "Agregar Nueva Transacción"
  },
  {
   "off": "0x1a0f08",
   "cod": "utf16",
   "texto": "Buscar Transacción"
  },
  {
   "off": "0x1a0f82",
   "cod": "utf16",
   "texto": "Imprimir esta Transacción"
  },
  {
   "off": "0x1afba1",
   "cod": "utf16",
   "texto": "Agregar Nueva Transacción"
  },
  {
   "off": "0x1afc95",
   "cod": "utf16",
   "texto": "Buscar Transacción"
  },
  {
   "off": "0x1afd0f",
   "cod": "utf16",
   "texto": "Imprimir esta Transacción"
  },
  {
   "off": "0x1c028a",
   "cod": "utf16",
   "texto": "Agregar Nueva Transacción"
  },
  {
   "off": "0x1c037e",
   "cod": "utf16",
   "texto": "Buscar Transacción"
  },
  {
   "off": "0x1c03f8",
   "cod": "utf16",
   "texto": "Imprimir esta Transacción"
  },
  {
   "off": "0x1cfb0b",
   "cod": "utf16",
   "texto": "Agregar Nueva Transacción"
  },
  {
   "off": "0x1cfbff",
   "cod": "utf16",
   "texto": "Buscar Transacción"
  },
  {
   "off": "0x1cfc79",
   "cod": "utf16",
   "texto": "Imprimir esta Transacción"
  },
  {
   "off": "0x1df425",
   "cod": "utf16",
   "texto": "Agregar Nueva Transacción"
  },
  {
   "off": "0x1df519",
   "cod": "utf16",
   "texto": "Buscar Transacción"
  },
  {
   "off": "0x1df593",
   "cod": "utf16",
   "texto": "Imprimir esta Transacción"
  },
  {
   "off": "0x1ef219",
   "cod": "utf16",
   "texto": "Agregar Nueva Transacción"
  },
  {
   "off": "0x1ef30d",
   "cod": "utf16",
   "texto": "Buscar Transacción"
  },
  {
   "off": "0x1ef387",
   "cod": "utf16",
   "texto": "Imprimir esta Transacción"
  },
  {
   "off": "0x1fecbf",
   "cod": "utf16",
   "texto": "Agregar Nueva Transacción"
  },
  {
   "off": "0x1fedb3",
   "cod": "utf16",
   "texto": "Buscar Transacción"
  },
  {
   "off": "0x1fee2d",
   "cod": "utf16",
   "texto": "Imprimir esta Transacción"
  },
  {
   "off": "0x20ea61",
   "cod": "utf16",
   "texto": "Agregar Nueva Transacción"
  },
  {
   "off": "0x20eb55",
   "cod": "utf16",
   "texto": "Buscar Transacción"
  },
  {
   "off": "0x20ebcf",
   "cod": "utf16",
   "texto": "Imprimir esta Transacción"
  },
  {
   "off": "0x21e69e",
   "cod": "utf16",
   "texto": "Agregar Nueva Transacción"
  },
  {
   "off": "0x21e792",
   "cod": "utf16",
   "texto": "Buscar Transacción"
  },
  {
   "off": "0x21e80c",
   "cod": "utf16",
   "texto": "Imprimir esta Transacción"
  },
  {
   "off": "0x22e00c",
   "cod": "utf16",
   "texto": "Agregar Nueva Transacción"
  },
  {
   "off": "0x22e100",
   "cod": "utf16",
   "texto": "Buscar Transacción"
  },
  {
   "off": "0x22e17a",
   "cod": "utf16",
   "texto": "Imprimir esta Transacción"
  },
  {
   "off": "0x23d4fe",
   "cod": "utf16",
   "texto": "Agregar Nueva Transacción"
  },
  {
   "off": "0x23d5f2",
   "cod": "utf16",
   "texto": "Buscar Transacción"
  },
  {
   "off": "0x23d66c",
   "cod": "utf16",
   "texto": "Imprimir esta Transacción"
  },
  {
   "off": "0x24d17b",
   "cod": "utf16",
   "texto": "Agregar Nueva Transacción"
  },
  {
   "off": "0x24d26f",
   "cod": "utf16",
   "texto": "Buscar Transacción"
  },
  {
   "off": "0x24d2e9",
   "cod": "utf16",
   "texto": "Imprimir esta Transacción"
  },
  {
   "off": "0x25db41",
   "cod": "utf16",
   "texto": "Agregar Nueva Transacción"
  },
  {
   "off": "0x25dc35",
   "cod": "utf16",
   "texto": "Buscar Transacción"
  },
  {
   "off": "0x25dcaf",
   "cod": "utf16",
   "texto": "Imprimir esta Transacción"
  },
  {
   "off": "0x26db59",
   "cod": "utf16",
   "texto": "Agregar Nueva Transacción"
  },
  {
   "off": "0x26dc4d",
   "cod": "utf16",
   "texto": "Buscar Transacción"
  },
  {
   "off": "0x26dcc7",
   "cod": "utf16",
   "texto": "Imprimir esta Transacción"
  },
  {
   "off": "0x27e176",
   "cod": "utf16",
   "texto": "Agregar Nueva Transacción"
  },
  {
   "off": "0x27e26a",
   "cod": "utf16",
   "texto": "Buscar Transacción"
  },
  {
   "off": "0x27e2e4",
   "cod": "utf16",
   "texto": "Imprimir esta Transacción"
  },
  {
   "off": "0x29074a",
   "cod": "utf16",
   "texto": "Agregar Nueva Transacción"
  },
  {
   "off": "0x29083e",
   "cod": "utf16",
   "texto": "Buscar Transacción"
  },
  {
   "off": "0x2908b8",
   "cod": "utf16",
   "texto": "Imprimir esta Transacción"
  },
  {
   "off": "0x2a1fe3",
   "cod": "utf16",
   "texto": "Agregar Nueva Transacción"
  },
  {
   "off": "0x2a20d7",
   "cod": "utf16",
   "texto": "Buscar Transacción"
  },
  {
   "off": "0x2a2151",
   "cod": "utf16",
   "texto": "Imprimir esta Transacción"
  },
  {
   "off": "0x2b46e2",
   "cod": "utf16",
   "texto": "Agregar Nueva Transacción"
  },
  {
   "off": "0x2b47d6",
   "cod": "utf16",
   "texto": "Buscar Transacción"
  },
  {
   "off": "0x2b4850",
   "cod": "utf16",
   "texto": "Imprimir esta Transacción"
  },
  {
   "off": "0x2cc5aa",
   "cod": "utf16",
   "texto": "Actualizar Grafico"
  },
  {
   "off": "0x2cc63c",
   "cod": "utf16",
   "texto": "Copiar Grafico"
  },
  {
   "off": "0x2cc688",
   "cod": "utf16",
   "texto": "Imprimir Grafico"
  },
  {
   "off": "0x2cc6d4",
   "cod": "utf16",
   "texto": "Exportar Grafico a Exel"
  },
  {
   "off": "0x2cc72e",
   "cod": "utf16",
   "texto": "Rotal a la Derecha."
  },
  {
   "off": "0x2cc780",
   "cod": "utf16",
   "texto": "Rotar a la Izquierda"
  },
  {
   "off": "0x2cc7d2",
   "cod": "utf16",
   "texto": "Rotar Arriba."
  },
  {
   "off": "0x2cc808",
   "cod": "utf16",
   "texto": "Rotar Abajo."
  },
  {
   "off": "0x2e84dd",
   "cod": "utf16",
   "texto": "Exportar a Excel."
  },
  {
   "off": "0x2e85e9",
   "cod": "utf16",
   "texto": "Rotal a la Derecha."
  },
  {
   "off": "0x2e863b",
   "cod": "utf16",
   "texto": "Rotar a la Izquierda"
  },
  {
   "off": "0x2e868d",
   "cod": "utf16",
   "texto": "Rotar Arriba."
  },
  {
   "off": "0x2e86c3",
   "cod": "utf16",
   "texto": "Rotar Abajo."
  },
  {
   "off": "0x325b94",
   "cod": "utf16",
   "texto": "Agregar Nueva Transacción"
  },
  {
   "off": "0x325c88",
   "cod": "utf16",
   "texto": "Buscar Transacción"
  },
  {
   "off": "0x325d02",
   "cod": "utf16",
   "texto": "Imprimir esta Transacción"
  },
  {
   "off": "0x326c6f",
   "cod": "utf16",
   "texto": "MS Sans Serif"
  },
  {
   "off": "0x365194",
   "cod": "utf16",
   "texto": "Agregar Nueva Transacción"
  },
  {
   "off": "0x365288",
   "cod": "utf16",
   "texto": "Buscar Transacción"
  },
  {
   "off": "0x365302",
   "cod": "utf16",
   "texto": "Imprimir esta Transacción"
  },
  {
   "off": "0x36770a",
   "cod": "utf16",
   "texto": "Mantenimiento de Archivos (Tablas)"
  },
  {
   "off": "0x367c00",
   "cod": "utf16",
   "texto": "Ajuste Negativos de Stock"
  },
  {
   "off": "0x367c62",
   "cod": "utf16",
   "texto": "Elaboración de Combos"
  },
  {
   "off": "0x39864b",
   "cod": "utf16",
   "texto": "Fact. Firmadas"
  },
  {
   "off": "0x3986d9",
   "cod": "utf16",
   "texto": "Fact. Retiradas/Cobradas"
  },
  {
   "off": "0x7581ec",
   "cod": "utf16",
   "texto": "EJENSYS - Telef.: [TELEFONO-REDACTADO]"
  },
  {
   "off": "0x75824c",
   "cod": "utf16",
   "texto": "Todos los Derechos Reservados."
  }
 ],
 "rutas_archivos": [
  {
   "off": "0x238",
   "cod": "ascii",
   "texto": "MSVBVM60.DLL"
  },
  {
   "off": "0xdad4",
   "cod": "ascii",
   "texto": "VB5!6&VB6ES.DLL"
  },
  {
   "off": "0x3f7e0",
   "cod": "ascii",
   "texto": "comdlg32.ocx"
  },
  {
   "off": "0x3f996",
   "cod": "ascii",
   "texto": "comctl32.Ocx"
  },
  {
   "off": "0x3fabb",
   "cod": "ascii",
   "texto": "Crystl32.OCX"
  },
  {
   "off": "0x3fdf2",
   "cod": "ascii",
   "texto": "MSChrt20.ocx"
  },
  {
   "off": "0x3fff6",
   "cod": "ascii",
   "texto": "mscomct2.ocx"
  },
  {
   "off": "0x40206",
   "cod": "ascii",
   "texto": "mscomct2.ocx"
  },
  {
   "off": "0x403d0",
   "cod": "ascii",
   "texto": "MSAdoDc.ocx"
  },
  {
   "off": "0x40606",
   "cod": "ascii",
   "texto": "MSDatLst.Ocx"
  },
  {
   "off": "0x408cc",
   "cod": "ascii",
   "texto": "GridEX20.ocx"
  },
  {
   "off": "0x40a04",
   "cod": "ascii",
   "texto": "GridEX20.ocx"
  },
  {
   "off": "0x40c5b",
   "cod": "ascii",
   "texto": "mscomctl.ocx"
  },
  {
   "off": "0x40e74",
   "cod": "ascii",
   "texto": "mscomctl.ocx"
  },
  {
   "off": "0x41040",
   "cod": "ascii",
   "texto": "mscomctl.ocx"
  },
  {
   "off": "0x41230",
   "cod": "ascii",
   "texto": "mscomctl.ocx"
  },
  {
   "off": "0x41378",
   "cod": "ascii",
   "texto": "mscomctl.ocx"
  },
  {
   "off": "0x48c38",
   "cod": "ascii",
   "texto": "advapi32.dll"
  },
  {
   "off": "0x48fc0",
   "cod": "ascii",
   "texto": "kernel32.dll"
  },
  {
   "off": "0x49284",
   "cod": "utf16",
   "texto": "C:\\WINNT\\system32\\CALC.EXE"
  },
  {
   "off": "0x49498",
   "cod": "utf16",
   "texto": "C:\\WINDOWS\\CALC.EXE"
  },
  {
   "off": "0x494c4",
   "cod": "utf16",
   "texto": "C:\\WINDOWS\\system32\\CALC.EXE"
  },
  {
   "off": "0x495d3",
   "cod": "ascii",
   "texto": "FC:\\Windows\\SysWow64\\dao360.dll"
  },
  {
   "off": "0x4a950",
   "cod": "utf16",
   "texto": "\\*.*"
  },
  {
   "off": "0x4a9e4",
   "cod": "utf16",
   "texto": "Seleccione la carpeta con los archivos RUC (.zip)"
  },
  {
   "off": "0x4ab18",
   "cod": "utf16",
   "texto": "\\*.txt"
  },
  {
   "off": "0x4ac90",
   "cod": "utf16",
   "texto": "\\RUC_IMPORT_TEMP"
  },
  {
   "off": "0x4acb8",
   "cod": "utf16",
   "texto": "\\ruc"
  },
  {
   "off": "0x4acc8",
   "cod": "utf16",
   "texto": ".zip"
  },
  {
   "off": "0x50ed4",
   "cod": "utf16",
   "texto": "\\Logo.bmp"
  },
  {
   "off": "0x611fc",
   "cod": "utf16",
   "texto": "\\Informes\\"
  },
  {
   "off": "0x61d28",
   "cod": "ascii",
   "texto": "VBA6.DLL"
  },
  {
   "off": "0x65afc",
   "cod": "utf16",
   "texto": "\\PDF\\"
  },
  {
   "off": "0x65b0c",
   "cod": "utf16",
   "texto": ".pdf"
  },
  {
   "off": "0x65bec",
   "cod": "utf16",
   "texto": "rundll32.exe url.dll,FileProtocolHandler"
  },
  {
   "off": "0x6c734",
   "cod": "utf16",
   "texto": "\\abase.ini"
  },
  {
   "off": "0x6cd94",
   "cod": "utf16",
   "texto": "notepad.exe"
  },
  {
   "off": "0x6d550",
   "cod": "utf16",
   "texto": "\\INICACCE.bmp"
  },
  {
   "off": "0x6d570",
   "cod": "utf16",
   "texto": "\\PDF"
  },
  {
   "off": "0x6d940",
   "cod": "utf16",
   "texto": "\\FacturaElectronica"
  },
  {
   "off": "0x6f3e4",
   "cod": "utf16",
   "texto": "C:\\Program Files (x86)\\Seagate Software\\Crystal Reports\\crw32.exe"
  },
  {
   "off": "0x73bd0",
   "cod": "utf16",
   "texto": ".Bak No Existe"
  },
  {
   "off": "0x73bf4",
   "cod": "utf16",
   "texto": "\\BaseDeDatos\\"
  },
  {
   "off": "0x76adc",
   "cod": "utf16",
   "texto": ".exe"
  },
  {
   "off": "0x770ac",
   "cod": "utf16",
   "texto": ".mdb; Persist Security Info=False; Jet OLEDB:Database Password=[REDACTADO]"
  },
  {
   "off": "0x78d94",
   "cod": "utf16",
   "texto": ".txt"
  },
  {
   "off": "0x794d8",
   "cod": "utf16",
   "texto": "\\aBase.ini"
  },
  {
   "off": "0x79728",
   "cod": "utf16",
   "texto": "No se encontro el archivo aBase.ini, Verifique"
  },
  {
   "off": "0x79d8c",
   "cod": "utf16",
   "texto": "C:\\WINDOWS\\System32\\Sqlsrv32.dll"
  },
  {
   "off": "0x79ffc",
   "cod": "utf16",
   "texto": "_P.bak"
  },
  {
   "off": "0x7a178",
   "cod": "utf16",
   "texto": "\\DATA\\"
  },
  {
   "off": "0x7b79c",
   "cod": "utf16",
   "texto": ".bak"
  },
  {
   "off": "0x7b848",
   "cod": "utf16",
   "texto": "\\MSINFO32.EXE"
  },
  {
   "off": "0x7b8fc",
   "cod": "utf16",
   "texto": "\\Backup"
  },
  {
   "off": "0x7b92c",
   "cod": "utf16",
   "texto": "Archivo aBase.ini no se Encuentra"
  },
  {
   "off": "0x7b974",
   "cod": "utf16",
   "texto": "\\Backup\\"
  },
  {
   "off": "0x7bb44",
   "cod": "utf16",
   "texto": "Descargando archivo .bak a esta PC..."
  },
  {
   "off": "0x7be48",
   "cod": "utf16",
   "texto": "\\CopiaSegRestaurar.exe"
  },
  {
   "off": "0x7be7c",
   "cod": "utf16",
   "texto": "\\Backup\\WIN"
  },
  {
   "off": "0x7be98",
   "cod": "utf16",
   "texto": "ST.bak"
  },
  {
   "off": "0x7bf5c",
   "cod": "utf16",
   "texto": "\\Informes\\ProductoCodigoBarra"
  },
  {
   "off": "0x7bf9c",
   "cod": "utf16",
   "texto": "C:\\Archivos de programa\\Seagate Software\\Crystal Reports\\crw32.exe"
  },
  {
   "off": "0x84c28",
   "cod": "ascii",
   "texto": "wininet.dll"
  },
  {
   "off": "0x85550",
   "cod": "ascii",
   "texto": "C:\\Windows\\SysWow64\\msvbvm60.dll\\3"
  },
  {
   "off": "0x86bb8",
   "cod": "ascii",
   "texto": "GdiPlus.dll"
  },
  {
   "off": "0x86fd4",
   "cod": "ascii",
   "texto": "olepro32.dll"
  },
  {
   "off": "0x8703c",
   "cod": "ascii",
   "texto": "oleaut32.dll"
  },
  {
   "off": "0x8709c",
   "cod": "ascii",
   "texto": "msvbvm60.dll"
  },
  {
   "off": "0x9cc38",
   "cod": "utf16",
   "texto": "\\PDF\\OrdenPagoNro"
  },
  {
   "off": "0xa1b20",
   "cod": "utf16",
   "texto": "C:\\Program Files\\Seagate Software\\Crystal Reports\\crw32.exe"
  },
  {
   "off": "0xa2770",
   "cod": "utf16",
   "texto": "\\PDF\\FacturaClienteDetalleNro"
  },
  {
   "off": "0xa402c",
   "cod": "utf16",
   "texto": "C:\\tmp2.bmp"
  },
  {
   "off": "0xa513c",
   "cod": "utf16",
   "texto": "Solo Imágenes JPEG, BMP, GIF|*.bmp;*.gif;*.jpg;*.BMP;*.GIF;*.JPG"
  },
  {
   "off": "0xa51c4",
   "cod": "utf16",
   "texto": "C:\\tmp.bmp"
  },
  {
   "off": "0xa51e0",
   "cod": "utf16",
   "texto": "mspaint.exe"
  },
  {
   "off": "0xa5200",
   "cod": "utf16",
   "texto": "c:\\tmp.bmp"
  },
  {
   "off": "0xa67c4",
   "cod": "utf16",
   "texto": "\\EAN-"
  },
  {
   "off": "0xa67d4",
   "cod": "utf16",
   "texto": ".bmp"
  },
  {
   "off": "0xa7674",
   "cod": "utf16",
   "texto": "\\PDF\\ReciboEquipoNro"
  },
  {
   "off": "0xa8494",
   "cod": "utf16",
   "texto": "\\PDF\\OrdenCompraNro"
  },
  {
   "off": "0xabd20",
   "cod": "ascii",
   "texto": "msvfw32.dll"
  },
  {
   "off": "0xac094",
   "cod": "ascii",
   "texto": "avicap32.dll"
  },
  {
   "off": "0xac188",
   "cod": "ascii",
   "texto": "user32.dll"
  },
  {
   "off": "0xae90c",
   "cod": "utf16",
   "texto": "Soporte Tecnico!!! Debe de ejecutar en archivo RG90_Completo.txt"
  },
  {
   "off": "0xbc81c",
   "cod": "utf16",
   "texto": "Soporte Tecnico!!! Debe de ejecutar en archivo RG90c_Completo.txt"
  },
  {
   "off": "0x115ad8",
   "cod": "ascii",
   "texto": "\\U<E%Z"
  },
  {
   "off": "0x370b8b",
   "cod": "ascii",
   "texto": "\\neei\\"
  },
  {
   "off": "0x371a4c",
   "cod": "ascii",
   "texto": "\\XPNMMLPS^"
  },
  {
   "off": "0x371a6d",
   "cod": "ascii",
   "texto": "\\QMKKMYh"
  },
  {
   "off": "0x37aa87",
   "cod": "ascii",
   "texto": "\\WZURRNQNLQRPUUURQLNLJHJJHKII["
  },
  {
   "off": "0x386fd5",
   "cod": "ascii",
   "texto": "\\neei\\"
  },
  {
   "off": "0x387e96",
   "cod": "ascii",
   "texto": "\\XPNMMLPS^"
  },
  {
   "off": "0x387eb7",
   "cod": "ascii",
   "texto": "\\QMKKMYh"
  },
  {
   "off": "0x38db29",
   "cod": "ascii",
   "texto": "\\neei\\"
  },
  {
   "off": "0x38e9ea",
   "cod": "ascii",
   "texto": "\\XPNMMLPS^"
  },
  {
   "off": "0x38ea0b",
   "cod": "ascii",
   "texto": "\\QMKKMYh"
  },
  {
   "off": "0x394828",
   "cod": "ascii",
   "texto": "\\\\\\\\\\\\"
  },
  {
   "off": "0x394848",
   "cod": "ascii",
   "texto": "\\\\\\\\\\\\\\\\"
  },
  {
   "off": "0x39486a",
   "cod": "ascii",
   "texto": "\\\\\\\\\\\\\\\\"
  },
  {
   "off": "0x39488c",
   "cod": "ascii",
   "texto": "\\\\\\\\\\\\\\\\"
  },
  {
   "off": "0x3948ae",
   "cod": "ascii",
   "texto": "\\\\\\\\\\\\"
  },
  {
   "off": "0x395ab0",
   "cod": "ascii",
   "texto": "\\\\\\\\\\\\\\"
  },
  {
   "off": "0x395ad0",
   "cod": "ascii",
   "texto": "\\\\\\\\\\\\\\"
  },
  {
   "off": "0x395af0",
   "cod": "ascii",
   "texto": "\\\\\\\\\\\\\\"
  },
  {
   "off": "0x395b10",
   "cod": "ascii",
   "texto": "\\\\\\\\\\\\\\"
  },
  {
   "off": "0x395b30",
   "cod": "ascii",
   "texto": "\\\\\\\\\\\\\\"
  },
  {
   "off": "0x395b50",
   "cod": "ascii",
   "texto": "\\\\\\\\\\\\\\"
  },
  {
   "off": "0x395b70",
   "cod": "ascii",
   "texto": "\\\\\\\\\\\\\\"
  },
  {
   "off": "0x395b90",
   "cod": "ascii",
   "texto": "\\\\\\\\\\"
  },
  {
   "off": "0x3a145a",
   "cod": "ascii",
   "texto": "\\neei\\"
  },
  {
   "off": "0x3a231b",
   "cod": "ascii",
   "texto": "\\XPNMMLPS^"
  },
  {
   "off": "0x3a233c",
   "cod": "ascii",
   "texto": "\\QMKKMYh"
  },
  {
   "off": "0x3ab356",
   "cod": "ascii",
   "texto": "\\WZURRNQNLQRPUUURQLNLJHJJHKII["
  },
  {
   "off": "0x3b78a4",
   "cod": "ascii",
   "texto": "\\neei\\"
  },
  {
   "off": "0x3b8765",
   "cod": "ascii",
   "texto": "\\XPNMMLPS^"
  },
  {
   "off": "0x3b8786",
   "cod": "ascii",
   "texto": "\\QMKKMYh"
  },
  {
   "off": "0x3be3f8",
   "cod": "ascii",
   "texto": "\\neei\\"
  },
  {
   "off": "0x3bf2b9",
   "cod": "ascii",
   "texto": "\\XPNMMLPS^"
  },
  {
   "off": "0x3bf2da",
   "cod": "ascii",
   "texto": "\\QMKKMYh"
  },
  {
   "off": "0x3c50f7",
   "cod": "ascii",
   "texto": "\\\\\\\\\\\\"
  },
  {
   "off": "0x3c5117",
   "cod": "ascii",
   "texto": "\\\\\\\\\\\\\\\\"
  },
  {
   "off": "0x3c5139",
   "cod": "ascii",
   "texto": "\\\\\\\\\\\\\\\\"
  },
  {
   "off": "0x3c515b",
   "cod": "ascii",
   "texto": "\\\\\\\\\\\\\\\\"
  },
  {
   "off": "0x3c517d",
   "cod": "ascii",
   "texto": "\\\\\\\\\\\\"
  },
  {
   "off": "0x3c637f",
   "cod": "ascii",
   "texto": "\\\\\\\\\\\\\\"
  },
  {
   "off": "0x3c639f",
   "cod": "ascii",
   "texto": "\\\\\\\\\\\\\\"
  },
  {
   "off": "0x3c63bf",
   "cod": "ascii",
   "texto": "\\\\\\\\\\\\\\"
  },
  {
   "off": "0x3c63df",
   "cod": "ascii",
   "texto": "\\\\\\\\\\\\\\"
  },
  {
   "off": "0x3c63ff",
   "cod": "ascii",
   "texto": "\\\\\\\\\\\\\\"
  },
  {
   "off": "0x3c641f",
   "cod": "ascii",
   "texto": "\\\\\\\\\\\\\\"
  },
  {
   "off": "0x3c643f",
   "cod": "ascii",
   "texto": "\\\\\\\\\\\\\\"
  },
  {
   "off": "0x3c645f",
   "cod": "ascii",
   "texto": "\\\\\\\\\\"
  },
  {
   "off": "0x6501bd",
   "cod": "ascii",
   "texto": "\\Qh(r"
  },
  {
   "off": "0x650379",
   "cod": "ascii",
   "texto": "\\Qh(r"
  },
  {
   "off": "0x6503d3",
   "cod": "ascii",
   "texto": "\\Rh(r"
  },
  {
   "off": "0x7554c4",
   "cod": "ascii",
   "texto": "MSVBVM60.DLL"
  },
  {
   "off": "0x758380",
   "cod": "utf16",
   "texto": "PuntoV.exe"
  }
 ],
 "urls": [
  {
   "off": "0xaadf0",
   "cod": "utf16",
   "texto": "http://schemas.microsoft.com/cdo/configuration/sendusing"
  },
  {
   "off": "0xab04c",
   "cod": "utf16",
   "texto": "http://schemas.microsoft.com/cdo/configuration/smtpserver"
  },
  {
   "off": "0xab0c4",
   "cod": "utf16",
   "texto": "http://schemas.microsoft.com/cdo/configuration/smtpserverport"
  },
  {
   "off": "0xab144",
   "cod": "utf16",
   "texto": "http://schemas.microsoft.com/cdo/configuration/smtpusessl"
  },
  {
   "off": "0xab1bc",
   "cod": "utf16",
   "texto": "http://schemas.microsoft.com/cdo/configuration/sendpassword"
  },
  {
   "off": "0xab23c",
   "cod": "utf16",
   "texto": "http://schemas.microsoft.com/cdo/configuration/smtpconnectiontimeout"
  },
  {
   "off": "0xab2cc",
   "cod": "utf16",
   "texto": "http://schemas.microsoft.com/cdo/configuration/smtpauthenticate"
  },
  {
   "off": "0xab350",
   "cod": "utf16",
   "texto": "http://schemas.microsoft.com/cdo/configuration/sendusername"
  },
  {
   "off": "0xabc00",
   "cod": "utf16",
   "texto": "http://api.qrserver.com/v1/create-qr-code/?data="
  },
  {
   "off": "0xabef4",
   "cod": "utf16",
   "texto": "http://zxing.org/w/decode?full=false&u="
  },
  {
   "off": "0xb8e58",
   "cod": "utf16",
   "texto": "https://wa.me/595"
  }
 ],
 "registro": [
  {
   "off": "0x482f4",
   "cod": "utf16",
   "texto": "SOFTWARE\\Microsoft\\Shared Tools Location"
  },
  {
   "off": "0x483a0",
   "cod": "utf16",
   "texto": "SOFTWARE\\Microsoft\\Shared Tools\\MSINFO"
  },
  {
   "off": "0x79df0",
   "cod": "utf16",
   "texto": "SOFTWARE\\ODBC\\ODBC.INI\\"
  },
  {
   "off": "0x79ed4",
   "cod": "utf16",
   "texto": "SOFTWARE\\ODBC\\ODBC.INI\\ODBC Data Sources"
  }
 ],
 "atajos": [
  {
   "off": "0x9e540",
   "cod": "utf16",
   "texto": "F5 = Nueva Comanda"
  },
  {
   "off": "0x9eb38",
   "cod": "utf16",
   "texto": "F11 = Buscar/Seleccionar *Producto/Servicio* o Agregarlo"
  },
  {
   "off": "0x9ebb0",
   "cod": "utf16",
   "texto": "F3 = Buscar/Seleccionar *Proveedor* o Agregarlo"
  },
  {
   "off": "0x9ec14",
   "cod": "utf16",
   "texto": "F8 = Imprimir la Factura y Cerrar la Venta"
  },
  {
   "off": "0x9ed14",
   "cod": "utf16",
   "texto": "F7 = Buscar Factura por Nro. y Rango de Fechas"
  },
  {
   "off": "0x9ed78",
   "cod": "utf16",
   "texto": "Ctrl + A = Anular Factura (Previa Busqueda y Seleccion)"
  },
  {
   "off": "0x9edec",
   "cod": "utf16",
   "texto": "Ctrl + M = Editar/Modificar Datos del Proveedor"
  },
  {
   "off": "0x9ee50",
   "cod": "utf16",
   "texto": "Ctrl + V = Vuelto"
  },
  {
   "off": "0xa6a60",
   "cod": "utf16",
   "texto": "F3 = Buscar/Seleccionar *Cliente* o Agregarlo"
  },
  {
   "off": "0xa6ac0",
   "cod": "utf16",
   "texto": "Ctrl + M = Editar/Modificar Datos del Cliente"
  },
  {
   "off": "0xae2e4",
   "cod": "utf16",
   "texto": "F5 = Nueva Factura"
  },
  {
   "off": "0xae370",
   "cod": "utf16",
   "texto": "F12 = Asignar *Productos* por Lector de Codigo de Barras"
  },
  {
   "off": "0xae3e8",
   "cod": "utf16",
   "texto": "F9 = Imprimir Nota Interna"
  },
  {
   "off": "0xae424",
   "cod": "utf16",
   "texto": "Ctrl + F1 = COPIA DE SEGURIDAD DE LA BD (en el menu prin.)"
  },
  {
   "off": "0xbc480",
   "cod": "utf16",
   "texto": "F3 = Agregar Proveedor"
  },
  {
   "off": "0xbc530",
   "cod": "utf16",
   "texto": "F5 = Nueva Factura Compra"
  },
  {
   "off": "0xbc568",
   "cod": "utf16",
   "texto": "F11 = Buscar/Seleccionar *Producto* o Agregarlo"
  },
  {
   "off": "0xbc5cc",
   "cod": "utf16",
   "texto": "F8 = Imprimir la Factura Compra"
  },
  {
   "off": "0xbc610",
   "cod": "utf16",
   "texto": "F4 = Anular Factura (Previa Busqueda y Seleccion)"
  },
  {
   "off": "0x40cd19",
   "cod": "ascii",
   "texto": "f9=`s"
  },
  {
   "off": "0x41469b",
   "cod": "ascii",
   "texto": "f9:u1"
  }
 ],
 "reportes": [
  {
   "off": "0x4991c",
   "cod": "utf16",
   "texto": "\\Informes\\StockCIATER.rpt"
  },
  {
   "off": "0x49a20",
   "cod": "utf16",
   "texto": "\\Informes\\EstadoCuentaCIATER.rpt"
  },
  {
   "off": "0x49aec",
   "cod": "utf16",
   "texto": "\\Informes\\ExistenciaSemenCIATER.rpt"
  },
  {
   "off": "0x49b38",
   "cod": "utf16",
   "texto": "\\Informes\\VendedorComision.rpt"
  },
  {
   "off": "0x49ca0",
   "cod": "utf16",
   "texto": "\\Informes\\VendedorCliente.rpt"
  },
  {
   "off": "0x4a39c",
   "cod": "utf16",
   "texto": "\\Informes\\EgresoProveedorGrupo.rpt"
  },
  {
   "off": "0x4a70c",
   "cod": "utf16",
   "texto": "\\Informes\\Ingresos.rpt"
  },
  {
   "off": "0x4a7fc",
   "cod": "utf16",
   "texto": "\\Informes\\Egresos.rpt"
  },
  {
   "off": "0x4a854",
   "cod": "utf16",
   "texto": "\\Informes\\IngresosEgresosDetallado.rpt"
  },
  {
   "off": "0x4a900",
   "cod": "utf16",
   "texto": "\\Informes\\IngresosEgresosResumen.rpt"
  },
  {
   "off": "0x4afb4",
   "cod": "utf16",
   "texto": "\\Informes\\AjustesNegativos.rpt"
  },
  {
   "off": "0x4b0b8",
   "cod": "utf16",
   "texto": "\\Informes\\AjustesPositivos.rpt"
  },
  {
   "off": "0x4b168",
   "cod": "utf16",
   "texto": "\\Informes\\FacturaCompraNoCancFecVen.rpt"
  },
  {
   "off": "0x4b26c",
   "cod": "utf16",
   "texto": "\\Informes\\ChequesCliente.rpt"
  },
  {
   "off": "0x4b348",
   "cod": "utf16",
   "texto": "\\Informes\\ChequesBanco.rpt"
  },
  {
   "off": "0x4b4ac",
   "cod": "utf16",
   "texto": "\\Informes\\FacturaCreditoNoCancOrdFecVen.rpt"
  },
  {
   "off": "0x4b59c",
   "cod": "utf16",
   "texto": "\\Informes\\FacturaCreditoCancOrdNroFac.rpt"
  },
  {
   "off": "0x4b6c8",
   "cod": "utf16",
   "texto": "\\Informes\\FacturaCreditoTodas.rpt"
  },
  {
   "off": "0x4b7a4",
   "cod": "utf16",
   "texto": "\\Informes\\FacturaCreditoNoCancOrdFecVenSU.rpt"
  },
  {
   "off": "0x4b8b8",
   "cod": "utf16",
   "texto": "\\Informes\\FacturaCreditoCancOrdNroFacSU.rpt"
  },
  {
   "off": "0x4b9a0",
   "cod": "utf16",
   "texto": "\\Informes\\FacturaCreditoTodasSU.rpt"
  },
  {
   "off": "0x4baa4",
   "cod": "utf16",
   "texto": "\\Informes\\FacturaCreditoAnuladas.rpt"
  },
  {
   "off": "0x4bb6c",
   "cod": "utf16",
   "texto": "\\Informes\\FacturaVendedorResumen.rpt"
  },
  {
   "off": "0x4bc3c",
   "cod": "utf16",
   "texto": "\\Informes\\TransferenciasDetallado.rpt"
  },
  {
   "off": "0x4bd14",
   "cod": "utf16",
   "texto": "\\Informes\\TransferenciasResumen.rpt"
  },
  {
   "off": "0x4be5c",
   "cod": "utf16",
   "texto": "\\Informes\\TransferenciasProductoDepocito.rpt"
  },
  {
   "off": "0x4c050",
   "cod": "utf16",
   "texto": "\\Informes\\CompraProveedorDetallado.rpt"
  },
  {
   "off": "0x4c11c",
   "cod": "utf16",
   "texto": "\\Informes\\CompraProveedorResumen.rpt"
  },
  {
   "off": "0x4c1f0",
   "cod": "utf16",
   "texto": "\\Informes\\CompraProducto.rpt"
  },
  {
   "off": "0x4c2b0",
   "cod": "utf16",
   "texto": "\\Informes\\InternacionesPacientes.rpt"
  },
  {
   "off": "0x4c300",
   "cod": "utf16",
   "texto": "\\Informes\\VentasClienteProductoVentas-NtCr.rpt"
  },
  {
   "off": "0x4c4d0",
   "cod": "utf16",
   "texto": "\\Informes\\InternacionesMedicos.rpt"
  },
  {
   "off": "0x4c640",
   "cod": "utf16",
   "texto": "\\Informes\\PlanesMedicos.rpt"
  },
  {
   "off": "0x4c7c8",
   "cod": "utf16",
   "texto": "\\Informes\\InternacionesProcedimiento.rpt"
  },
  {
   "off": "0x4c8bc",
   "cod": "utf16",
   "texto": "\\Informes\\PropietarioRazaAgrupP.rpt"
  },
  {
   "off": "0x4c9ec",
   "cod": "utf16",
   "texto": "\\Informes\\VentasCiudad.rpt"
  },
  {
   "off": "0x4cae8",
   "cod": "utf16",
   "texto": "\\Informes\\VentasClienteProductoTicket.rpt"
  },
  {
   "off": "0x4cbb0",
   "cod": "utf16",
   "texto": "\\Informes\\FactNtCredEgresos.rpt"
  },
  {
   "off": "0x4ccc0",
   "cod": "utf16",
   "texto": "\\Informes\\VentasProveedorMarcaTipoProductoD.rpt"
  },
  {
   "off": "0x4cdb0",
   "cod": "utf16",
   "texto": "\\Informes\\VentasProveedorMarcaTipoProductoR.rpt"
  },
  {
   "off": "0x4ceac",
   "cod": "utf16",
   "texto": "\\Informes\\VentasClienteProductoVendedorR.rpt"
  },
  {
   "off": "0x4cf8c",
   "cod": "utf16",
   "texto": "\\Informes\\VentasProveedorClienteVendedorD.rpt"
  },
  {
   "off": "0x4d094",
   "cod": "utf16",
   "texto": "\\Informes\\VentasClienteVendedorMarca.rpt"
  },
  {
   "off": "0x4d154",
   "cod": "utf16",
   "texto": "\\Informes\\VentasClienteTipoProductoMarca.rpt"
  },
  {
   "off": "0x4d27c",
   "cod": "utf16",
   "texto": "\\Informes\\VentasClienteTipoClienteMarcaR.rpt"
  },
  {
   "off": "0x4d304",
   "cod": "utf16",
   "texto": "\\Informes\\VentasClienteTipoProductoMarcaR.rpt"
  },
  {
   "off": "0x4d384",
   "cod": "utf16",
   "texto": "\\Informes\\RepartidorProductoAgrupado.rpt"
  },
  {
   "off": "0x4d508",
   "cod": "utf16",
   "texto": "\\Informes\\UnionFacturaNtCrIVAUtilidad.rpt"
  },
  {
   "off": "0x4d5d4",
   "cod": "utf16",
   "texto": "\\Informes\\UnionFacturaNtCrIVA.rpt"
  },
  {
   "off": "0x4d634",
   "cod": "utf16",
   "texto": "\\Informes\\UnionFacturaNtCrTipoClienteIVAUtilidad.rpt"
  },
  {
   "off": "0x4d714",
   "cod": "utf16",
   "texto": "\\Informes\\VentasMarcaResumenCompleto.rpt"
  },
  {
   "off": "0x4d818",
   "cod": "utf16",
   "texto": "\\Informes\\VentasClienteVendedorMarcaResumen.rpt"
  },
  {
   "off": "0x4d9fc",
   "cod": "utf16",
   "texto": "\\Informes\\VentasClienteTipoClienteCadenaDetallado.rpt"
  },
  {
   "off": "0x4db04",
   "cod": "utf16",
   "texto": "\\Informes\\VentasProductoMarcaTipoProductoDetallado.rpt"
  },
  {
   "off": "0x4dc68",
   "cod": "utf16",
   "texto": "\\Informes\\VentasProductoMarcaTipoProductoResumen.rpt"
  },
  {
   "off": "0x4dd74",
   "cod": "utf16",
   "texto": "\\Informes\\PropietarioRazaAgrupR.rpt"
  },
  {
   "off": "0x4de3c",
   "cod": "utf16",
   "texto": "\\Informes\\FacturasDetalladasPendientesCliente.rpt"
  },
  {
   "off": "0x4df28",
   "cod": "utf16",
   "texto": "\\Informes\\FacturasDetalladasCanceladasCliente.rpt"
  },
  {
   "off": "0x4fa18",
   "cod": "utf16",
   "texto": "\\Informes\\ProductoFechaMoviStockSoloMovi.rpt"
  },
  {
   "off": "0x501b0",
   "cod": "utf16",
   "texto": "\\Informes\\ProductoFechaMoviStockComp.rpt"
  },
  {
   "off": "0x5054c",
   "cod": "utf16",
   "texto": "\\Informes\\V_CantHist.rpt"
  },
  {
   "off": "0x50668",
   "cod": "utf16",
   "texto": "\\Informes\\MarcaTipoProductoPrVentaMT.rpt"
  },
  {
   "off": "0x50740",
   "cod": "utf16",
   "texto": "\\Informes\\MarcaTipoProductoPrVenta.rpt"
  },
  {
   "off": "0x507ec",
   "cod": "utf16",
   "texto": "\\Informes\\MarcaTipoProductoPrCompraVenta.rpt"
  },
  {
   "off": "0x508dc",
   "cod": "utf16",
   "texto": "\\Informes\\MarcaTipoProductoPrCompraVentaResumen.rpt"
  },
  {
   "off": "0x50988",
   "cod": "utf16",
   "texto": "\\Informes\\StockValorCompraVenta.rpt"
  },
  {
   "off": "0x50ac8",
   "cod": "utf16",
   "texto": "\\Informes\\ProductoCodigoBarra8.rpt"
  },
  {
   "off": "0x61238",
   "cod": "utf16",
   "texto": ".rpt"
  },
  {
   "off": "0x615ec",
   "cod": "utf16",
   "texto": "\\Informes\\VentasClienteVendedorCiudad.rpt"
  },
  {
   "off": "0x72620",
   "cod": "utf16",
   "texto": "\\Informes\\Ventas por Fechas GrupoUtilIVACrIVAVt.rpt"
  },
  {
   "off": "0x75128",
   "cod": "utf16",
   "texto": "FactNtCredEgresos.rpt"
  },
  {
   "off": "0x75fcc",
   "cod": "utf16",
   "texto": "RecibosSueldos.rpt"
  },
  {
   "off": "0x816f0",
   "cod": "utf16",
   "texto": "\\Informes\\V_ConsultaCliente.rpt"
  },
  {
   "off": "0x81734",
   "cod": "utf16",
   "texto": "\\Informes\\V_AvisoCliente.rpt"
  },
  {
   "off": "0x8312c",
   "cod": "utf16",
   "texto": "\\Informes\\T_DevolucionCliente.rpt"
  },
  {
   "off": "0x84890",
   "cod": "utf16",
   "texto": "\\Informes\\T_FacturaCompraCliente.rpt"
  },
  {
   "off": "0x84fd0",
   "cod": "utf16",
   "texto": "\\Informes\\VentasDepositoClienteProducto.rpt"
  },
  {
   "off": "0x85070",
   "cod": "utf16",
   "texto": "\\Informes\\TransaccionDepositoDetalladoTSE_R.rpt"
  },
  {
   "off": "0x85200",
   "cod": "utf16",
   "texto": "\\Informes\\StockPrecioAumento.rpt"
  },
  {
   "off": "0x85248",
   "cod": "utf16",
   "texto": "\\Informes\\StockPrecioEstandar.rpt"
  },
  {
   "off": "0x85290",
   "cod": "utf16",
   "texto": "\\Informes\\StockPrecioMinimo.rpt"
  },
  {
   "off": "0x85ad8",
   "cod": "utf16",
   "texto": "\\Informes\\HojaRutaZonaFecha.rpt"
  },
  {
   "off": "0x871a8",
   "cod": "utf16",
   "texto": "\\Informes\\T_NotaCreditoCliente.rpt"
  },
  {
   "off": "0x893b0",
   "cod": "utf16",
   "texto": "\\Informes\\T_NotaCreditoProveedor.rpt"
  },
  {
   "off": "0x89f78",
   "cod": "utf16",
   "texto": "\\Informes\\MoviGralClie.rpt"
  },
  {
   "off": "0x8aad0",
   "cod": "utf16",
   "texto": "\\Informes\\CuotasVencidas.rpt"
  },
  {
   "off": "0x8b2f4",
   "cod": "utf16",
   "texto": "\\Informes\\PagoClienteD.rpt"
  },
  {
   "off": "0x8b330",
   "cod": "utf16",
   "texto": "\\Informes\\PagoClienteAR.rpt"
  },
  {
   "off": "0x8c21c",
   "cod": "utf16",
   "texto": "\\Informes\\T_PagoCliente.rpt"
  },
  {
   "off": "0x8cd6c",
   "cod": "utf16",
   "texto": "\\Informes\\T_PagoClienteSaldo.rpt"
  },
  {
   "off": "0x8dda0",
   "cod": "utf16",
   "texto": "\\Informes\\T_PagoProveedorCheque.rpt"
  },
  {
   "off": "0x8edf8",
   "cod": "utf16",
   "texto": "\\Informes\\T_PagoProveedor.rpt"
  },
  {
   "off": "0x8f5cc",
   "cod": "utf16",
   "texto": "\\Informes\\VentasUsuarioAF.rpt"
  },
  {
   "off": "0x8f688",
   "cod": "utf16",
   "texto": "\\Informes\\VentasUsuario.rpt"
  },
  {
   "off": "0x8f760",
   "cod": "utf16",
   "texto": "\\Informes\\T_ArqueoAD.rpt"
  },
  {
   "off": "0x90158",
   "cod": "utf16",
   "texto": "\\Informes\\FacturaSeleccionadaProducto.rpt"
  },
  {
   "off": "0x901b0",
   "cod": "utf16",
   "texto": "\\Informes\\FacturaSeleccionadaResumen.rpt"
  },
  {
   "off": "0x90570",
   "cod": "utf16",
   "texto": "\\Informes\\T_AjustePositivo.rpt"
  },
  {
   "off": "0x93668",
   "cod": "utf16",
   "texto": "\\Informes\\T_EgresoRecibo.rpt"
  },
  {
   "off": "0x936a8",
   "cod": "utf16",
   "texto": "ProductoFechaMoviStockComp.rpt"
  },
  {
   "off": "0x93e40",
   "cod": "utf16",
   "texto": "\\Informes\\T_Importacion.rpt"
  },
  {
   "off": "0x94564",
   "cod": "utf16",
   "texto": "\\Informes\\T_FacturaCliente.rpt"
  },
  {
   "off": "0x94df0",
   "cod": "utf16",
   "texto": "\\Informes\\ProduccionUsuario.rpt"
  },
  {
   "off": "0x94e34",
   "cod": "utf16",
   "texto": "\\Informes\\ProduccionUsuarioAF.rpt"
  },
  {
   "off": "0x94f0c",
   "cod": "utf16",
   "texto": "\\Informes\\ProduccionCreditoNoCancOrdFecVenSU.rpt"
  },
  {
   "off": "0x9561c",
   "cod": "utf16",
   "texto": "\\Informes\\T_ProduccionInterna.rpt"
  },
  {
   "off": "0x95684",
   "cod": "utf16",
   "texto": "\\Informes\\T_Produccion.rpt"
  },
  {
   "off": "0x95820",
   "cod": "utf16",
   "texto": "\\Informes\\T_NotaRemision.rpt"
  },
  {
   "off": "0x95d2c",
   "cod": "utf16",
   "texto": "\\Informes\\T_NotaRemisionEstimer.rpt"
  },
  {
   "off": "0x96468",
   "cod": "utf16",
   "texto": "\\Informes\\ClienteTipoRemisionFecha.rpt"
  },
  {
   "off": "0x964bc",
   "cod": "utf16",
   "texto": "\\Informes\\RemisionUsuario.rpt"
  },
  {
   "off": "0x96a6c",
   "cod": "utf16",
   "texto": "\\Informes\\T_NotaRemisionInterna.rpt"
  },
  {
   "off": "0x9813c",
   "cod": "utf16",
   "texto": "\\Informes\\T_FacturaClienteCuota.rpt"
  },
  {
   "off": "0x98710",
   "cod": "utf16",
   "texto": "\\Informes\\T_FacturaClienteCuotaTotal.rpt"
  },
  {
   "off": "0x994ac",
   "cod": "utf16",
   "texto": "\\Informes\\T_AjusteNegativo.rpt"
  },
  {
   "off": "0x998c4",
   "cod": "utf16",
   "texto": "\\Informes\\T_Prestamo.rpt"
  },
  {
   "off": "0x99e78",
   "cod": "utf16",
   "texto": "\\Informes\\T_PrestamoInterna.rpt"
  },
  {
   "off": "0x9aa98",
   "cod": "utf16",
   "texto": "\\Informes\\VentasVariosCliente.rpt"
  },
  {
   "off": "0x9ad28",
   "cod": "utf16",
   "texto": "\\Informes\\NotaCreditoVariosCliente.rpt"
  },
  {
   "off": "0x9af08",
   "cod": "utf16",
   "texto": "\\Informes\\ArqueoCaja.rpt"
  },
  {
   "off": "0x9b2cc",
   "cod": "utf16",
   "texto": "\\Informes\\T_Arqueo.rpt"
  },
  {
   "off": "0x9b354",
   "cod": "utf16",
   "texto": "\\Informes\\T_ArqueoTipoPago.rpt"
  },
  {
   "off": "0x9b3ac",
   "cod": "utf16",
   "texto": "\\Informes\\T_ArqueoProducto.rpt"
  },
  {
   "off": "0x9b440",
   "cod": "utf16",
   "texto": "\\Informes\\T_ArqueoProductoU.rpt"
  },
  {
   "off": "0x9b484",
   "cod": "utf16",
   "texto": "\\Informes\\StockMinimo.rpt"
  },
  {
   "off": "0x9ee78",
   "cod": "utf16",
   "texto": "\\Informes\\OrdenTrabajo.rpt"
  },
  {
   "off": "0x9f08c",
   "cod": "utf16",
   "texto": "\\Informes\\T_OrdenPagoNroDesdeNroHasta.rpt"
  },
  {
   "off": "0x9f1c4",
   "cod": "utf16",
   "texto": "\\Informes\\T_OrdenPagoNesecidad.rpt"
  },
  {
   "off": "0x9fab8",
   "cod": "utf16",
   "texto": "\\Informes\\T_OrdenPagoInterna.rpt"
  },
  {
   "off": "0x9fb00",
   "cod": "utf16",
   "texto": "\\Informes\\T_OrdenPago.rpt"
  },
  {
   "off": "0xa0798",
   "cod": "utf16",
   "texto": "\\Informes\\T_ResumenCobranza.rpt"
  },
  {
   "off": "0xa0b3c",
   "cod": "utf16",
   "texto": "\\Informes\\T_Viaje.rpt"
  },
  {
   "off": "0xa0fd0",
   "cod": "utf16",
   "texto": "\\Informes\\T_ResumenFactura.rpt"
  },
  {
   "off": "0xa1c54",
   "cod": "utf16",
   "texto": "\\Informes\\M_ProductoNroDesdeNroHasta.rpt"
  },
  {
   "off": "0xa1cac",
   "cod": "utf16",
   "texto": "\\Informes\\M_ProductoNesecidad.rpt"
  },
  {
   "off": "0xa201c",
   "cod": "utf16",
   "texto": "\\Informes\\M_ProductoInterna.rpt"
  },
  {
   "off": "0xa2060",
   "cod": "utf16",
   "texto": "\\Informes\\M_Producto.rpt"
  },
  {
   "off": "0xa2ae4",
   "cod": "utf16",
   "texto": "\\Informes\\VehiHist.rpt"
  },
  {
   "off": "0xa30cc",
   "cod": "utf16",
   "texto": "\\Informes\\T_FacturaClienteDetalleCompuesto.rpt"
  },
  {
   "off": "0xa3230",
   "cod": "utf16",
   "texto": "\\Informes\\T_InventarioFiltro.rpt"
  },
  {
   "off": "0xa3864",
   "cod": "utf16",
   "texto": "\\Informes\\InventarioProductoDeposito.rpt"
  },
  {
   "off": "0xa3a48",
   "cod": "utf16",
   "texto": "\\Informes\\T_Inventario.rpt"
  },
  {
   "off": "0xa52e0",
   "cod": "utf16",
   "texto": "\\Informes\\StockDeposito.rpt"
  },
  {
   "off": "0xa5400",
   "cod": "utf16",
   "texto": "\\Informes\\TransferenciaProductoDeposito.rpt"
  },
  {
   "off": "0xa5784",
   "cod": "utf16",
   "texto": "\\Informes\\T_Transferencia.rpt"
  },
  {
   "off": "0xa6608",
   "cod": "utf16",
   "texto": "\\Informes\\ProductoCodigoBarra1.rpt"
  },
  {
   "off": "0xa66b8",
   "cod": "utf16",
   "texto": "\\Informes\\ProductoCodigoBarra.rpt"
  },
  {
   "off": "0xa6b94",
   "cod": "utf16",
   "texto": "\\Informes\\T_ReciboEquipoNroDesdeNroHasta.rpt"
  },
  {
   "off": "0xa6bf4",
   "cod": "utf16",
   "texto": "\\Informes\\T_ReciboEquipoNesecidad.rpt"
  },
  {
   "off": "0xa7334",
   "cod": "utf16",
   "texto": "\\Informes\\T_ReciboEquipoInterna.rpt"
  },
  {
   "off": "0xa74ec",
   "cod": "utf16",
   "texto": "\\Informes\\T_ReciboEquipo.rpt"
  },
  {
   "off": "0xa75c8",
   "cod": "utf16",
   "texto": "\\Informes\\T_ReciboEquipoSinFoto.rpt"
  },
  {
   "off": "0xa7b78",
   "cod": "utf16",
   "texto": "\\Informes\\T_OrdenCompraNroDesdeNroHasta.rpt"
  },
  {
   "off": "0xa7bd4",
   "cod": "utf16",
   "texto": "\\Informes\\T_OrdenCompraNesecidad.rpt"
  },
  {
   "off": "0xa82fc",
   "cod": "utf16",
   "texto": "\\Informes\\T_OrdenCompraInterna.rpt"
  },
  {
   "off": "0xa8348",
   "cod": "utf16",
   "texto": "\\Informes\\T_OrdenCompra.rpt"
  },
  {
   "off": "0xa87a0",
   "cod": "utf16",
   "texto": "\\Informes\\T_OrdenCompraComanda.rpt"
  },
  {
   "off": "0xa8bc4",
   "cod": "utf16",
   "texto": "\\Informes\\T_PresupuestoNroDesdeNroHasta.rpt"
  },
  {
   "off": "0xa9d88",
   "cod": "utf16",
   "texto": "\\Informes\\T_PresupuestoInterna.rpt"
  },
  {
   "off": "0xaa7a4",
   "cod": "utf16",
   "texto": "\\Informes\\T_Presupuesto.rpt"
  },
  {
   "off": "0xaaaa0",
   "cod": "utf16",
   "texto": "\\Informes\\T_PresupuestoSinFoto.rpt"
  },
  {
   "off": "0xaaf38",
   "cod": "utf16",
   "texto": "\\Informes\\T_PresupuestoComanda.rpt"
  },
  {
   "off": "0xac9c8",
   "cod": "utf16",
   "texto": "\\Informes\\CuotasVencidasRF.rpt"
  },
  {
   "off": "0xb133c",
   "cod": "utf16",
   "texto": "\\Informes\\CuotaPendiente.rpt"
  },
  {
   "off": "0xb137c",
   "cod": "utf16",
   "texto": "\\Informes\\FacturasPendienteR.rpt"
  },
  {
   "off": "0xb14dc",
   "cod": "utf16",
   "texto": "\\Informes\\FacturasPendienteD.rpt"
  },
  {
   "off": "0xb1ce4",
   "cod": "utf16",
   "texto": "\\Informes\\T_FacturaClienteInterna.rpt"
  },
  {
   "off": "0xb1e7c",
   "cod": "utf16",
   "texto": "\\Informes\\MarcaTipoProductoPrVentaOrdCod.rpt"
  },
  {
   "off": "0xb1f08",
   "cod": "utf16",
   "texto": "\\Informes\\DepositoTipoProductoPrCompraD.rpt"
  },
  {
   "off": "0xb1f64",
   "cod": "utf16",
   "texto": "\\Informes\\DepositoMarcaPrCompraD.rpt"
  },
  {
   "off": "0xb321c",
   "cod": "utf16",
   "texto": "\\Informes\\VentasProductoComponente.rpt"
  },
  {
   "off": "0xb3350",
   "cod": "utf16",
   "texto": "\\Informes\\VentasUsuarioTipoPago.rpt"
  },
  {
   "off": "0xb3454",
   "cod": "utf16",
   "texto": "\\Informes\\VentaContadorAF.rpt"
  },
  {
   "off": "0xb351c",
   "cod": "utf16",
   "texto": "\\Informes\\VentasClienteFactDetaGana.rpt"
  },
  {
   "off": "0xb366c",
   "cod": "utf16",
   "texto": "\\Informes\\TotalProducto.rpt"
  },
  {
   "off": "0xb36a8",
   "cod": "utf16",
   "texto": "\\Informes\\VentasVendedor.rpt"
  },
  {
   "off": "0xb3784",
   "cod": "utf16",
   "texto": "\\Informes\\TotalProductoFP.rpt"
  },
  {
   "off": "0xb37c4",
   "cod": "utf16",
   "texto": "\\Informes\\TotalCliente.rpt"
  },
  {
   "off": "0xb3858",
   "cod": "utf16",
   "texto": "\\Informes\\TotalClienteMarca.rpt"
  },
  {
   "off": "0xb38c0",
   "cod": "utf16",
   "texto": "\\Informes\\ExtractoCliente.rpt"
  },
  {
   "off": "0xb3964",
   "cod": "utf16",
   "texto": "\\Informes\\ListadoFacturaCliente.rpt"
  },
  {
   "off": "0xb3c78",
   "cod": "utf16",
   "texto": "\\Informes\\T_FacturaClienteInterna2.rpt"
  },
  {
   "off": "0xb5f14",
   "cod": "utf16",
   "texto": "\\Informes\\T_FacturaClienteMEPDF.rpt"
  },
  {
   "off": "0xb5f60",
   "cod": "utf16",
   "texto": "\\Informes\\T_FacturaClientePDF.rpt"
  },
  {
   "off": "0xb611c",
   "cod": "utf16",
   "texto": "\\Informes\\T_FacturaCliente2.rpt"
  },
  {
   "off": "0xb96b0",
   "cod": "utf16",
   "texto": "\\Informes\\VentasClienteVendedorUsuario.rpt"
  },
  {
   "off": "0xb9e74",
   "cod": "utf16",
   "texto": "\\Informes\\VentaDepositoUsuario.rpt"
  },
  {
   "off": "0xbb62c",
   "cod": "utf16",
   "texto": "\\Informes\\V_MascotaClienteConsulta.rpt"
  },
  {
   "off": "0xbca74",
   "cod": "utf16",
   "texto": "\\Informes\\CompraPeriodo.rpt"
  },
  {
   "off": "0xbe6d4",
   "cod": "utf16",
   "texto": "\\Informes\\T_FacturaProveedor.rpt"
  }
 ]
}
```
