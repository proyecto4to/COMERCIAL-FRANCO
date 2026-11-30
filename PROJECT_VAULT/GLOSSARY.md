---
id: "PV-GLOSARIO"
titulo: "Glosario"
tipo: "glosario"
nivel: 1
estado_conocimiento: "VERIFICADA"
confianza: "alta"
resumen: "Términos del negocio paraguayo, del sistema PuntoV y del análisis técnico usados en la bóveda."
tags: ["puntov/glosario"]
actualizado: "2026-11-29"
---

# Glosario

## Negocio y fiscal (Paraguay)
| Término | Significado |
|---|---|
| **Gs / guaraní** | Moneda de Paraguay, sin decimales en la práctica |
| **IVA 10 % / 5 % / exenta** | Tasas del impuesto al valor agregado. En PuntoV los precios lo **incluyen** ([[fiscal-paraguay]]) |
| **RUC** | Registro Único del Contribuyente. `44444401-7` es el RUC genérico para consumidor sin nombre |
| **DNIT** | Dirección Nacional de Ingresos Tributarios (antes SET) |
| **Timbrado** | Autorización de la DNIT para emitir comprobantes con una numeración dada |
| **001-00X** | Establecimiento y punto de expedición de la numeración de la factura |
| **RG 90/2021** | Resolución que obliga a registrar los comprobantes de compras y ventas ante la DNIT |
| **SIFEN / e-Kuatia** | Sistema de facturación electrónica de Paraguay. **CDC** = Código de Control del documento electrónico. **Inutilización** = evento para anular números no usados |
| **ANDE** | Empresa estatal de electricidad (aparece como tipo de egreso) |
| **Pagoexpress, Wepa, Caja Web** | Redes de cobro de servicios y corresponsalía. **Mini/Maxi carga**: recargas de saldo de Tigo y Personal |
| **Arqueo** | Recuento y cierre de caja de un turno |
| **Contado / crédito** | Venta cobrada en el acto, o a plazo con cuotas |
| **Interés moratorio / punitorio** | 3 % fijo por cuota vencida / 0,2 % por día de atraso ([[creditos-y-cobranzas]]) |
| **Cliente ocasional** | Cliente genérico del mostrador |

## Sistema PuntoV
| Término | Significado |
|---|---|
| **PuntoV** | Sistema de gestión de TURING INFORMATICA / «EGsys» |
| **`aBase.ini`** | Archivo de conexión junto al exe ([[configuracion-abase-ini]]) |
| **M_ / T_ / S_ / V_** | Prefijos de maestro, transacción, sistema y vista |
| **`TipoEstado`, `TipoFactura`…** | Códigos de una letra ([[codigos-y-estados]]) |
| **`TipoCaja` / `TipoSucursal`** | Puesto de caja y sucursal (001, 002) |
| **Soporte Técnico** | Usuario del proveedor (`IdUsuario=0`) y submenú de operaciones de mantenimiento |
| **`S_Diccionario`** | Metadatos que arman grillas y ABM genéricos |
| **`S_RegistroBorrado`** | Auditoría de registros borrados |
| **Estancia** | Unidad de negocio o campo del rubro ganadero (`SelectEstancia` en el login) |
| **Central de I.A.** | Centro de inseminación artificial (rubro ganadero; menú de informes) |
| **Nota interna** | Comprobante no fiscal (`F9`) |

## Técnico
| Término | Significado |
|---|---|
| **VB6 / código nativo** | Visual Basic 6 compilado a x86. No tiene P-code legible |
| **OCX / ActiveX** | Controles COM que el exe necesita registrados (`regsvr32`). Error 339 = control no registrado |
| **OLE DB: SQLOLEDB, SQLNCLI, MSOLEDBSQL** | Proveedores de acceso a SQL Server: antiguo, obsoleto y actual |
| **MDF / LDF** | Archivos de datos y de log de SQL Server |
| **Montar (attach)** | Agregar una base a una instancia desde sus archivos |
| **Nivel de compatibilidad** | Versión de comportamiento SQL de la base (100 = SQL 2008) |
| **Janus GridEX** | Grilla comercial de terceros para VB6 |
| **Crystal Reports / `.rpt`** | Motor de informes y sus plantillas |
| **DSN ODBC** | Nombre de conexión ODBC (clave `DNS` del ini) |
| **VQ-xx** | Consulta de verificación en `herramientas/verificaciones.md` |
| **Brecha exe-base** | Diferencia entre los objetos que espera el exe y los que tiene la base ([[brecha-exe-vs-base]]) |
| **Estados de conocimiento** | VERIFICADA, INFERIDA, DECLARADA, PROPUESTA, PLANIFICADA, CONTRADICTORIA, OBSOLETA, DESCONOCIDA ([[README]]) |
