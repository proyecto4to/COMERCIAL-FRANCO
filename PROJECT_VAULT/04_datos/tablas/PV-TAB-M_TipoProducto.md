---
id: "PV-TAB-M_TipoProducto"
titulo: "Tabla M_TipoProducto"
tipo: "tabla"
nivel: 3
modulos: ["stock"]
estado_conocimiento: "MIXTA"
estado_esquema: "VERIFICADA"
estado_proposito: "INFERIDA"
confianza: "alta"
resumen: "Rubros o categorías de producto (farmacia, ferretería, electrodomésticos, etc.). 18 filas."
fuentes: ["04_datos/_extraccion/columnas.md", "04_datos/_extraccion/filas.md"]
tags: ["puntov/datos/tabla", "modulo/stock"]
generado_por: "herramientas/generar_notas.md"
actualizado: "2026-11-29"
---

# Tabla `M_TipoProducto`

> Rubros o categorías de producto (farmacia, ferretería, electrodomésticos, etc.).
> Estado: **VERIFICADA** (esquema y conteos) · propósito: **INFERIDA**

| Dato | Valor |
|---|---|
| Filas | 18 |
| Creada / última modificación del esquema | 2017-11-19 / 2017-11-19 |
| Módulos | [[productos-y-stock\|Productos, precios y stock]] |
| Referencias en el exe | 30 cadenas |
| Vistas que la usan | [[PV-VIS-V_FiltroEspecialFacturaCliente\|V_FiltroEspecialFacturaCliente]], [[PV-VIS-V_FiltroEspecialFacturaProveedor\|V_FiltroEspecialFacturaProveedor]] |

## Columnas

| # | Columna | Tipo | Nulo | Identidad | Valor por defecto | Completitud | Relación |
|---|---|---|---|---|---|---|---|
| 1 | `IdTipoProducto` 🔑 | int | no | sí |  | 100 % |  |
| 2 | `Descripcion` | nvarchar(510) | sí |  |  | 94 % |  |
| 3 | `IdUsuario` | int | sí |  |  | 83 % | → [[PV-TAB-S_Usuario\|S_Usuario]] (inferida) |
| 4 | `FechaReg` | datetime | sí |  |  | 83 % |  |

## Índices y claves
- `PK_M_TipoProducto$` (clustered, PK): IdTipoProducto

## Perfil de fechas
| Columna | Mínimo | Máximo | No nulos | Antes de 2004 | Después de la fecha de corte |
|---|---|---|---|---|---|
| `FechaReg` | 2011-02-24 16:54 | 2022-06-04 12:42 | 15 | 0 | 0 |

## Códigos observados
Sin columnas de código corto.

## Evidencia
- `04_datos/_extraccion/columnas.md`, `indices.md`, `claves_foraneas.md`, `completitud.md`, `perfil_fechas.md`, `perfil_codigos.md`, `filas.md`
- Relaciones «inferidas»: la columna coincide con la clave primaria de otra tabla y no hay FK declarada.
