---
id: "PV-VIS-V_PagoClienteFacturaA"
titulo: "Vista V_PagoClienteFacturaA"
tipo: "vista"
nivel: 4
modulos: ["cobranzas"]
estado_conocimiento: "VERIFICADA"
confianza: "alta"
resumen: "Vista sobre T_PagoClienteFactura, V_FacturaCliente. Definición renombrada."
fuentes: ["04_datos/_extraccion/modulos_sql.md", "04_datos/_extraccion/dependencias.md"]
tags: ["puntov/datos/vista", "modulo/cobranzas"]
generado_por: "herramientas/generar_notas.md"
actualizado: "2026-11-29"
---

# Vista `V_PagoClienteFacturaA`

> ⚠️ **Definición renombrada**: el texto guardado dice `CREATE VIEW V_PagoClienteNotaCredito`. La vista se creó con otro nombre y luego se renombró; regenerarla desde este script crearía otro objeto. Ver [[deuda-tecnica]].

| Dato | Valor |
|---|---|
| Creada / modificada | 2006-09-20 / 2019-12-13 |
| Módulos | [[creditos-y-cobranzas\|Créditos, cuotas y cobranzas]] |
| Lee de | [[PV-TAB-T_PagoClienteFactura\|T_PagoClienteFactura]], [[PV-VIS-V_FacturaCliente\|V_FacturaCliente]] |
| La usan | — |
| Referencias en el exe | 0 cadenas (ninguna: probablemente la usan informes .rpt externos) |
| Columnas | `IdPagoClienteFactura`, `IdPagoCliente`, `NroFacturaCliente`, `TipoFactura`, `Fecha`, `IdCliente`, `TotalGral` |

## Definición SQL (evidencia, tal como está en `sys.sql_modules`)

```sql
CREATE VIEW dbo.V_PagoClienteNotaCredito
AS
SELECT     dbo.T_PagoClienteFactura.IdPagoClienteFactura, dbo.T_PagoClienteFactura.IdPagoCliente, dbo.V_FacturaCliente.NroFacturaCliente, 
                      dbo.V_FacturaCliente.TipoFactura, dbo.V_FacturaCliente.Fecha, dbo.V_FacturaCliente.IdCliente, dbo.V_FacturaCliente.TotalGral
FROM         dbo.T_PagoClienteFactura INNER JOIN
                      dbo.V_FacturaCliente ON dbo.T_PagoClienteFactura.IdFacturaCliente = dbo.V_FacturaCliente.IdFacturaCliente
```
