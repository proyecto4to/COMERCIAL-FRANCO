---
id: "PV-VIS-V_PagoClienteCheque"
titulo: "Vista V_PagoClienteCheque"
tipo: "vista"
nivel: 4
modulos: ["cobranzas"]
estado_conocimiento: "VERIFICADA"
confianza: "alta"
resumen: "Vista sobre M_Banco, T_PagoCliente, T_PagoClienteCheque."
fuentes: ["04_datos/_extraccion/modulos_sql.md", "04_datos/_extraccion/dependencias.md"]
tags: ["puntov/datos/vista", "modulo/cobranzas"]
generado_por: "herramientas/generar_notas.md"
actualizado: "2026-11-29"
---

# Vista `V_PagoClienteCheque`

| Dato | Valor |
|---|---|
| Creada / modificada | 2007-01-09 / 2019-12-13 |
| Módulos | [[creditos-y-cobranzas\|Créditos, cuotas y cobranzas]] |
| Lee de | [[PV-TAB-M_Banco\|M_Banco]], [[PV-TAB-T_PagoCliente\|T_PagoCliente]], [[PV-TAB-T_PagoClienteCheque\|T_PagoClienteCheque]] |
| La usan | — |
| Referencias en el exe | 2 cadenas |
| Columnas | `IdPagoCliente`, `Descripcion`, `NroCheque`, `NroCuenta`, `FechaVenc`, `Librador`, `MontoCheque`, `TipoEstado` |

## Definición SQL (evidencia, tal como está en `sys.sql_modules`)

```sql
CREATE VIEW dbo.V_PagoClienteCheque
AS
SELECT     dbo.T_PagoCliente.IdPagoCliente, dbo.M_Banco.Descripcion, dbo.T_PagoClienteCheque.NroCheque, dbo.T_PagoClienteCheque.NroCuenta, 
                      dbo.T_PagoClienteCheque.FechaVenc, dbo.T_PagoClienteCheque.Librador, dbo.T_PagoClienteCheque.MontoCheque, 
                      dbo.T_PagoClienteCheque.TipoEstado
FROM         dbo.T_PagoClienteCheque INNER JOIN
                      dbo.T_PagoCliente ON dbo.T_PagoClienteCheque.IdPagoCliente = dbo.T_PagoCliente.IdPagoCliente INNER JOIN
                      dbo.M_Banco ON dbo.T_PagoClienteCheque.IdBanco = dbo.M_Banco.IdBanco
```
