---
id: "PV-EXE-BRECHA"
titulo: "Brecha entre el exe de 2026 y la base de 2022"
tipo: "analisis"
nivel: 2
estado_conocimiento: "VERIFICADA"
confianza: "alta"
resumen: "El exe nombra hasta 231 tablas/vistas ausentes en la base (más 35 nombres que son de formularios) y 15 columnas inexistentes; 31 objetos de la base no aparecen en el exe."
fuentes: ["05_ejecutable/_extraccion/exe_cadenas.md", "04_datos/_extraccion/objetos.md"]
tags: ["puntov/exe", "puntov/datos", "riesgo"]
generado_por: "herramientas/generar_notas.md"
actualizado: "2026-11-29"
---

# Brecha entre el exe (compilado en nov/2026) y la base (respaldo de jun/2022)

**Método (VERIFICADO):** se extrajeron todos los identificadores `T_*`, `M_*`, `S_*`, `V_*` de las cadenas del exe y se compararon con los objetos de la base montada. Es una **cota superior**: una cadena puede pertenecer a código que nunca se ejecuta para este cliente.

| Medida | Valor |
|---|---|
| Identificadores distintos en el exe | 359 |
| Presentes en la base | 90 |
| Nombres que coinciden con formularios del exe (no se cuentan como objetos de base) | 35 |
| Ausentes en la base (cota superior) | **hasta 231** |
| Variantes de mayúsculas o plural de objetos existentes | 3 |
| Columnas `dbo.Tabla.Columna` citadas que no existen | 15 |
| Objetos de la base que el exe no nombra | 31 |

## Interpretación
- **INFERIDA (alta):** el exe es **genérico y multirrubro**. Atiende veterinarias, clínicas, gastronomía, transporte, agro, educación y servicio técnico, y prende o apaga funciones según `aBase.ini` y los datos ([[configuracion-abase-ini]], [[rubros-no-usados]]).
- **INFERIDA (alta):** la cifra es una **cota superior**. Los 35 nombres de formularios del exe que coinciden con el patrón ya se descontaron. Algunos de los restantes pueden pertenecer a código que este cliente nunca ejecuta.
- **INFERIDA (alta):** el exe incorporó módulos posteriores a 2022, como RG 90, factura electrónica, depósitos y cotizaciones. Si se conecta a esta base vieja, esos módulos fallan o muestran «SOPORTE TECNICO REQUERIDO…».
- **VERIFICADA:** el exe trae su propia migración parcial (71 `CREATE VIEW`, 7 `CREATE TABLE`, 3 `ALTER TABLE`; ver [[sql-embebido]]), pero no alcanza para crear todo lo que falta.
- **DECLARADA en el exe:** las vistas `V_Ventas18082025` y `V_Compras18082025` llevan una fecha (18/08/2025) en el nombre. Es evidencia de trabajo del proveedor en 2025.
- Los objetos de la base que el exe no nombra probablemente los usan los informes `.rpt` ([[informes-crystal]]).

## Ausentes en la base, por grupo
- **Fiscal: RG 90 y factura electrónica** (15): `S_ConsecutivoFactura`, `T_FacturaClienteMEPDF`, `T_FacturaClientePDF`, `V_FiltroEspecialFacturaFirmadas`, `V_RG90`, `V_RG90_0`, `V_RG90_1`, `V_RG90_1n`, `V_RG90_2`, `V_RG90_2n`, `V_RG90_Cliente`, `V_RG90_Espe`, `V_RG90_LibrVentCS`, `V_RG90c`, `V_RG90c_0`
- **Depósitos, lotes y stock histórico** (35): `M_Deposito`, `M_DepositoProducto`, `M_DepositoProductoLotes`, `M_Deposito_1`, `M_Depositos`, `M_ProductoLotes`, `T_InventarioDetalle`, `T_InventarioFiltro`, `T_TransferenciaDetalle`, `V_CantHist`, `V_CantHistAjusNega`, `V_CantHistAjusPosi`, `V_CantHistFactClie`, `V_CantHistFactProv`, `V_CantHistNtCrClie`, `V_CantHistNtCrProv`, `V_CantHistProdActu`, `V_CantHistUA`, `V_DepositoDescripcion`, `V_DepositoProducto`, `V_DepositoProductoCantidadTotal`, `V_FiltroEspecialInventario`, `V_FiltroEspecialTransferencia`, `V_HistCantActu`, `V_HistTotal`, `V_InventarioDetalle`, `V_MoviStock`, `V_ProductoEntrada`, `V_ProductoEntradaSalidaTotal`, `V_ProductoEntradaTotal`, `V_ProductoLote`, `V_ProductoLotes`, `V_ProductoSalida`, `V_ProductoSalidaTotal`, `V_TransferenciaDetalle`
- **Salud y mascotas (veterinaria / clínica)** (10): `M_ClienteMascota`, `M_Paciente`, `M_PacienteConsulta`, `M_Pacientes`, `M_Procedimientos`, `M_TipoAnalisisClinicoDetalle`, `T_InternacionProcedimientos`, `T_NotaCreditoPaciente`, `V_MascotaCliente`, `V_MascotaClienteConsulta`
- **Gastronomía** (5): `M_Mesa`, `T_OrdenCompraComanda`, `T_PresupuestoComanda`, `V_MesaDisponible`, `V_MesaInActiva`
- **Transporte y vehículos** (6): `M_Itinerario`, `M_Movil`, `M_Vehiculo`, `T_ViajeDetalle`, `V_FiltroEspecialViaje`, `V_ViajeDetalle`
- **Agro (estancias, ganado)** (2): `M_Estancia`, `M_Estancias`
- **Educación** (5): `M_Alumno`, `M_Grado`, `M_Periodo`, `M_Planes`, `V_ClienteAlumno`
- **Servicio técnico** (9): `M_Tecnico`, `T_ReciboEquipoDetalle`, `T_ReciboEquipoInterna`, `T_ReciboEquipoNesecidad`, `T_ReciboEquipoNroDesdeNroHasta`, `T_ReciboEquipoSinFoto`, `V_FiltroEspecialReciboEquipo`, `V_FiltroEspecialTrabajoRealizado`, `V_ReciboEquipo`
- **Compras, órdenes e importación** (16): `M_ProductoNesecidad`, `M_ProveedorProductoCosto`, `T_Compras`, `T_ImportacionDetalle`, `T_OrdenCompraDetalle`, `T_OrdenCompraInterna`, `T_OrdenCompraNesecidad`, `T_OrdenCompraNroDesdeNroHasta`, `T_OrdenPagoDetalle`, `T_OrdenPagoInterna`, `T_OrdenPagoNesecidad`, `T_OrdenPagoNroDesdeNroHasta`, `V_Compras18082025`, `V_FiltroEspecialImportacion`, `V_FiltroEspecialOrdenCompra`, `V_FiltroEspecialOrdenPago`
- **Ventas y cobranzas ampliadas** (48): `M_CuentaBancaria`, `M_CuentaCorriente`, `M_Tarjeta`, `M_TipoPago`, `T_ArqueoProducto`, `T_ArqueoProductoU`, `T_ArqueoTipoPago`, `T_CobrosCheques`, `T_Cotizacion`, `T_EgresoRecibo`, `T_FacturaCliente2`, `T_FacturaClienteCuotaTotal`, `T_FacturaClienteInterna`, `T_FacturaClienteInterna2`, `T_FacturaCliente_Insert`, `T_PagoClienteSaldo`, `T_PagoClienteTarjeta`, `T_PagoClienteTipoPago`, `T_PrestamoDetalle`, `T_PrestamoInterna`, `T_ResumenCobranzaDetalle`, `T_ResumenFacturaDetalle`, `T_SolicitudCredito`, `V_ArqueoTotalGral`, `V_AvisoCliente`, `V_Cheque`, `V_FacturaClienteBuscar`, `V_FacturaClienteCheque`, `V_FacturaClienteConsumo`, `V_FacturaClienteDetalleTipoPrecio`, `V_FacturaClienteEntregado`, `V_FacturaClienteItem`, `V_FacturaClienteSinTotal`, `V_FacturaClienteTotalGral`, `V_FacturaClienteVendedor`, `V_FacturaClienteZonaVenta`, `V_FiltroEspecialCuota`, `V_FiltroEspecialFacturaClienteDN`, `V_FiltroEspecialFacturaClienteMOX`, `V_FiltroEspecialPagoClienteCheque`, `V_FiltroEspecialPagoClienteTipoPago`, `V_FiltroEspecialPagoProveedorCheque`, `V_FiltroEspecialResumenCobranza`, `V_FiltroEspecialResumenFactura`, `V_PagoClienteTipoPago`, `V_ResumenCobranzaDetalle`, `V_ResumenFacturaDetalle`, `V_Ventas18082025`
- **Productos ampliados** (26): `M_ProductoInterna`, `M_ProductoNroDesdeNroHasta`, `M_ProductoV`, `M_Productos`, `M_TipoGastoProducto`, `M_TipoPrecio`, `M_TipoProductoCosto`, `M_Unidad`, `T_PresupuestoNroDesdeNroHasta`, `T_ProduccionDetalle`, `T_ProduccionInterna`, `V_CiudadProducto`, `V_FiltroEspecialProduccion`, `V_FiltroEspecialProductoCosto`, `V_FiltroEspecialProductoDetalle`, `V_NotaRemisionProducto`, `V_NotaRemisionProductoDescripcion`, `V_Produccion`, `V_Producto`, `V_ProductoCB`, `V_ProductoCombo`, `V_ProductoComponente`, `V_ProductoCosto`, `V_ProductoPrVentPrComp`, `V_ProductoRapida`, `V_ProductoSuscripto`
- **Clientes ampliados** (15): `M_ClienteDireccion`, `M_ClienteFiel`, `M_ClienteSucursal`, `M_Clientes`, `M_Contador`, `M_Funcionarios`, `M_NS`, `T_FacturaCompraClienteDetalle`, `T_FacturasCliente`, `V_ClienteCumplea`, `V_ConsultaCliente`, `V_FiltroEspecialFacturaCompraCliente`, `V_FiltroEspecialNotaCreditoCliente`, `V_NotaCreditoClienteDetalle`, `V_NotaCreditoClienteVendedor`
- **Otros** (39): `M_CuentasBancarias`, `M_TipoRemision`, `S_Diccionarios`, `S_Formularios`, `S_Parametros`, `S_Permisos`, `S_RegistrosBorrados`, `S_Reportes`, `S_Usuarios`, `T_AjustesPositivos`, `T_CantidadHistorica`, `T_Facturas`, `T_FacturasProveedor`, `T_Indice`, `T_IndiceDetalle`, `T_NotaRemisionDetalle`, `T_NotaRemisionEstimer`, `T_NotaRemisionInterna`, `T_PresupuestoInterna`, `T_PresupuestoSinFoto`, `V_AjusteNegativo`, `V_AjusteNegativoDetalle`, `V_FactClieVend`, `V_FactNoCancCheqVenc`, `V_FiltroEspecialAgruProd`, `V_FiltroEspecialAjuste`, `V_FiltroEspecialAjusteNegativo`, `V_FiltroEspecialFactura`, `V_FiltroEspecialFacturaRetiCobr`, `V_FiltroEspecialNotaCreditoProveedor`, `V_FiltroEspecialNotaRemision`, `V_FiltroEspecialNotaRemisionSerial`, `V_FiltroEspecialPresupuesto`, `V_NotaRemision`, `V_NotaRemisionDetalleEditorial`, `V_NotaRemisionDetallePeso`, `V_NroRemisionCompleto`, `V_Presupuesto`, `V_PresupuestoDetalle`

## Nombres de formularios del exe que coinciden con el patrón (descontados)
`M_PlantillaTexto`, `M_ProductoCombo`, `M_ProductoCompuesto`, `M_ProductoDetalle`, `M_Tarea`, `T_ArqueoAD`, `T_Cheque`, `T_FacturaClienteDetalleCompuesto`, `T_FacturaClientePlantillaTexto`, `T_FacturaClienteTipoPago`, `T_FacturaCompraCliente`, `T_Importacion`, `T_Inventario`, `T_LibroBanco`, `T_MultiSeleccion`, `T_MultiSeleccionCliente`, `T_MultiSeleccionSB`, `T_NotaRemision`, `T_NotaRemisionDetalleSerial`, `T_OrdenCompra`, `T_OrdenPago`, `T_PagoCliente2`, `T_Prestamo`, `T_PresupuestoFoto1`, `T_PresupuestoFoto2`, `T_Produccion`, `T_ProductoCosto`, `T_ReciboEquipo`, `T_ResumenCobranza`, `T_ResumenFactura`, `T_Transferencia`, `T_Viaje`, `V_Cocina`, `V_FiltroEspecial`, `V_VehiHist`

## Variantes de nombre (mayúsculas o plural)
`M_CLIENTE`, `M_Tipocliente`, `S_DICCIONARIO`

## Columnas citadas por el exe que no existen en tablas presentes
`M_Producto.CantidadPromo`, `M_Producto.IdProveedor`, `M_Producto.PrecioVenta2`, `M_Producto.PrecioVenta3`, `T_FacturaCliente.Cotizacion`, `T_FacturaCliente.Timbrado`, `T_FacturaProveedorDetalle.IdDeposito`, `T_NotaCreditoCliente.IdArqueo`, `T_NotaCreditoCliente.Timbrado`, `T_Presupuesto.FechaCanc`, `T_Presupuesto.IdArqueo`, `T_Presupuesto.IdCondicionVenta`, `T_Presupuesto.TipoFactura`, `T_Presupuesto.TipoImpresion`, `V_FacturaCliente.IdVendedor`

## Objetos de la base que el exe no nombra
[[PV-TAB-M_Agenda|M_Agenda]], [[PV-TAB-M_Timbrado|M_Timbrado]], [[PV-TAB-M_TipoEnvase|M_TipoEnvase]], [[PV-TAB-T_EgresoIngreso|T_EgresoIngreso]], [[PV-VIS-V_DevolucionClienteDetalle|V_DevolucionClienteDetalle]], [[PV-VIS-V_Egreso|V_Egreso]], [[PV-VIS-V_EgresoFacturaProveedor|V_EgresoFacturaProveedor]], [[PV-VIS-V_EgresoOtroEgreso|V_EgresoOtroEgreso]], [[PV-VIS-V_EgresoPagoProveedorCheque|V_EgresoPagoProveedorCheque]], [[PV-VIS-V_EgresoPagoProveedorEfectivo|V_EgresoPagoProveedorEfectivo]], [[PV-VIS-V_EgresoPagoProveedorNotaCredito|V_EgresoPagoProveedorNotaCredito]], [[PV-VIS-V_FacturaClienteCuotaDiasAtraso|V_FacturaClienteCuotaDiasAtraso]], [[PV-VIS-V_FacturaClienteCuotaIntereses|V_FacturaClienteCuotaIntereses]], [[PV-VIS-V_FacturaClienteIVA|V_FacturaClienteIVA]], [[PV-VIS-V_FacturaClienteProducto|V_FacturaClienteProducto]], [[PV-VIS-V_FacturaNotaCreditoIG|V_FacturaNotaCreditoIG]], [[PV-VIS-V_FacturaNotaCreditoOtroEgreso|V_FacturaNotaCreditoOtroEgreso]], [[PV-VIS-V_Ingreso|V_Ingreso]], [[PV-VIS-V_IngresoDevolucionCliente|V_IngresoDevolucionCliente]], [[PV-VIS-V_IngresoEgreso|V_IngresoEgreso]], [[PV-VIS-V_IngresoFacturaCliente|V_IngresoFacturaCliente]], [[PV-VIS-V_IngresoPagoClienteCheque|V_IngresoPagoClienteCheque]], [[PV-VIS-V_IngresoPagoClienteEfectivo|V_IngresoPagoClienteEfectivo]], [[PV-VIS-V_IngresoPagoClienteNotaCredito|V_IngresoPagoClienteNotaCredito]], [[PV-VIS-V_NotaCreditoClienteIVA|V_NotaCreditoClienteIVA]], [[PV-VIS-V_NotaCreditoClienteProducto|V_NotaCreditoClienteProducto]], [[PV-VIS-V_OtroEgresoIG|V_OtroEgresoIG]], [[PV-VIS-V_PagoClienteFacturaA|V_PagoClienteFacturaA]], [[PV-VIS-V_PagoProveedorFacturaA|V_PagoProveedorFacturaA]], [[PV-VIS-V_TipoEgreso|V_TipoEgreso]], [[PV-VIS-V_UnionFacturaNotaCreditoProducto|V_UnionFacturaNotaCreditoProducto]]
