---
id: "PV-VIS-V_NotaCreditoClienteIVA"
titulo: "Vista V_NotaCreditoClienteIVA"
tipo: "vista"
nivel: 4
modulos: ["documentos", "fiscal"]
estado_conocimiento: "VERIFICADA"
confianza: "alta"
resumen: "Vista sobre V_NotaCreditoClienteIVA105."
fuentes: ["04_datos/_extraccion/modulos_sql.md", "04_datos/_extraccion/dependencias.md"]
tags: ["puntov/datos/vista", "modulo/documentos", "modulo/fiscal"]
generado_por: "herramientas/generar_notas.md"
actualizado: "2026-11-29"
---

# Vista `V_NotaCreditoClienteIVA`

| Dato | Valor |
|---|---|
| Creada / modificada | 2006-11-29 / 2019-12-13 |
| Módulos | [[presupuestos-remisiones-notas-credito\|Presupuestos, remisiones y notas de crédito]], [[fiscal-paraguay\|Fiscal Paraguay: IVA, timbrado, RG 90 y factura electrónica]] |
| Lee de | [[PV-VIS-V_NotaCreditoClienteIVA105\|V_NotaCreditoClienteIVA105]] |
| La usan | [[PV-VIS-V_UnionFacturaNotaCreditoIVA\|V_UnionFacturaNotaCreditoIVA]] |
| Referencias en el exe | 0 cadenas (ninguna: probablemente la usan informes .rpt externos) |
| Columnas | `IdNotaCreditoCliente`, `NroNotaCreditoCliente`, `TipoFactura`, `Fecha`, `TipoEstado`, `IdCliente`, `IdTipoCliente`, `IdVendedor`, `TotalGral`, `TotalGral10`, `TotalGral5`, `TotalGralE`, `TotalCosto` |

## Definición SQL (evidencia, tal como está en `sys.sql_modules`)

```sql
CREATE VIEW dbo.V_NotaCreditoClienteIVA
AS
SELECT     IdNotaCreditoCliente, NroNotaCreditoCliente, TipoFactura, Fecha, TipoEstado, IdCliente, IdTipoCliente, IdVendedor, SUM(TotalGral) AS TotalGral, 
                      SUM(TotalGral10) AS TotalGral10, SUM(TotalGral5) AS TotalGral5, SUM(TotalGralE) AS TotalGralE, SUM(TotalCosto) AS TotalCosto
FROM         dbo.V_NotaCreditoClienteIVA105
GROUP BY IdNotaCreditoCliente, NroNotaCreditoCliente, TipoFactura, Fecha, TipoEstado, IdCliente, IdTipoCliente, IdVendedor
```
