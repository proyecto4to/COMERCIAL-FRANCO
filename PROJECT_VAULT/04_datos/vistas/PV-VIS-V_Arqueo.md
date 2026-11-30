---
id: "PV-VIS-V_Arqueo"
titulo: "Vista V_Arqueo"
tipo: "vista"
nivel: 4
modulos: ["caja"]
estado_conocimiento: "VERIFICADA"
confianza: "alta"
resumen: "Vista sobre S_Usuario, T_Arqueo."
fuentes: ["04_datos/_extraccion/modulos_sql.md", "04_datos/_extraccion/dependencias.md"]
tags: ["puntov/datos/vista", "modulo/caja"]
generado_por: "herramientas/generar_notas.md"
actualizado: "2026-11-29"
---

# Vista `V_Arqueo`

| Dato | Valor |
|---|---|
| Creada / modificada | 2019-10-25 / 2019-12-13 |
| Módulos | [[caja-y-arqueo\|Caja: arqueo, ingresos y egresos]] |
| Lee de | [[PV-TAB-S_Usuario\|S_Usuario]], [[PV-TAB-T_Arqueo\|T_Arqueo]] |
| La usan | — |
| Referencias en el exe | 8 cadenas |
| Columnas | `IdArqueo`, `NroArqueo`, `FechaHoraApertura`, `FechaHoraCierre`, `IdUsuarioArqueo`, `Descripcion`, `MontoApertura`, `Obs`, `TipoEstado` |

## Definición SQL (evidencia, tal como está en `sys.sql_modules`)

```sql
CREATE VIEW dbo.V_Arqueo
AS
SELECT     dbo.T_Arqueo.IdArqueo, dbo.T_Arqueo.NroArqueo, dbo.T_Arqueo.FechaHoraApertura, dbo.T_Arqueo.FechaHoraCierre, dbo.T_Arqueo.IdUsuarioArqueo, 
                      dbo.S_Usuario.Descripcion, dbo.T_Arqueo.MontoApertura, dbo.T_Arqueo.Obs, dbo.T_Arqueo.TipoEstado
FROM         dbo.T_Arqueo LEFT OUTER JOIN
                      dbo.S_Usuario ON dbo.T_Arqueo.IdUsuarioArqueo = dbo.S_Usuario.IdUsuario
```
