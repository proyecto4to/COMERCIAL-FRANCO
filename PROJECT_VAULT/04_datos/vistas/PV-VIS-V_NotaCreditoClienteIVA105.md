---
id: "PV-VIS-V_NotaCreditoClienteIVA105"
titulo: "Vista V_NotaCreditoClienteIVA105"
tipo: "vista"
nivel: 4
modulos: ["documentos", "fiscal"]
estado_conocimiento: "VERIFICADA"
confianza: "alta"
resumen: "Vista sobre M_Cliente, T_FacturaCliente, T_FacturaClienteDetalle, T_NotaCreditoCliente…."
fuentes: ["04_datos/_extraccion/modulos_sql.md", "04_datos/_extraccion/dependencias.md"]
tags: ["puntov/datos/vista", "modulo/documentos", "modulo/fiscal"]
generado_por: "herramientas/generar_notas.md"
actualizado: "2026-11-29"
---

# Vista `V_NotaCreditoClienteIVA105`

| Dato | Valor |
|---|---|
| Creada / modificada | 2012-01-31 / 2019-12-13 |
| Módulos | [[presupuestos-remisiones-notas-credito\|Presupuestos, remisiones y notas de crédito]], [[fiscal-paraguay\|Fiscal Paraguay: IVA, timbrado, RG 90 y factura electrónica]] |
| Lee de | [[PV-TAB-M_Cliente\|M_Cliente]], [[PV-TAB-T_FacturaCliente\|T_FacturaCliente]], [[PV-TAB-T_FacturaClienteDetalle\|T_FacturaClienteDetalle]], [[PV-TAB-T_NotaCreditoCliente\|T_NotaCreditoCliente]], [[PV-TAB-T_NotaCreditoClienteDetalle\|T_NotaCreditoClienteDetalle]] |
| La usan | [[PV-VIS-V_NotaCreditoClienteIVA\|V_NotaCreditoClienteIVA]] |
| Referencias en el exe | 2 cadenas |
| Columnas | `IdNotaCreditoCliente`, `NroNotaCreditoCliente`, `TipoFactura`, `Fecha`, `TipoEstado`, `IdCliente`, `IdTipoCliente`, `IdVendedor`, `TotalGral`, `TotalGral10`, `TotalGral5`, `TotalGralE`, `TotalCosto` |

## Definición SQL (evidencia, tal como está en `sys.sql_modules`)

```sql
CREATE VIEW dbo.V_NotaCreditoClienteIVA105 AS SELECT     dbo.T_NotaCreditoCliente.IdNotaCreditoCliente, dbo.T_NotaCreditoCliente.NroNotaCreditoCliente, 'N' AS TipoFactura, dbo.T_NotaCreditoCliente.Fecha,  dbo.T_NotaCreditoCliente.TipoEstado, dbo.T_NotaCreditoCliente.IdCliente, dbo.M_Cliente.IdTipoCliente, dbo.T_FacturaCliente.IdVendedor, SUM(dbo.T_NotaCreditoClienteDetalle.Cantidad * dbo.T_NotaCreditoClienteDetalle.PrecioUnitario) * - 1 AS TotalGral, TotalGral10 = CASE dbo.T_NotaCreditoClienteDetalle.IdImpuesto WHEN 1 THEN SUM(dbo.T_NotaCreditoClienteDetalle.Cantidad * (dbo.T_NotaCreditoClienteDetalle.PrecioUnitario / 1.1)) * - 1 ELSE 0 END, TotalGral5 = CASE dbo.T_NotaCreditoClienteDetalle.IdImpuesto WHEN 3 THEN SUM(dbo.T_NotaCreditoClienteDetalle.Cantidad * (dbo.T_NotaCreditoClienteDetalle.PrecioUnitario / 1.05)) * - 1 ELSE 0 END, TotalGralE = CASE dbo.T_NotaCreditoClienteDetalle.IdImpuesto WHEN 2 THEN SUM(dbo.T_NotaCreditoClienteDetalle.Cantidad * dbo.T_NotaCreditoClienteDetalle.PrecioUnitario) * - 1 ELSE 0 END, TotalCosto = CASE dbo.T_NotaCreditoClienteDetalle.IdImpuesto WHEN 1 THEN SUM(dbo.T_NotaCreditoClienteDetalle.Cantidad * (dbo.T_FacturaClienteDetalle.PrecioCompra / 1.1)) * - 1 WHEN 3 THEN SUM(dbo.T_NotaCreditoClienteDetalle.Cantidad * (dbo.T_FacturaClienteDetalle.PrecioCompra / 1.05)) * - 1 WHEN 2 THEN SUM(dbo.T_NotaCreditoClienteDetalle.Cantidad * dbo.T_FacturaClienteDetalle.PrecioCompra) * - 1 ELSE 0 END FROM         dbo.T_NotaCreditoCliente INNER JOIN dbo.T_NotaCreditoClienteDetalle ON dbo.T_NotaCreditoCliente.IdNotaCreditoCliente = dbo.T_NotaCreditoClienteDetalle.IdNotaCreditoCliente LEFT OUTER JOIN dbo.T_FacturaClienteDetalle ON dbo.T_NotaCreditoClienteDetalle.IdProducto = dbo.T_FacturaClienteDetalle.IdProducto AND dbo.T_NotaCreditoCliente.IdFacturaCliente = dbo.T_FacturaClienteDetalle.IdFacturaCliente LEFT OUTER JOIN dbo.M_Cliente ON dbo.T_NotaCreditoCliente.IdCliente = dbo.M_Cliente.IdCliente LEFT OUTER JOIN dbo.T_FacturaCliente ON dbo.T_NotaCreditoCliente.IdFacturaCliente = dbo.T_FacturaCliente.IdFacturaCliente GROUP BY dbo.T_NotaCreditoCliente.IdCliente, dbo.T_NotaCreditoCliente.Fecha, dbo.T_NotaCreditoCliente.NroNotaCreditoCliente, dbo.T_NotaCreditoCliente.IdNotaCreditoCliente, dbo.T_NotaCreditoCliente.TipoEstado, dbo.M_Cliente.IdTipoCliente, dbo.T_FacturaCliente.IdVendedor, dbo.T_NotaCreditoClienteDetalle.IdImpuesto
```
