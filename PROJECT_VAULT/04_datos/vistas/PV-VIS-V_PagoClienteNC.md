---
id: "PV-VIS-V_PagoClienteNC"
titulo: "Vista V_PagoClienteNC"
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

# Vista `V_PagoClienteNC`

| Dato | Valor |
|---|---|
| Creada / modificada | 2012-01-31 / 2019-12-13 |
| Módulos | [[creditos-y-cobranzas\|Créditos, cuotas y cobranzas]] |
| Lee de | [[PV-TAB-T_PagoClienteNotaCredito\|T_PagoClienteNotaCredito]], [[PV-VIS-V_NotaCreditoCliente\|V_NotaCreditoCliente]] |
| La usan | [[PV-VIS-V_PagoClienteCompleto\|V_PagoClienteCompleto]] |
| Referencias en el exe | 2 cadenas |
| Columnas | `Tipo`, `IdTransaccion`, `IdPagoCliente`, `Descripcion`, `Fecha`, `TotalGral` |

## Definición SQL (evidencia, tal como está en `sys.sql_modules`)

```sql
CREATE VIEW dbo.V_PagoClienteNC AS SELECT     'N' AS Tipo, dbo.V_NotaCreditoCliente.IdNotaCreditoCliente AS IdTransaccion, dbo.T_PagoClienteNotaCredito.IdPagoCliente,  dbo.V_NotaCreditoCliente.NroNotaCreditoCliente AS Descripcion, dbo.V_NotaCreditoCliente.Fecha, dbo.V_NotaCreditoCliente.TotalGral FROM dbo.V_NotaCreditoCliente INNER JOIN dbo.T_PagoClienteNotaCredito ON dbo.V_NotaCreditoCliente.IdNotaCreditoCliente = dbo.T_PagoClienteNotaCredito.IdNotaCreditoCliente
```
