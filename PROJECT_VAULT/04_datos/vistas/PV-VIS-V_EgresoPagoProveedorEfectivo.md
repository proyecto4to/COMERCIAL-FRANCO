---
id: "PV-VIS-V_EgresoPagoProveedorEfectivo"
titulo: "Vista V_EgresoPagoProveedorEfectivo"
tipo: "vista"
nivel: 4
modulos: ["caja"]
estado_conocimiento: "VERIFICADA"
confianza: "alta"
resumen: "Vista sobre M_Proveedor, T_PagoProveedor. Definición renombrada."
fuentes: ["04_datos/_extraccion/modulos_sql.md", "04_datos/_extraccion/dependencias.md"]
tags: ["puntov/datos/vista", "modulo/caja"]
generado_por: "herramientas/generar_notas.md"
actualizado: "2026-11-29"
---

# Vista `V_EgresoPagoProveedorEfectivo`

> ⚠️ **Definición renombrada**: el texto guardado dice `CREATE VIEW VIEW1`. La vista se creó con otro nombre y luego se renombró; regenerarla desde este script crearía otro objeto. Ver [[deuda-tecnica]].

| Dato | Valor |
|---|---|
| Creada / modificada | 2006-09-21 / 2019-12-13 |
| Módulos | [[caja-y-arqueo\|Caja: arqueo, ingresos y egresos]] |
| Lee de | [[PV-TAB-M_Proveedor\|M_Proveedor]], [[PV-TAB-T_PagoProveedor\|T_PagoProveedor]] |
| La usan | [[PV-VIS-V_Egreso\|V_Egreso]] |
| Referencias en el exe | 0 cadenas (ninguna: probablemente la usan informes .rpt externos) |
| Columnas | `TipoTransaccion`, `TipoEgreso`, `NroRecibo`, `Fecha`, `NroAuxiliar`, `Descripcion`, `TipoEstado`, `MontoEfectivo` |

## Definición SQL (evidencia, tal como está en `sys.sql_modules`)

```sql
CREATE VIEW dbo.VIEW1
AS
SELECT     'E' AS TipoTransaccion, 'PE' AS TipoEgreso, dbo.T_PagoProveedor.NroRecibo, dbo.T_PagoProveedor.Fecha, '0' AS NroAuxiliar, 
                      dbo.M_Proveedor.Descripcion, 'S' AS TipoEstado, dbo.T_PagoProveedor.MontoEfectivo
FROM         dbo.T_PagoProveedor INNER JOIN
                      dbo.M_Proveedor ON dbo.T_PagoProveedor.IdProveedor = dbo.M_Proveedor.IdProveedor
```
