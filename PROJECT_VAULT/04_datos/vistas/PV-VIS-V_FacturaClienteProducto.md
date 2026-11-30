---
id: "PV-VIS-V_FacturaClienteProducto"
titulo: "Vista V_FacturaClienteProducto"
tipo: "vista"
nivel: 4
modulos: ["ventas"]
estado_conocimiento: "VERIFICADA"
confianza: "alta"
resumen: "Vista sobre T_FacturaCliente, T_FacturaClienteDetalle."
fuentes: ["04_datos/_extraccion/modulos_sql.md", "04_datos/_extraccion/dependencias.md"]
tags: ["puntov/datos/vista", "modulo/ventas"]
generado_por: "herramientas/generar_notas.md"
actualizado: "2026-11-29"
---

# Vista `V_FacturaClienteProducto`

| Dato | Valor |
|---|---|
| Creada / modificada | 2006-11-29 / 2019-12-13 |
| Módulos | [[ventas-y-facturacion\|Ventas y facturación]] |
| Lee de | [[PV-TAB-T_FacturaCliente\|T_FacturaCliente]], [[PV-TAB-T_FacturaClienteDetalle\|T_FacturaClienteDetalle]] |
| La usan | [[PV-VIS-V_UnionFacturaNotaCreditoProducto\|V_UnionFacturaNotaCreditoProducto]] |
| Referencias en el exe | 0 cadenas (ninguna: probablemente la usan informes .rpt externos) |
| Columnas | `IdProducto`, `Fecha`, `TipoEstado`, `Cantidad`, `TotalGral`, `TotalGral10`, `TotalGral5`, `TotalGralE`, `TotalCosto` |

## Definición SQL (evidencia, tal como está en `sys.sql_modules`)

```sql
CREATE VIEW dbo.V_FacturaClienteProducto
AS
SELECT     dbo.T_FacturaClienteDetalle.IdProducto, dbo.T_FacturaCliente.Fecha, dbo.T_FacturaCliente.TipoEstado, SUM(dbo.T_FacturaClienteDetalle.Cantidad) 
                      AS Cantidad, SUM(dbo.T_FacturaClienteDetalle.Cantidad * dbo.T_FacturaClienteDetalle.PrecioUnitario) AS TotalGral, 
                      TotalGral10 = CASE dbo.T_FacturaClienteDetalle.IdImpuesto WHEN 2 THEN SUM(dbo.T_FacturaClienteDetalle.Cantidad * (dbo.T_FacturaClienteDetalle.PrecioUnitario
                       / 1.1)) ELSE 0 END, 
                      TotalGral5 = CASE dbo.T_FacturaClienteDetalle.IdImpuesto WHEN 3 THEN SUM(dbo.T_FacturaClienteDetalle.Cantidad * (dbo.T_FacturaClienteDetalle.PrecioUnitario
                       / 1.5)) ELSE 0 END, 
                      TotalGralE = CASE dbo.T_FacturaClienteDetalle.IdImpuesto WHEN 1 THEN SUM(dbo.T_FacturaClienteDetalle.Cantidad * dbo.T_FacturaClienteDetalle.PrecioUnitario)
                       ELSE 0 END, 
                      TotalCosto = CASE dbo.T_FacturaClienteDetalle.IdImpuesto WHEN 2 THEN SUM(dbo.T_FacturaClienteDetalle.Cantidad * (dbo.T_FacturaClienteDetalle.PrecioCompra
                       / 1.1)) WHEN 3 THEN SUM(dbo.T_FacturaClienteDetalle.Cantidad * (dbo.T_FacturaClienteDetalle.PrecioCompra / 1.5)) 
                      WHEN 1 THEN SUM(dbo.T_FacturaClienteDetalle.Cantidad * dbo.T_FacturaClienteDetalle.PrecioCompra) ELSE 0 END
FROM         dbo.T_FacturaCliente INNER JOIN
                      dbo.T_FacturaClienteDetalle ON dbo.T_FacturaCliente.IdFacturaCliente = dbo.T_FacturaClienteDetalle.IdFacturaCliente
GROUP BY dbo.T_FacturaClienteDetalle.IdProducto, dbo.T_FacturaCliente.Fecha, dbo.T_FacturaCliente.TipoEstado, dbo.T_FacturaClienteDetalle.IdImpuesto
```
