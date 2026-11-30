---
id: "PV-VIS-V_UnionFacturaNotaCreditoProducto"
titulo: "Vista V_UnionFacturaNotaCreditoProducto"
tipo: "vista"
nivel: 4
modulos: ["ventas"]
estado_conocimiento: "VERIFICADA"
confianza: "alta"
resumen: "Vista sobre V_FacturaClienteProducto, V_NotaCreditoClienteProducto."
fuentes: ["04_datos/_extraccion/modulos_sql.md", "04_datos/_extraccion/dependencias.md"]
tags: ["puntov/datos/vista", "modulo/ventas"]
generado_por: "herramientas/generar_notas.md"
actualizado: "2026-11-29"
---

# Vista `V_UnionFacturaNotaCreditoProducto`

| Dato | Valor |
|---|---|
| Creada / modificada | 2006-11-29 / 2019-12-13 |
| Módulos | [[ventas-y-facturacion\|Ventas y facturación]] |
| Lee de | [[PV-VIS-V_FacturaClienteProducto\|V_FacturaClienteProducto]], [[PV-VIS-V_NotaCreditoClienteProducto\|V_NotaCreditoClienteProducto]] |
| La usan | — |
| Referencias en el exe | 0 cadenas (ninguna: probablemente la usan informes .rpt externos) |
| Columnas | `IdProducto`, `Fecha`, `TipoEstado`, `Cantidad`, `TotalGral`, `TotalGral10`, `TotalGral5`, `TotalGralE`, `TotalCosto` |

## Definición SQL (evidencia, tal como está en `sys.sql_modules`)

```sql
CREATE VIEW dbo.V_UnionFacturaNotaCreditoProducto
AS
SELECT     dbo.V_FacturaClienteProducto.*
FROM         dbo.V_FacturaClienteProducto
UNION ALL
SELECT     dbo.V_NotaCreditoClienteProducto.*
FROM         dbo.V_NotaCreditoClienteProducto
```
