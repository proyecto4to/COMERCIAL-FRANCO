---
id: "PV-TAB-T_DevolucionClienteDetalle"
titulo: "Tabla T_DevolucionClienteDetalle"
tipo: "tabla"
nivel: 3
modulos: ["ventas"]
estado_conocimiento: "MIXTA"
estado_esquema: "VERIFICADA"
estado_proposito: "INFERIDA"
confianza: "alta"
resumen: "Líneas de devolución de cliente (sin uso en esta base). 0 filas."
fuentes: ["04_datos/_extraccion/columnas.md", "04_datos/_extraccion/filas.md"]
tags: ["puntov/datos/tabla", "modulo/ventas"]
generado_por: "herramientas/generar_notas.md"
actualizado: "2026-11-29"
---

# Tabla `T_DevolucionClienteDetalle`

> Líneas de devolución de cliente (sin uso en esta base).
> Estado: **VERIFICADA** (esquema y conteos) · propósito: **INFERIDA**

| Dato | Valor |
|---|---|
| Filas | 0 |
| Creada / última modificación del esquema | 2006-09-05 / 2006-09-05 |
| Módulos | [[ventas-y-facturacion\|Ventas y facturación]] |
| Referencias en el exe | 6 cadenas |
| Vistas que la usan | [[PV-VIS-V_DevolucionClienteDetalle\|V_DevolucionClienteDetalle]] |

## Columnas

| # | Columna | Tipo | Nulo | Identidad | Valor por defecto | Completitud | Relación |
|---|---|---|---|---|---|---|---|
| 1 | `IdDevolucionClienteDetalle` 🔑 | int | no | sí |  | — |  |
| 2 | `IdDevolucionCliente` | int | no |  | (0) | — | → [[PV-TAB-T_DevolucionCliente\|T_DevolucionCliente]] (inferida) |
| 3 | `Cantidad` | int | no |  | (0) | — |  |
| 4 | `IdProducto` | int | no |  | ('') | — | → [[PV-TAB-M_Producto\|M_Producto]] (inferida) |
| 5 | `PrecioUnitario` | float | no |  | (0) | — |  |
| 6 | `PrecioVenta` | float | sí |  | (0) | — |  |
| 7 | `PrecioCompra` | float | sí |  | (0) | — |  |
| 8 | `IdProductoC` | int | no |  | ('') | — |  |
| 9 | `PrecioUnitarioC` | float | no |  | (0) | — |  |
| 10 | `PrecioVentaC` | float | sí |  | (0) | — |  |
| 11 | `PrecioCompraC` | float | sí |  | (0) | — |  |
| 12 | `IdAdministrador` | int | sí |  |  | — |  |
| 13 | `IdUsuario` | int | sí |  |  | — | → [[PV-TAB-S_Usuario\|S_Usuario]] (inferida) |
| 14 | `FechaReg` | datetime | sí |  |  | — |  |

## Índices y claves
- `PK_T_DevolucionClienteDetalle` (clustered, PK): IdDevolucionClienteDetalle

## Perfil de fechas
| Columna | Mínimo | Máximo | No nulos | Antes de 2004 | Después de la fecha de corte |
|---|---|---|---|---|---|
| `FechaReg` |  |  | 0 |  |  |

## Códigos observados
Sin columnas de código corto.

## Evidencia
- `04_datos/_extraccion/columnas.md`, `indices.md`, `claves_foraneas.md`, `completitud.md`, `perfil_fechas.md`, `perfil_codigos.md`, `filas.md`
- Relaciones «inferidas»: la columna coincide con la clave primaria de otra tabla y no hay FK declarada.
