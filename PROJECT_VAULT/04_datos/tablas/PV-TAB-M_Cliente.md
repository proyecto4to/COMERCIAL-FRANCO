---
id: "PV-TAB-M_Cliente"
titulo: "Tabla M_Cliente"
tipo: "tabla"
nivel: 3
modulos: ["ventas"]
estado_conocimiento: "MIXTA"
estado_esquema: "VERIFICADA"
estado_proposito: "INFERIDA"
confianza: "alta"
resumen: "Maestro de clientes: datos de contacto, RUC, codeudor, crédito, vendedor y tipo de cliente. Contiene datos personales. 1.081 filas."
fuentes: ["04_datos/_extraccion/columnas.md", "04_datos/_extraccion/filas.md"]
tags: ["puntov/datos/tabla", "modulo/ventas"]
generado_por: "herramientas/generar_notas.md"
actualizado: "2026-11-29"
---

# Tabla `M_Cliente`

> Maestro de clientes: datos de contacto, RUC, codeudor, crédito, vendedor y tipo de cliente. Contiene datos personales.
> Estado: **VERIFICADA** (esquema y conteos) · propósito: **INFERIDA**

| Dato | Valor |
|---|---|
| Filas | 1.081 |
| Creada / última modificación del esquema | 2017-05-16 / 2019-07-21 |
| Módulos | [[ventas-y-facturacion\|Ventas y facturación]] |
| Referencias en el exe | 100 cadenas |
| Vistas que la usan | [[PV-VIS-V_FacturaCliente\|V_FacturaCliente]], [[PV-VIS-V_FacturaClienteCuota\|V_FacturaClienteCuota]], [[PV-VIS-V_FacturaClienteIVA105\|V_FacturaClienteIVA105]], [[PV-VIS-V_FacturaNotaCreditoIG\|V_FacturaNotaCreditoIG]], [[PV-VIS-V_FiltroEspecialFacturaCliente\|V_FiltroEspecialFacturaCliente]], [[PV-VIS-V_FiltroEspecialPagoCliente\|V_FiltroEspecialPagoCliente]], [[PV-VIS-V_IngresoDevolucionCliente\|V_IngresoDevolucionCliente]], [[PV-VIS-V_IngresoFacturaCliente\|V_IngresoFacturaCliente]], [[PV-VIS-V_IngresoPagoClienteCheque\|V_IngresoPagoClienteCheque]], [[PV-VIS-V_IngresoPagoClienteEfectivo\|V_IngresoPagoClienteEfectivo]], [[PV-VIS-V_IngresoPagoClienteNotaCredito\|V_IngresoPagoClienteNotaCredito]], [[PV-VIS-V_NotaCreditoClienteIVA105\|V_NotaCreditoClienteIVA105]], [[PV-VIS-V_NotaCreditoClienteProducto\|V_NotaCreditoClienteProducto]] |

## Columnas

| # | Columna | Tipo | Nulo | Identidad | Valor por defecto | Completitud | Relación |
|---|---|---|---|---|---|---|---|
| 1 | `IdCliente` 🔑 | int | no | sí |  | 100 % |  |
| 2 | `Descripcion` | nvarchar(200) | no |  |  | 100 % |  |
| 3 | `RUC` | nvarchar(40) | sí |  |  | 56 % |  |
| 4 | `Direccion` | nvarchar(510) | sí |  |  | 97 % |  |
| 5 | `Telefono` | nvarchar(510) | sí |  |  | 93 % |  |
| 6 | `DescripcionCodeudor` | nchar(200) | sí |  |  | 0 % |  |
| 7 | `TelefonoCodeudor` | nchar(40) | sí |  |  | 0 % |  |
| 8 | `DireccionCodeudor` | nchar(200) | sí |  |  | 0 % |  |
| 9 | `DescripcionReferencia1` | nchar(200) | sí |  |  | 0 % |  |
| 10 | `DescripcionReferencia2` | nchar(200) | sí |  |  | 0 % |  |
| 11 | `OBS` | nvarchar(510) | sí |  |  | 0 % |  |
| 12 | `Comentario` | nvarchar(510) | sí |  |  | 0 % |  |
| 13 | `IdCiudad` | int | sí |  |  | 1 % | → [[PV-TAB-M_Ciudad\|M_Ciudad]] (inferida) |
| 14 | `CreditoMonto` | float | sí |  |  | 0 % |  |
| 15 | `CreditoFecha` | datetime | sí |  |  | 0 % |  |
| 16 | `CreditoObs` | nvarchar(300) | sí |  |  | 0 % |  |
| 17 | `CodigoInterno` | nvarchar(100) | sí |  |  | 0 % |  |
| 18 | `NombreContacto` | nvarchar(100) | sí |  |  | 0 % |  |
| 19 | `TipoSuspendido` | nvarchar(2) | sí |  |  | 1 % |  |
| 20 | `SuspendidoObs` | ntext | sí |  |  | — |  |
| 21 | `IdCadena` | int | sí |  |  | 0 % | → [[PV-TAB-M_Cadena\|M_Cadena]] (inferida) |
| 22 | `IdVendedor` | int | sí |  |  | 0 % | → [[PV-TAB-M_Vendedor\|M_Vendedor]] (inferida) |
| 23 | `IdRepartidor` | int | sí |  |  | 0 % | → [[PV-TAB-M_Repartidor\|M_Repartidor]] (inferida) |
| 24 | `IdZonaVenta` | int | sí |  |  | 0 % | → [[PV-TAB-M_ZonaVenta\|M_ZonaVenta]] (inferida) |
| 25 | `LimiteCredito` | float | sí |  |  | 0 % |  |
| 26 | `IdTipoCliente` | int | sí |  |  | 0 % | → [[PV-TAB-M_TipoCliente\|M_TipoCliente]] (inferida) |
| 27 | `IdUsuario` | int | sí |  |  | 100 % | → [[PV-TAB-S_Usuario\|S_Usuario]] (inferida) |
| 28 | `FechaReg` | datetime | sí |  |  | 100 % |  |

## Índices y claves
- `PK_M_Cliente_1` (clustered, PK): IdCliente

## Perfil de fechas
| Columna | Mínimo | Máximo | No nulos | Antes de 2004 | Después de la fecha de corte |
|---|---|---|---|---|---|
| `CreditoFecha` |  |  | 0 | 0 | 0 |
| `FechaReg` | 2011-02-24 17:22 | 2022-06-09 12:47 | 1.081 | 0 | 0 |

## Códigos observados
- `TipoSuspendido`: `<NULL>`=1.068, `N`=12, `S`=1

## Evidencia
- `04_datos/_extraccion/columnas.md`, `indices.md`, `claves_foraneas.md`, `completitud.md`, `perfil_fechas.md`, `perfil_codigos.md`, `filas.md`
- Relaciones «inferidas»: la columna coincide con la clave primaria de otra tabla y no hay FK declarada.
