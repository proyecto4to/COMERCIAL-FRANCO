---
id: "PV-VIS-V_OtroEgresoIG"
titulo: "Vista V_OtroEgresoIG"
tipo: "vista"
nivel: 4
modulos: ["caja"]
estado_conocimiento: "VERIFICADA"
confianza: "alta"
resumen: "Vista sobre V_OtroEgreso."
fuentes: ["04_datos/_extraccion/modulos_sql.md", "04_datos/_extraccion/dependencias.md"]
tags: ["puntov/datos/vista", "modulo/caja"]
generado_por: "herramientas/generar_notas.md"
actualizado: "2026-11-29"
---

# Vista `V_OtroEgresoIG`

| Dato | Valor |
|---|---|
| Creada / modificada | 2010-01-14 / 2019-12-13 |
| Módulos | [[caja-y-arqueo\|Caja: arqueo, ingresos y egresos]] |
| Lee de | [[PV-VIS-V_OtroEgreso\|V_OtroEgreso]] |
| La usan | [[PV-VIS-V_FacturaNotaCreditoOtroEgreso\|V_FacturaNotaCreditoOtroEgreso]] |
| Referencias en el exe | 0 cadenas (ninguna: probablemente la usan informes .rpt externos) |
| Columnas | `IdOtroEgreso`, `NroComprobante`, `TipoFactura`, `Fecha`, `TipoEstado`, `Proveedor`, `TotalGral`, `Total10`, `Total5`, `TotalE`, `CostoTotal` |

## Definición SQL (evidencia, tal como está en `sys.sql_modules`)

```sql
CREATE VIEW dbo.V_OtroEgresoIG
AS
SELECT     IdOtroEgreso, NroComprobante, 'E' AS TipoFactura, Fecha, TipoEstado, Proveedor, TotalGral * - 1 AS TotalGral, Total10 / 1.1 * - 1 AS Total10, 
                      Total5 / 1.05 * - 1 AS Total5, TotalE * - 1 AS TotalE, 0 AS CostoTotal
FROM         dbo.V_OtroEgreso
```
