---
id: "PV-FUN-STOCK"
titulo: "Productos, precios y stock"
tipo: "modulo"
nivel: 2
modulos: ["stock"]
estado_conocimiento: "MIXTA"
confianza: "alta"
resumen: "Maestro de 4.010 productos con precios de compra/venta/mínimo; stock guardado en M_Producto que no se reconstruye desde movimientos (1.417 de 4.010 coinciden); ajustes, códigos de barra y utilidades de precios."
fuentes: ["04_datos/tablas/PV-TAB-M_Producto.md", "herramientas/verificaciones.md"]
tags: ["puntov/funcional", "modulo/stock"]
actualizado: "2026-11-29"
---

# Productos, precios y stock

**Datos:** [[PV-TAB-M_Producto|M_Producto]] (CodigoBarra, PrecioCompra, PrecioVenta, PrecioVentaMinimo, **CantidadActual**, IdImpuesto, IdMarca, IdTipoProducto, CantidadMinima, ComisionVendedor, TipoEstado) · [[PV-TAB-M_Marca|M_Marca]] (130) · [[PV-TAB-M_TipoProducto|M_TipoProducto]] (18 rubros) · ajustes [[PV-TAB-T_AjustePositivo|T_AjustePositivo]] / [[PV-TAB-T_AjusteNegativo|T_AjusteNegativo]] con detalle.

## Reglas
| Regla | Estado · evidencia |
|---|---|
| El stock vive en `M_Producto.CantidadActual` y lo actualiza el exe con cada movimiento | INFERIDA alta |
| **No se puede reconstruir** con las tablas disponibles: solo **1.417 de 4.010** productos coinciden con compras − ventas + ajustes | VERIFICADA · VQ-03 |
| 66 productos con stock negativo (el peor: «FOTOCOPIA X 1» −2.496) | VERIFICADA · VQ-17 |
| Precio mínimo = `ROUND(PrecioVenta + PrecioVenta × x, 0)` en la utilidad de aumento o baja de precios | VERIFICADA (SQL en el exe) |
| Bloqueo del stock (`CantidadActual`) con clave atada al número de serie del equipo | VERIFICADA (texto) · INFERIDA (mecanismo) |
| 79 códigos de barra repetidos y 927 productos sin código | VERIFICADA · VQ-09 |
| `TipoEstado`: `A` activo 4.009 · `I` inactivo 1 | VERIFICADA |
| El catálogo crece rápido: 380 altas en 2019, 670 en 2020, 1.100 en 2021 y 865 en el primer semestre de 2022 | VERIFICADA · VQ-10 |

## Ajustes
- 5.193 ajustes negativos (8.097 líneas) y 1.986 positivos (2.814 líneas). Los motivos están en `M_TipoAjusteNegativo` (4) y `M_TipoAjustePositivo` (3).
- Se usan mucho. **INFERIDA media:** sirven para corregir stock, por consumo, roturas o recuentos.

## Utilidades del exe (menú y formularios)
Aumentar y Disminuir Precios ([[PV-OBJ-AumeDismPrecios|AumeDismPrecios]]) · Act. Excel Balanza a Productos · Modificar costo por número de factura y fechas · Generar código de barras ([[PV-OBJ-frmGenerarCodigoBarra|frmGenerarCodigoBarra]]) · Producto compuesto y combo · Inventario · Transferencia · Producción. Estas últimas tienen tablas ausentes en la base de 2022 ([[brecha-exe-vs-base]]).

## Valor del stock (VERIFICADO, con salvedad)
Σ `CantidadActual × PrecioCompra` para stock > 0 = **Gs 412,5 M**. Está inflado por al menos Gs 56 M por un costo erróneo («PAPEL CONTAC… X METRO» a Gs 564.578) ([[calidad-de-datos]]).
