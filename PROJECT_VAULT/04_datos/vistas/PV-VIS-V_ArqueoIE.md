---
id: "PV-VIS-V_ArqueoIE"
titulo: "Vista V_ArqueoIE"
tipo: "vista"
nivel: 4
modulos: ["caja"]
estado_conocimiento: "VERIFICADA"
confianza: "alta"
resumen: "Vista sobre V_FacturaCliente, V_OtroEgreso."
fuentes: ["04_datos/_extraccion/modulos_sql.md", "04_datos/_extraccion/dependencias.md"]
tags: ["puntov/datos/vista", "modulo/caja"]
generado_por: "herramientas/generar_notas.md"
actualizado: "2026-11-29"
---

# Vista `V_ArqueoIE`

| Dato | Valor |
|---|---|
| Creada / modificada | 2019-10-25 / 2019-12-13 |
| Módulos | [[caja-y-arqueo\|Caja: arqueo, ingresos y egresos]] |
| Lee de | [[PV-VIS-V_FacturaCliente\|V_FacturaCliente]], [[PV-VIS-V_OtroEgreso\|V_OtroEgreso]] |
| La usan | — |
| Referencias en el exe | 9 cadenas |
| Columnas | `TipoArqueo`, `IdArqueo`, `IdOtroEgreso`, `NroComprobante`, `Fecha`, `Proveedor`, `RUC`, `TotalFactura`, `TotalGral`, `TipoFactura`, `Obs`, `TipoEstado`, `TipoImpresion`, `IdUsuario` |

## Definición SQL (evidencia, tal como está en `sys.sql_modules`)

```sql
CREATE VIEW dbo.V_ArqueoIE
AS
SELECT     'E' AS TipoArqueo, IdArqueo, IdOtroEgreso, NroComprobante, Fecha, Proveedor, RUC, TotalGral * - 1 AS TotalFactura, TotalGral * - 1 AS TotalGral, 'C' AS TipoFactura, 
                      Obs, TipoEstado, 'S' AS TipoImpresion, IdUsuario
FROM         dbo.V_OtroEgreso
UNION ALL
SELECT     'I' AS TipoArqueo, IdArqueo, IdFacturaCliente, NroFacturaCliente, Fecha, Descripcion, RUC, TotalGral AS TotalFactura, 
                      CASE WHEN dbo.V_FacturaCliente.TipoFactura = 'C' THEN dbo.V_FacturaCliente.TotalGral ELSE 0 END AS TotalGral, TipoFactura, Obs, TipoEstado, TipoImpresion, 
                      IdUsuario
FROM         dbo.V_FacturaCliente
```
