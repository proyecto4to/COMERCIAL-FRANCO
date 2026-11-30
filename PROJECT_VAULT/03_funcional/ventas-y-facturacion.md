---
id: "PV-FUN-VENTAS"
titulo: "Ventas y facturación"
tipo: "modulo"
nivel: 2
modulos: ["ventas"]
estado_conocimiento: "MIXTA"
confianza: "alta"
resumen: "Factura de venta contado/crédito: estados, cálculo del total, anulación vs borrado, impresión, atajos de teclado y reglas observadas en datos y vistas."
fuentes: ["04_datos/vistas/PV-VIS-V_FacturaCliente.md", "05_ejecutable/objetos/PV-OBJ-T_FacturaCliente.md", "herramientas/verificaciones.md"]
tags: ["puntov/funcional", "modulo/ventas"]
actualizado: "2026-11-29"
---

# Ventas y facturación

**Pantalla:** [[PV-OBJ-T_FacturaCliente|T_FacturaCliente]] («Ventas a Clientes»: 42 controles y 98 procedimientos; es el formulario más grande).
**Datos:** [[PV-TAB-T_FacturaCliente|T_FacturaCliente]] (cabecera) → [[PV-TAB-T_FacturaClienteDetalle|T_FacturaClienteDetalle]] (líneas) → [[PV-TAB-M_Producto|M_Producto]], [[PV-TAB-M_Cliente|M_Cliente]].

## Reglas
| Regla | Estado · evidencia |
|---|---|
| **Total** = Σ `Cantidad × PrecioUnitario` de las líneas. Una factura anulada (`TipoEstado='A'`) vale 0 | VERIFICADA · [[PV-VIS-V_FacturaCliente\|V_FacturaCliente]] |
| `TipoFactura`: `C` contado, `R` crédito (`M_CondicionVenta`: «Contado» y «Credito a 30 Dias») | VERIFICADA · catálogo y datos (47.893 C / 6.780 R) |
| `TipoEstado`: `S` cancelada (cobrada), `N` pendiente de cobro, `A` anulada | `N` y `A`: VERIFICADA (`V_FacturaClienteSaldo`, `V_FacturaCliente`) · `S`: INFERIDA alta · [[codigos-y-estados]] |
| Cada línea **congela el `PrecioCompra`** del momento: así se calcula el margen histórico | VERIFICADA · columnas y `V_FacturaClienteIVA105.TotalCosto` |
| Precios con IVA incluido; la base imponible se calcula en las vistas | VERIFICADA · [[fiscal-paraguay]] |
| Venta a crédito con precio con interés (`PrecioUnitarioInteres`) y plan de cuotas | VERIFICADA (procedimiento con nombre) · cálculo: DESCONOCIDO (código nativo; [[UNKNOWNS]] U-011) |
| Anular: `Ctrl + A` («Anular Factura (Previa Busqueda y Seleccion)»). También se puede **borrar**: 3.312 facturas borradas quedan en la auditoría | VERIFICADA · [[usuarios-permisos-auditoria]] |
| `TipoImpresion`: `S` impresa y `N` sin imprimir (34.646). Desde 2020 se imprime casi todo (96–99 %) | VERIFICADA (datos, VQ-07); significado: INFERIDA alta |
| `F9 = Imprimir Nota Interna`: comprobante interno no fiscal | VERIFICADA (texto); relación con `TipoImpresion='N'`: INFERIDA media ([[UNKNOWNS]] U-008) |
| Hasta 20 ítems por factura (`S_Parametro.CantidadItemFact=20`) | VERIFICADA |
| Se registra el arqueo (`IdArqueo`) y la caja (`TipoCaja`) | VERIFICADA |
| No hay números de factura repetidos entre las no anuladas | VERIFICADA · VQ-04 |

## Atajos de teclado (textos del exe)
`F5` nueva factura · `F3` buscar o agregar cliente · `Ctrl+M` editar cliente · `F11` buscar producto o servicio · `F12` cargar por lector de código de barras · `F7` buscar factura por número y fechas · `F8` imprimir y cerrar la venta · `F9` nota interna · `Ctrl+V` vuelto · `Ctrl+A` anular · `Ctrl+F1` copia de seguridad.

## Otras funciones de la pantalla (VERIFICADAS por los textos)
Info. Stock, Info. Ventas, Cobranzas, Vuelto, Info. Cuotas, Préstamos, Agregar Prod., Editar Prod., Facturas x Periodo, **Borrar x Periodo**, Compuesto, ECDC y Tipos de Pagos de factura electrónica ([[fiscal-paraguay]]). También Mascota, Consulta y Avisos, que pertenecen a [[rubros-no-usados]].

## Datos (VQ y perfiles)
- 54.673 facturas: 53.363 S, 1.144 N, 166 A. Fechas válidas del 24/02/2011 al 11/06/2022. Hay 159 con fecha anterior a 2004 y 10 en el año 8400 ([[calidad-de-datos]]).
- **12.615 facturas canceladas sin líneas de detalle**, casi todas de 2011 a 2018 ([[UNKNOWNS]] U-003).
- El «CLIENTE OCASIONAL» tiene 31.783 facturas (58 %).
