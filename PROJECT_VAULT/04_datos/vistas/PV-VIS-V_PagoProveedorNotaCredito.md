---
id: "PV-VIS-V_PagoProveedorNotaCredito"
titulo: "Vista V_PagoProveedorNotaCredito"
tipo: "vista"
nivel: 4
modulos: ["compras"]
estado_conocimiento: "VERIFICADA"
confianza: "alta"
resumen: "Vista sobre T_PagoProveedorNotaCredito, V_NotaCreditoProveedor."
fuentes: ["04_datos/_extraccion/modulos_sql.md", "04_datos/_extraccion/dependencias.md"]
tags: ["puntov/datos/vista", "modulo/compras"]
generado_por: "herramientas/generar_notas.md"
actualizado: "2026-11-29"
---

# Vista `V_PagoProveedorNotaCredito`

| Dato | Valor |
|---|---|
| Creada / modificada | 2006-09-20 / 2019-12-13 |
| Módulos | [[compras-y-proveedores\|Compras, proveedores y pagos]] |
| Lee de | [[PV-TAB-T_PagoProveedorNotaCredito\|T_PagoProveedorNotaCredito]], [[PV-VIS-V_NotaCreditoProveedor\|V_NotaCreditoProveedor]] |
| La usan | — |
| Referencias en el exe | 3 cadenas |
| Columnas | `IdPagoProveedorNotaCredito`, `IdPagoProveedor`, `NroNotaCreditoProveedor`, `Fecha`, `IdProveedor`, `TotalGral`, `IdNotaCreditoProveedor` |

## Definición SQL (evidencia, tal como está en `sys.sql_modules`)

```sql
CREATE VIEW dbo.V_PagoProveedorNotaCredito
AS
SELECT     dbo.T_PagoProveedorNotaCredito.IdPagoProveedorNotaCredito, dbo.T_PagoProveedorNotaCredito.IdPagoProveedor, 
                      dbo.V_NotaCreditoProveedor.NroNotaCreditoProveedor, dbo.V_NotaCreditoProveedor.Fecha, dbo.V_NotaCreditoProveedor.IdProveedor, 
                      dbo.V_NotaCreditoProveedor.TotalGral, dbo.V_NotaCreditoProveedor.IdNotaCreditoProveedor
FROM         dbo.T_PagoProveedorNotaCredito INNER JOIN
                      dbo.V_NotaCreditoProveedor ON dbo.T_PagoProveedorNotaCredito.IdNotaCreditoProveedor = dbo.V_NotaCreditoProveedor.IdNotaCreditoProveedor
```
