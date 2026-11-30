---
id: "PV-VIS-V_DevolucionClienteDetalle"
titulo: "Vista V_DevolucionClienteDetalle"
tipo: "vista"
nivel: 4
modulos: ["ventas"]
estado_conocimiento: "VERIFICADA"
confianza: "alta"
resumen: "Vista sobre T_DevolucionCliente, T_DevolucionClienteDetalle, V_FacturaCliente."
fuentes: ["04_datos/_extraccion/modulos_sql.md", "04_datos/_extraccion/dependencias.md"]
tags: ["puntov/datos/vista", "modulo/ventas"]
generado_por: "herramientas/generar_notas.md"
actualizado: "2026-11-29"
---

# Vista `V_DevolucionClienteDetalle`

| Dato | Valor |
|---|---|
| Creada / modificada | 2006-09-21 / 2019-12-13 |
| Módulos | [[ventas-y-facturacion\|Ventas y facturación]] |
| Lee de | [[PV-TAB-T_DevolucionCliente\|T_DevolucionCliente]], [[PV-TAB-T_DevolucionClienteDetalle\|T_DevolucionClienteDetalle]], [[PV-VIS-V_FacturaCliente\|V_FacturaCliente]] |
| La usan | [[PV-VIS-V_IngresoDevolucionCliente\|V_IngresoDevolucionCliente]] |
| Referencias en el exe | 0 cadenas (ninguna: probablemente la usan informes .rpt externos) |
| Columnas | `IdDevolucionCliente`, `NroDevolucionCliente`, `Fecha`, `IdCliente`, `TotalGral` |

## Definición SQL (evidencia, tal como está en `sys.sql_modules`)

```sql
CREATE VIEW dbo.V_DevolucionClienteDetalle
AS
SELECT     dbo.T_DevolucionCliente.IdDevolucionCliente, dbo.T_DevolucionCliente.NroDevolucionCliente, dbo.T_DevolucionCliente.Fecha, 
                      dbo.T_DevolucionCliente.IdCliente, 
                      dbo.T_DevolucionClienteDetalle.Cantidad * dbo.T_DevolucionClienteDetalle.PrecioUnitario - dbo.T_DevolucionClienteDetalle.Cantidad * dbo.T_DevolucionClienteDetalle.PrecioUnitarioC
                       AS TotalGral
FROM         dbo.T_DevolucionCliente INNER JOIN
                      dbo.T_DevolucionClienteDetalle ON dbo.T_DevolucionCliente.IdDevolucionCliente = dbo.T_DevolucionClienteDetalle.IdDevolucionCliente CROSS JOIN
                      dbo.V_FacturaCliente
```
