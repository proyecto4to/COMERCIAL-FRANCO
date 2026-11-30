---
id: "PV-VIS-V_PagoClienteEF"
titulo: "Vista V_PagoClienteEF"
tipo: "vista"
nivel: 4
modulos: ["cobranzas"]
estado_conocimiento: "VERIFICADA"
confianza: "alta"
resumen: "Vista sobre T_PagoCliente."
fuentes: ["04_datos/_extraccion/modulos_sql.md", "04_datos/_extraccion/dependencias.md"]
tags: ["puntov/datos/vista", "modulo/cobranzas"]
generado_por: "herramientas/generar_notas.md"
actualizado: "2026-11-29"
---

# Vista `V_PagoClienteEF`

| Dato | Valor |
|---|---|
| Creada / modificada | 2012-01-31 / 2019-12-13 |
| Módulos | [[creditos-y-cobranzas\|Créditos, cuotas y cobranzas]] |
| Lee de | [[PV-TAB-T_PagoCliente\|T_PagoCliente]] |
| La usan | [[PV-VIS-V_PagoClienteCompleto\|V_PagoClienteCompleto]] |
| Referencias en el exe | 2 cadenas |
| Columnas | `Tipo`, `IdPagoCliente2`, `IdPagoCliente`, `NroRecibo`, `Fecha`, `MontoEfectivo` |

## Definición SQL (evidencia, tal como está en `sys.sql_modules`)

```sql
CREATE VIEW dbo.V_PagoClienteEF AS SELECT     'E' AS Tipo, IdPagoCliente AS IdPagoCliente2, IdPagoCliente, NroRecibo, Fecha, MontoEfectivo FROM         dbo.T_PagoCliente
```
