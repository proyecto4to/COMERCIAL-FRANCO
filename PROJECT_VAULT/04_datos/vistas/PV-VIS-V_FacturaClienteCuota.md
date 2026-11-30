---
id: "PV-VIS-V_FacturaClienteCuota"
titulo: "Vista V_FacturaClienteCuota"
tipo: "vista"
nivel: 4
modulos: ["cobranzas"]
estado_conocimiento: "VERIFICADA"
confianza: "alta"
resumen: "Vista sobre M_Cliente, T_FacturaCliente, T_FacturaClienteCuota, T_PagoCliente…."
fuentes: ["04_datos/_extraccion/modulos_sql.md", "04_datos/_extraccion/dependencias.md"]
tags: ["puntov/datos/vista", "modulo/cobranzas"]
generado_por: "herramientas/generar_notas.md"
actualizado: "2026-11-29"
---

# Vista `V_FacturaClienteCuota`

| Dato | Valor |
|---|---|
| Creada / modificada | 2015-08-22 / 2019-12-13 |
| Módulos | [[creditos-y-cobranzas\|Créditos, cuotas y cobranzas]] |
| Lee de | [[PV-TAB-M_Cliente\|M_Cliente]], [[PV-TAB-T_FacturaCliente\|T_FacturaCliente]], [[PV-TAB-T_FacturaClienteCuota\|T_FacturaClienteCuota]], [[PV-TAB-T_PagoCliente\|T_PagoCliente]], [[PV-TAB-T_PagoClienteFactura\|T_PagoClienteFactura]] |
| La usan | — |
| Referencias en el exe | 6 cadenas |
| Columnas | `IdFacturaClienteCuota`, `IdPagoClienteFactura`, `IdFacturaCliente`, `NroFacturaCliente`, `Descripcion`, `NroCuota`, `Fecha`, `MontoCuota`, `SaldoCuota`, `PagoParcial`, `TipoEstado`, `IdPagoCliente`, `NroRecibo`, `FechaRec` |

## Definición SQL (evidencia, tal como está en `sys.sql_modules`)

```sql
CREATE VIEW [dbo].[V_FacturaClienteCuota]
AS
SELECT     dbo.T_FacturaClienteCuota.IdFacturaClienteCuota, dbo.T_PagoClienteFactura.IdPagoClienteFactura, dbo.T_FacturaCliente.IdFacturaCliente, 
                      dbo.T_FacturaCliente.NroFacturaCliente, dbo.M_Cliente.Descripcion, dbo.T_FacturaClienteCuota.NroCuota, dbo.T_FacturaClienteCuota.Fecha, 
                      dbo.T_FacturaClienteCuota.MontoCuota, dbo.T_FacturaClienteCuota.SaldoCuota, dbo.T_FacturaClienteCuota.PagoParcial, dbo.T_FacturaClienteCuota.TipoEstado, 
                      dbo.T_PagoClienteFactura.IdPagoCliente, dbo.T_PagoCliente.NroRecibo, dbo.T_PagoCliente.Fecha AS FechaRec
FROM         dbo.T_FacturaCliente INNER JOIN
                      dbo.T_PagoClienteFactura ON dbo.T_FacturaCliente.IdFacturaCliente = dbo.T_PagoClienteFactura.IdFacturaCliente INNER JOIN
                      dbo.M_Cliente ON dbo.T_FacturaCliente.IdCliente = dbo.M_Cliente.IdCliente INNER JOIN
                      dbo.T_PagoCliente ON dbo.T_PagoClienteFactura.IdPagoCliente = dbo.T_PagoCliente.IdPagoCliente RIGHT OUTER JOIN
                      dbo.T_FacturaClienteCuota ON dbo.T_PagoClienteFactura.IdFacturaClienteCuota = dbo.T_FacturaClienteCuota.IdFacturaClienteCuota
```
