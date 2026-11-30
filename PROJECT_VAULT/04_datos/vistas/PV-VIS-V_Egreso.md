---
id: "PV-VIS-V_Egreso"
titulo: "Vista V_Egreso"
tipo: "vista"
nivel: 4
modulos: ["caja"]
estado_conocimiento: "VERIFICADA"
confianza: "alta"
resumen: "Vista sobre V_EgresoFacturaProveedor, V_EgresoOtroEgreso, V_EgresoPagoProveedorCheque, V_EgresoPagoProveedorEfectivo…. Definición renombrada."
fuentes: ["04_datos/_extraccion/modulos_sql.md", "04_datos/_extraccion/dependencias.md"]
tags: ["puntov/datos/vista", "modulo/caja"]
generado_por: "herramientas/generar_notas.md"
actualizado: "2026-11-29"
---

# Vista `V_Egreso`

> ⚠️ **Definición renombrada**: el texto guardado dice `CREATE VIEW VIEW1`. La vista se creó con otro nombre y luego se renombró; regenerarla desde este script crearía otro objeto. Ver [[deuda-tecnica]].

| Dato | Valor |
|---|---|
| Creada / modificada | 2006-09-21 / 2019-12-13 |
| Módulos | [[caja-y-arqueo\|Caja: arqueo, ingresos y egresos]] |
| Lee de | [[PV-VIS-V_EgresoFacturaProveedor\|V_EgresoFacturaProveedor]], [[PV-VIS-V_EgresoOtroEgreso\|V_EgresoOtroEgreso]], [[PV-VIS-V_EgresoPagoProveedorCheque\|V_EgresoPagoProveedorCheque]], [[PV-VIS-V_EgresoPagoProveedorEfectivo\|V_EgresoPagoProveedorEfectivo]], [[PV-VIS-V_EgresoPagoProveedorNotaCredito\|V_EgresoPagoProveedorNotaCredito]] |
| La usan | [[PV-VIS-V_IngresoEgreso\|V_IngresoEgreso]] |
| Referencias en el exe | 0 cadenas (ninguna: probablemente la usan informes .rpt externos) |
| Columnas | `TipoTransaccion`, `TipoEgreso`, `NroFacturaProveedor`, `FechaCanc`, `NroAuxiliar`, `Descripcion`, `TipoEstado`, `TotalGral` |

## Definición SQL (evidencia, tal como está en `sys.sql_modules`)

```sql
CREATE VIEW dbo.VIEW1
AS
SELECT     dbo.V_EgresoFacturaProveedor.*
FROM         dbo.V_EgresoFacturaProveedor
UNION ALL
SELECT     dbo.V_EgresoOtroEgreso.*
FROM         dbo.V_EgresoOtroEgreso
UNION ALL
SELECT     dbo.V_EgresoPagoProveedorCheque.*
FROM         dbo.V_EgresoPagoProveedorCheque
UNION ALL
SELECT     dbo.V_EgresoPagoProveedorEfectivo.*
FROM         dbo.V_EgresoPagoProveedorEfectivo
UNION ALL
SELECT     dbo.V_EgresoPagoProveedorNotaCredito.*
FROM         dbo.V_EgresoPagoProveedorNotaCredito
```
