---
id: "PV-TAB-T_FacturaProveedorDetalle"
titulo: "Tabla T_FacturaProveedorDetalle"
tipo: "tabla"
nivel: 3
modulos: ["compras"]
estado_conocimiento: "MIXTA"
estado_esquema: "VERIFICADA"
estado_proposito: "INFERIDA"
confianza: "alta"
resumen: "Líneas de la factura de compra (cantidad y precio unitario). 26.523 filas."
fuentes: ["04_datos/_extraccion/columnas.md", "04_datos/_extraccion/filas.md"]
tags: ["puntov/datos/tabla", "modulo/compras"]
generado_por: "herramientas/generar_notas.md"
actualizado: "2026-11-29"
---

# Tabla `T_FacturaProveedorDetalle`

> Líneas de la factura de compra (cantidad y precio unitario).
> Estado: **VERIFICADA** (esquema y conteos) · propósito: **INFERIDA**

| Dato | Valor |
|---|---|
| Filas | 26.523 |
| Creada / última modificación del esquema | 2010-07-27 / 2019-10-25 |
| Módulos | [[compras-y-proveedores\|Compras, proveedores y pagos]] |
| Referencias en el exe | 51 cadenas |
| Vistas que la usan | [[PV-VIS-V_FacturaProveedor\|V_FacturaProveedor]], [[PV-VIS-V_FacturaProveedorDetalle\|V_FacturaProveedorDetalle]], [[PV-VIS-V_FiltroEspecialFacturaProveedor\|V_FiltroEspecialFacturaProveedor]] |

## Columnas

| # | Columna | Tipo | Nulo | Identidad | Valor por defecto | Completitud | Relación |
|---|---|---|---|---|---|---|---|
| 1 | `IdFacturaProveedorDetalle` 🔑 | int | no | sí |  | 100 % |  |
| 2 | `IdFacturaProveedor` | int | no |  |  | 100 % | → [[PV-TAB-T_FacturaProveedor\|T_FacturaProveedor]] (inferida) |
| 3 | `Cantidad` | float | no |  |  | 100 % |  |
| 4 | `IdProducto` | int | no |  |  | 100 % | → [[PV-TAB-M_Producto\|M_Producto]] (declarada) |
| 5 | `PrecioUnitario` | float | no |  |  | 100 % |  |
| 6 | `IdImpuesto` | int | no |  |  | 100 % | → [[PV-TAB-M_Impuesto\|M_Impuesto]] (inferida) |
| 7 | `IdUsuario` | int | sí |  |  | 100 % | → [[PV-TAB-S_Usuario\|S_Usuario]] (inferida) |
| 8 | `FechaReg` | datetime | sí |  |  | 100 % |  |

## Índices y claves
- `PK_T_FacturaProveedorDetalle` (clustered, PK): IdFacturaProveedorDetalle

## Perfil de fechas
| Columna | Mínimo | Máximo | No nulos | Antes de 2004 | Después de la fecha de corte |
|---|---|---|---|---|---|
| `FechaReg` | 2000-01-03 12:05 | 8400-08-08 03:01 | 26.523 | 227 | 17 |

## Códigos observados
Sin columnas de código corto.

## Evidencia
- `04_datos/_extraccion/columnas.md`, `indices.md`, `claves_foraneas.md`, `completitud.md`, `perfil_fechas.md`, `perfil_codigos.md`, `filas.md`
- Relaciones «inferidas»: la columna coincide con la clave primaria de otra tabla y no hay FK declarada.
