---
id: "PV-VIS-V_FacturaClienteCuotaDiasAtraso"
titulo: "Vista V_FacturaClienteCuotaDiasAtraso"
tipo: "vista"
nivel: 4
modulos: ["cobranzas"]
estado_conocimiento: "VERIFICADA"
confianza: "alta"
resumen: "Vista sobre T_FacturaClienteCuota."
fuentes: ["04_datos/_extraccion/modulos_sql.md", "04_datos/_extraccion/dependencias.md"]
tags: ["puntov/datos/vista", "modulo/cobranzas"]
generado_por: "herramientas/generar_notas.md"
actualizado: "2026-11-29"
---

# Vista `V_FacturaClienteCuotaDiasAtraso`

| Dato | Valor |
|---|---|
| Creada / modificada | 2015-08-19 / 2019-12-13 |
| Módulos | [[creditos-y-cobranzas\|Créditos, cuotas y cobranzas]] |
| Lee de | [[PV-TAB-T_FacturaClienteCuota\|T_FacturaClienteCuota]] |
| La usan | [[PV-VIS-V_FacturaClienteCuotaIntereses\|V_FacturaClienteCuotaIntereses]] |
| Referencias en el exe | 0 cadenas (ninguna: probablemente la usan informes .rpt externos) |
| Columnas | `IdFacturaClienteCuota`, `DiasAtraso` |

## Definición SQL (evidencia, tal como está en `sys.sql_modules`)

```sql
CREATE VIEW [dbo].[V_FacturaClienteCuotaDiasAtraso]
AS
SELECT     IdFacturaClienteCuota, DATEDIFF(day, Fecha, GETDATE()) AS DiasAtraso
FROM         dbo.T_FacturaClienteCuota
WHERE     (TipoEstado = 'N') AND (DATEDIFF(day, Fecha, GETDATE()) > 0)
```
