---
id: "PV-FUN-CAJA"
titulo: "Caja: arqueo, ingresos y egresos"
tipo: "modulo"
nivel: 2
modulos: ["caja"]
estado_conocimiento: "MIXTA"
confianza: "alta"
resumen: "Turnos de caja (T_Arqueo) desde el 25/10/2019; composición del arqueo (contado − egresos); egresos por tipo; Pagoexpress y cargas como productos; relación con la planilla 2026 y el prototipo."
fuentes: ["04_datos/vistas/PV-VIS-V_ArqueoIE.md", "04_datos/tablas/PV-TAB-T_Arqueo.md", "06_artefactos/prototipo-caja-html.md"]
tags: ["puntov/funcional", "modulo/caja"]
actualizado: "2026-11-29"
---

# Caja: arqueo, ingresos y egresos

**Datos:** [[PV-TAB-T_Arqueo|T_Arqueo]] (NroArqueo, FechaHoraApertura/Cierre, IdUsuarioArqueo, MontoApertura, TipoEstado) · [[PV-TAB-T_OtroEgreso|T_OtroEgreso]] (TotalE/Total5/Total10, tipo y beneficiario) · [[PV-TAB-M_TipoEgreso|M_TipoEgreso]] (30) → [[PV-TAB-M_TipoGrupoEgreso|M_TipoGrupoEgreso]] (hogar, comercial, particular, depósito en efectivo).
**Pantallas:** [[PV-OBJ-T_Arqueo|T_Arqueo]], [[PV-OBJ-T_ArqueoAD|T_ArqueoAD]], [[PV-OBJ-T_OtroEgreso|T_OtroEgreso]].
**Vistas:** [[PV-VIS-V_Arqueo|V_Arqueo]] (arqueo con el nombre del cajero), [[PV-VIS-V_ArqueoIE|V_ArqueoIE]] (composición), [[PV-VIS-V_OtroEgreso|V_OtroEgreso]] (egresos con IVA) y, para informes, `V_Ingreso*`, `V_Egreso*` y `V_IngresoEgreso`.

## Reglas
| Regla | Estado · evidencia |
|---|---|
| El arqueo suma las **facturas de contado** del turno (las de crédito entran con total 0) y **resta los otros egresos** (signo −1) | VERIFICADA · [[PV-VIS-V_ArqueoIE\|V_ArqueoIE]] |
| Cada factura y cada egreso guardan `IdArqueo` | VERIFICADA |
| Un usuario no debería tener más de un arqueo activo: «Usuario con mas de 1 Arqueo Activo, Verificar en el Modulo ARQUEO de CAJA…» | VERIFICADA (mensaje) |
| `T_Arqueo.TipoEstado`: `C` cerrado (1.632) · `A` abierto o activo (3) | VERIFICADA (datos) · significado: INFERIDA media |
| Hay un flujo general de ingresos y egresos para informes (`V_Ingreso*`, `V_Egreso*`, `V_IngresoEgreso`) | VERIFICADA · el exe no las nombra: las usan los `.rpt` (INFERIDA) |
| Los cobros de recibos (`T_PagoCliente`) **no aparecen** en `V_ArqueoIE` | VERIFICADA (definición) · cómo entra la cobranza al arqueo es DESCONOCIDO ([[UNKNOWNS]] U-016) |

## Historia y uso (VERIFICADA)
- Las tablas y vistas del arqueo se crearon el **25/10/2019** y el primer arqueo es del 25/10/2019 a las 10:42.
- Desde 2020 prácticamente todas las facturas tienen arqueo: 99,9 % en 2020 y 100 % en 2021–2022 (VQ-07).
- 1.635 arqueos entre el 25/10/2019 y el 11/06/2022. Las dos cajeras hicieron el 96 % (1.577); el resto, el dueño y el soporte. Monto de apertura promedio: Gs 3,6 M.

## Egresos de caja
Los tipos con más peso entre 2019 y 2022: préstamos (2019: Gs 28 M), sueldos, gastos varios, **carga de saldo** y **mini carga** (2020–2022), publicidad, internet, telefonía y ANDE. VERIFICADA · VQ-19 ([[metricas-del-negocio]]).

## Servicios de terceros como «productos» (VERIFICADA · VQ-08)
- «INGRESO PAGO EXPRESS» (+Gs 151,1 M) y «EGRESO PAGO EXPRESS» (−Gs 176,9 M) se cargan como líneas de factura. El neto es **−Gs 25,8 M**.
- Las recargas «MINI CARGA TIGO» y «MAXI CARGA PERSONAL» se venden como productos.
- **INFERIDA alta:** el sistema no tiene un módulo de corresponsalía. Los cobros y pagos de servicios se fuerzan dentro de la factura, y por eso Pagoexpress no cuadra.

## Relación con la caja de 2026 (DECLARADA, memoria del proyecto)
En noviembre de 2026 el comercio lleva la caja en una **planilla Excel** por turno (una cajera de mañana y otra de tarde, con plataformas Pagoexpress, Caja Web, Wepa y Maxi/Mini carga). El [[prototipo-caja-html]] modela esa planilla. Si se sigue usando el arqueo de PuntoV en paralelo es DESCONOCIDO ([[UNKNOWNS]] U-013).
