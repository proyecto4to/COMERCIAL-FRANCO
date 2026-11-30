---
id: "PV-VIS-V_Cuota"
titulo: "Vista V_Cuota"
tipo: "vista"
nivel: 4
modulos: ["cobranzas"]
estado_conocimiento: "VERIFICADA"
confianza: "alta"
resumen: "Vista sobre T_FacturaCliente, T_FacturaClienteCuota."
fuentes: ["04_datos/_extraccion/modulos_sql.md", "04_datos/_extraccion/dependencias.md"]
tags: ["puntov/datos/vista", "modulo/cobranzas"]
generado_por: "herramientas/generar_notas.md"
actualizado: "2026-11-29"
---

# Vista `V_Cuota`

| Dato | Valor |
|---|---|
| Creada / modificada | 2015-08-16 / 2020-07-19 |
| Módulos | [[creditos-y-cobranzas\|Créditos, cuotas y cobranzas]] |
| Lee de | [[PV-TAB-T_FacturaCliente\|T_FacturaCliente]], [[PV-TAB-T_FacturaClienteCuota\|T_FacturaClienteCuota]] |
| La usan | — |
| Referencias en el exe | 6 cadenas |
| Columnas | `IdFacturaClienteCuota`, `IdFacturaCliente`, `NroFacturaCliente`, `IdCliente`, `NroCuota`, `Fecha`, `MontoCuota`, `SaldoCuota`, `PagoParcial`, `TipoEstado`, `Descripcion` |

## Definición SQL (evidencia, tal como está en `sys.sql_modules`)

```sql
CREATE VIEW dbo.V_Cuota
AS
SELECT     dbo.T_FacturaClienteCuota.IdFacturaClienteCuota, dbo.T_FacturaClienteCuota.IdFacturaCliente, dbo.T_FacturaCliente.NroFacturaCliente, dbo.T_FacturaCliente.IdCliente, 
                      dbo.T_FacturaClienteCuota.NroCuota, dbo.T_FacturaClienteCuota.Fecha, dbo.T_FacturaClienteCuota.MontoCuota, dbo.T_FacturaClienteCuota.SaldoCuota, dbo.T_FacturaClienteCuota.PagoParcial, 
                      dbo.T_FacturaClienteCuota.TipoEstado, dbo.T_FacturaClienteCuota.FechaReg AS Descripcion
FROM         dbo.T_FacturaCliente INNER JOIN
                      dbo.T_FacturaClienteCuota ON dbo.T_FacturaCliente.IdFacturaCliente = dbo.T_FacturaClienteCuota.IdFacturaCliente
```
