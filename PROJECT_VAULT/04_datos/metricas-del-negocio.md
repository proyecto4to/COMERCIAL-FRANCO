---
id: "PV-DAT-METRICAS"
titulo: "Métricas del negocio"
tipo: "analisis-datos"
nivel: 2
estado_conocimiento: "MIXTA"
confianza: "alta"
resumen: "Ventas, margen, rubros, compras, cuentas por cobrar, egresos y operación 2011–jun/2022 en guaraníes nominales, con sus salvedades."
fuentes: ["herramientas/verificaciones.md"]
tags: ["puntov/datos", "negocio", "metricas"]
actualizado: "2026-11-29"
---

# Métricas del negocio (respaldo al 11/06/2022)

**Salvedades:** guaraníes **nominales**, sin ajustar por inflación. Excluye facturas anuladas. «Facturas» cuenta solo las que tienen líneas (por eso es menor que el total de cabeceras). Las ventas incluyen las líneas de Pagoexpress. El margen sale del `PrecioCompra` congelado en cada línea.

## Ventas por año (VERIFICADO · VQ-14)
| Año | Facturas con detalle | Ventas (Gs) | Margen bruto (Gs) | Margen % |
|---|---|---|---|---|
| 2011 (desde feb) | 5.382 | 116.025.339 | 43.004.188 | 37,1 % |
| 2012 | 2.294 | 113.881.296 | 49.407.355 | 43,4 % |
| 2013 | 2.407 | 139.946.677 | 62.477.701 | 44,6 % |
| 2014 | 2.348 | 125.446.540 | 52.942.746 | 42,2 % |
| 2015 | 2.447 | 168.906.359 | 63.618.188 | 37,7 % |
| 2016 | 2.705 | 282.783.743 | 82.045.011 | 29,0 % |
| 2017 | 3.603 | 417.155.261 | 121.133.861 | 29,0 % |
| 2018 | 4.179 | 514.121.619 | 157.747.056 | 30,7 % |
| 2019 | 4.327 | 404.597.557 | 130.686.789 | 32,3 % |
| 2020 | 4.813 | 563.297.647 | 181.986.578 | 32,3 % |
| 2021 | 4.837 | **568.667.460** | 195.006.092 | **34,3 %** |
| 2022 (hasta 11/06) | 2.032 | 261.260.510 | 86.470.347 | 33,1 % |

Lectura: crecimiento fuerte entre 2016 y 2018, caída en 2019 y recuperación en 2020–2021. El margen baja cuando suben los electrodomésticos (2016–2018). INFERIDA media.

## Ventas acumuladas por rubro (VERIFICADO · VQ-15)
Farmacia 1.457,5 M (1.487 productos) · Electrodomésticos 1.191,4 M (274) · Ferretería 420,8 M (888) · Electrónica 176,0 M · Electricidad 120,0 M · Plomería 80,0 M · Perfumería 75,0 M · Bazar 63,9 M · Librería 48,7 M · Varios 40,4 M · Mueblería 12,0 M · Carga celular 8,1 M · Alquiler 6,4 M · Veterinaria 4,5 M · Juguetería 3,7 M · sin rubro −25,8 M (Pagoexpress).
Productos con más facturación: aire acondicionado Tokyo 12.000 BTU (Gs 102,6 M), heladeras y congeladores Tokyo, aire de 36.000 BTU, TV LED; en farmacia, TOT'HÉMA y alprazolam.

## Compras por año (VERIFICADO · VQ-16)
2011: 72,9 M · 2012: 67,3 M · 2013: 88,6 M · 2014: 81,3 M · 2015: 127,9 M · 2016: 230,5 M · **2017: ≈278,5 M sin los dos errores** (con ellos, 652.955 M; [[calidad-de-datos]] Q-02/Q-03) · 2018: 368,5 M · 2019: 321,8 M · 2020: 394,3 M · 2021: 435,5 M · 2022 (semestre): 136,6 M.

## Cartera, caja y operación (VERIFICADO · VQ-02, VQ-17, VQ-19, VQ-21, VQ-22)
| Indicador | Valor |
|---|---|
| Cuentas por cobrar | **Gs 110,8 M** en 731 facturas (49,9 M del último año; 36,1 M anteriores a 2019), más hasta Gs 13,3 M de 6 facturas pendientes sin detalle (VQ-22) |
| Stock valorizado a costo | Gs 412,5 M (inflado ≥ 56 M por Q-04) |
| Arqueos | 1.635 (oct/2019–jun/2022), apertura promedio Gs 3,6 M |
| Egresos registrados por año | 2018: 7,3 M · 2019: 92,3 M · 2020: 57,9 M · 2021: 34,7 M · 2022 (sem.): 12,7 M |
| Facturas por día de la semana | Dom 3.848 · Lun 9.318 · Mar 9.073 · Mié 8.673 · Jue 8.611 · Vie 8.340 · Sáb 6.644 |
| Clientes | 1.081 (526 sin RUC); el «cliente ocasional» tiene el 58 % de las facturas |

Los egresos del sistema **no son todos los gastos**: solo los que se pagan desde la caja y se registran. INFERIDA alta.
