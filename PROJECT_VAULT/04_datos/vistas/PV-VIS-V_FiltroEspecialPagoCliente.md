---
id: "PV-VIS-V_FiltroEspecialPagoCliente"
titulo: "Vista V_FiltroEspecialPagoCliente"
tipo: "vista"
nivel: 4
modulos: ["cobranzas"]
estado_conocimiento: "VERIFICADA"
confianza: "alta"
resumen: "Vista sobre M_Cliente, T_PagoCliente, T_PagoClienteFactura, V_FacturaCliente."
fuentes: ["04_datos/_extraccion/modulos_sql.md", "04_datos/_extraccion/dependencias.md"]
tags: ["puntov/datos/vista", "modulo/cobranzas"]
generado_por: "herramientas/generar_notas.md"
actualizado: "2026-11-29"
---

# Vista `V_FiltroEspecialPagoCliente`

| Dato | Valor |
|---|---|
| Creada / modificada | 2015-08-22 / 2019-12-13 |
| Módulos | [[creditos-y-cobranzas\|Créditos, cuotas y cobranzas]] |
| Lee de | [[PV-TAB-M_Cliente\|M_Cliente]], [[PV-TAB-T_PagoCliente\|T_PagoCliente]], [[PV-TAB-T_PagoClienteFactura\|T_PagoClienteFactura]], [[PV-VIS-V_FacturaCliente\|V_FacturaCliente]] |
| La usan | — |
| Referencias en el exe | 2 cadenas |
| Columnas | `IdPagoCliente`, `NroRecibo`, `Fecha`, `Cliente`, `TotalGral`, `NroFacturaCliente`, `FechaFactura`, `TipoEstado`, `TotalGralFactura`, `FechaCanc`, `IdUsuario`, `FechaReg`, `Cantidad`, `InteresMoratorio`, `InteresPunitorio` |

## Definición SQL (evidencia, tal como está en `sys.sql_modules`)

```sql
CREATE VIEW [dbo].[V_FiltroEspecialPagoCliente]
AS
SELECT     dbo.T_PagoCliente.IdPagoCliente, dbo.T_PagoCliente.NroRecibo, dbo.T_PagoCliente.Fecha, dbo.M_Cliente.Descripcion AS Cliente, 
                      dbo.T_PagoClienteFactura.Importe AS TotalGral, dbo.V_FacturaCliente.NroFacturaCliente, dbo.V_FacturaCliente.Fecha AS FechaFactura, 
                      dbo.V_FacturaCliente.TipoEstado, dbo.V_FacturaCliente.TotalGral AS TotalGralFactura, dbo.V_FacturaCliente.FechaCanc, dbo.T_PagoCliente.IdUsuario, 
                      dbo.T_PagoCliente.FechaReg, 1 AS Cantidad, dbo.T_PagoClienteFactura.InteresMoratorio, dbo.T_PagoClienteFactura.InteresPunitorio
FROM         dbo.T_PagoCliente INNER JOIN
                      dbo.T_PagoClienteFactura ON dbo.T_PagoCliente.IdPagoCliente = dbo.T_PagoClienteFactura.IdPagoCliente INNER JOIN
                      dbo.M_Cliente ON dbo.T_PagoCliente.IdCliente = dbo.M_Cliente.IdCliente INNER JOIN
                      dbo.V_FacturaCliente ON dbo.T_PagoClienteFactura.IdFacturaCliente = dbo.V_FacturaCliente.IdFacturaCliente
```
