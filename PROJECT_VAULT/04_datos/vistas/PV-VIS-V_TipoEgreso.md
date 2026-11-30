---
id: "PV-VIS-V_TipoEgreso"
titulo: "Vista V_TipoEgreso"
tipo: "vista"
nivel: 4
modulos: ["caja"]
estado_conocimiento: "VERIFICADA"
confianza: "alta"
resumen: "Vista sobre M_TipoEgreso, M_TipoGrupoEgreso."
fuentes: ["04_datos/_extraccion/modulos_sql.md", "04_datos/_extraccion/dependencias.md"]
tags: ["puntov/datos/vista", "modulo/caja"]
generado_por: "herramientas/generar_notas.md"
actualizado: "2026-11-29"
---

# Vista `V_TipoEgreso`

| Dato | Valor |
|---|---|
| Creada / modificada | 2009-12-29 / 2019-12-13 |
| Módulos | [[caja-y-arqueo\|Caja: arqueo, ingresos y egresos]] |
| Lee de | [[PV-TAB-M_TipoEgreso\|M_TipoEgreso]], [[PV-TAB-M_TipoGrupoEgreso\|M_TipoGrupoEgreso]] |
| La usan | — |
| Referencias en el exe | 0 cadenas (ninguna: probablemente la usan informes .rpt externos) |
| Columnas | `IdTipoEgreso`, `TipoEgreso` |

## Definición SQL (evidencia, tal como está en `sys.sql_modules`)

```sql
CREATE VIEW dbo.V_TipoEgreso
AS
SELECT     TOP 100 PERCENT dbo.M_TipoEgreso.IdTipoEgreso, 
                      dbo.M_TipoEgreso.Descripcion + '  ==>>  ' + dbo.M_TipoGrupoEgreso.Descripcion AS TipoEgreso
FROM         dbo.M_TipoGrupoEgreso INNER JOIN
                      dbo.M_TipoEgreso ON dbo.M_TipoGrupoEgreso.IdTipoGrupoEgreso = dbo.M_TipoEgreso.IdTipoGrupoEgreso
ORDER BY dbo.M_TipoEgreso.Descripcion + '  ==>>  ' + dbo.M_TipoGrupoEgreso.Descripcion
```
