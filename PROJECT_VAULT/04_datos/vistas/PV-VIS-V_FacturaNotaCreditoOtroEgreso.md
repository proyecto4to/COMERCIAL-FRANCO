---
id: "PV-VIS-V_FacturaNotaCreditoOtroEgreso"
titulo: "Vista V_FacturaNotaCreditoOtroEgreso"
tipo: "vista"
nivel: 4
modulos: ["caja"]
estado_conocimiento: "VERIFICADA"
confianza: "alta"
resumen: "Vista sobre V_FacturaNotaCreditoIG, V_OtroEgresoIG. Definición renombrada."
fuentes: ["04_datos/_extraccion/modulos_sql.md", "04_datos/_extraccion/dependencias.md"]
tags: ["puntov/datos/vista", "modulo/caja"]
generado_por: "herramientas/generar_notas.md"
actualizado: "2026-11-29"
---

# Vista `V_FacturaNotaCreditoOtroEgreso`

> ⚠️ **Definición renombrada**: el texto guardado dice `CREATE VIEW VIEW1`. La vista se creó con otro nombre y luego se renombró; regenerarla desde este script crearía otro objeto. Ver [[deuda-tecnica]].

| Dato | Valor |
|---|---|
| Creada / modificada | 2010-01-14 / 2019-12-13 |
| Módulos | [[caja-y-arqueo\|Caja: arqueo, ingresos y egresos]] |
| Lee de | [[PV-VIS-V_FacturaNotaCreditoIG\|V_FacturaNotaCreditoIG]], [[PV-VIS-V_OtroEgresoIG\|V_OtroEgresoIG]] |
| La usan | — |
| Referencias en el exe | 0 cadenas (ninguna: probablemente la usan informes .rpt externos) |
| Columnas | `IdOtroEgreso`, `NroComprobante`, `TipoFactura`, `Fecha`, `TipoEstado`, `Proveedor`, `TotalGral`, `Total10`, `Total5`, `TotalE`, `CostoTotal` |

## Definición SQL (evidencia, tal como está en `sys.sql_modules`)

```sql
CREATE VIEW dbo.VIEW1
AS
SELECT     IdOtroEgreso, NroComprobante, TipoFactura, Fecha, TipoEstado, Proveedor, TotalGral, Total10, Total5, TotalE, CostoTotal
FROM         dbo.V_OtroEgresoIG
UNION ALL
SELECT     IdFacturaCliente, NroFacturaCliente, TipoFactura, Fecha, TipoEstado, Descripcion, TotalGral, TotalGral10, TotalGral5, TotalGralE, TotalCosto
FROM         dbo.V_FacturaNotaCreditoIG
```
