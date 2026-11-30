---
id: "PV-VIS-V_IngresoFacturaCliente"
titulo: "Vista V_IngresoFacturaCliente"
tipo: "vista"
nivel: 4
modulos: ["caja"]
estado_conocimiento: "VERIFICADA"
confianza: "alta"
resumen: "Vista sobre M_Cliente, V_FacturaCliente."
fuentes: ["04_datos/_extraccion/modulos_sql.md", "04_datos/_extraccion/dependencias.md"]
tags: ["puntov/datos/vista", "modulo/caja"]
generado_por: "herramientas/generar_notas.md"
actualizado: "2026-11-29"
---

# Vista `V_IngresoFacturaCliente`

| Dato | Valor |
|---|---|
| Creada / modificada | 2006-09-21 / 2019-12-13 |
| Módulos | [[caja-y-arqueo\|Caja: arqueo, ingresos y egresos]] |
| Lee de | [[PV-TAB-M_Cliente\|M_Cliente]], [[PV-VIS-V_FacturaCliente\|V_FacturaCliente]] |
| La usan | [[PV-VIS-V_Ingreso\|V_Ingreso]] |
| Referencias en el exe | 0 cadenas (ninguna: probablemente la usan informes .rpt externos) |
| Columnas | `TipoTransaccion`, `TipoIngreso`, `NroFacturaCliente`, `FechaCanc`, `NroAuxiliar`, `Descripcion`, `TipoEstado`, `TotalGral` |

## Definición SQL (evidencia, tal como está en `sys.sql_modules`)

```sql
CREATE VIEW dbo.V_IngresoFacturaCliente
AS
SELECT     'I' AS TipoTransaccion, 'VC' AS TipoIngreso, dbo.V_FacturaCliente.NroFacturaCliente, dbo.V_FacturaCliente.FechaCanc, '0' AS NroAuxiliar, 
                      dbo.M_Cliente.Descripcion, dbo.V_FacturaCliente.TipoEstado, dbo.V_FacturaCliente.TotalGral
FROM         dbo.V_FacturaCliente INNER JOIN
                      dbo.M_Cliente ON dbo.V_FacturaCliente.IdCliente = dbo.M_Cliente.IdCliente
WHERE     (dbo.V_FacturaCliente.TipoFactura = 'C') AND (dbo.V_FacturaCliente.TipoEstado = 'S')
```
