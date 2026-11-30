---
id: "PV-VIS-V_FiltroEspecialFacturaCliente"
titulo: "Vista V_FiltroEspecialFacturaCliente"
tipo: "vista"
nivel: 4
modulos: ["ventas"]
estado_conocimiento: "VERIFICADA"
confianza: "alta"
resumen: "Vista sobre M_Cliente, M_CondicionVenta, M_Marca, M_Producto…."
fuentes: ["04_datos/_extraccion/modulos_sql.md", "04_datos/_extraccion/dependencias.md"]
tags: ["puntov/datos/vista", "modulo/ventas"]
generado_por: "herramientas/generar_notas.md"
actualizado: "2026-11-29"
---

# Vista `V_FiltroEspecialFacturaCliente`

| Dato | Valor |
|---|---|
| Creada / modificada | 2010-09-25 / 2019-12-13 |
| Módulos | [[ventas-y-facturacion\|Ventas y facturación]] |
| Lee de | [[PV-TAB-M_Cliente\|M_Cliente]], [[PV-TAB-M_CondicionVenta\|M_CondicionVenta]], [[PV-TAB-M_Marca\|M_Marca]], [[PV-TAB-M_Producto\|M_Producto]], [[PV-TAB-M_TipoProducto\|M_TipoProducto]], [[PV-TAB-M_Vendedor\|M_Vendedor]], [[PV-TAB-S_Usuario\|S_Usuario]], [[PV-TAB-T_FacturaCliente\|T_FacturaCliente]], [[PV-TAB-T_FacturaClienteDetalle\|T_FacturaClienteDetalle]] |
| La usan | — |
| Referencias en el exe | 3 cadenas |
| Columnas | `IdFacturaCliente`, `NroFacturaCliente`, `TipoFactura`, `Fecha`, `Cliente`, `Producto`, `Cantidad`, `PrecioUnitario`, `TotalGral`, `Usuario`, `Vendedor`, `TipoProducto`, `Marca`, `TipoEstado`, `FechaCanc`, `FechaReg`, `RUC`, `Telefono`, `Direccion`, `CondicionVenta`, `CantidadCuota` |

## Definición SQL (evidencia, tal como está en `sys.sql_modules`)

```sql
CREATE VIEW dbo.V_FiltroEspecialFacturaCliente
AS
SELECT     dbo.T_FacturaCliente.IdFacturaCliente, dbo.T_FacturaCliente.NroFacturaCliente, dbo.T_FacturaCliente.TipoFactura, dbo.T_FacturaCliente.Fecha, 
                      dbo.M_Cliente.Descripcion AS Cliente, dbo.M_Producto.Descripcion AS Producto, dbo.T_FacturaClienteDetalle.Cantidad, dbo.T_FacturaClienteDetalle.PrecioUnitario, 
                      CASE dbo.T_FacturaCliente.TipoEstado WHEN 'A' THEN 0 ELSE dbo.T_FacturaClienteDetalle.Cantidad * dbo.T_FacturaClienteDetalle.PrecioUnitario END AS TotalGral, 
                      dbo.S_Usuario.Descripcion AS Usuario, dbo.M_Vendedor.Descripcion AS Vendedor, dbo.M_TipoProducto.Descripcion AS TipoProducto, 
                      dbo.M_Marca.Descripcion AS Marca, dbo.T_FacturaCliente.TipoEstado, dbo.T_FacturaCliente.FechaCanc, dbo.T_FacturaCliente.FechaReg, dbo.M_Cliente.RUC, 
                      dbo.M_Cliente.Telefono, dbo.M_Cliente.Direccion, dbo.M_CondicionVenta.Descripcion AS CondicionVenta, dbo.T_FacturaCliente.CantidadCuota
FROM         dbo.T_FacturaCliente INNER JOIN
                      dbo.T_FacturaClienteDetalle ON dbo.T_FacturaCliente.IdFacturaCliente = dbo.T_FacturaClienteDetalle.IdFacturaCliente INNER JOIN
                      dbo.M_Cliente ON dbo.T_FacturaCliente.IdCliente = dbo.M_Cliente.IdCliente INNER JOIN
                      dbo.M_Producto ON dbo.T_FacturaClienteDetalle.IdProducto = dbo.M_Producto.IdProducto LEFT OUTER JOIN
                      dbo.M_CondicionVenta ON dbo.T_FacturaCliente.IdCondicionVenta = dbo.M_CondicionVenta.IdCondicionVenta LEFT OUTER JOIN
                      dbo.S_Usuario ON dbo.T_FacturaCliente.IdUsuario = dbo.S_Usuario.IdUsuario LEFT OUTER JOIN
                      dbo.M_Vendedor ON dbo.T_FacturaCliente.IdVendedor = dbo.M_Vendedor.IdVendedor LEFT OUTER JOIN
                      dbo.M_TipoProducto ON dbo.M_Producto.IdTipoProducto = dbo.M_TipoProducto.IdTipoProducto LEFT OUTER JOIN
                      dbo.M_Marca ON dbo.M_Producto.IdMarca = dbo.M_Marca.IdMarca
```
