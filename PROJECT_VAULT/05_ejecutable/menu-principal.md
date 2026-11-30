---
id: "PV-EXE-MENU"
titulo: "Menú principal reconstruido"
tipo: "interfaz"
nivel: 2
modulos: ["informes", "administracion"]
estado_conocimiento: "VERIFICADA"
confianza: "media"
resumen: "Menú del MDI MenuPrin reconstruido desde el binario: 124 entradas (informes, utilidades, soporte técnico, ventanas, accesos directos)."
fuentes: ["05_ejecutable/_extraccion/exe_estructura.md"]
tags: ["puntov/exe", "interfaz"]
generado_por: "herramientas/generar_notas.md"
actualizado: "2026-11-29"
---

# Menú principal (`MenuPrin`, formulario MDI)

Título de la ventana: «Sistema de Gestión de PuntoV - Desarrollado por TURING INFORMATICA» (el teléfono se omite).
Se reconstruyó leyendo, en orden, los textos del formulario en el binario: nombre del control de menú → título.
**Confianza media:** el orden y los textos son exactos, pero la jerarquía (qué es submenú de qué) se infiere.
Los menús de «Soporte Técnico» incluyen operaciones destructivas; ver [[administracion-y-utilidades]] y [[registro-de-riesgos]].


### Informes

- 1- Facturas de Compras · `Inf_M`
- 1- Proveedor, Fechas (Detalladas) · `Inf_MCs`
- 2- Proveedor, Fechas (Resumén) · `Inf_MCs`
- 3- Producto, Fechas · `Inf_MCs`
- 2- Facturas de Compras (Estadisticas) · `Inf_M`
- 1- Credito No Canc. por Fecha Venc. (Ord. Fec.Ven.) · `Inf_C`
- 2- Credito No Canc. por Fecha Venc. (Ord. Nro.Fac) · `Inf_C`
- 3- Facturas de Ventas (Estadisticas) · `Inf_M`
- 1 - Cliente, Vendedor, Marca (Detalladas) · `Inf_MVs`
- 2 - Cliente, TipoProducto, Marca (Detalladas) · `Inf_MVs`
- 3 - Cliente, Tipo Cliente, Marca (Resumen) · `Inf_MVs`
- 4 - Cliente, Vendedor, Marca (Resumen) · `Inf_MVs`
- 5 - Cliente, Tipo de Producto, Marca (Resumen) · `Inf_MVs`
- 6 - Repartidor, Producto y por Fechas (Agrupados) · `Inf_MVs`
- 7 - Cliente, Vendedor (Union Fact/NtCr) - 1 · `Inf_MVs`
- 8 - Vendedor Ord. p/Cliente sin Util. - 8 · `Inf_MVs`
- 9 - Tipo de Cliente (Solo Totales) - 13 · `Inf_MVs`
- 10-Marcas, Resumen Completo - 18 · `Inf_MVs`
- 11- Cliente, Vendedor, Marca (Resumen) · `Inf_MVs`
- 12- Cliente - Varios (Resumen) · `Inf_MVs`
- 13- Nota de Credito Cliente - Varios (Resumen) · `Inf_MVs`
- 14- Cliente, Tipo Cliente - Agrup. Acuerdos - (Detallados) · `Inf_MVs`
- 15- Producto, Marcas, Tipo de Producto (Detalladas) · `Inf_MVs`
- 16- Producto, Marcas, Tipo de Producto (Resumen) · `Inf_MVs`
- 17- Propietario y  Raza Agrupados por Raza · `Inf_MVs`
- 18- Propietario y  Raza Agrupados por Propietario · `Inf_MVs`
- 19- Completo - Fact., Nt.Cred., Egresos · `Inf_MVs`
- 20- Proveedor, Cliente, Vendedor (Detalladas) · `Inf_MVs`
- 21- Proveedor, Marca, Tipo Producto (Detalladas) · `Inf_MVs`
- 22- Proveedor, Marca, Tipo Producto (Resumén) · `Inf_MVs`
- 23- Cliente, Producto, Proveedor (Resumén) · `Inf_MVs`
- 24- Cliente, Productor (-) · `Inf_MVs`
- 25- Ciudad, Totales por Productos · `Inf_MVs`
- 26- Cliente, Producto = Todas Ventas - Todas NtCredito · `Inf_MVs`
- 4- Facturas de Ventas (Detalladas) · `Inf_M`
- 1- Cliente (Pendientes) · `Inf_NCD`
- 2- Cliente (Canceladas) · `Inf_NCD`
- 5- Facturas de Ventas (Est. Cuenta) · `Inf_M`
- 1- Cliente (Pendientes) con Util. · `Inf_F`
- 2- Cliente (Canceladas) con Util. · `Inf_F`
- 3- Cliente (Todas, sin Anuladas) con Util. · `Inf_F`
- 4- Cliente (Pendientes) sin Util. · `Inf_F`
- 5- Cliente (Canceladas) sin Util. · `Inf_F`
- 6- Cliente (Todas, sin Anuladas) sin Util. · `Inf_F`
- 7- Cliente (Anuladas) · `Inf_F`
- 8- Vendedor · `Inf_F`
- 6- Ventas Graficos · `Inf_M`
- 7- Cheques · `Inf_M`
- 1- Clientes · `Inf_CP`
- 2- Bancos · `Inf_CP`
- 8- List. Precios, Stock, Valorizados · `Inf_M`
- 1- Marca, Tipo de Producto (Pr. Venta) · `Inf_S`
- 2- Marca, Tipo de Producto (Pr. Compra y Venta ) · `Inf_S`
- 3- Stock Valorizado por Marca, Tipo Producto · `Inf_S`
- 4- Marca, Tipo de Producto(Resumen) · `Inf_S`
- 5- Stock Precio · `Inf_S`
- 6- Codigo de Barra · `Inf_S`
- 7- List. Precios Multimoneda · `Inf_S`
- 8- Movimiento de Stock - Completo · `Inf_S`
- 9- Movimiento de Stock - Solo con Mov. · `Inf_S`
- 10- Stock Historico · `Inf_S`
- 9- Ajustes · `Inf_M`
- 1- Negativos - Tipo, Fecha · `Inf_a`
- 2- Pocitivos - Tipo, Fecha · `Inf_a`
- 10- Ingresos · `Inf_M`
- Ingresos - Caja · `Inf_M`
- Egresos · `Inf_M`
- Ingresos - Egresos (Completo) · `Inf_M`
- Ingresos - Egresos (Resumen por Fecha) · `Inf_M`
- 11- Egresos · `Inf_M`
- Por Prov., Grupo y Sub Grupo - Fechas · `Inf_M`
- 12- Vendedores - Clientes · `Inf_M`
- Vendedores - Clientes · `Inf_M`
- Comision de Vendedores · `Inf_M`
- 13- Central de I.A. · `Inf_M`
- Mov. de STOCK · `Inf_M`
- Estado de Cuenta · `Inf_M`
- Existencia de Semen · `Inf_M`

### Utilidades

- Aumentar y Disminuir Precios · `adpr`
- Act. Excel Balanza a Productos · `ActExcelBalanza`
- Modificar Pr.Costo c/Nro.Fact. por Fechas · `MPrCostoFecha`
- Establecer Cotizaciones del Día · `estcot`
- Configurar Impresora · `CongPagi`
- Calculadora · `Cal`
- Copia de Seguridad de la BD · `CoP`
- Clave de Seguridad · `ClaSeg`
- Usuarios del Sistema · `MantUsu`
- Permisos del Sistema · `Per`
- Diccionario del Sistema · `dic`
- Registros Borrados · `RegBorr`
- Bloquear y Desbloquear Informes · `set22`

#### Soporte Técnico (submenú de Utilidades; ítems de un mismo arreglo de controles)

- Soporte Tecnico · `SopTec`
- Formularios · `SopTec`
- Reportes · `SopTec`
- Parametros · `SopTec`
- Vaciar Tablas Maestras · `SopTec`
- Vaciar Tablas de Transaccion · `SopTec`
- Bloquear o Desbloquear Stock · `SopTec`
- Activar Sistema · `SopTec`
- Modificar IVA de Vista · `SopTec`
- Modulo Auxiliar 1 · `SopTec`
- Eliminar Facturas de Venta Hasta la Fecha · `SopTec`
- Pasar SentSQL a  Minusculas · `SopTec`
- Insertar TotalGral en la Cabe. Factura Cliente · `InseTotalGral`
- Modificar Nro de Facturas 001-005 · `ModificarFacturas`
- Crear y Eliminar V_ProductoPrVentPrComp · `V_ProductoPrVentPrComp`
- Actualizar-Importar RUC de DNIT · `ImportarRUC`
- Cambiar de Usuario · `CambUsu`
- Acerca de · `AceDe`

### Ventanas

- Mosaicos Horizontal · `Hor`
- Ver · `Hor`
- Mosaicos Vertical · `Hor`
- Cascada · `Cas`
- Cambiar Fondo · `CamFon`
- Fondo Predeterminado · `FonPre`

### Accesos Directos (barra de herramientas)

- Facturación · `Factura`
- Compras/Gast · `ComprasGast`
- Pres/Coma/Pedi · `PresComaPedi`
