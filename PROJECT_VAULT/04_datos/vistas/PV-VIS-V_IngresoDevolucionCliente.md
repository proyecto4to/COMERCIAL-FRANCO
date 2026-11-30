---
id: "PV-VIS-V_IngresoDevolucionCliente"
titulo: "Vista V_IngresoDevolucionCliente"
tipo: "vista"
nivel: 4
modulos: ["caja"]
estado_conocimiento: "VERIFICADA"
confianza: "alta"
resumen: "Vista sobre M_Cliente, V_DevolucionClienteDetalle."
fuentes: ["04_datos/_extraccion/modulos_sql.md", "04_datos/_extraccion/dependencias.md"]
tags: ["puntov/datos/vista", "modulo/caja"]
generado_por: "herramientas/generar_notas.md"
actualizado: "2026-11-29"
---

# Vista `V_IngresoDevolucionCliente`

| Dato | Valor |
|---|---|
| Creada / modificada | 2006-09-21 / 2019-12-13 |
| Módulos | [[caja-y-arqueo\|Caja: arqueo, ingresos y egresos]] |
| Lee de | [[PV-TAB-M_Cliente\|M_Cliente]], [[PV-VIS-V_DevolucionClienteDetalle\|V_DevolucionClienteDetalle]] |
| La usan | [[PV-VIS-V_Ingreso\|V_Ingreso]] |
| Referencias en el exe | 0 cadenas (ninguna: probablemente la usan informes .rpt externos) |
| Columnas | `TipoTransaccion`, `TipoIngreso`, `NroDevolucionCliente`, `Fecha`, `NroAuxiliar`, `Descripcion`, `TipoEstado`, `TotalGral` |

## Definición SQL (evidencia, tal como está en `sys.sql_modules`)

```sql
CREATE VIEW dbo.V_IngresoDevolucionCliente
AS
SELECT     'I' AS TipoTransaccion, 'DC' AS TipoIngreso, dbo.V_DevolucionClienteDetalle.NroDevolucionCliente, dbo.V_DevolucionClienteDetalle.Fecha, 
                      '0' AS NroAuxiliar, dbo.M_Cliente.Descripcion, 'S' AS TipoEstado, dbo.V_DevolucionClienteDetalle.TotalGral
FROM         dbo.V_DevolucionClienteDetalle INNER JOIN
                      dbo.M_Cliente ON dbo.V_DevolucionClienteDetalle.IdCliente = dbo.M_Cliente.IdCliente
```
