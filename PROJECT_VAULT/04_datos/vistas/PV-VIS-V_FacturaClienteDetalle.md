---
id: "PV-VIS-V_FacturaClienteDetalle"
titulo: "Vista V_FacturaClienteDetalle"
tipo: "vista"
nivel: 4
modulos: ["ventas"]
estado_conocimiento: "VERIFICADA"
confianza: "alta"
resumen: "Vista sobre T_FacturaCliente, T_FacturaClienteDetalle."
fuentes: ["04_datos/_extraccion/modulos_sql.md", "04_datos/_extraccion/dependencias.md"]
tags: ["puntov/datos/vista", "modulo/ventas"]
generado_por: "herramientas/generar_notas.md"
actualizado: "2026-11-29"
---

# Vista `V_FacturaClienteDetalle`

| Dato | Valor |
|---|---|
| Creada / modificada | 2006-09-05 / 2019-12-13 |
| Módulos | [[ventas-y-facturacion\|Ventas y facturación]] |
| Lee de | [[PV-TAB-T_FacturaCliente\|T_FacturaCliente]], [[PV-TAB-T_FacturaClienteDetalle\|T_FacturaClienteDetalle]] |
| La usan | — |
| Referencias en el exe | 8 cadenas |
| Columnas | `NroFacturaCliente`, `TipoFactura`, `Fecha`, `IdCliente`, `IdVendedor`, `Cantidad`, `IdProducto`, `IdImpuesto`, `PrecioVenta`, `IdFacturaClienteDetalle`, `PrecioUnitario`, `PrecioCompra`, `TipoEstado` |

## Definición SQL (evidencia, tal como está en `sys.sql_modules`)

```sql
CREATE VIEW dbo.V_FacturaClienteDetalle
AS
SELECT     dbo.T_FacturaCliente.NroFacturaCliente, dbo.T_FacturaCliente.TipoFactura, dbo.T_FacturaCliente.Fecha, dbo.T_FacturaCliente.IdCliente, 
                      dbo.T_FacturaCliente.IdVendedor, dbo.T_FacturaClienteDetalle.Cantidad, dbo.T_FacturaClienteDetalle.IdProducto, 
                      dbo.T_FacturaClienteDetalle.IdImpuesto, dbo.T_FacturaClienteDetalle.PrecioVenta, dbo.T_FacturaClienteDetalle.IdFacturaClienteDetalle, 
                      dbo.T_FacturaClienteDetalle.PrecioUnitario, dbo.T_FacturaClienteDetalle.PrecioCompra, dbo.T_FacturaCliente.TipoEstado
FROM         dbo.T_FacturaCliente INNER JOIN
                      dbo.T_FacturaClienteDetalle ON dbo.T_FacturaCliente.IdFacturaCliente = dbo.T_FacturaClienteDetalle.IdFacturaCliente
```
