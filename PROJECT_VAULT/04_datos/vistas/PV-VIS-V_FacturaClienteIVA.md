---
id: "PV-VIS-V_FacturaClienteIVA"
titulo: "Vista V_FacturaClienteIVA"
tipo: "vista"
nivel: 4
modulos: ["ventas", "fiscal"]
estado_conocimiento: "VERIFICADA"
confianza: "alta"
resumen: "Vista sobre V_FacturaClienteIVA105."
fuentes: ["04_datos/_extraccion/modulos_sql.md", "04_datos/_extraccion/dependencias.md"]
tags: ["puntov/datos/vista", "modulo/ventas", "modulo/fiscal"]
generado_por: "herramientas/generar_notas.md"
actualizado: "2026-11-29"
---

# Vista `V_FacturaClienteIVA`

| Dato | Valor |
|---|---|
| Creada / modificada | 2006-11-29 / 2019-12-13 |
| Módulos | [[ventas-y-facturacion\|Ventas y facturación]], [[fiscal-paraguay\|Fiscal Paraguay: IVA, timbrado, RG 90 y factura electrónica]] |
| Lee de | [[PV-VIS-V_FacturaClienteIVA105\|V_FacturaClienteIVA105]] |
| La usan | [[PV-VIS-V_UnionFacturaNotaCreditoIVA\|V_UnionFacturaNotaCreditoIVA]] |
| Referencias en el exe | 0 cadenas (ninguna: probablemente la usan informes .rpt externos) |
| Columnas | `IdFacturaCliente`, `NroFacturaCliente`, `TipoFactura`, `Fecha`, `TipoEstado`, `IdCliente`, `IdTipoCliente`, `IdVendedor`, `TotalGral`, `TotalGral10`, `TotalGral5`, `TotalGralE`, `TotalCosto` |

## Definición SQL (evidencia, tal como está en `sys.sql_modules`)

```sql
CREATE VIEW dbo.V_FacturaClienteIVA
AS
SELECT     IdFacturaCliente, NroFacturaCliente, TipoFactura, Fecha, TipoEstado, IdCliente, IdTipoCliente, IdVendedor, SUM(TotalGral) AS TotalGral, 
                      SUM(TotalGral10) AS TotalGral10, SUM(TotalGral5) AS TotalGral5, SUM(TotalGralE) AS TotalGralE, SUM(TotalCosto) AS TotalCosto
FROM         dbo.V_FacturaClienteIVA105
GROUP BY IdFacturaCliente, NroFacturaCliente, TipoFactura, Fecha, TipoEstado, IdCliente, IdTipoCliente, IdVendedor
```
