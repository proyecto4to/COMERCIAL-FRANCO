---
id: "PV-DAT-CALIDAD"
titulo: "Calidad de datos"
tipo: "analisis-datos"
nivel: 2
estado_conocimiento: "MIXTA"
confianza: "alta"
resumen: "Problemas de calidad medidos con consultas reproducibles (VQ-xx): fechas inválidas, montos y cantidades erróneas, stock no reproducible, facturas sin detalle, duplicados y vistas renombradas."
fuentes: ["herramientas/verificaciones.md", "04_datos/_extraccion/perfil_fechas.md"]
tags: ["puntov/datos", "calidad"]
actualizado: "2026-11-30"
---

# Calidad de datos

Cada hallazgo cita su consulta (`VQ-xx`, en `herramientas/verificaciones.md`) o su archivo de extracción. Todas las consultas (VQ-01 a VQ-21) están en ese archivo y se pueden volver a correr.

| # | Hallazgo | Magnitud | Evidencia | Impacto |
|---|---|---|---|---|
| Q-01 | Fechas imposibles en facturas: años 1899/2000–2002 y 8400 | 159 antes de 2004 · 10 después de jun/2022 (las 10 en el año 8400) | `perfil_fechas.md` | Distorsiona informes por año |
| Q-02 | Compra con la cantidad cargada en el campo de precio (05/08/2017, nº 10001018: 806.127 u. × Gs 809.216) | Gs 652.330 millones | VQ-16 | El total de compras de 2017 es inútil sin corregirla |
| Q-03 | Segunda compra con cantidad = precio (20/12/2017, 18.606) | Gs 346 M | ídem | ídem |
| Q-04 | Costo erróneo «PAPEL CONTAC … X METRO» (Gs 564.578 por metro) | Infla el valor del stock en ~Gs 56 M | VQ-17 | Valor de inventario |
| Q-05 | El stock guardado **no coincide** con el recalculado desde movimientos | 2.593 de 4.010 productos | VQ-03 | No se puede auditar el stock con los datos |
| Q-06 | Stock negativo | 66 productos | VQ-17 | Ventas sin stock cargado |
| Q-07 | **Facturas sin líneas de detalle** | 13.046 (12.615 S, 410 N, 21 A), 2011–2018 sobre todo | VQ-05, VQ-11 | Ventas «vacías»; causa en [[UNKNOWNS]] U-003 |
| Q-08 | Líneas vendidas por debajo del costo | 1.177 líneas · Gs 46,1 M | VQ-06 | Margen; parte se debe a costos erróneos |
| Q-09 | Códigos de barra repetidos · productos sin código | 79 · 927 | VQ-09 | Lectura con escáner ambigua |
| Q-10 | Clientes sin RUC (vacío, «0» o genérico) | 526 de 1.081 | VQ-18 | Fiscal (RG 90) |
| Q-11 | Cuotas que siguen pendientes aunque su factura está cobrada o anulada | 273 cuotas · Gs 70,3 M (por eso el saldo por cuotas, 130,8 M, supera al de facturas, 110,8 M) | VQ-22 | Cartera inflada si se mira por cuotas (U-014 resuelta) |
| Q-12 | 11 vistas cuya definición guardada tiene **otro nombre** (`VIEW1`, otra vista) | 11 | VQ-01 | No se pueden recrear desde el script ([[deuda-tecnica]]) |
| Q-13 | `FechaReg` casi vacía en facturas | 129 de 54.673 | `completitud.md` | Trazabilidad débil |
| Q-14 | Cuotas con fecha en 2002 y cuotas que vencen después del respaldo (hasta abr/2023) | — | VQ-13 | Esperable para las futuras; error para las de 2002 |
| Q-15 | Cobros de servicios (Pagoexpress) registrados como productos con importe negativo | −Gs 25,8 M neto | VQ-08 | Mezcla ventas con corresponsalía |
| Q-16 | Facturas pendientes sin detalle pero con cuotas pendientes | 6 facturas · Gs 13,3 M | VQ-22 | VQ-02 no las suma: la cartera puede estar subestimada en hasta 13,3 M |
| Q-17 | **4 vistas rotas en el propio SQL Server**: SQL Server no puede consultarlas. [[PV-VIS-V_EgresoOtroEgreso|V_EgresoOtroEgreso]] y [[PV-VIS-V_Egreso|V_Egreso]] fallan por la columna inválida `Descripcion`; [[PV-VIS-V_Ingreso|V_Ingreso]] y [[PV-VIS-V_IngresoEgreso|V_IngresoEgreso]], por un `UNION` con distinta cantidad de columnas | 4 vistas | `SELECT TOP (0)` sobre cada vista, durante la migración (2026-11-29) | Los informes de ingresos y egresos que las usen no funcionan en el PuntoV actual. Excluidas de la migración con evidencia ([[migracion-resultados]]) |
| Q-18 | `V_FacturaClienteSaldo` calcula saldos dudosos: **descuenta los recibos anulados** y da **saldo nulo** a las ventas pendientes sin líneas que tienen cobros | 6 ventas · Gs 510.000 de diferencia | Control de negocio de la migración | El sistema nuevo no descuenta recibos anulados y muestra el saldo a favor. Decisión D-08 |
| Q-19 | **Tres series de numeración de facturas**: números ≤ 0 (decreciente hasta −33.526), 10.0xx.xxx (hasta 10.018.504) y una serie normal (1–334.862) | 33.329 · 16.750 · 20.594 | Conteos por año y por serie (`sondear_numeracion.ts`) | No se repiten dentro de la caja `001`. El significado no está documentado (¿comprobante interno?). Decisión D-03 |
| Q-20 | Ajustes de stock con 10.000 unidades o más en una línea; incluye el patrón cantidad ≈ precio | 27 líneas | Regla `b.cantidad_atipica` | Distorsiona el stock reconstruido. Decisión D-05 |
| Q-21 | El 0 se usa como «sin valor» en claves: repartidor en todas las ventas, cuota en 7.145 cobros, marca (68), rubro (7), tipo de envase (3.998) y administrador en 164.461 líneas | — | Conteos de nulos y ceros por columna | El modelo nuevo usa NULL y registra lo necesario para revertirlo ([[migracion-resultados]]) |

## Lo que está bien (VERIFICADO)
- No hay números de factura repetidos entre las no anuladas (VQ-04).
- Desde 2020, el 99,9–100 % de las facturas tiene arqueo y el 96–99 % está impreso (VQ-07).
- Los catálogos (impuestos, condiciones, tipos) son coherentes con las vistas.

## Recomendación para una migración (PROPUESTA)
Antes de migrar a otro sistema: excluir o corregir Q-01 a Q-04, tomar el stock actual tal cual (Q-05) con un recuento físico, normalizar los RUC (Q-10) y tratar Pagoexpress como movimiento de caja, no como venta (Q-15).
