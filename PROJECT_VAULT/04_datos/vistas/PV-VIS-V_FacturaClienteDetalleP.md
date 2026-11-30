---
id: "PV-VIS-V_FacturaClienteDetalleP"
titulo: "Vista V_FacturaClienteDetalleP"
tipo: "vista"
nivel: 4
modulos: ["ventas"]
estado_conocimiento: "VERIFICADA"
confianza: "alta"
resumen: "Vista sobre M_Impuesto, M_Producto, T_FacturaClienteDetalle."
fuentes: ["04_datos/_extraccion/modulos_sql.md", "04_datos/_extraccion/dependencias.md"]
tags: ["puntov/datos/vista", "modulo/ventas"]
generado_por: "herramientas/generar_notas.md"
actualizado: "2026-11-29"
---

# Vista `V_FacturaClienteDetalleP`

| Dato | Valor |
|---|---|
| Creada / modificada | 2013-02-21 / 2019-12-13 |
| Módulos | [[ventas-y-facturacion\|Ventas y facturación]] |
| Lee de | [[PV-TAB-M_Impuesto\|M_Impuesto]], [[PV-TAB-M_Producto\|M_Producto]], [[PV-TAB-T_FacturaClienteDetalle\|T_FacturaClienteDetalle]] |
| La usan | — |
| Referencias en el exe | 11 cadenas |
| Columnas | `IdFacturaClienteDetalle`, `IdFacturaCliente`, `Cantidad`, `DescripcionProducto`, `DescripcionImpuesto`, `PrecioUnitario`, `TotalGral`, `IdNotaRemisionDetalle`, `IdProducto`, `IdUsuario`, `FechaReg` |

## Definición SQL (evidencia, tal como está en `sys.sql_modules`)

```sql
CREATE VIEW [dbo].[V_FacturaClienteDetalleP] AS SELECT     dbo.T_FacturaClienteDetalle.IdFacturaClienteDetalle, dbo.T_FacturaClienteDetalle.IdFacturaCliente, dbo.T_FacturaClienteDetalle.Cantidad,   dbo.M_Producto.Descripcion AS DescripcionProducto, dbo.M_Impuesto.Descripcion AS DescripcionImpuesto, dbo.T_FacturaClienteDetalle.PrecioUnitario,   dbo.T_FacturaClienteDetalle.Cantidad * dbo.T_FacturaClienteDetalle.PrecioUnitario AS TotalGral, dbo.T_FacturaClienteDetalle.IdNotaRemisionDetalle,   dbo.T_FacturaClienteDetalle.IdProducto , dbo.T_FacturaClienteDetalle.IdUsuario, dbo.T_FacturaClienteDetalle.FechaReg   FROM         dbo.T_FacturaClienteDetalle INNER JOIN   dbo.M_Producto ON dbo.T_FacturaClienteDetalle.IdProducto = dbo.M_Producto.IdProducto INNER JOIN  dbo.M_Impuesto ON dbo.T_FacturaClienteDetalle.IdImpuesto = dbo.M_Impuesto.IdImpuesto
```
