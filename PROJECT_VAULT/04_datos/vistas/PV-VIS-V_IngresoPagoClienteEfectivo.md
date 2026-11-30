---
id: "PV-VIS-V_IngresoPagoClienteEfectivo"
titulo: "Vista V_IngresoPagoClienteEfectivo"
tipo: "vista"
nivel: 4
modulos: ["caja"]
estado_conocimiento: "VERIFICADA"
confianza: "alta"
resumen: "Vista sobre M_Cliente, T_PagoCliente. Definición renombrada."
fuentes: ["04_datos/_extraccion/modulos_sql.md", "04_datos/_extraccion/dependencias.md"]
tags: ["puntov/datos/vista", "modulo/caja"]
generado_por: "herramientas/generar_notas.md"
actualizado: "2026-11-29"
---

# Vista `V_IngresoPagoClienteEfectivo`

> ⚠️ **Definición renombrada**: el texto guardado dice `CREATE VIEW V_IngrPagoClienteEfectivo`. La vista se creó con otro nombre y luego se renombró; regenerarla desde este script crearía otro objeto. Ver [[deuda-tecnica]].

| Dato | Valor |
|---|---|
| Creada / modificada | 2006-09-21 / 2019-12-13 |
| Módulos | [[caja-y-arqueo\|Caja: arqueo, ingresos y egresos]] |
| Lee de | [[PV-TAB-M_Cliente\|M_Cliente]], [[PV-TAB-T_PagoCliente\|T_PagoCliente]] |
| La usan | [[PV-VIS-V_Ingreso\|V_Ingreso]] |
| Referencias en el exe | 0 cadenas (ninguna: probablemente la usan informes .rpt externos) |
| Columnas | `TipoTransaccion`, `TipoIngreso`, `NroRecibo`, `Fecha`, `NroAuxiliar`, `Descripcion`, `TipoEstado`, `MontoEfectivo` |

## Definición SQL (evidencia, tal como está en `sys.sql_modules`)

```sql
CREATE VIEW dbo.V_IngrPagoClienteEfectivo
AS
SELECT     'I' AS TipoTransaccion, 'PE' AS TipoIngreso, dbo.T_PagoCliente.NroRecibo, dbo.T_PagoCliente.Fecha, '0' AS NroAuxiliar, dbo.M_Cliente.Descripcion, 
                      'S' AS TipoEstado, dbo.T_PagoCliente.MontoEfectivo
FROM         dbo.T_PagoCliente INNER JOIN
                      dbo.M_Cliente ON dbo.T_PagoCliente.IdCliente = dbo.M_Cliente.IdCliente
```
