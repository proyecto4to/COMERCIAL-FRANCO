---
id: "PV-FUN-COMPRAS"
titulo: "Compras, proveedores y pagos"
tipo: "modulo"
nivel: 2
modulos: ["compras"]
estado_conocimiento: "MIXTA"
confianza: "alta"
resumen: "Facturas de compra (contado/crédito) que alimentan stock y costo; 70 proveedores; pagos a proveedores casi no se registran; error de carga de 2017 que distorsiona totales."
fuentes: ["04_datos/tablas/PV-TAB-T_FacturaProveedor.md", "04_datos/_extraccion/perfil_codigos.md"]
tags: ["puntov/funcional", "modulo/compras"]
actualizado: "2026-11-29"
---

# Compras, proveedores y pagos

**Datos:** [[PV-TAB-T_FacturaProveedor|T_FacturaProveedor]] → [[PV-TAB-T_FacturaProveedorDetalle|T_FacturaProveedorDetalle]] (Cantidad, PrecioUnitario) · [[PV-TAB-M_Proveedor|M_Proveedor]] (70) · [[PV-TAB-T_PagoProveedor|T_PagoProveedor]] (36) · `T_PagoProveedorFactura` (66) · `T_PagoProveedorCheque` (32) · `T_NotaCreditoProveedor` (2).
**Pantallas:** [[PV-OBJ-T_FacturaProveedor|T_FacturaProveedor]] (atajos `F3` proveedor, `F5` nueva compra, `F11` producto, `F8` imprimir, `F4` anular), [[PV-OBJ-T_PagoProveedor|T_PagoProveedor]], [[PV-OBJ-T_NotaCreditoProveedor|T_NotaCreditoProveedor]].

## Reglas y datos
| Hecho | Estado · evidencia |
|---|---|
| 3.564 facturas de compra: `R` crédito 2.662, `C` contado 902. Estado `S` 2.547 y `N` 1.017 | VERIFICADA · `perfil_codigos.md` |
| La compra actualiza el costo (`Precio de Costo Nuevo`, «Modificar Pr.Costo c/Nro.Fact. por Fechas») y el stock | VERIFICADA (textos); el algoritmo de costo (¿último o promedio?) es DESCONOCIDO |
| Los pagos a proveedores **casi no se registran** en el sistema: 36 pagos contra 2.662 compras a crédito | VERIFICADA (conteos) · INFERIDA: se pagan fuera del sistema |
| Compras por año: de Gs 72,9 M (2011) a Gs 435,5 M (2021) | VERIFICADA · [[metricas-del-negocio]] |
| **Error de carga:** compra del 05/08/2017 (nº 10001018) con `Cantidad = 806.127` de un televisor a Gs 809.216. Suma Gs 652.330 millones y deforma el total de 2017. Otra del 20/12/2017 tiene cantidad 18.606 = precio | VERIFICADA · [[calidad-de-datos]] |
| Órdenes de compra, órdenes de pago, importación y factura de compra a cliente existen en el exe, pero sus tablas no están en la base de 2022 | VERIFICADA · [[brecha-exe-vs-base]] |

## Proveedores con mayor volumen (empresas; sin el valor erróneo de 2017)
KUERA'RA S.A. (1.097 compras), IMPORTADORA D & D (378), BIOFARMA (404), ALAS S.A. (121), CHACOMER (68), LASCA (122), GUAYAKI (59), SUPERSPUMA (28), DISTRIBUIDORA HYV (254). Coincide con los rubros de farmacia, electrodomésticos y colchones. VERIFICADA (consulta de proveedores por volumen de la sesión; base: VQ-16).
