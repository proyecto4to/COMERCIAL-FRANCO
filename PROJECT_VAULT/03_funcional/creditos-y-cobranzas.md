---
id: "PV-FUN-COBRANZAS"
titulo: "Créditos, cuotas y cobranzas"
tipo: "modulo"
nivel: 2
modulos: ["cobranzas"]
estado_conocimiento: "MIXTA"
confianza: "alta"
resumen: "Cuotas de ventas a crédito, intereses moratorio (3 %) y punitorio (0,2 % diario), recibos imputados a facturas, saldos por cobrar verificados (Gs 110,8 M)."
fuentes: ["04_datos/vistas/PV-VIS-V_FacturaClienteCuotaIntereses.md", "04_datos/vistas/PV-VIS-V_FacturaClienteSaldo.md", "herramientas/verificaciones.md"]
tags: ["puntov/funcional", "modulo/cobranzas"]
actualizado: "2026-11-29"
---

# Créditos, cuotas y cobranzas

## Modelo
`T_FacturaCliente` (R) → [[PV-TAB-T_FacturaClienteCuota|T_FacturaClienteCuota]] (NroCuota, Fecha de vencimiento, MontoCuota, SaldoCuota, PagoParcial, TipoEstado)
[[PV-TAB-T_PagoCliente|T_PagoCliente]] (recibo) → [[PV-TAB-T_PagoClienteFactura|T_PagoClienteFactura]] (importe imputado a cada factura) · medios: efectivo, cheque (`T_PagoClienteCheque`, sin filas) y nota de crédito (`T_PagoClienteNotaCredito`, sin filas).
Pantallas: [[PV-OBJ-T_PagoCliente|T_PagoCliente]], [[PV-OBJ-T_PagoCliente2|T_PagoCliente2]], [[PV-OBJ-T_FacturaClienteCuota|T_FacturaClienteCuota]], [[PV-OBJ-T_ResumenCobranza|T_ResumenCobranza]].

## Reglas verificadas en las vistas
| Regla | Fórmula | Evidencia |
|---|---|---|
| Días de atraso | `DATEDIFF(day, Fecha, GETDATE())` para cuotas `TipoEstado='N'` con atraso > 0 | [[PV-VIS-V_FacturaClienteCuotaDiasAtraso\|V_FacturaClienteCuotaDiasAtraso]] |
| Interés moratorio | `MontoCuota × 0,03` (**3 % fijo** por cuota vencida) | [[PV-VIS-V_FacturaClienteCuotaIntereses\|V_FacturaClienteCuotaIntereses]] |
| Interés punitorio | `MontoCuota × 0,002 × DiasAtraso` (**0,2 % por día**) | ídem |
| Saldo de una factura | `TotalGral − Σ T_PagoClienteFactura.Importe`, solo para facturas `N` | [[PV-VIS-V_FacturaClienteSaldo\|V_FacturaClienteSaldo]] |
| Facturas para cobrar | `TipoEstado` distinto de `S` y de `A` | [[PV-VIS-V_FacturaClientePago\|V_FacturaClientePago]] |

Los intereses salen de vistas que calculan contra `GETDATE()`. **No se guardan**: cambian cada día (INFERIDA alta). Si el exe los cobra y cómo los registra, es DESCONOCIDO (código nativo; [[UNKNOWNS]] U-011).

## Situación en el respaldo (11/06/2022) — VERIFICADA
| Medida | Valor | Fuente |
|---|---|---|
| Facturas con saldo > 0 | **731** | VQ-02 |
| Saldo total por cobrar | **Gs 110.766.725** | VQ-02 |
| De facturas del último año (desde 11/06/2021) | Gs 49.882.300 | VQ-02 |
| De facturas anteriores a 2019 (probablemente incobrables) | Gs 36.147.942 | VQ-02 |
| Cuotas pendientes (`N`) | 535 cuotas, saldo Gs 130.841.291, vencimientos hasta el 16/04/2023 | VQ-13 |
| Cuotas pagadas (`S`) | 1.477 | VQ-13 |
| Facturas `N` sin detalle con cuotas pendientes (fuera de VQ-02) | 6 facturas · 25 cuotas · Gs 13,3 M | VQ-22 |
| Cuotas pendientes de facturas cobradas o anuladas | 273 cuotas · Gs 70,3 M | VQ-22 |

**Contradicción resuelta (VQ-22, U-014):** el saldo por cuotas (Gs 130,8 M) supera al de facturas porque **273 cuotas siguen pendientes aunque su factura ya figura cobrada (247 cuotas, Gs 65,7 M) o anulada (26, Gs 4,6 M)**. El sistema no actualiza la cuota al cancelar o anular la factura (causa INFERIDA alta). Las cuotas de facturas realmente pendientes suman Gs 60,5 M: 237 con detalle (47,2 M) y 25 de 6 facturas sin detalle (13,3 M).

**Mejor estimación de la cartera:** Gs 110,8 M (VQ-02) **más hasta Gs 13,3 M** de 6 facturas pendientes sin líneas de detalle, que VQ-02 no puede sumar porque su total es NULL. Es decir, entre Gs 110,8 M y Gs 124,0 M.
Corrección: una cifra anterior de esta sesión (Gs 205,8 M) sumaba facturas pendientes **sin descontar pagos parciales**. La cifra válida es la de VQ-02.

## Recibos
8.347 recibos: `TipoEstado` S = 4.847, N = 3.489, A = 11. El significado de `S`/`N` en recibos es DESCONOCIDO; podría ser «impreso». `TipoImpresion` S = 2.529 y N = 5.818.
