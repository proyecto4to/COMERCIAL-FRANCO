---
id: "PV-VIS-V_FacturaClienteIVA105"
titulo: "Vista V_FacturaClienteIVA105"
tipo: "vista"
nivel: 4
modulos: ["ventas", "fiscal"]
estado_conocimiento: "VERIFICADA"
confianza: "alta"
resumen: "Vista sobre M_Cliente, T_FacturaCliente, T_FacturaClienteDetalle."
fuentes: ["04_datos/_extraccion/modulos_sql.md", "04_datos/_extraccion/dependencias.md"]
tags: ["puntov/datos/vista", "modulo/ventas", "modulo/fiscal"]
generado_por: "herramientas/generar_notas.md"
actualizado: "2026-11-29"
---

# Vista `V_FacturaClienteIVA105`

| Dato | Valor |
|---|---|
| Creada / modificada | 2012-01-31 / 2019-12-13 |
| Módulos | [[ventas-y-facturacion\|Ventas y facturación]], [[fiscal-paraguay\|Fiscal Paraguay: IVA, timbrado, RG 90 y factura electrónica]] |
| Lee de | [[PV-TAB-M_Cliente\|M_Cliente]], [[PV-TAB-T_FacturaCliente\|T_FacturaCliente]], [[PV-TAB-T_FacturaClienteDetalle\|T_FacturaClienteDetalle]] |
| La usan | [[PV-VIS-V_FacturaClienteIVA\|V_FacturaClienteIVA]] |
| Referencias en el exe | 2 cadenas |
| Columnas | `IdFacturaCliente`, `NroFacturaCliente`, `TipoFactura`, `Fecha`, `TipoEstado`, `IdCliente`, `IdTipoCliente`, `IdVendedor`, `TotalGral`, `TotalGral10`, `TotalGral5`, `TotalGralE`, `TotalCosto` |

## Definición SQL (evidencia, tal como está en `sys.sql_modules`)

```sql
CREATE VIEW dbo.V_FacturaClienteIVA105 AS SELECT     dbo.T_FacturaCliente.IdFacturaCliente, dbo.T_FacturaCliente.NroFacturaCliente, dbo.T_FacturaCliente.TipoFactura, dbo.T_FacturaCliente.Fecha,  dbo.T_FacturaCliente.TipoEstado, dbo.T_FacturaCliente.IdCliente, dbo.M_Cliente.IdTipoCliente, dbo.T_FacturaCliente.IdVendedor, SUM(dbo.T_FacturaClienteDetalle.Cantidad * dbo.T_FacturaClienteDetalle.PrecioUnitario) AS TotalGral, TotalGral10 = CASE dbo.T_FacturaClienteDetalle.IdImpuesto WHEN 1 THEN SUM(dbo.T_FacturaClienteDetalle.Cantidad * (dbo.T_FacturaClienteDetalle.PrecioUnitario / 1.1)) ELSE 0 END, TotalGral5 = CASE dbo.T_FacturaClienteDetalle.IdImpuesto WHEN 3 THEN SUM(dbo.T_FacturaClienteDetalle.Cantidad * (dbo.T_FacturaClienteDetalle.PrecioUnitario / 1.05)) ELSE 0 END, TotalGralE = CASE dbo.T_FacturaClienteDetalle.IdImpuesto WHEN 2 THEN SUM(dbo.T_FacturaClienteDetalle.Cantidad * dbo.T_FacturaClienteDetalle.PrecioUnitario) ELSE 0 END, TotalCosto = CASE dbo.T_FacturaClienteDetalle.IdImpuesto WHEN 1 THEN SUM(dbo.T_FacturaClienteDetalle.Cantidad * (dbo.T_FacturaClienteDetalle.PrecioCompra / 1.1)) WHEN 3 THEN SUM(dbo.T_FacturaClienteDetalle.Cantidad * (dbo.T_FacturaClienteDetalle.PrecioCompra / 1.05)) WHEN 2 THEN SUM(dbo.T_FacturaClienteDetalle.Cantidad * dbo.T_FacturaClienteDetalle.PrecioCompra) ELSE 0 END FROM         dbo.T_FacturaCliente INNER JOIN dbo.T_FacturaClienteDetalle ON dbo.T_FacturaCliente.IdFacturaCliente = dbo.T_FacturaClienteDetalle.IdFacturaCliente LEFT OUTER JOIN dbo.M_Cliente ON dbo.T_FacturaCliente.IdCliente = dbo.M_Cliente.IdCliente GROUP BY dbo.T_FacturaCliente.IdCliente, dbo.T_FacturaCliente.Fecha, dbo.T_FacturaCliente.TipoFactura, dbo.T_FacturaCliente.NroFacturaCliente, dbo.T_FacturaCliente.IdFacturaCliente, dbo.T_FacturaCliente.TipoEstado, dbo.M_Cliente.IdTipoCliente, dbo.T_FacturaCliente.IdVendedor, dbo.T_FacturaClienteDetalle.Cantidad * dbo.T_FacturaClienteDetalle.PrecioUnitario, dbo.T_FacturaClienteDetalle.IdImpuesto
```
