---
id: "PV-VIS-V_FacturaNotaCreditoIG"
titulo: "Vista V_FacturaNotaCreditoIG"
tipo: "vista"
nivel: 4
modulos: ["caja"]
estado_conocimiento: "VERIFICADA"
confianza: "alta"
resumen: "Vista sobre M_Cliente, V_UnionFacturaNotaCreditoIVA."
fuentes: ["04_datos/_extraccion/modulos_sql.md", "04_datos/_extraccion/dependencias.md"]
tags: ["puntov/datos/vista", "modulo/caja"]
generado_por: "herramientas/generar_notas.md"
actualizado: "2026-11-29"
---

# Vista `V_FacturaNotaCreditoIG`

| Dato | Valor |
|---|---|
| Creada / modificada | 2010-01-14 / 2019-12-13 |
| Módulos | [[caja-y-arqueo\|Caja: arqueo, ingresos y egresos]] |
| Lee de | [[PV-TAB-M_Cliente\|M_Cliente]], [[PV-VIS-V_UnionFacturaNotaCreditoIVA\|V_UnionFacturaNotaCreditoIVA]] |
| La usan | [[PV-VIS-V_FacturaNotaCreditoOtroEgreso\|V_FacturaNotaCreditoOtroEgreso]] |
| Referencias en el exe | 0 cadenas (ninguna: probablemente la usan informes .rpt externos) |
| Columnas | `IdFacturaCliente`, `NroFacturaCliente`, `TipoFactura`, `Fecha`, `TipoEstado`, `Descripcion`, `TotalGral`, `TotalGral10`, `TotalGral5`, `TotalGralE`, `TotalCosto` |

## Definición SQL (evidencia, tal como está en `sys.sql_modules`)

```sql
CREATE VIEW dbo.V_FacturaNotaCreditoIG
AS
SELECT     dbo.V_UnionFacturaNotaCreditoIVA.IdFacturaCliente, dbo.V_UnionFacturaNotaCreditoIVA.NroFacturaCliente, 
                      dbo.V_UnionFacturaNotaCreditoIVA.TipoFactura, dbo.V_UnionFacturaNotaCreditoIVA.Fecha, dbo.V_UnionFacturaNotaCreditoIVA.TipoEstado, 
                      dbo.M_Cliente.Descripcion, dbo.V_UnionFacturaNotaCreditoIVA.TotalGral, dbo.V_UnionFacturaNotaCreditoIVA.TotalGral10, 
                      dbo.V_UnionFacturaNotaCreditoIVA.TotalGral5, dbo.V_UnionFacturaNotaCreditoIVA.TotalGralE, dbo.V_UnionFacturaNotaCreditoIVA.TotalCosto
FROM         dbo.V_UnionFacturaNotaCreditoIVA LEFT OUTER JOIN
                      dbo.M_Cliente ON dbo.V_UnionFacturaNotaCreditoIVA.IdCliente = dbo.M_Cliente.IdCliente
```
