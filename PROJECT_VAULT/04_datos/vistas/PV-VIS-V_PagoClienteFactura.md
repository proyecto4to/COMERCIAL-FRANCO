---
id: "PV-VIS-V_PagoClienteFactura"
titulo: "Vista V_PagoClienteFactura"
tipo: "vista"
nivel: 4
modulos: ["cobranzas"]
estado_conocimiento: "VERIFICADA"
confianza: "alta"
resumen: "Vista sobre T_FacturaClienteCuota, T_PagoClienteFactura, V_FacturaCliente, V_FacturaClienteSaldo."
fuentes: ["04_datos/_extraccion/modulos_sql.md", "04_datos/_extraccion/dependencias.md"]
tags: ["puntov/datos/vista", "modulo/cobranzas"]
generado_por: "herramientas/generar_notas.md"
actualizado: "2026-11-29"
---

# Vista `V_PagoClienteFactura`

| Dato | Valor |
|---|---|
| Creada / modificada | 2015-08-22 / 2019-12-13 |
| Módulos | [[creditos-y-cobranzas\|Créditos, cuotas y cobranzas]] |
| Lee de | [[PV-TAB-T_FacturaClienteCuota\|T_FacturaClienteCuota]], [[PV-TAB-T_PagoClienteFactura\|T_PagoClienteFactura]], [[PV-VIS-V_FacturaCliente\|V_FacturaCliente]], [[PV-VIS-V_FacturaClienteSaldo\|V_FacturaClienteSaldo]] |
| La usan | [[PV-VIS-V_PagoClienteFC\|V_PagoClienteFC]] |
| Referencias en el exe | 17 cadenas |
| Columnas | `IdPagoClienteFactura`, `IdPagoCliente`, `IdFacturaCliente`, `NroFacturaCliente`, `Fecha`, `TotalGral`, `TotalPagado`, `Saldo`, `Importe`, `IdUsuario`, `FechaReg`, `IdFacturaClienteCuota`, `NroCuota`, `FechaVencCuota`, `InteresMoratorio`, `InteresPunitorio`, `MontoCuota`, `SaldoCuota`, `PagoParcial` |

## Definición SQL (evidencia, tal como está en `sys.sql_modules`)

```sql
CREATE VIEW [dbo].[V_PagoClienteFactura]
AS
SELECT     dbo.T_PagoClienteFactura.IdPagoClienteFactura, dbo.T_PagoClienteFactura.IdPagoCliente, dbo.V_FacturaCliente.IdFacturaCliente, 
                      dbo.V_FacturaCliente.NroFacturaCliente, dbo.V_FacturaCliente.Fecha, dbo.V_FacturaClienteSaldo.TotalGral, dbo.V_FacturaClienteSaldo.TotalPagado, 
                      dbo.V_FacturaClienteSaldo.Saldo, dbo.T_PagoClienteFactura.Importe, dbo.T_PagoClienteFactura.IdUsuario, dbo.T_PagoClienteFactura.FechaReg, 
                      dbo.T_PagoClienteFactura.IdFacturaClienteCuota, dbo.T_FacturaClienteCuota.NroCuota, dbo.T_FacturaClienteCuota.Fecha AS FechaVencCuota, 
                      dbo.T_PagoClienteFactura.InteresMoratorio, dbo.T_PagoClienteFactura.InteresPunitorio, dbo.T_FacturaClienteCuota.MontoCuota, 
                      dbo.T_FacturaClienteCuota.SaldoCuota, dbo.T_FacturaClienteCuota.PagoParcial
FROM         dbo.V_FacturaCliente INNER JOIN
                      dbo.T_PagoClienteFactura ON dbo.V_FacturaCliente.IdFacturaCliente = dbo.T_PagoClienteFactura.IdFacturaCliente LEFT OUTER JOIN
                      dbo.T_FacturaClienteCuota ON dbo.T_PagoClienteFactura.IdFacturaClienteCuota = dbo.T_FacturaClienteCuota.IdFacturaClienteCuota LEFT OUTER JOIN
                      dbo.V_FacturaClienteSaldo ON dbo.T_PagoClienteFactura.IdFacturaCliente = dbo.V_FacturaClienteSaldo.IdFacturaCliente
```
