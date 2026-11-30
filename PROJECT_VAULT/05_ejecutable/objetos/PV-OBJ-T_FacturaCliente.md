---
id: "PV-OBJ-T_FacturaCliente"
titulo: "Formulario T_FacturaCliente"
tipo: "objeto-vb6"
nivel: 3
modulos: ["ventas"]
estado_conocimiento: "MIXTA"
estado_estructura: "VERIFICADA"
estado_proposito: "INFERIDA"
confianza: "alta"
resumen: "Formulario. Pantalla de la transacción/maestro `T_FacturaCliente`: Cabecera de la factura de venta: número, fecha, cliente, condición (contado/crédito), estado, arqueo, timbrado e impresión.. Título: «Ventas a Clientes»."
fuentes: ["05_ejecutable/_extraccion/exe_estructura.md"]
tags: ["puntov/exe/objeto", "modulo/ventas"]
generado_por: "herramientas/generar_notas.md"
actualizado: "2026-11-29"
---

# Formulario `T_FacturaCliente`

| Dato | Valor |
|---|---|
| Propósito | Pantalla de la transacción/maestro `T_FacturaCliente`: Cabecera de la factura de venta: número, fecha, cliente, condición (contado/crédito), estado, arqueo, timbrado e impresión. (**INFERIDA** por nombre y textos) |
| Módulos | [[ventas-y-facturacion\|Ventas y facturación]] |
| Bandera de tipo VB6 | `0x18083` |
| Controles | 42 |
| Procedimientos declarados | 98 (con nombre recuperado: 14) |
| Tabla homónima | [[PV-TAB-T_FacturaCliente\|T_FacturaCliente]] |

## Procedimientos con nombre
`cmdC_Click`, `DesplegarCompleto`, `ActualizarTotales`, `PrecioUnitarioInteres`, `VerificarTipoImpresion`, `PagoClienteFactura`, `VerificarNroFactura`, `FacturaImpresa`, `SP_T_FacturaCliente_Insert`, `GenerarFacturaElectronica`, `AnularFacturaElectronica`, `EnviarSifen`, `CalcularTotales`, `GenerarInutilizacionSifen`

## Controles (agrupados por nombre base)
`Label`×2, `Foto`, `lblName`, `Frame`, `cmdC`, `menu`, `SALIR`, `TextoJson`, `PagoCombinado`, `FE_ImpoNroFact`, `BloqDesblTipoImpr`, `FeCu`, `cmdCancel`, `UbicacionGPS`, `m`, `AnularDesAnularSinTocarStock`, `FrameProductoRapida`, `ClienteFiel`, `Vuelto`, `CambiarCliente`, `CambiarClienteB`, `InfoVentas`, `FE_InutFact`, `Form`, `TbarCabecera`, `TbarDetalle`, `TbarProdRapi`, `GridProdRapi`, `Mascota`, `Picture`, `Compuesto`, `ImagenQR`, `Prestamo`, `GridCabecera`, `CBCodigoBarra`, `CBCantidad`, `Toolbar`, `SeleProd`, `GridDetalle`, `Text`, `cmdProd`

## Textos de interfaz recuperados (captions, etiquetas, nombres)
Ventas a Clientes · Form1 · CommonDialog1 · FrameProductoRapida · Text1 · cmdCancel · Nínguno -  Cerrar · SeleProd · Seleccionar · GridProdRapi · TbarProdRapi · Label · Descripción: · Label1 · Codigo: · Mascota · Mascotas · Info.Stock · InfoVentas · Info.Ventas · Cobranzas · Vuelto · Info. Cuotas · Ayuda F# · Compuesto · Consulta · Avisos · Picture1 · Tipos de Pagos Fact. Electronica · CommonDialog · Agregar Prod. · Facturas x Periodo · Borrar x Periodo · Prestamo · Prestamos · CBCodigoBarra · CBCantidad · Editar Prod. · Frame · cmdProd · Consumo · Foto · Depo/Prod · Borrar Fila · UbicacionGPS · Copiar Factura y GPS para Delivery · Generar Facturas · Pres/NtPed. · SaPE · Arqueo de Caja · Guardar ubicacion GPS del Cliente · Deposito/Producto · Descuento · Prod. x Suscrip.- Ctrl+S · Inactivar Factura (Merc/Recup) · Cambiar Tipo de Factura · EnPE · Anular Factura · Cambiar Nro.Fac. · Egr. · Presupuesto - F9 · Hoja de Ruta · Resumen de Facturas Entregadas · Generar Hoja de Ruta · Receta · Prod. de Ajustes  Neg. · Fitros-Ventas · Est.Cta. Cliente · Arq.Pag. · Ing.Egr. · Prod.Nt.Rem. · GenerarAbrir Cuotas · CALCULADORA · Editar Cliente · Codi.Barra F12 · Vendedor - Ctrl+D · Pr.Total · Factura - F8 · CambiarClienteB · Cambiar Cliente F3

## Evidencia
- `05_ejecutable/_extraccion/exe_estructura.md` → objeto índice 105, formulario GUI 95.
- Extraído por análisis estático con `herramientas/extraer_exe.md`; el exe no se ejecutó para obtener esto.
