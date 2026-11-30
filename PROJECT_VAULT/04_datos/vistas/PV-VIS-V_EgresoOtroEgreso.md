---
id: "PV-VIS-V_EgresoOtroEgreso"
titulo: "Vista V_EgresoOtroEgreso"
tipo: "vista"
nivel: 4
modulos: ["caja"]
estado_conocimiento: "VERIFICADA"
confianza: "alta"
resumen: "Vista sobre T_OtroEgreso."
fuentes: ["04_datos/_extraccion/modulos_sql.md", "04_datos/_extraccion/dependencias.md"]
tags: ["puntov/datos/vista", "modulo/caja"]
generado_por: "herramientas/generar_notas.md"
actualizado: "2026-11-29"
---

# Vista `V_EgresoOtroEgreso`

| Dato | Valor |
|---|---|
| Creada / modificada | 2006-09-21 / 2019-12-13 |
| Módulos | [[caja-y-arqueo\|Caja: arqueo, ingresos y egresos]] |
| Lee de | [[PV-TAB-T_OtroEgreso\|T_OtroEgreso]] |
| La usan | [[PV-VIS-V_Egreso\|V_Egreso]] |
| Referencias en el exe | 0 cadenas (ninguna: probablemente la usan informes .rpt externos) |
| Columnas | `TipoTransaccion`, `TipoEgreso`, `NroComprobante`, `Fecha`, `NorAuxiliar`, `Descripcion`, `TipoEstado`, `TotalGral` |

## Definición SQL (evidencia, tal como está en `sys.sql_modules`)

```sql
CREATE VIEW dbo.V_EgresoOtroEgreso
AS
SELECT     'E' AS TipoTransaccion, 'OE' AS TipoEgreso, NroComprobante, Fecha, '0' AS NorAuxiliar, Descripcion, TipoEstado, TotalGral
FROM         dbo.T_OtroEgreso
```
