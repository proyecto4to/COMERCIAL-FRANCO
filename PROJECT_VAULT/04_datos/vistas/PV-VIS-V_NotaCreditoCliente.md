---
id: "PV-VIS-V_NotaCreditoCliente"
titulo: "Vista V_NotaCreditoCliente"
tipo: "vista"
nivel: 4
modulos: ["documentos"]
estado_conocimiento: "VERIFICADA"
confianza: "alta"
resumen: "Vista sobre T_NotaCreditoCliente, T_NotaCreditoClienteDetalle."
fuentes: ["04_datos/_extraccion/modulos_sql.md", "04_datos/_extraccion/dependencias.md"]
tags: ["puntov/datos/vista", "modulo/documentos"]
generado_por: "herramientas/generar_notas.md"
actualizado: "2026-11-29"
---

# Vista `V_NotaCreditoCliente`

| Dato | Valor |
|---|---|
| Creada / modificada | 2006-09-20 / 2019-12-13 |
| Módulos | [[presupuestos-remisiones-notas-credito\|Presupuestos, remisiones y notas de crédito]] |
| Lee de | [[PV-TAB-T_NotaCreditoCliente\|T_NotaCreditoCliente]], [[PV-TAB-T_NotaCreditoClienteDetalle\|T_NotaCreditoClienteDetalle]] |
| La usan | [[PV-VIS-V_IngresoPagoClienteNotaCredito\|V_IngresoPagoClienteNotaCredito]], [[PV-VIS-V_PagoClienteNC\|V_PagoClienteNC]], [[PV-VIS-V_PagoClienteNotaCredito\|V_PagoClienteNotaCredito]] |
| Referencias en el exe | 11 cadenas |
| Columnas | `IdNotaCreditoCliente`, `NroNotaCreditoCliente`, `Fecha`, `IdCliente`, `TipoEstado`, `TotalGral` |

## Definición SQL (evidencia, tal como está en `sys.sql_modules`)

```sql
CREATE VIEW dbo.V_NotaCreditoCliente
AS
SELECT     dbo.T_NotaCreditoCliente.IdNotaCreditoCliente, dbo.T_NotaCreditoCliente.NroNotaCreditoCliente, dbo.T_NotaCreditoCliente.Fecha, 
                      dbo.T_NotaCreditoCliente.IdCliente, dbo.T_NotaCreditoCliente.TipoEstado, 
                      SUM(dbo.T_NotaCreditoClienteDetalle.Cantidad * dbo.T_NotaCreditoClienteDetalle.PrecioUnitario) AS TotalGral
FROM         dbo.T_NotaCreditoCliente INNER JOIN
                      dbo.T_NotaCreditoClienteDetalle ON dbo.T_NotaCreditoCliente.IdNotaCreditoCliente = dbo.T_NotaCreditoClienteDetalle.IdNotaCreditoCliente
GROUP BY dbo.T_NotaCreditoCliente.IdCliente, dbo.T_NotaCreditoCliente.Fecha, dbo.T_NotaCreditoCliente.NroNotaCreditoCliente, 
                      dbo.T_NotaCreditoCliente.IdNotaCreditoCliente, dbo.T_NotaCreditoCliente.TipoEstado
```
