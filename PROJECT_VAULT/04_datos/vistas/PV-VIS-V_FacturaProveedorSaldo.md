---
id: "PV-VIS-V_FacturaProveedorSaldo"
titulo: "Vista V_FacturaProveedorSaldo"
tipo: "vista"
nivel: 4
modulos: ["compras"]
estado_conocimiento: "VERIFICADA"
confianza: "alta"
resumen: "Vista sobre T_PagoProveedorFactura, V_FacturaProveedor."
fuentes: ["04_datos/_extraccion/modulos_sql.md", "04_datos/_extraccion/dependencias.md"]
tags: ["puntov/datos/vista", "modulo/compras"]
generado_por: "herramientas/generar_notas.md"
actualizado: "2026-11-29"
---

# Vista `V_FacturaProveedorSaldo`

| Dato | Valor |
|---|---|
| Creada / modificada | 2006-09-21 / 2019-12-13 |
| Módulos | [[compras-y-proveedores\|Compras, proveedores y pagos]] |
| Lee de | [[PV-TAB-T_PagoProveedorFactura\|T_PagoProveedorFactura]], [[PV-VIS-V_FacturaProveedor\|V_FacturaProveedor]] |
| La usan | [[PV-VIS-V_FacturaProveedorPago\|V_FacturaProveedorPago]], [[PV-VIS-V_PagoProveedorFactura\|V_PagoProveedorFactura]] |
| Referencias en el exe | 7 cadenas |
| Columnas | `IdFacturaProveedor`, `TotalGral`, `TotalPagado`, `Saldo` |

## Definición SQL (evidencia, tal como está en `sys.sql_modules`)

```sql
CREATE VIEW dbo.V_FacturaProveedorSaldo
AS
SELECT     dbo.V_FacturaProveedor.IdFacturaProveedor, dbo.V_FacturaProveedor.TotalGral, SUM(dbo.T_PagoProveedorFactura.Importe) AS TotalPagado, 
                      'Saldo' = CASE WHEN dbo.V_FacturaProveedor.TotalGral - SUM(dbo.T_PagoProveedorFactura.Importe) IS NULL 
                      THEN dbo.V_FacturaProveedor.TotalGral ELSE dbo.V_FacturaProveedor.TotalGral - SUM(dbo.T_PagoProveedorFactura.Importe) END
FROM         dbo.T_PagoProveedorFactura RIGHT OUTER JOIN
                      dbo.V_FacturaProveedor ON dbo.T_PagoProveedorFactura.IdFacturaProveedor = dbo.V_FacturaProveedor.IdFacturaProveedor
GROUP BY dbo.V_FacturaProveedor.IdFacturaProveedor, dbo.V_FacturaProveedor.TotalGral
```
