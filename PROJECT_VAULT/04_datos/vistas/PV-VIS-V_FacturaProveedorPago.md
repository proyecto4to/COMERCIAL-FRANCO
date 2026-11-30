---
id: "PV-VIS-V_FacturaProveedorPago"
titulo: "Vista V_FacturaProveedorPago"
tipo: "vista"
nivel: 4
modulos: ["compras"]
estado_conocimiento: "VERIFICADA"
confianza: "alta"
resumen: "Vista sobre V_FacturaProveedor, V_FacturaProveedorSaldo."
fuentes: ["04_datos/_extraccion/modulos_sql.md", "04_datos/_extraccion/dependencias.md"]
tags: ["puntov/datos/vista", "modulo/compras"]
generado_por: "herramientas/generar_notas.md"
actualizado: "2026-11-29"
---

# Vista `V_FacturaProveedorPago`

| Dato | Valor |
|---|---|
| Creada / modificada | 2014-11-26 / 2019-12-13 |
| Módulos | [[compras-y-proveedores\|Compras, proveedores y pagos]] |
| Lee de | [[PV-VIS-V_FacturaProveedor\|V_FacturaProveedor]], [[PV-VIS-V_FacturaProveedorSaldo\|V_FacturaProveedorSaldo]] |
| La usan | — |
| Referencias en el exe | 5 cadenas |
| Columnas | `IdFacturaProveedor`, `NroFacturaProveedor`, `Fecha`, `TotalGral`, `Saldo`, `IdProveedor` |

## Definición SQL (evidencia, tal como está en `sys.sql_modules`)

```sql
CREATE VIEW [dbo].[V_FacturaProveedorPago] AS SELECT     dbo.V_FacturaProveedor.IdFacturaProveedor, dbo.V_FacturaProveedor.NroFacturaProveedor, dbo.V_FacturaProveedor.Fecha, dbo.V_FacturaProveedor.TotalGral, dbo.V_FacturaProveedorSaldo.Saldo , dbo.V_FacturaProveedor.IdProveedor FROM         dbo.V_FacturaProveedor INNER JOIN  dbo.V_FacturaProveedorSaldo ON dbo.V_FacturaProveedor.IdFacturaProveedor = dbo.V_FacturaProveedorSaldo.IdFacturaProveedor WHERE     (dbo.V_FacturaProveedor.TipoEstado <> 'S') AND (dbo.V_FacturaProveedor.TipoEstado <> 'A')
```
