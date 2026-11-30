---
id: "PV-VIS-V_FiltroEspecialAjustePositivo"
titulo: "Vista V_FiltroEspecialAjustePositivo"
tipo: "vista"
nivel: 4
modulos: ["stock"]
estado_conocimiento: "VERIFICADA"
confianza: "alta"
resumen: "Vista sobre M_Producto, M_TipoAjustePositivo, T_AjustePositivo, T_AjustePositivoDetalle."
fuentes: ["04_datos/_extraccion/modulos_sql.md", "04_datos/_extraccion/dependencias.md"]
tags: ["puntov/datos/vista", "modulo/stock"]
generado_por: "herramientas/generar_notas.md"
actualizado: "2026-11-29"
---

# Vista `V_FiltroEspecialAjustePositivo`

| Dato | Valor |
|---|---|
| Creada / modificada | 2015-08-16 / 2019-12-13 |
| Módulos | [[productos-y-stock\|Productos, precios y stock]] |
| Lee de | [[PV-TAB-M_Producto\|M_Producto]], [[PV-TAB-M_TipoAjustePositivo\|M_TipoAjustePositivo]], [[PV-TAB-T_AjustePositivo\|T_AjustePositivo]], [[PV-TAB-T_AjustePositivoDetalle\|T_AjustePositivoDetalle]] |
| La usan | — |
| Referencias en el exe | 2 cadenas |
| Columnas | `IdAjustePositivo`, `NroAjustePositivo`, `Fecha`, `Descripcion`, `DescripcionAjustePositivo`, `Cantidad`, `CodigoBarra`, `DescripcionProducto`, `PrecioUnitario`, `FechaReg` |

## Definición SQL (evidencia, tal como está en `sys.sql_modules`)

```sql
CREATE VIEW [dbo].[V_FiltroEspecialAjustePositivo]
AS
SELECT     dbo.T_AjustePositivo.IdAjustePositivo, dbo.T_AjustePositivo.NroAjustePositivo, dbo.T_AjustePositivo.Fecha, dbo.M_TipoAjustePositivo.Descripcion, 
                      dbo.T_AjustePositivo.Descripcion AS DescripcionAjustePositivo, dbo.T_AjustePositivoDetalle.Cantidad, dbo.M_Producto.CodigoBarra, 
                      dbo.M_Producto.Descripcion AS DescripcionProducto, dbo.T_AjustePositivoDetalle.PrecioUnitario, dbo.T_AjustePositivo.FechaReg
FROM         dbo.T_AjustePositivo INNER JOIN
                      dbo.T_AjustePositivoDetalle ON dbo.T_AjustePositivo.IdAjustePositivo = dbo.T_AjustePositivoDetalle.IdAjustePositivo INNER JOIN
                      dbo.M_Producto ON dbo.T_AjustePositivoDetalle.IdProducto = dbo.M_Producto.IdProducto LEFT OUTER JOIN
                      dbo.M_TipoAjustePositivo ON dbo.T_AjustePositivo.IdTipoAjustePositivo = dbo.M_TipoAjustePositivo.IdTipoAjustePositivo
GROUP BY dbo.T_AjustePositivo.IdAjustePositivo, dbo.T_AjustePositivo.NroAjustePositivo, dbo.T_AjustePositivo.Fecha, dbo.M_TipoAjustePositivo.Descripcion, 
                      dbo.T_AjustePositivo.Descripcion, dbo.T_AjustePositivoDetalle.Cantidad, dbo.M_Producto.CodigoBarra, dbo.M_Producto.Descripcion, 
                      dbo.T_AjustePositivoDetalle.PrecioUnitario, dbo.T_AjustePositivo.FechaReg
```
