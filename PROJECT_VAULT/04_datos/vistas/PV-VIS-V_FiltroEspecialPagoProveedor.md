---
id: "PV-VIS-V_FiltroEspecialPagoProveedor"
titulo: "Vista V_FiltroEspecialPagoProveedor"
tipo: "vista"
nivel: 4
modulos: ["compras"]
estado_conocimiento: "VERIFICADA"
confianza: "alta"
resumen: "Vista sobre M_Proveedor, T_PagoProveedor, T_PagoProveedorFactura, V_FacturaProveedor."
fuentes: ["04_datos/_extraccion/modulos_sql.md", "04_datos/_extraccion/dependencias.md"]
tags: ["puntov/datos/vista", "modulo/compras"]
generado_por: "herramientas/generar_notas.md"
actualizado: "2026-11-29"
---

# Vista `V_FiltroEspecialPagoProveedor`

| Dato | Valor |
|---|---|
| Creada / modificada | 2010-09-25 / 2019-12-13 |
| Módulos | [[compras-y-proveedores\|Compras, proveedores y pagos]] |
| Lee de | [[PV-TAB-M_Proveedor\|M_Proveedor]], [[PV-TAB-T_PagoProveedor\|T_PagoProveedor]], [[PV-TAB-T_PagoProveedorFactura\|T_PagoProveedorFactura]], [[PV-VIS-V_FacturaProveedor\|V_FacturaProveedor]] |
| La usan | — |
| Referencias en el exe | 2 cadenas |
| Columnas | `IdPagoProveedor`, `NroRecibo`, `Fecha`, `Proveedor`, `TotalGral`, `NroFacturaProveedor`, `FechaFactura`, `TipoEstado`, `TotalGralFactura`, `FechaCanc`, `IdUsuario`, `FechaReg`, `Cantidad` |

## Definición SQL (evidencia, tal como está en `sys.sql_modules`)

```sql
CREATE VIEW V_FiltroEspecialPagoProveedor AS SELECT     dbo.T_PagoProveedor.IdPagoProveedor, dbo.T_PagoProveedor.NroRecibo, dbo.T_PagoProveedor.Fecha, dbo.M_Proveedor.Descripcion AS Proveedor, dbo.T_PagoProveedorFactura.Importe AS TotalGral, dbo.V_FacturaProveedor.NroFacturaProveedor, dbo.V_FacturaProveedor.Fecha AS FechaFactura, dbo.V_FacturaProveedor.TipoEstado, dbo.V_FacturaProveedor.TotalGral AS TotalGralFactura, dbo.V_FacturaProveedor.FechaCanc, dbo.T_PagoProveedor.IdUsuario, dbo.T_PagoProveedor.FechaReg, 1 AS Cantidad FROM         dbo.T_PagoProveedor INNER JOIN dbo.T_PagoProveedorFactura ON dbo.T_PagoProveedor.IdPagoProveedor = dbo.T_PagoProveedorFactura.IdPagoProveedor INNER JOIN dbo.M_Proveedor ON dbo.T_PagoProveedor.IdProveedor = dbo.M_Proveedor.IdProveedor INNER JOIN dbo.V_FacturaProveedor ON dbo.T_PagoProveedorFactura.IdFacturaProveedor = dbo.V_FacturaProveedor.IdFacturaProveedor
```
