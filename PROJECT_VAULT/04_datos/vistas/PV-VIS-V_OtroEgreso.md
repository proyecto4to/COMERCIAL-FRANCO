---
id: "PV-VIS-V_OtroEgreso"
titulo: "Vista V_OtroEgreso"
tipo: "vista"
nivel: 4
modulos: ["caja"]
estado_conocimiento: "VERIFICADA"
confianza: "alta"
resumen: "Vista sobre M_ProveedorEgreso, M_TipoEgreso, M_TipoGrupoEgreso, T_OtroEgreso."
fuentes: ["04_datos/_extraccion/modulos_sql.md", "04_datos/_extraccion/dependencias.md"]
tags: ["puntov/datos/vista", "modulo/caja"]
generado_por: "herramientas/generar_notas.md"
actualizado: "2026-11-29"
---

# Vista `V_OtroEgreso`

| Dato | Valor |
|---|---|
| Creada / modificada | 2009-12-29 / 2019-12-13 |
| Módulos | [[caja-y-arqueo\|Caja: arqueo, ingresos y egresos]] |
| Lee de | [[PV-TAB-M_ProveedorEgreso\|M_ProveedorEgreso]], [[PV-TAB-M_TipoEgreso\|M_TipoEgreso]], [[PV-TAB-M_TipoGrupoEgreso\|M_TipoGrupoEgreso]], [[PV-TAB-T_OtroEgreso\|T_OtroEgreso]] |
| La usan | [[PV-VIS-V_ArqueoIE\|V_ArqueoIE]], [[PV-VIS-V_OtroEgresoIG\|V_OtroEgresoIG]] |
| Referencias en el exe | 9 cadenas |
| Columnas | `IdOtroEgreso`, `NroComprobante`, `Fecha`, `IdProveedorEgreso`, `Proveedor`, `RUC`, `IdTipoGrupoEgreso`, `TipoGrupoEgreso`, `IdTipoEgreso`, `TipoEgreso`, `TotalE`, `Total5`, `Total10`, `TotalGral`, `Obs`, `TipoEstado`, `IdArqueo`, `IdUsuario`, `FechaReg` |

## Definición SQL (evidencia, tal como está en `sys.sql_modules`)

```sql
CREATE VIEW dbo.V_OtroEgreso
AS
SELECT     TOP (100) PERCENT dbo.T_OtroEgreso.IdOtroEgreso, dbo.T_OtroEgreso.NroComprobante, dbo.T_OtroEgreso.Fecha, dbo.M_ProveedorEgreso.IdProveedorEgreso, 
                      dbo.M_ProveedorEgreso.Descripcion AS Proveedor, dbo.M_ProveedorEgreso.RUC, dbo.M_TipoEgreso.IdTipoGrupoEgreso, 
                      dbo.M_TipoGrupoEgreso.Descripcion AS TipoGrupoEgreso, dbo.T_OtroEgreso.IdTipoEgreso, dbo.M_TipoEgreso.Descripcion AS TipoEgreso, dbo.T_OtroEgreso.TotalE, 
                      dbo.T_OtroEgreso.Total5, dbo.T_OtroEgreso.Total10, dbo.T_OtroEgreso.TotalE + dbo.T_OtroEgreso.Total5 + dbo.T_OtroEgreso.Total10 AS TotalGral, 
                      dbo.T_OtroEgreso.Obs, dbo.T_OtroEgreso.TipoEstado, dbo.T_OtroEgreso.IdArqueo, dbo.T_OtroEgreso.IdUsuario, dbo.T_OtroEgreso.FechaReg
FROM         dbo.M_ProveedorEgreso INNER JOIN
                      dbo.T_OtroEgreso ON dbo.M_ProveedorEgreso.IdProveedorEgreso = dbo.T_OtroEgreso.IdProveedorEgreso LEFT OUTER JOIN
                      dbo.M_TipoGrupoEgreso RIGHT OUTER JOIN
                      dbo.M_TipoEgreso ON dbo.M_TipoGrupoEgreso.IdTipoGrupoEgreso = dbo.M_TipoEgreso.IdTipoGrupoEgreso ON 
                      dbo.T_OtroEgreso.IdTipoEgreso = dbo.M_TipoEgreso.IdTipoEgreso
ORDER BY dbo.T_OtroEgreso.Fecha DESC
```
