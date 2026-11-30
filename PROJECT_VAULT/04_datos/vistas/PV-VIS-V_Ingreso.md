---
id: "PV-VIS-V_Ingreso"
titulo: "Vista V_Ingreso"
tipo: "vista"
nivel: 4
modulos: ["caja"]
estado_conocimiento: "VERIFICADA"
confianza: "alta"
resumen: "Vista sobre V_IngresoDevolucionCliente, V_IngresoFacturaCliente, V_IngresoPagoClienteCheque, V_IngresoPagoClienteEfectivo…. Definición renombrada."
fuentes: ["04_datos/_extraccion/modulos_sql.md", "04_datos/_extraccion/dependencias.md"]
tags: ["puntov/datos/vista", "modulo/caja"]
generado_por: "herramientas/generar_notas.md"
actualizado: "2026-11-29"
---

# Vista `V_Ingreso`

> ⚠️ **Definición renombrada**: el texto guardado dice `CREATE VIEW VIEW1`. La vista se creó con otro nombre y luego se renombró; regenerarla desde este script crearía otro objeto. Ver [[deuda-tecnica]].

| Dato | Valor |
|---|---|
| Creada / modificada | 2006-09-21 / 2019-12-13 |
| Módulos | [[caja-y-arqueo\|Caja: arqueo, ingresos y egresos]] |
| Lee de | [[PV-VIS-V_IngresoDevolucionCliente\|V_IngresoDevolucionCliente]], [[PV-VIS-V_IngresoFacturaCliente\|V_IngresoFacturaCliente]], [[PV-VIS-V_IngresoPagoClienteCheque\|V_IngresoPagoClienteCheque]], [[PV-VIS-V_IngresoPagoClienteEfectivo\|V_IngresoPagoClienteEfectivo]], [[PV-VIS-V_IngresoPagoClienteNotaCredito\|V_IngresoPagoClienteNotaCredito]] |
| La usan | [[PV-VIS-V_IngresoEgreso\|V_IngresoEgreso]] |
| Referencias en el exe | 0 cadenas (ninguna: probablemente la usan informes .rpt externos) |
| Columnas | `TipoTransaccion`, `TipoIngreso`, `NroDevolucionCliente`, `Fecha`, `NroAuxiliar`, `Descripcion`, `TipoEstado`, `TotalGral` |

## Definición SQL (evidencia, tal como está en `sys.sql_modules`)

```sql
CREATE VIEW dbo.VIEW1
AS
SELECT     dbo.V_IngresoDevolucionCliente.*
FROM         dbo.V_IngresoDevolucionCliente
UNION ALL
SELECT     dbo.V_IngresoFacturaCliente.*
FROM         dbo.V_IngresoFacturaCliente
UNION ALL
SELECT     dbo.V_IngresoPagoClienteCheque.*
FROM         dbo.V_IngresoPagoClienteCheque
UNION ALL
SELECT     dbo.V_IngresoPagoClienteEfectivo.*
FROM         dbo.V_IngresoPagoClienteEfectivo
UNION ALL
SELECT     dbo.V_IngresoPagoClienteNotaCredito.*
FROM         dbo.V_IngresoPagoClienteNotaCredito
```
