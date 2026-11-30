---
id: "PV-VIS-V_IngresoPagoClienteCheque"
titulo: "Vista V_IngresoPagoClienteCheque"
tipo: "vista"
nivel: 4
modulos: ["caja"]
estado_conocimiento: "VERIFICADA"
confianza: "alta"
resumen: "Vista sobre M_Cliente, T_PagoCliente, T_PagoClienteCheque."
fuentes: ["04_datos/_extraccion/modulos_sql.md", "04_datos/_extraccion/dependencias.md"]
tags: ["puntov/datos/vista", "modulo/caja"]
generado_por: "herramientas/generar_notas.md"
actualizado: "2026-11-29"
---

# Vista `V_IngresoPagoClienteCheque`

| Dato | Valor |
|---|---|
| Creada / modificada | 2006-09-21 / 2019-12-13 |
| Módulos | [[caja-y-arqueo\|Caja: arqueo, ingresos y egresos]] |
| Lee de | [[PV-TAB-M_Cliente\|M_Cliente]], [[PV-TAB-T_PagoCliente\|T_PagoCliente]], [[PV-TAB-T_PagoClienteCheque\|T_PagoClienteCheque]] |
| La usan | [[PV-VIS-V_Ingreso\|V_Ingreso]] |
| Referencias en el exe | 0 cadenas (ninguna: probablemente la usan informes .rpt externos) |
| Columnas | `TipoTransaccion`, `TipoIngreso`, `NroRecibo`, `Fecha`, `NroCheque`, `Descripcion`, `TipoEstado`, `MontoCheque`, `IdCliente`, `FechaVenc` |

## Definición SQL (evidencia, tal como está en `sys.sql_modules`)

```sql
CREATE VIEW dbo.V_IngresoPagoClienteCheque
AS
SELECT     'I' AS TipoTransaccion, 'PC' AS TipoIngreso, dbo.T_PagoCliente.NroRecibo, dbo.T_PagoCliente.Fecha, dbo.T_PagoClienteCheque.NroCheque, 
                      dbo.M_Cliente.Descripcion, dbo.T_PagoClienteCheque.TipoEstado, dbo.T_PagoClienteCheque.MontoCheque, dbo.T_PagoCliente.IdCliente, 
                      dbo.T_PagoClienteCheque.FechaVenc
FROM         dbo.T_PagoCliente INNER JOIN
                      dbo.T_PagoClienteCheque ON dbo.T_PagoCliente.IdPagoCliente = dbo.T_PagoClienteCheque.IdPagoCliente INNER JOIN
                      dbo.M_Cliente ON dbo.T_PagoCliente.IdCliente = dbo.M_Cliente.IdCliente
```
