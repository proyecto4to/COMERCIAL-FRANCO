---
id: "PV-VIS-V_PagoClienteCompleto"
titulo: "Vista V_PagoClienteCompleto"
tipo: "vista"
nivel: 4
modulos: ["cobranzas"]
estado_conocimiento: "VERIFICADA"
confianza: "alta"
resumen: "Vista sobre V_PagoClienteCQ, V_PagoClienteEF, V_PagoClienteFC, V_PagoClienteNC."
fuentes: ["04_datos/_extraccion/modulos_sql.md", "04_datos/_extraccion/dependencias.md"]
tags: ["puntov/datos/vista", "modulo/cobranzas"]
generado_por: "herramientas/generar_notas.md"
actualizado: "2026-11-29"
---

# Vista `V_PagoClienteCompleto`

| Dato | Valor |
|---|---|
| Creada / modificada | 2012-01-31 / 2019-12-13 |
| Módulos | [[creditos-y-cobranzas\|Créditos, cuotas y cobranzas]] |
| Lee de | [[PV-VIS-V_PagoClienteCQ\|V_PagoClienteCQ]], [[PV-VIS-V_PagoClienteEF\|V_PagoClienteEF]], [[PV-VIS-V_PagoClienteFC\|V_PagoClienteFC]], [[PV-VIS-V_PagoClienteNC\|V_PagoClienteNC]] |
| La usan | — |
| Referencias en el exe | 1 cadenas |
| Columnas | `Tipo`, `IdTransaccion`, `IdPagoCliente`, `Descripcion`, `Fecha`, `TotalGral` |

## Definición SQL (evidencia, tal como está en `sys.sql_modules`)

```sql
CREATE VIEW dbo.V_PagoClienteCompleto AS SELECT * From dbo.V_PagoClienteNC Union All SELECT     * From dbo.V_PagoClienteEF Union All SELECT     * From dbo.V_PagoClienteCQ Union All SELECT     * FROM         dbo.V_PagoClienteFC
```
