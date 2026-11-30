---
id: "PV-VIS-V_PagoClienteCQ"
titulo: "Vista V_PagoClienteCQ"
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

# Vista `V_PagoClienteCQ`

| Dato | Valor |
|---|---|
| Creada / modificada | 2012-01-31 / 2019-12-13 |
| Módulos | [[creditos-y-cobranzas\|Créditos, cuotas y cobranzas]] |
| Lee de | [[PV-TAB-M_Banco\|M_Banco]], [[PV-TAB-T_PagoCliente\|T_PagoCliente]], [[PV-TAB-T_PagoClienteCheque\|T_PagoClienteCheque]] |
| La usan | [[PV-VIS-V_PagoClienteCompleto\|V_PagoClienteCompleto]] |
| Referencias en el exe | 4 cadenas |
| Columnas | `Tipo`, `IdPagoClienteCheque`, `IdPagoCliente`, `Descripcion`, `FechaVenc`, `MontoCheque` |

## Definición SQL (evidencia, tal como está en `sys.sql_modules`)

```sql
CREATE VIEW dbo.V_PagoClienteCQ AS SELECT     'Q' AS Tipo, dbo.T_PagoClienteCheque.IdPagoClienteCheque, dbo.T_PagoClienteCheque.IdPagoCliente, dbo.M_Banco.Descripcion,  dbo.T_PagoClienteCheque.FechaVenc , dbo.T_PagoClienteCheque.MontoCheque FROM dbo.T_PagoClienteCheque INNER JOIN dbo.M_Banco ON dbo.T_PagoClienteCheque.IdBanco = dbo.M_Banco.IdBanco INNER JOIN  dbo.T_PagoCliente ON dbo.T_PagoClienteCheque.IdPagoCliente = dbo.T_PagoCliente.IdPagoCliente
```
