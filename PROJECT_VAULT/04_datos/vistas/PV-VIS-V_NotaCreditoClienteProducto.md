---
id: "PV-VIS-V_NotaCreditoClienteProducto"
titulo: "Vista V_NotaCreditoClienteProducto"
tipo: "vista"
nivel: 4
modulos: ["documentos"]
estado_conocimiento: "VERIFICADA"
confianza: "alta"
resumen: "Vista sobre M_Cliente, T_FacturaClienteDetalle, T_NotaCreditoCliente, T_NotaCreditoClienteDetalle."
fuentes: ["04_datos/_extraccion/modulos_sql.md", "04_datos/_extraccion/dependencias.md"]
tags: ["puntov/datos/vista", "modulo/documentos"]
generado_por: "herramientas/generar_notas.md"
actualizado: "2026-11-29"
---

# Vista `V_NotaCreditoClienteProducto`

| Dato | Valor |
|---|---|
| Creada / modificada | 2006-11-29 / 2019-12-13 |
| Módulos | [[presupuestos-remisiones-notas-credito\|Presupuestos, remisiones y notas de crédito]] |
| Lee de | [[PV-TAB-M_Cliente\|M_Cliente]], [[PV-TAB-T_FacturaClienteDetalle\|T_FacturaClienteDetalle]], [[PV-TAB-T_NotaCreditoCliente\|T_NotaCreditoCliente]], [[PV-TAB-T_NotaCreditoClienteDetalle\|T_NotaCreditoClienteDetalle]] |
| La usan | [[PV-VIS-V_UnionFacturaNotaCreditoProducto\|V_UnionFacturaNotaCreditoProducto]] |
| Referencias en el exe | 0 cadenas (ninguna: probablemente la usan informes .rpt externos) |
| Columnas | `IdProducto`, `Fecha`, `TipoEstado`, `Cantidad`, `TotalGral`, `TotalGral10`, `TotalGral5`, `TotalGralE`, `TotalCosto` |

## Definición SQL (evidencia, tal como está en `sys.sql_modules`)

```sql
CREATE VIEW dbo.V_NotaCreditoClienteProducto
AS
SELECT     dbo.T_NotaCreditoClienteDetalle.IdProducto, dbo.T_NotaCreditoCliente.Fecha, dbo.T_NotaCreditoCliente.TipoEstado, 
                      SUM(dbo.T_NotaCreditoClienteDetalle.Cantidad) * - 1 AS Cantidad, 
                      SUM(dbo.T_NotaCreditoClienteDetalle.Cantidad * dbo.T_NotaCreditoClienteDetalle.PrecioUnitario) * - 1 AS TotalGral, 
                      TotalGral10 = CASE dbo.T_NotaCreditoClienteDetalle.IdImpuesto WHEN 2 THEN SUM(dbo.T_NotaCreditoClienteDetalle.Cantidad * (dbo.T_NotaCreditoClienteDetalle.PrecioUnitario
                       / 1.1)) * - 1 ELSE 0 END, 
                      TotalGral5 = CASE dbo.T_NotaCreditoClienteDetalle.IdImpuesto WHEN 3 THEN SUM(dbo.T_NotaCreditoClienteDetalle.Cantidad * (dbo.T_NotaCreditoClienteDetalle.PrecioUnitario
                       / 1.5)) * - 1 ELSE 0 END, 
                      TotalGralE = CASE dbo.T_NotaCreditoClienteDetalle.IdImpuesto WHEN 1 THEN SUM(dbo.T_NotaCreditoClienteDetalle.Cantidad * dbo.T_NotaCreditoClienteDetalle.PrecioUnitario)
                       * - 1 ELSE 0 END, 
                      TotalCosto = CASE dbo.T_NotaCreditoClienteDetalle.IdImpuesto WHEN 2 THEN SUM(dbo.T_NotaCreditoClienteDetalle.Cantidad * (dbo.T_FacturaClienteDetalle.PrecioCompra
                       / 1.1)) * - 1 WHEN 3 THEN SUM(dbo.T_NotaCreditoClienteDetalle.Cantidad * (dbo.T_FacturaClienteDetalle.PrecioCompra / 1.5)) 
                      * - 1 WHEN 1 THEN SUM(dbo.T_NotaCreditoClienteDetalle.Cantidad * dbo.T_FacturaClienteDetalle.PrecioCompra) * - 1 ELSE 0 END
FROM         dbo.T_NotaCreditoCliente INNER JOIN
                      dbo.T_NotaCreditoClienteDetalle ON 
                      dbo.T_NotaCreditoCliente.IdNotaCreditoCliente = dbo.T_NotaCreditoClienteDetalle.IdNotaCreditoCliente LEFT OUTER JOIN
                      dbo.T_FacturaClienteDetalle ON dbo.T_NotaCreditoClienteDetalle.IdProducto = dbo.T_FacturaClienteDetalle.IdProducto AND 
                      dbo.T_NotaCreditoCliente.IdFacturaCliente = dbo.T_FacturaClienteDetalle.IdFacturaCliente LEFT OUTER JOIN
                      dbo.M_Cliente ON dbo.T_NotaCreditoCliente.IdCliente = dbo.M_Cliente.IdCliente
GROUP BY dbo.T_NotaCreditoClienteDetalle.IdProducto, dbo.T_NotaCreditoCliente.Fecha, dbo.T_NotaCreditoCliente.TipoEstado, 
                      dbo.T_NotaCreditoClienteDetalle.IdImpuesto
```
