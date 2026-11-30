---
id: "PV-VIS-V_FacturaProveedorDetalle"
titulo: "Vista V_FacturaProveedorDetalle"
tipo: "vista"
nivel: 4
modulos: ["compras"]
estado_conocimiento: "VERIFICADA"
confianza: "alta"
resumen: "Vista sobre T_FacturaProveedor, T_FacturaProveedorDetalle."
fuentes: ["04_datos/_extraccion/modulos_sql.md", "04_datos/_extraccion/dependencias.md"]
tags: ["puntov/datos/vista", "modulo/compras"]
generado_por: "herramientas/generar_notas.md"
actualizado: "2026-11-29"
---

# Vista `V_FacturaProveedorDetalle`

| Dato | Valor |
|---|---|
| Creada / modificada | 2009-02-06 / 2019-12-13 |
| Módulos | [[compras-y-proveedores\|Compras, proveedores y pagos]] |
| Lee de | [[PV-TAB-T_FacturaProveedor\|T_FacturaProveedor]], [[PV-TAB-T_FacturaProveedorDetalle\|T_FacturaProveedorDetalle]] |
| La usan | — |
| Referencias en el exe | 8 cadenas |
| Columnas | `NroFacturaProveedor`, `TipoFactura`, `Fecha`, `IdProveedor`, `Cantidad`, `IdProducto`, `IdImpuesto`, `PrecioUnitario`, `IdFacturaProveedorDetalle`, `TipoEstado` |

## Definición SQL (evidencia, tal como está en `sys.sql_modules`)

```sql
CREATE VIEW dbo.V_FacturaProveedorDetalle
AS
SELECT     dbo.T_FacturaProveedor.NroFacturaProveedor, dbo.T_FacturaProveedor.TipoFactura, dbo.T_FacturaProveedor.Fecha, 
                      dbo.T_FacturaProveedor.IdProveedor, dbo.T_FacturaProveedorDetalle.Cantidad, dbo.T_FacturaProveedorDetalle.IdProducto, 
                      dbo.T_FacturaProveedorDetalle.IdImpuesto, dbo.T_FacturaProveedorDetalle.PrecioUnitario, 
                      dbo.T_FacturaProveedorDetalle.IdFacturaProveedorDetalle, dbo.T_FacturaProveedor.TipoEstado
FROM         dbo.T_FacturaProveedor INNER JOIN
                      dbo.T_FacturaProveedorDetalle ON dbo.T_FacturaProveedor.IdFacturaProveedor = dbo.T_FacturaProveedorDetalle.IdFacturaProveedor
```
