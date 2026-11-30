---
id: "PV-FUN-INFORMES"
titulo: "Informes y gráficos"
tipo: "modulo"
nivel: 2
modulos: ["informes"]
estado_conocimiento: "MIXTA"
confianza: "media"
resumen: "Menú Informes con 13 grupos y decenas de variantes; 187 .rpt de Crystal Reports ausentes; formularios Info* de filtros y gráficos con MSChart."
fuentes: ["05_ejecutable/menu-principal.md", "05_ejecutable/informes-crystal.md"]
tags: ["puntov/funcional", "modulo/informes"]
actualizado: "2026-11-29"
---

# Informes y gráficos

## Grupos del menú «Informes» (VERIFICADO; detalle en [[menu-principal]])
1. Facturas de compras: por proveedor y fechas, detalladas o en resumen; por producto.
2. Compras: estadísticas. Créditos no cancelados por fecha de vencimiento.
3. Facturas de ventas: **26 variantes estadísticas** (cliente, vendedor, marca, tipo de producto, repartidor, ciudad, unión con notas de crédito, raza y propietario…).
4. Facturas de ventas detalladas · notas de crédito pendientes y canceladas.
5. Estado de cuenta de clientes: pendientes, canceladas, todas, con o sin utilidad, anuladas, por vendedor.
6. Gráficos de ventas · 7. Cheques (clientes, bancos).
8. Listas de precios, stock valorizado, códigos de barra, lista multimoneda, movimiento de stock, stock histórico.
9. Ajustes negativos y positivos · 10. Ingresos (caja, egresos, completo, resumen por fecha) · 11. Egresos por proveedor, grupo y subgrupo.
12. Vendedores, clientes y comisiones · 13. **Central de I.A.** (inseminación artificial: movimiento, estado de cuenta, existencia de semen; [[rubros-no-usados]]).

## Implementación
| Pieza | Detalle | Estado |
|---|---|---|
| Motor | Crystal Reports 8 (`Crystl32.OCX`, rutas `Seagate Software\Crystal Reports\crw32.exe`) | VERIFICADA |
| Archivos | **187 `.rpt`**, que no están en el proyecto | VERIFICADA · [[informes-crystal]] |
| Fuente de datos | Vistas de la base, probablemente vía el DSN ODBC `PUNTOV` | INFERIDA alta |
| Filtros | Formularios `InfoComuFech`, `InfoPartFech`, `InfoPart2Fech`, `InfoPart3Fech`, `InfoNroDesdeHasta`, `InfoBarr`, `InfoStockPrecio` | VERIFICADA |
| Gráficos | `InfoGrafAño`, `InfoPresGraf` con MSChart (`MSChrt20.ocx`) y el módulo `Grafico` | VERIFICADA |
| Protección | «Bloquear y Desbloquear Informes» | VERIFICADA (menú) |

Sin los `.rpt` no se pueden validar los cálculos de los informes. Lo que se sabe de las fórmulas sale de las vistas ([[INDICE_DATOS]]).
