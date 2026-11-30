---
id: "PV-FUN-FISCAL"
titulo: "Fiscal Paraguay: IVA, timbrado, RG 90 y factura electrónica"
tipo: "modulo"
nivel: 2
modulos: ["fiscal"]
estado_conocimiento: "MIXTA"
confianza: "alta"
resumen: "IVA incluido (10 %, 5 %, exentas) con fórmulas verificadas; timbrado y numeración; RG 90 y factura electrónica SIFEN presentes solo en el exe de 2026."
fuentes: ["04_datos/vistas/PV-VIS-V_FacturaClienteIVA105.md", "05_ejecutable/brecha-exe-vs-base.md", "05_ejecutable/mensajes-relevantes.md"]
tags: ["puntov/funcional", "modulo/fiscal", "paraguay"]
actualizado: "2026-11-29"
---

# Fiscal Paraguay

## IVA (VERIFICADO en [[PV-VIS-V_FacturaClienteIVA105|V_FacturaClienteIVA105]])
| `IdImpuesto` | Tasa | Base imponible por línea | Costo sin IVA |
|---|---|---|---|
| 1 | 10 % | `Cantidad × PrecioUnitario / 1,1` | `Cantidad × PrecioCompra / 1,1` |
| 3 | 5 % | `Cantidad × PrecioUnitario / 1,05` | `Cantidad × PrecioCompra / 1,05` |
| 2 | Exenta | `Cantidad × PrecioUnitario` | `Cantidad × PrecioCompra` |

- Los precios **incluyen el IVA**. El impuesto = total − base (INFERIDA alta: es la convención paraguaya y la vista no calcula el impuesto aparte).
- `M_Impuesto.TipoImpuesto`: `G` gravado (2) y `E` exento (1).
- Las vistas `*IVA105` son del 31/01/2012. Las `*IVA` originales, de 2006.
- Hay un menú «Modificar IVA de Vista» en Soporte Técnico (R-007).

## Timbrado y numeración
- `M_Timbrado` existe desde el 12/03/2007, pero **no tiene filas**. `T_FacturaCliente.IdTimbrado` es una columna. VERIFICADA.
- El exe de 2026 exige la columna `Timbrado`: «SOPORTE TECNICO REQUERIDO, SE DEBE DE AGREGAR 'Timbrado' a 'T_FacturaCliente'. URGENTE, SINO EL SISTEMA PUNTOV NO FUNCIONARA». VERIFICADA · [[mensajes-relevantes]].
- Utilidad «Modificar Nro de Facturas 001-005», que cambia el punto de expedición. VERIFICADA (menú).

## RG 90/2021 (registro de comprobantes)
- El exe tiene vistas `V_RG90`, `V_RG90_0/1/1n/2/2n`, `V_RG90_Cliente`, `V_RG90_Espe`, `V_RG90_LibrVentCS` y `V_RG90c*`. **Ninguna está en la base de 2022.** VERIFICADA · [[brecha-exe-vs-base]].
- Las instala el soporte: «Soporte Tecnico!!! Debe de ejecutar en archivo RG90_Completo.txt / RG90c_Completo.txt». VERIFICADA (texto).
- Consulta: `V_RG90_2` cruza notas de crédito con la condición de venta (`3 AS CondVenta`). VERIFICADA (SQL del exe).

## Factura electrónica SIFEN (solo en el exe de 2026)
Botón «ECDC» y columna `FE_CDC` (Código de Control) · «Tipos de Pagos Fact. Electronica» · `GenerarNotaCreditoElectronica` · `FactElecContId` y `FactElecContPass` (credenciales del contribuyente, sin valores en el exe) · carpetas `\FacturaElectronica` y `\PDF` · «Inutilizacion por Problema de Sistema» (evento SIFEN de inutilización) · generación de **QR** (`ClsQrCode`, `api.qrserver.com`) · «Solo para Facturacion Electronica». Todo VERIFICADO como texto. Si el comercio factura electrónicamente hoy es DESCONOCIDO ([[UNKNOWNS]] U-001).

## RUC
- «Actualizar-Importar RUC de DNIT»: importa la lista pública de RUC (bases `RUC` y `PERSONA` en el servidor: `SELECT name FROM master.dbo.sysdatabases WHERE name = 'RUC'`). VERIFICADA (SQL).
- Normalización: `UPDATE M_Cliente SET RUC='0' WHERE Len(RUC) < 4 OR RUC = '44444401-7'`. Ese RUC es el genérico de «sin nombre». 526 de 1.081 clientes no tienen RUC. VERIFICADA.
