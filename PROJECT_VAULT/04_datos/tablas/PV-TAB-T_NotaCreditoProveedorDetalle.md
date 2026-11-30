---
id: "PV-TAB-T_NotaCreditoProveedorDetalle"
titulo: "Tabla T_NotaCreditoProveedorDetalle"
tipo: "tabla"
nivel: 3
modulos: ["compras"]
estado_conocimiento: "MIXTA"
estado_esquema: "VERIFICADA"
estado_proposito: "INFERIDA"
confianza: "alta"
resumen: "Líneas de la nota de crédito de proveedor. 0 filas."
fuentes: ["04_datos/_extraccion/columnas.md", "04_datos/_extraccion/filas.md"]
tags: ["puntov/datos/tabla", "modulo/compras"]
generado_por: "herramientas/generar_notas.md"
actualizado: "2026-11-29"
---

# Tabla `T_NotaCreditoProveedorDetalle`

> Líneas de la nota de crédito de proveedor.
> Estado: **VERIFICADA** (esquema y conteos) · propósito: **INFERIDA**

| Dato | Valor |
|---|---|
| Filas | 0 |
| Creada / última modificación del esquema | 2006-07-21 / 2006-07-21 |
| Módulos | [[compras-y-proveedores\|Compras, proveedores y pagos]] |
| Referencias en el exe | 16 cadenas |
| Vistas que la usan | [[PV-VIS-V_NotaCreditoProveedor\|V_NotaCreditoProveedor]] |

## Columnas

| # | Columna | Tipo | Nulo | Identidad | Valor por defecto | Completitud | Relación |
|---|---|---|---|---|---|---|---|
| 1 | `IdNotaCreditoProveedorDetalle` 🔑 | int | no | sí |  | — |  |
| 2 | `IdNotaCreditoProveedor` | int | no |  |  | — | → [[PV-TAB-T_NotaCreditoProveedor\|T_NotaCreditoProveedor]] (inferida) |
| 3 | `IdProducto` | int | no |  |  | — | → [[PV-TAB-M_Producto\|M_Producto]] (inferida) |
| 4 | `Cantidad` | float | no |  |  | — |  |
| 5 | `PrecioUnitario` | float | no |  |  | — |  |
| 6 | `IdImpuesto` | int | no |  |  | — | → [[PV-TAB-M_Impuesto\|M_Impuesto]] (inferida) |
| 7 | `IdUsuario` | int | sí |  |  | — | → [[PV-TAB-S_Usuario\|S_Usuario]] (inferida) |
| 8 | `FechaReg` | datetime | sí |  |  | — |  |

## Índices y claves
- `IX_T_NotaCreditoProveedorDetalle` (nonclustered, única): IdNotaCreditoProveedor, IdProducto
- `PK_T_NotaCtoProveedorDetalle` (clustered, PK): IdNotaCreditoProveedorDetalle

## Perfil de fechas
| Columna | Mínimo | Máximo | No nulos | Antes de 2004 | Después de la fecha de corte |
|---|---|---|---|---|---|
| `FechaReg` |  |  | 0 |  |  |

## Códigos observados
Sin columnas de código corto.

## Evidencia
- `04_datos/_extraccion/columnas.md`, `indices.md`, `claves_foraneas.md`, `completitud.md`, `perfil_fechas.md`, `perfil_codigos.md`, `filas.md`
- Relaciones «inferidas»: la columna coincide con la clave primaria de otra tabla y no hay FK declarada.
