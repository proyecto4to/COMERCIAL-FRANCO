---
id: "PV-TAB-T_FacturaClienteDetalle"
titulo: "Tabla T_FacturaClienteDetalle"
tipo: "tabla"
nivel: 3
modulos: ["ventas"]
estado_conocimiento: "MIXTA"
estado_esquema: "VERIFICADA"
estado_proposito: "INFERIDA"
confianza: "alta"
resumen: "Líneas de la factura de venta: producto, cantidad, precio de venta y de compra al momento, impuesto. 164.869 filas."
fuentes: ["04_datos/_extraccion/columnas.md", "04_datos/_extraccion/filas.md"]
tags: ["puntov/datos/tabla", "modulo/ventas"]
generado_por: "herramientas/generar_notas.md"
actualizado: "2026-11-29"
---

# Tabla `T_FacturaClienteDetalle`

> Líneas de la factura de venta: producto, cantidad, precio de venta y de compra al momento, impuesto.
> Estado: **VERIFICADA** (esquema y conteos) · propósito: **INFERIDA**

| Dato | Valor |
|---|---|
| Filas | 164.869 |
| Creada / última modificación del esquema | 2019-10-25 / 2019-10-25 |
| Módulos | [[ventas-y-facturacion\|Ventas y facturación]] |
| Referencias en el exe | 158 cadenas |
| Vistas que la usan | [[PV-VIS-V_FacturaCliente\|V_FacturaCliente]], [[PV-VIS-V_FacturaClienteDetalle\|V_FacturaClienteDetalle]], [[PV-VIS-V_FacturaClienteDetalleP\|V_FacturaClienteDetalleP]], [[PV-VIS-V_FacturaClienteIVA105\|V_FacturaClienteIVA105]], [[PV-VIS-V_FacturaClienteProducto\|V_FacturaClienteProducto]], [[PV-VIS-V_FiltroEspecialFacturaCliente\|V_FiltroEspecialFacturaCliente]], [[PV-VIS-V_NotaCreditoClienteIVA105\|V_NotaCreditoClienteIVA105]], [[PV-VIS-V_NotaCreditoClienteProducto\|V_NotaCreditoClienteProducto]] |

## Columnas

| # | Columna | Tipo | Nulo | Identidad | Valor por defecto | Completitud | Relación |
|---|---|---|---|---|---|---|---|
| 1 | `IdFacturaClienteDetalle` 🔑 | int | no | sí |  | 100 % |  |
| 2 | `IdFacturaCliente` | int | no |  | ((0)) | 100 % | → [[PV-TAB-T_FacturaCliente\|T_FacturaCliente]] (inferida) |
| 3 | `Cantidad` | float | no |  | ((0)) | 100 % |  |
| 4 | `IdProducto` | int | no |  | ('') | 100 % | → [[PV-TAB-M_Producto\|M_Producto]] (declarada) |
| 5 | `IdImpuesto` | int | no |  | ((0)) | 100 % | → [[PV-TAB-M_Impuesto\|M_Impuesto]] (declarada) |
| 6 | `PrecioUnitario` | float | no |  | ((0)) | 100 % |  |
| 7 | `PrecioVenta` | float | sí |  | ((0)) | 100 % |  |
| 8 | `PrecioCompra` | float | sí |  | ((0)) | 100 % |  |
| 9 | `IdAdministrador` | int | sí |  |  | 100 % |  |
| 10 | `TipoEntrada` | char(1) | sí |  | ('V') | 100 % |  |
| 11 | `IdNotaRemisionDetalle` | int | sí |  |  | 0 % |  |
| 12 | `NroPE` | nvarchar(40) | sí |  | ('V') | 100 % |  |
| 13 | `IdUsuario` | int | sí |  |  | 100 % | → [[PV-TAB-S_Usuario\|S_Usuario]] (inferida) |
| 14 | `FechaReg` | datetime | sí |  |  | 100 % |  |

## Índices y claves
- `PK_T_FacturaClienteDetalle` (clustered, PK): IdFacturaClienteDetalle

## Perfil de fechas
| Columna | Mínimo | Máximo | No nulos | Antes de 2004 | Después de la fecha de corte |
|---|---|---|---|---|---|
| `FechaReg` | 2000-01-04 03:42 | 8400-08-08 04:19 | 164.687 | 430 | 9 |

## Códigos observados
- `TipoEntrada`: `V`=164.869

## Evidencia
- `04_datos/_extraccion/columnas.md`, `indices.md`, `claves_foraneas.md`, `completitud.md`, `perfil_fechas.md`, `perfil_codigos.md`, `filas.md`
- Relaciones «inferidas»: la columna coincide con la clave primaria de otra tabla y no hay FK declarada.
