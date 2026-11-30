---
id: "PV-VIS-V_EgresoFacturaProveedor"
titulo: "Vista V_EgresoFacturaProveedor"
tipo: "vista"
nivel: 4
modulos: ["caja"]
estado_conocimiento: "VERIFICADA"
confianza: "alta"
resumen: "Vista sobre M_Proveedor, V_FacturaProveedor. Definición renombrada."
fuentes: ["04_datos/_extraccion/modulos_sql.md", "04_datos/_extraccion/dependencias.md"]
tags: ["puntov/datos/vista", "modulo/caja"]
generado_por: "herramientas/generar_notas.md"
actualizado: "2026-11-29"
---

# Vista `V_EgresoFacturaProveedor`

> ⚠️ **Definición renombrada**: el texto guardado dice `CREATE VIEW V_EgresoPagoProveedorEfectivo`. La vista se creó con otro nombre y luego se renombró; regenerarla desde este script crearía otro objeto. Ver [[deuda-tecnica]].

| Dato | Valor |
|---|---|
| Creada / modificada | 2006-09-21 / 2019-12-13 |
| Módulos | [[caja-y-arqueo\|Caja: arqueo, ingresos y egresos]] |
| Lee de | [[PV-TAB-M_Proveedor\|M_Proveedor]], [[PV-VIS-V_FacturaProveedor\|V_FacturaProveedor]] |
| La usan | [[PV-VIS-V_Egreso\|V_Egreso]] |
| Referencias en el exe | 0 cadenas (ninguna: probablemente la usan informes .rpt externos) |
| Columnas | `TipoTransaccion`, `TipoEgreso`, `NroFacturaProveedor`, `FechaCanc`, `NroAuxiliar`, `Descripcion`, `TipoEstado`, `TotalGral` |

## Definición SQL (evidencia, tal como está en `sys.sql_modules`)

```sql
CREATE VIEW dbo.V_EgresoPagoProveedorEfectivo
AS
SELECT     'E' AS TipoTransaccion, 'CC' AS TipoEgreso, dbo.V_FacturaProveedor.NroFacturaProveedor, dbo.V_FacturaProveedor.FechaCanc, '0' AS NroAuxiliar, 
                      dbo.M_Proveedor.Descripcion, dbo.V_FacturaProveedor.TipoEstado, dbo.V_FacturaProveedor.TotalGral
FROM         dbo.V_FacturaProveedor INNER JOIN
                      dbo.M_Proveedor ON dbo.V_FacturaProveedor.IdProveedor = dbo.M_Proveedor.IdProveedor
WHERE     (dbo.V_FacturaProveedor.TipoFactura = 'C') AND (dbo.V_FacturaProveedor.TipoEstado = 'S')
```
