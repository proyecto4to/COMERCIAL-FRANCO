---
id: "PV-VIS-V_NotaCreditoProveedor"
titulo: "Vista V_NotaCreditoProveedor"
tipo: "vista"
nivel: 4
modulos: ["compras"]
estado_conocimiento: "VERIFICADA"
confianza: "alta"
resumen: "Vista sobre T_NotaCreditoProveedor, T_NotaCreditoProveedorDetalle."
fuentes: ["04_datos/_extraccion/modulos_sql.md", "04_datos/_extraccion/dependencias.md"]
tags: ["puntov/datos/vista", "modulo/compras"]
generado_por: "herramientas/generar_notas.md"
actualizado: "2026-11-29"
---

# Vista `V_NotaCreditoProveedor`

| Dato | Valor |
|---|---|
| Creada / modificada | 2006-09-20 / 2019-12-13 |
| Módulos | [[compras-y-proveedores\|Compras, proveedores y pagos]] |
| Lee de | [[PV-TAB-T_NotaCreditoProveedor\|T_NotaCreditoProveedor]], [[PV-TAB-T_NotaCreditoProveedorDetalle\|T_NotaCreditoProveedorDetalle]] |
| La usan | [[PV-VIS-V_EgresoPagoProveedorNotaCredito\|V_EgresoPagoProveedorNotaCredito]], [[PV-VIS-V_PagoProveedorNotaCredito\|V_PagoProveedorNotaCredito]] |
| Referencias en el exe | 4 cadenas |
| Columnas | `IdNotaCreditoProveedor`, `NroNotaCreditoProveedor`, `Fecha`, `IdProveedor`, `TipoEstado`, `TotalGral` |

## Definición SQL (evidencia, tal como está en `sys.sql_modules`)

```sql
CREATE VIEW dbo.V_NotaCreditoProveedor
AS
SELECT     dbo.T_NotaCreditoProveedor.IdNotaCreditoProveedor, dbo.T_NotaCreditoProveedor.NroNotaCreditoProveedor, dbo.T_NotaCreditoProveedor.Fecha, 
                      dbo.T_NotaCreditoProveedor.IdProveedor, dbo.T_NotaCreditoProveedor.TipoEstado, 
                      SUM(dbo.T_NotaCreditoProveedorDetalle.Cantidad * dbo.T_NotaCreditoProveedorDetalle.PrecioUnitario) AS TotalGral
FROM         dbo.T_NotaCreditoProveedor INNER JOIN
                      dbo.T_NotaCreditoProveedorDetalle ON 
                      dbo.T_NotaCreditoProveedor.IdNotaCreditoProveedor = dbo.T_NotaCreditoProveedorDetalle.IdNotaCreditoProveedor
GROUP BY dbo.T_NotaCreditoProveedor.IdProveedor, dbo.T_NotaCreditoProveedor.Fecha, dbo.T_NotaCreditoProveedor.NroNotaCreditoProveedor, 
                      dbo.T_NotaCreditoProveedor.IdNotaCreditoProveedor, dbo.T_NotaCreditoProveedor.TipoEstado
```
