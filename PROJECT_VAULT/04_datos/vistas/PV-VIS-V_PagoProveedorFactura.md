---
id: "PV-VIS-V_PagoProveedorFactura"
titulo: "Vista V_PagoProveedorFactura"
tipo: "vista"
nivel: 4
modulos: ["compras"]
estado_conocimiento: "VERIFICADA"
confianza: "alta"
resumen: "Vista sobre T_PagoProveedorFactura, V_FacturaProveedor, V_FacturaProveedorSaldo."
fuentes: ["04_datos/_extraccion/modulos_sql.md", "04_datos/_extraccion/dependencias.md"]
tags: ["puntov/datos/vista", "modulo/compras"]
generado_por: "herramientas/generar_notas.md"
actualizado: "2026-11-29"
---

# Vista `V_PagoProveedorFactura`

| Dato | Valor |
|---|---|
| Creada / modificada | 2006-09-21 / 2019-12-13 |
| Módulos | [[compras-y-proveedores\|Compras, proveedores y pagos]] |
| Lee de | [[PV-TAB-T_PagoProveedorFactura\|T_PagoProveedorFactura]], [[PV-VIS-V_FacturaProveedor\|V_FacturaProveedor]], [[PV-VIS-V_FacturaProveedorSaldo\|V_FacturaProveedorSaldo]] |
| La usan | — |
| Referencias en el exe | 4 cadenas |
| Columnas | `IdPagoProveedorFactura`, `IdPagoProveedor`, `IdFacturaProveedor`, `NroFacturaProveedor`, `Fecha`, `TotalGral`, `TotalPagado`, `Saldo`, `Importe`, `IdUsuario`, `FechaReg` |

## Definición SQL (evidencia, tal como está en `sys.sql_modules`)

```sql
CREATE VIEW dbo.V_PagoProveedorFactura
AS
SELECT     dbo.T_PagoProveedorFactura.IdPagoProveedorFactura, dbo.T_PagoProveedorFactura.IdPagoProveedor, dbo.V_FacturaProveedor.IdFacturaProveedor, 
                      dbo.V_FacturaProveedor.NroFacturaProveedor, dbo.V_FacturaProveedor.Fecha, dbo.V_FacturaProveedorSaldo.TotalGral, 
                      dbo.V_FacturaProveedorSaldo.TotalPagado, dbo.V_FacturaProveedorSaldo.Saldo, dbo.T_PagoProveedorFactura.Importe, 
                      dbo.T_PagoProveedorFactura.IdUsuario, dbo.T_PagoProveedorFactura.FechaReg
FROM         dbo.V_FacturaProveedor INNER JOIN
                      dbo.T_PagoProveedorFactura ON dbo.V_FacturaProveedor.IdFacturaProveedor = dbo.T_PagoProveedorFactura.IdFacturaProveedor INNER JOIN
                      dbo.V_FacturaProveedorSaldo ON dbo.T_PagoProveedorFactura.IdFacturaProveedor = dbo.V_FacturaProveedorSaldo.IdFacturaProveedor
```
