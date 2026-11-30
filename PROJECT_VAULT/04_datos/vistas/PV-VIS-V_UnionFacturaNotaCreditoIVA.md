---
id: "PV-VIS-V_UnionFacturaNotaCreditoIVA"
titulo: "Vista V_UnionFacturaNotaCreditoIVA"
tipo: "vista"
nivel: 4
modulos: ["ventas", "fiscal"]
estado_conocimiento: "VERIFICADA"
confianza: "alta"
resumen: "Vista sobre V_FacturaClienteIVA, V_NotaCreditoClienteIVA."
fuentes: ["04_datos/_extraccion/modulos_sql.md", "04_datos/_extraccion/dependencias.md"]
tags: ["puntov/datos/vista", "modulo/ventas", "modulo/fiscal"]
generado_por: "herramientas/generar_notas.md"
actualizado: "2026-11-29"
---

# Vista `V_UnionFacturaNotaCreditoIVA`

| Dato | Valor |
|---|---|
| Creada / modificada | 2006-11-29 / 2019-12-13 |
| Módulos | [[ventas-y-facturacion\|Ventas y facturación]], [[fiscal-paraguay\|Fiscal Paraguay: IVA, timbrado, RG 90 y factura electrónica]] |
| Lee de | [[PV-VIS-V_FacturaClienteIVA\|V_FacturaClienteIVA]], [[PV-VIS-V_NotaCreditoClienteIVA\|V_NotaCreditoClienteIVA]] |
| La usan | [[PV-VIS-V_FacturaNotaCreditoIG\|V_FacturaNotaCreditoIG]] |
| Referencias en el exe | 5 cadenas |
| Columnas | `IdFacturaCliente`, `NroFacturaCliente`, `TipoFactura`, `Fecha`, `TipoEstado`, `IdCliente`, `IdTipoCliente`, `IdVendedor`, `TotalGral`, `TotalGral10`, `TotalGral5`, `TotalGralE`, `TotalCosto` |

## Definición SQL (evidencia, tal como está en `sys.sql_modules`)

```sql
CREATE VIEW dbo.V_UnionFacturaNotaCreditoIVA
AS
SELECT     dbo.V_FacturaClienteIVA.*
FROM         dbo.V_FacturaClienteIVA
UNION ALL
SELECT     dbo.V_NotaCreditoClienteIVA.*
FROM         dbo.V_NotaCreditoClienteIVA
```
