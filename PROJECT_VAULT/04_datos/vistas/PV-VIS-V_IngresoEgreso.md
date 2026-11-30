---
id: "PV-VIS-V_IngresoEgreso"
titulo: "Vista V_IngresoEgreso"
tipo: "vista"
nivel: 4
modulos: ["caja"]
estado_conocimiento: "VERIFICADA"
confianza: "alta"
resumen: "Vista sobre V_Egreso, V_Ingreso."
fuentes: ["04_datos/_extraccion/modulos_sql.md", "04_datos/_extraccion/dependencias.md"]
tags: ["puntov/datos/vista", "modulo/caja"]
generado_por: "herramientas/generar_notas.md"
actualizado: "2026-11-29"
---

# Vista `V_IngresoEgreso`

| Dato | Valor |
|---|---|
| Creada / modificada | 2006-09-22 / 2019-12-13 |
| Módulos | [[caja-y-arqueo\|Caja: arqueo, ingresos y egresos]] |
| Lee de | [[PV-VIS-V_Egreso\|V_Egreso]], [[PV-VIS-V_Ingreso\|V_Ingreso]] |
| La usan | — |
| Referencias en el exe | 0 cadenas (ninguna: probablemente la usan informes .rpt externos) |
| Columnas | `TipoTransaccion`, `TipoIngreso`, `NroDevolucionCliente`, `Fecha`, `NroAuxiliar`, `Descripcion`, `TipoEstado`, `TotalGral` |

## Definición SQL (evidencia, tal como está en `sys.sql_modules`)

```sql
CREATE VIEW dbo.V_IngresoEgreso
AS
SELECT     dbo.V_Ingreso.*
FROM         dbo.V_Ingreso
UNION ALL
SELECT     dbo.V_Egreso.*
FROM         dbo.V_Egreso
```
