---
id: "PV-VIS-V_FacturaClienteSaldo"
titulo: "Vista V_FacturaClienteSaldo"
tipo: "vista"
nivel: 4
modulos: ["cobranzas"]
estado_conocimiento: "VERIFICADA"
confianza: "alta"
resumen: "Vista sobre T_PagoClienteFactura, V_FacturaCliente."
fuentes: ["04_datos/_extraccion/modulos_sql.md", "04_datos/_extraccion/dependencias.md"]
tags: ["puntov/datos/vista", "modulo/cobranzas"]
generado_por: "herramientas/generar_notas.md"
actualizado: "2026-11-29"
---

# Vista `V_FacturaClienteSaldo`

| Dato | Valor |
|---|---|
| Creada / modificada | 2006-09-21 / 2019-12-13 |
| Módulos | [[creditos-y-cobranzas\|Créditos, cuotas y cobranzas]] |
| Lee de | [[PV-TAB-T_PagoClienteFactura\|T_PagoClienteFactura]], [[PV-VIS-V_FacturaCliente\|V_FacturaCliente]] |
| La usan | [[PV-VIS-V_FacturaClientePago\|V_FacturaClientePago]], [[PV-VIS-V_PagoClienteFactura\|V_PagoClienteFactura]] |
| Referencias en el exe | 17 cadenas |
| Columnas | `IdFacturaCliente`, `TotalGral`, `TotalPagado`, `Saldo` |

## Definición SQL (evidencia, tal como está en `sys.sql_modules`)

```sql
CREATE VIEW dbo.V_FacturaClienteSaldo
AS
SELECT     dbo.V_FacturaCliente.IdFacturaCliente, dbo.V_FacturaCliente.TotalGral, SUM(dbo.T_PagoClienteFactura.Importe) AS TotalPagado, 
                      'Saldo' = CASE WHEN dbo.V_FacturaCliente.TotalGral - SUM(dbo.T_PagoClienteFactura.Importe) IS NULL 
                      THEN dbo.V_FacturaCliente.TotalGral ELSE dbo.V_FacturaCliente.TotalGral - SUM(dbo.T_PagoClienteFactura.Importe) END
FROM         dbo.T_PagoClienteFactura RIGHT OUTER JOIN
                      dbo.V_FacturaCliente ON dbo.T_PagoClienteFactura.IdFacturaCliente = dbo.V_FacturaCliente.IdFacturaCliente
WHERE     dbo.V_FacturaCliente.TipoEstado = 'N'
GROUP BY dbo.V_FacturaCliente.IdFacturaCliente, dbo.V_FacturaCliente.TotalGral
```
