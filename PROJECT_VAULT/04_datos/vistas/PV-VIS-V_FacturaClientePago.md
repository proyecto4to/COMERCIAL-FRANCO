---
id: "PV-VIS-V_FacturaClientePago"
titulo: "Vista V_FacturaClientePago"
tipo: "vista"
nivel: 4
modulos: ["cobranzas"]
estado_conocimiento: "VERIFICADA"
confianza: "alta"
resumen: "Vista sobre V_FacturaCliente, V_FacturaClienteSaldo."
fuentes: ["04_datos/_extraccion/modulos_sql.md", "04_datos/_extraccion/dependencias.md"]
tags: ["puntov/datos/vista", "modulo/cobranzas"]
generado_por: "herramientas/generar_notas.md"
actualizado: "2026-11-29"
---

# Vista `V_FacturaClientePago`

| Dato | Valor |
|---|---|
| Creada / modificada | 2014-11-26 / 2019-12-13 |
| Módulos | [[creditos-y-cobranzas\|Créditos, cuotas y cobranzas]] |
| Lee de | [[PV-VIS-V_FacturaCliente\|V_FacturaCliente]], [[PV-VIS-V_FacturaClienteSaldo\|V_FacturaClienteSaldo]] |
| La usan | — |
| Referencias en el exe | 7 cadenas |
| Columnas | `IdFacturaCliente`, `NroFacturaCliente`, `Fecha`, `TotalGral`, `Saldo`, `IdCliente`, `CantidadCuota` |

## Definición SQL (evidencia, tal como está en `sys.sql_modules`)

```sql
CREATE VIEW dbo.V_FacturaClientePago
AS
SELECT     dbo.V_FacturaCliente.IdFacturaCliente, dbo.V_FacturaCliente.NroFacturaCliente, dbo.V_FacturaCliente.Fecha, dbo.V_FacturaCliente.TotalGral, 
                      dbo.V_FacturaClienteSaldo.Saldo, dbo.V_FacturaCliente.IdCliente, dbo.V_FacturaCliente.CantidadCuota
FROM         dbo.V_FacturaCliente INNER JOIN
                      dbo.V_FacturaClienteSaldo ON dbo.V_FacturaCliente.IdFacturaCliente = dbo.V_FacturaClienteSaldo.IdFacturaCliente
WHERE     (dbo.V_FacturaCliente.TipoEstado <> 'S') AND (dbo.V_FacturaCliente.TipoEstado <> 'A')
```
