---
id: "PV-VIS-V_FacturaClienteCuotaIntereses"
titulo: "Vista V_FacturaClienteCuotaIntereses"
tipo: "vista"
nivel: 4
modulos: ["cobranzas"]
estado_conocimiento: "VERIFICADA"
confianza: "alta"
resumen: "Vista sobre T_FacturaClienteCuota, V_FacturaClienteCuotaDiasAtraso."
fuentes: ["04_datos/_extraccion/modulos_sql.md", "04_datos/_extraccion/dependencias.md"]
tags: ["puntov/datos/vista", "modulo/cobranzas"]
generado_por: "herramientas/generar_notas.md"
actualizado: "2026-11-29"
---

# Vista `V_FacturaClienteCuotaIntereses`

| Dato | Valor |
|---|---|
| Creada / modificada | 2015-08-19 / 2019-12-13 |
| Módulos | [[creditos-y-cobranzas\|Créditos, cuotas y cobranzas]] |
| Lee de | [[PV-TAB-T_FacturaClienteCuota\|T_FacturaClienteCuota]], [[PV-VIS-V_FacturaClienteCuotaDiasAtraso\|V_FacturaClienteCuotaDiasAtraso]] |
| La usan | — |
| Referencias en el exe | 0 cadenas (ninguna: probablemente la usan informes .rpt externos) |
| Columnas | `IdFacturaClienteCuota`, `IdFacturaCliente`, `NroCuota`, `Fecha`, `MontoCuota`, `SaldoCuota`, `PagoParcial`, `DiasAtraso`, `InteresMoratorio`, `InteresPunitorio` |

## Definición SQL (evidencia, tal como está en `sys.sql_modules`)

```sql
CREATE VIEW [dbo].[V_FacturaClienteCuotaIntereses]
AS
SELECT     TOP (100) PERCENT dbo.V_FacturaClienteCuotaDiasAtraso.IdFacturaClienteCuota, dbo.T_FacturaClienteCuota.IdFacturaCliente, dbo.T_FacturaClienteCuota.NroCuota, 
                      dbo.T_FacturaClienteCuota.Fecha, dbo.T_FacturaClienteCuota.MontoCuota, dbo.T_FacturaClienteCuota.SaldoCuota, dbo.T_FacturaClienteCuota.PagoParcial, 
                      dbo.V_FacturaClienteCuotaDiasAtraso.DiasAtraso, dbo.T_FacturaClienteCuota.MontoCuota * 0.03 AS InteresMoratorio, 
                      dbo.T_FacturaClienteCuota.MontoCuota * 0.002 * dbo.V_FacturaClienteCuotaDiasAtraso.DiasAtraso AS InteresPunitorio
FROM         dbo.T_FacturaClienteCuota RIGHT OUTER JOIN
                      dbo.V_FacturaClienteCuotaDiasAtraso ON dbo.T_FacturaClienteCuota.IdFacturaClienteCuota = dbo.V_FacturaClienteCuotaDiasAtraso.IdFacturaClienteCuota
ORDER BY dbo.V_FacturaClienteCuotaDiasAtraso.DiasAtraso
```
