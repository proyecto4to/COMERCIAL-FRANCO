---
id: "PV-VIS-V_IngresoPagoClienteNotaCredito"
titulo: "Vista V_IngresoPagoClienteNotaCredito"
tipo: "vista"
nivel: 4
modulos: ["caja"]
estado_conocimiento: "VERIFICADA"
confianza: "alta"
resumen: "Vista sobre M_Cliente, T_PagoCliente, T_PagoClienteNotaCredito, V_NotaCreditoCliente. Definición renombrada."
fuentes: ["04_datos/_extraccion/modulos_sql.md", "04_datos/_extraccion/dependencias.md"]
tags: ["puntov/datos/vista", "modulo/caja"]
generado_por: "herramientas/generar_notas.md"
actualizado: "2026-11-29"
---

# Vista `V_IngresoPagoClienteNotaCredito`

> ⚠️ **Definición renombrada**: el texto guardado dice `CREATE VIEW V_IngrPagoClienteNotaCredito`. La vista se creó con otro nombre y luego se renombró; regenerarla desde este script crearía otro objeto. Ver [[deuda-tecnica]].

| Dato | Valor |
|---|---|
| Creada / modificada | 2006-09-21 / 2019-12-13 |
| Módulos | [[caja-y-arqueo\|Caja: arqueo, ingresos y egresos]] |
| Lee de | [[PV-TAB-M_Cliente\|M_Cliente]], [[PV-TAB-T_PagoCliente\|T_PagoCliente]], [[PV-TAB-T_PagoClienteNotaCredito\|T_PagoClienteNotaCredito]], [[PV-VIS-V_NotaCreditoCliente\|V_NotaCreditoCliente]] |
| La usan | [[PV-VIS-V_Ingreso\|V_Ingreso]] |
| Referencias en el exe | 0 cadenas (ninguna: probablemente la usan informes .rpt externos) |
| Columnas | `TipoTransaccion`, `TipoIngreso`, `NroRecibo`, `Fecha`, `NroNotaCreditoCliente`, `Descripcion`, `TipoEstado`, `TotalGral` |

## Definición SQL (evidencia, tal como está en `sys.sql_modules`)

```sql
CREATE VIEW dbo.V_IngrPagoClienteNotaCredito
AS
SELECT     'I' AS TipoTransaccion, 'PN' AS TipoIngreso, dbo.T_PagoCliente.NroRecibo, dbo.T_PagoCliente.Fecha, 
                      dbo.V_NotaCreditoCliente.NroNotaCreditoCliente, dbo.M_Cliente.Descripcion, dbo.V_NotaCreditoCliente.TipoEstado, 
                      dbo.V_NotaCreditoCliente.TotalGral
FROM         dbo.T_PagoCliente INNER JOIN
                      dbo.M_Cliente ON dbo.T_PagoCliente.IdCliente = dbo.M_Cliente.IdCliente INNER JOIN
                      dbo.T_PagoClienteNotaCredito ON dbo.T_PagoCliente.IdPagoCliente = dbo.T_PagoClienteNotaCredito.IdPagoCliente INNER JOIN
                      dbo.V_NotaCreditoCliente ON dbo.T_PagoClienteNotaCredito.IdNotaCreditoCliente = dbo.V_NotaCreditoCliente.IdNotaCreditoCliente
```
