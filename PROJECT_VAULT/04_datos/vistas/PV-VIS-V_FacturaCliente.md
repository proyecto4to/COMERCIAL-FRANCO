---
id: "PV-VIS-V_FacturaCliente"
titulo: "Vista V_FacturaCliente"
tipo: "vista"
nivel: 4
modulos: ["ventas"]
estado_conocimiento: "VERIFICADA"
confianza: "alta"
resumen: "Vista sobre M_Cliente, T_FacturaCliente, T_FacturaClienteDetalle."
fuentes: ["04_datos/_extraccion/modulos_sql.md", "04_datos/_extraccion/dependencias.md"]
tags: ["puntov/datos/vista", "modulo/ventas"]
generado_por: "herramientas/generar_notas.md"
actualizado: "2026-11-29"
---

# Vista `V_FacturaCliente`

| Dato | Valor |
|---|---|
| Creada / modificada | 2006-09-20 / 2020-07-19 |
| Módulos | [[ventas-y-facturacion\|Ventas y facturación]] |
| Lee de | [[PV-TAB-M_Cliente\|M_Cliente]], [[PV-TAB-T_FacturaCliente\|T_FacturaCliente]], [[PV-TAB-T_FacturaClienteDetalle\|T_FacturaClienteDetalle]] |
| La usan | [[PV-VIS-V_ArqueoIE\|V_ArqueoIE]], [[PV-VIS-V_DevolucionClienteDetalle\|V_DevolucionClienteDetalle]], [[PV-VIS-V_FacturaClientePago\|V_FacturaClientePago]], [[PV-VIS-V_FacturaClienteSaldo\|V_FacturaClienteSaldo]], [[PV-VIS-V_FiltroEspecialPagoCliente\|V_FiltroEspecialPagoCliente]], [[PV-VIS-V_IngresoFacturaCliente\|V_IngresoFacturaCliente]], [[PV-VIS-V_PagoClienteFC\|V_PagoClienteFC]], [[PV-VIS-V_PagoClienteFactura\|V_PagoClienteFactura]], [[PV-VIS-V_PagoClienteFacturaA\|V_PagoClienteFacturaA]] |
| Referencias en el exe | 56 cadenas |
| Columnas | `IdFacturaCliente`, `NroFacturaCliente`, `TipoFactura`, `Fecha`, `TipoEstado`, `IdCliente`, `TotalGral`, `FechaCanc`, `IdCondicionVenta`, `CantidadCuota`, `Descripcion`, `RUC`, `Obs`, `IdArqueo`, `TipoImpresion`, `IdUsuario`, `FechaReg` |

## Definición SQL (evidencia, tal como está en `sys.sql_modules`)

```sql
CREATE VIEW dbo.V_FacturaCliente
AS
SELECT     dbo.T_FacturaCliente.IdFacturaCliente, dbo.T_FacturaCliente.NroFacturaCliente, dbo.T_FacturaCliente.TipoFactura, dbo.T_FacturaCliente.Fecha, dbo.T_FacturaCliente.TipoEstado, 
                      dbo.T_FacturaCliente.IdCliente, CASE WHEN dbo.T_FacturaCliente.TipoEstado = 'A' THEN 0 ELSE SUM(dbo.T_FacturaClienteDetalle.Cantidad * dbo.T_FacturaClienteDetalle.PrecioUnitario) 
                      END AS TotalGral, dbo.T_FacturaCliente.FechaCanc, dbo.T_FacturaCliente.IdCondicionVenta, dbo.T_FacturaCliente.CantidadCuota, dbo.M_Cliente.Descripcion, dbo.M_Cliente.RUC, 
                      dbo.T_FacturaCliente.Obs, dbo.T_FacturaCliente.IdArqueo, dbo.T_FacturaCliente.TipoImpresion, dbo.T_FacturaCliente.IdUsuario, dbo.T_FacturaCliente.FechaReg
FROM         dbo.T_FacturaCliente INNER JOIN
                      dbo.M_Cliente ON dbo.T_FacturaCliente.IdCliente = dbo.M_Cliente.IdCliente LEFT OUTER JOIN
                      dbo.T_FacturaClienteDetalle ON dbo.T_FacturaCliente.IdFacturaCliente = dbo.T_FacturaClienteDetalle.IdFacturaCliente
GROUP BY dbo.T_FacturaCliente.IdCliente, dbo.T_FacturaCliente.Fecha, dbo.T_FacturaCliente.TipoFactura, dbo.T_FacturaCliente.NroFacturaCliente, dbo.T_FacturaCliente.IdFacturaCliente, 
                      dbo.T_FacturaCliente.TipoEstado, dbo.T_FacturaCliente.FechaCanc, dbo.T_FacturaCliente.IdCondicionVenta, dbo.T_FacturaCliente.CantidadCuota, dbo.T_FacturaCliente.IdArqueo, 
                      dbo.M_Cliente.Descripcion, dbo.T_FacturaCliente.Obs, dbo.M_Cliente.RUC, dbo.T_FacturaCliente.TipoImpresion, dbo.T_FacturaCliente.IdUsuario, dbo.T_FacturaCliente.FechaReg
```
