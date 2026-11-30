---
id: "PV-VIS-V_PagoClienteNotaCredito"
titulo: "Vista V_PagoClienteNotaCredito"
tipo: "vista"
nivel: 4
modulos: ["cobranzas"]
estado_conocimiento: "VERIFICADA"
confianza: "alta"
resumen: "Vista sobre T_PagoClienteNotaCredito, V_NotaCreditoCliente."
fuentes: ["04_datos/_extraccion/modulos_sql.md", "04_datos/_extraccion/dependencias.md"]
tags: ["puntov/datos/vista", "modulo/cobranzas"]
generado_por: "herramientas/generar_notas.md"
actualizado: "2026-11-29"
---

# Vista `V_PagoClienteNotaCredito`

| Dato | Valor |
|---|---|
| Creada / modificada | 2006-09-20 / 2020-07-21 |
| Módulos | [[creditos-y-cobranzas\|Créditos, cuotas y cobranzas]] |
| Lee de | [[PV-TAB-T_PagoClienteNotaCredito\|T_PagoClienteNotaCredito]], [[PV-VIS-V_NotaCreditoCliente\|V_NotaCreditoCliente]] |
| La usan | — |
| Referencias en el exe | 4 cadenas |
| Columnas | `IdPagoClienteNotaCredito`, `IdPagoCliente`, `NroNotaCreditoCliente`, `Fecha`, `IdCliente`, `TotalGral`, `IdNotaCreditoCliente`, `IdUsuario` |

## Definición SQL (evidencia, tal como está en `sys.sql_modules`)

```sql
CREATE VIEW dbo.V_PagoClienteNotaCredito
AS
SELECT     dbo.T_PagoClienteNotaCredito.IdPagoClienteNotaCredito, dbo.T_PagoClienteNotaCredito.IdPagoCliente, dbo.V_NotaCreditoCliente.NroNotaCreditoCliente, dbo.V_NotaCreditoCliente.Fecha, 
                      dbo.V_NotaCreditoCliente.IdCliente, dbo.V_NotaCreditoCliente.TotalGral, dbo.V_NotaCreditoCliente.IdNotaCreditoCliente, dbo.T_PagoClienteNotaCredito.IdUsuario
FROM         dbo.T_PagoClienteNotaCredito INNER JOIN
                      dbo.V_NotaCreditoCliente ON dbo.T_PagoClienteNotaCredito.IdNotaCreditoCliente = dbo.V_NotaCreditoCliente.IdNotaCreditoCliente
```
