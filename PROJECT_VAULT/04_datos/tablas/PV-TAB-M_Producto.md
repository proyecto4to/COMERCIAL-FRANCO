---
id: "PV-TAB-M_Producto"
titulo: "Tabla M_Producto"
tipo: "tabla"
nivel: 3
modulos: ["stock"]
estado_conocimiento: "MIXTA"
estado_esquema: "VERIFICADA"
estado_proposito: "INFERIDA"
confianza: "alta"
resumen: "Maestro de productos: código de barras, precios de compra/venta/mínimo, stock actual, impuesto, marca y tipo. 4.010 filas."
fuentes: ["04_datos/_extraccion/columnas.md", "04_datos/_extraccion/filas.md"]
tags: ["puntov/datos/tabla", "modulo/stock"]
generado_por: "herramientas/generar_notas.md"
actualizado: "2026-11-29"
---

# Tabla `M_Producto`

> Maestro de productos: código de barras, precios de compra/venta/mínimo, stock actual, impuesto, marca y tipo.
> Estado: **VERIFICADA** (esquema y conteos) · propósito: **INFERIDA**

| Dato | Valor |
|---|---|
| Filas | 4.010 |
| Creada / última modificación del esquema | 2019-10-25 / 2019-10-25 |
| Módulos | [[productos-y-stock\|Productos, precios y stock]] |
| Referencias en el exe | 191 cadenas |
| Vistas que la usan | [[PV-VIS-V_FacturaClienteDetalleP\|V_FacturaClienteDetalleP]], [[PV-VIS-V_FiltroEspecialAjustePositivo\|V_FiltroEspecialAjustePositivo]], [[PV-VIS-V_FiltroEspecialFacturaCliente\|V_FiltroEspecialFacturaCliente]], [[PV-VIS-V_FiltroEspecialFacturaProveedor\|V_FiltroEspecialFacturaProveedor]] |

## Columnas

| # | Columna | Tipo | Nulo | Identidad | Valor por defecto | Completitud | Relación |
|---|---|---|---|---|---|---|---|
| 1 | `IdProducto` 🔑 | int | no | sí |  | 100 % |  |
| 2 | `CodigoBarra` | nvarchar(40) | sí |  | ((0)) | 77 % |  |
| 3 | `Descripcion` | nvarchar(200) | no |  |  | 100 % |  |
| 4 | `CantidadActual` | float | sí |  | ((0)) | 100 % |  |
| 5 | `PrecioVenta` | float | sí |  | ((0)) | 100 % |  |
| 6 | `PrecioCompra` | float | sí |  | ((0)) | 100 % |  |
| 7 | `PrecioVentaMinimo` | float | sí |  | ((0)) | 100 % |  |
| 8 | `IdImpuesto` | float | sí |  | ((1)) | 100 % | → [[PV-TAB-M_Impuesto\|M_Impuesto]] (inferida) |
| 9 | `IdMarca` | int | sí |  | ((0)) | 100 % | → [[PV-TAB-M_Marca\|M_Marca]] (inferida) |
| 10 | `IdTipoProducto` | int | sí |  | ((0)) | 100 % | → [[PV-TAB-M_TipoProducto\|M_TipoProducto]] (inferida) |
| 11 | `IdTipoEnvase` | int | sí |  | ((0)) | 100 % | → [[PV-TAB-M_TipoEnvase\|M_TipoEnvase]] (inferida) |
| 12 | `CantidadMinima` | float | sí |  | ((0)) | 100 % |  |
| 13 | `TipoEstado` | char(1) | sí |  | ('A') | 100 % |  |
| 14 | `ComisionVendedor` | float | sí |  | ((0)) | 100 % |  |
| 15 | `ComisionRepartido` | float | sí |  | ((0)) | 100 % |  |
| 16 | `CantidadPorCaja` | int | sí |  | ((0)) | 100 % |  |
| 17 | `IdUnidadMedida` | int | sí |  | ((0)) | 100 % |  |
| 18 | `TotalVend` | float | sí |  | ((0)) | 100 % |  |
| 19 | `IdUsuario` | int | sí |  |  | 100 % | → [[PV-TAB-S_Usuario\|S_Usuario]] (inferida) |
| 20 | `FechaReg` | datetime | sí |  |  | 100 % |  |

## Índices y claves
- `PK_M_Producto$` (clustered, PK): IdProducto

## Perfil de fechas
| Columna | Mínimo | Máximo | No nulos | Antes de 2004 | Después de la fecha de corte |
|---|---|---|---|---|---|
| `FechaReg` | 2002-01-01 00:40 | 2022-06-11 14:23 | 4.010 | 11 | 0 |

## Códigos observados
- `TipoEstado`: `A`=4.009, `I`=1

## Evidencia
- `04_datos/_extraccion/columnas.md`, `indices.md`, `claves_foraneas.md`, `completitud.md`, `perfil_fechas.md`, `perfil_codigos.md`, `filas.md`
- Relaciones «inferidas»: la columna coincide con la clave primaria de otra tabla y no hay FK declarada.
