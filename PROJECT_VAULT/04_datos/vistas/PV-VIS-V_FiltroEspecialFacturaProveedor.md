---
id: "PV-VIS-V_FiltroEspecialFacturaProveedor"
titulo: "Vista V_FiltroEspecialFacturaProveedor"
tipo: "vista"
nivel: 4
modulos: ["compras"]
estado_conocimiento: "VERIFICADA"
confianza: "alta"
resumen: "Vista sobre M_CondicionVenta, M_Marca, M_Producto, M_Proveedor…."
fuentes: ["04_datos/_extraccion/modulos_sql.md", "04_datos/_extraccion/dependencias.md"]
tags: ["puntov/datos/vista", "modulo/compras"]
generado_por: "herramientas/generar_notas.md"
actualizado: "2026-11-29"
---

# Vista `V_FiltroEspecialFacturaProveedor`

| Dato | Valor |
|---|---|
| Creada / modificada | 2010-09-25 / 2019-12-13 |
| Módulos | [[compras-y-proveedores\|Compras, proveedores y pagos]] |
| Lee de | [[PV-TAB-M_CondicionVenta\|M_CondicionVenta]], [[PV-TAB-M_Marca\|M_Marca]], [[PV-TAB-M_Producto\|M_Producto]], [[PV-TAB-M_Proveedor\|M_Proveedor]], [[PV-TAB-M_TipoProducto\|M_TipoProducto]], [[PV-TAB-S_Usuario\|S_Usuario]], [[PV-TAB-T_FacturaProveedor\|T_FacturaProveedor]], [[PV-TAB-T_FacturaProveedorDetalle\|T_FacturaProveedorDetalle]] |
| La usan | — |
| Referencias en el exe | 3 cadenas |
| Columnas | `IdFacturaProveedor`, `NroFacturaProveedor`, `TipoFactura`, `Fecha`, `Descripcion`, `Producto`, `Cantidad`, `PrecioUnitario`, `TotalGral`, `Usuario`, `TipoProducto`, `Marca`, `CondicionVenta`, `TipoEstado`, `FechaCanc`, `RUC`, `Direccion`, `Telefono`, `IdUsuario`, `FechaReg` |

## Definición SQL (evidencia, tal como está en `sys.sql_modules`)

```sql
CREATE VIEW [dbo].[V_FiltroEspecialFacturaProveedor] AS SELECT     dbo.T_FacturaProveedor.IdFacturaProveedor, dbo.T_FacturaProveedor.NroFacturaProveedor, dbo.T_FacturaProveedor.TipoFactura, dbo.T_FacturaProveedor.Fecha, dbo.M_Proveedor.Descripcion, dbo.M_Producto.Descripcion AS Producto, dbo.T_FacturaProveedorDetalle.Cantidad, dbo.T_FacturaProveedorDetalle.PrecioUnitario, TotalGral = CASE dbo.T_FacturaProveedor.TipoEstado WHEN 'A' THEN 0 ELSE dbo.T_FacturaProveedorDetalle.Cantidad * dbo.T_FacturaProveedorDetalle.PrecioUnitario END, dbo.S_Usuario.Descripcion AS Usuario, dbo.M_TipoProducto.Descripcion AS TipoProducto, dbo.M_Marca.Descripcion AS Marca, dbo.M_CondicionVenta.Descripcion AS CondicionVenta, dbo.T_FacturaProveedor.TipoEstado, dbo.T_FacturaProveedor.FechaCanc, dbo.M_Proveedor.RUC, dbo.M_Proveedor.Direccion, dbo.M_Proveedor.Telefono, dbo.T_FacturaProveedor.IdUsuario, dbo.T_FacturaProveedor.FechaReg FROM         dbo.T_FacturaProveedor INNER JOIN dbo.T_FacturaProveedorDetalle ON dbo.T_FacturaProveedor.IdFacturaProveedor = dbo.T_FacturaProveedorDetalle.IdFacturaProveedor INNER JOIN dbo.M_Producto ON dbo.T_FacturaProveedorDetalle.IdProducto = dbo.M_Producto.IdProducto INNER JOIN dbo.M_Proveedor ON dbo.T_FacturaProveedor.IdProveedor = dbo.M_Proveedor.IdProveedor INNER JOIN dbo.S_Usuario ON dbo.T_FacturaProveedor.IdUsuario = dbo.S_Usuario.IdUsuario LEFT OUTER JOIN dbo.M_TipoProducto ON dbo.M_Producto.IdTipoProducto = dbo.M_TipoProducto.IdTipoProducto LEFT OUTER JOIN dbo.M_Marca ON dbo.M_Producto.IdMarca = dbo.M_Marca.IdMarca LEFT OUTER JOIN dbo.M_CondicionVenta ON dbo.T_FacturaProveedor.IdCondicionVenta = dbo.M_CondicionVenta.IdCondicionVenta
```
