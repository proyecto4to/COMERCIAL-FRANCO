---
id: "PV-VIS-V_PagoClienteFC"
titulo: "Vista V_PagoClienteFC"
tipo: "vista"
nivel: 4
modulos: ["cobranzas"]
estado_conocimiento: "VERIFICADA"
confianza: "alta"
resumen: "Vista sobre V_FacturaCliente, V_PagoClienteFactura."
fuentes: ["04_datos/_extraccion/modulos_sql.md", "04_datos/_extraccion/dependencias.md"]
tags: ["puntov/datos/vista", "modulo/cobranzas"]
generado_por: "herramientas/generar_notas.md"
actualizado: "2026-11-29"
---

# Vista `V_PagoClienteFC`

| Dato | Valor |
|---|---|
| Creada / modificada | 2012-01-31 / 2019-12-13 |
| Módulos | [[creditos-y-cobranzas\|Créditos, cuotas y cobranzas]] |
| Lee de | [[PV-VIS-V_FacturaCliente\|V_FacturaCliente]], [[PV-VIS-V_PagoClienteFactura\|V_PagoClienteFactura]] |
| La usan | [[PV-VIS-V_PagoClienteCompleto\|V_PagoClienteCompleto]] |
| Referencias en el exe | 2 cadenas |
| Columnas | `Tipo`, `IdPagoClienteFactura`, `IdPagoCliente`, `NroFacturaCliente`, `Fecha`, `TotalGral` |

## Definición SQL (evidencia, tal como está en `sys.sql_modules`)

```sql
CREATE VIEW dbo.V_PagoClienteFC AS SELECT     'F' AS Tipo, dbo.V_PagoClienteFactura.IdPagoClienteFactura, dbo.V_PagoClienteFactura.IdPagoCliente, dbo.V_PagoClienteFactura.NroFacturaCliente,  dbo.V_PagoClienteFactura.Fecha , dbo.V_FacturaCliente.TotalGral FROM dbo.V_PagoClienteFactura INNER JOIN dbo.V_FacturaCliente ON dbo.V_PagoClienteFactura.IdFacturaCliente = dbo.V_FacturaCliente.IdFacturaCliente
```
