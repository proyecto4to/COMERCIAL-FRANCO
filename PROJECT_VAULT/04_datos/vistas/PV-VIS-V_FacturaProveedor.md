---
id: "PV-VIS-V_FacturaProveedor"
titulo: "Vista V_FacturaProveedor"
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

# Vista `V_FacturaProveedor`

| Dato | Valor |
|---|---|
| Creada / modificada | 2006-09-20 / 2019-12-13 |
| Módulos | [[compras-y-proveedores\|Compras, proveedores y pagos]] |
| Lee de | [[PV-TAB-T_FacturaProveedor\|T_FacturaProveedor]], [[PV-TAB-T_FacturaProveedorDetalle\|T_FacturaProveedorDetalle]] |
| La usan | [[PV-VIS-V_EgresoFacturaProveedor\|V_EgresoFacturaProveedor]], [[PV-VIS-V_FacturaProveedorPago\|V_FacturaProveedorPago]], [[PV-VIS-V_FacturaProveedorSaldo\|V_FacturaProveedorSaldo]], [[PV-VIS-V_FiltroEspecialPagoProveedor\|V_FiltroEspecialPagoProveedor]], [[PV-VIS-V_PagoProveedorFactura\|V_PagoProveedorFactura]], [[PV-VIS-V_PagoProveedorFacturaA\|V_PagoProveedorFacturaA]] |
| Referencias en el exe | 20 cadenas |
| Columnas | `IdFacturaProveedor`, `NroFacturaProveedor`, `TipoFactura`, `Fecha`, `TipoEstado`, `IdProveedor`, `TotalGral`, `FechaCanc`, `IdCondicionVenta` |

## Definición SQL (evidencia, tal como está en `sys.sql_modules`)

```sql
CREATE VIEW dbo.V_FacturaProveedor
AS
SELECT     TOP 100 PERCENT dbo.T_FacturaProveedor.IdFacturaProveedor, dbo.T_FacturaProveedor.NroFacturaProveedor, dbo.T_FacturaProveedor.TipoFactura, 
                      dbo.T_FacturaProveedor.Fecha, dbo.T_FacturaProveedor.TipoEstado, dbo.T_FacturaProveedor.IdProveedor, 
                      SUM(dbo.T_FacturaProveedorDetalle.Cantidad * dbo.T_FacturaProveedorDetalle.PrecioUnitario) AS TotalGral, dbo.T_FacturaProveedor.FechaCanc, 
                      dbo.T_FacturaProveedor.IdCondicionVenta
FROM         dbo.T_FacturaProveedor INNER JOIN
                      dbo.T_FacturaProveedorDetalle ON dbo.T_FacturaProveedor.IdFacturaProveedor = dbo.T_FacturaProveedorDetalle.IdFacturaProveedor
GROUP BY dbo.T_FacturaProveedor.IdProveedor, dbo.T_FacturaProveedor.Fecha, dbo.T_FacturaProveedor.TipoFactura, 
                      dbo.T_FacturaProveedor.NroFacturaProveedor, dbo.T_FacturaProveedor.IdFacturaProveedor, dbo.T_FacturaProveedor.TipoEstado, 
                      dbo.T_FacturaProveedor.FechaCanc, dbo.T_FacturaProveedor.IdCondicionVenta
ORDER BY dbo.T_FacturaProveedor.IdFacturaProveedor
```
