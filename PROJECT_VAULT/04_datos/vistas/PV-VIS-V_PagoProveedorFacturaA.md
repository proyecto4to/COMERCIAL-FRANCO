---
id: "PV-VIS-V_PagoProveedorFacturaA"
titulo: "Vista V_PagoProveedorFacturaA"
tipo: "vista"
nivel: 4
modulos: ["compras"]
estado_conocimiento: "VERIFICADA"
confianza: "alta"
resumen: "Vista sobre T_PagoProveedorFactura, V_FacturaProveedor. Definición renombrada."
fuentes: ["04_datos/_extraccion/modulos_sql.md", "04_datos/_extraccion/dependencias.md"]
tags: ["puntov/datos/vista", "modulo/compras"]
generado_por: "herramientas/generar_notas.md"
actualizado: "2026-11-29"
---

# Vista `V_PagoProveedorFacturaA`

> ⚠️ **Definición renombrada**: el texto guardado dice `CREATE VIEW V_PagoProveedorNotaCredito`. La vista se creó con otro nombre y luego se renombró; regenerarla desde este script crearía otro objeto. Ver [[deuda-tecnica]].

| Dato | Valor |
|---|---|
| Creada / modificada | 2006-09-20 / 2019-12-13 |
| Módulos | [[compras-y-proveedores\|Compras, proveedores y pagos]] |
| Lee de | [[PV-TAB-T_PagoProveedorFactura\|T_PagoProveedorFactura]], [[PV-VIS-V_FacturaProveedor\|V_FacturaProveedor]] |
| La usan | — |
| Referencias en el exe | 0 cadenas (ninguna: probablemente la usan informes .rpt externos) |
| Columnas | `IdPagoProveedorFactura`, `IdPagoProveedor`, `NroFacturaProveedor`, `TipoFactura`, `Fecha`, `IdProveedor`, `TotalGral` |

## Definición SQL (evidencia, tal como está en `sys.sql_modules`)

```sql
CREATE VIEW dbo.V_PagoProveedorNotaCredito
AS
SELECT     dbo.T_PagoProveedorFactura.IdPagoProveedorFactura, dbo.T_PagoProveedorFactura.IdPagoProveedor, 
                      dbo.V_FacturaProveedor.NroFacturaProveedor, dbo.V_FacturaProveedor.TipoFactura, dbo.V_FacturaProveedor.Fecha, 
                      dbo.V_FacturaProveedor.IdProveedor, dbo.V_FacturaProveedor.TotalGral
FROM         dbo.T_PagoProveedorFactura INNER JOIN
                      dbo.V_FacturaProveedor ON dbo.T_PagoProveedorFactura.IdFacturaProveedor = dbo.V_FacturaProveedor.IdFacturaProveedor
```
