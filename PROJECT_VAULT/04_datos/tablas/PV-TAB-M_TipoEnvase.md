---
id: "PV-TAB-M_TipoEnvase"
titulo: "Tabla M_TipoEnvase"
tipo: "tabla"
nivel: 3
modulos: ["stock"]
estado_conocimiento: "MIXTA"
estado_esquema: "VERIFICADA"
estado_proposito: "INFERIDA"
confianza: "alta"
resumen: "Tipos de envase (sin filas). 0 filas."
fuentes: ["04_datos/_extraccion/columnas.md", "04_datos/_extraccion/filas.md"]
tags: ["puntov/datos/tabla", "modulo/stock"]
generado_por: "herramientas/generar_notas.md"
actualizado: "2026-11-29"
---

# Tabla `M_TipoEnvase`

> Tipos de envase (sin filas).
> Estado: **VERIFICADA** (esquema y conteos) · propósito: **INFERIDA**

| Dato | Valor |
|---|---|
| Filas | 0 |
| Creada / última modificación del esquema | 2006-11-06 / 2006-11-06 |
| Módulos | [[productos-y-stock\|Productos, precios y stock]] |
| Referencias en el exe | 0 cadenas |
| Vistas que la usan | — |

## Columnas

| # | Columna | Tipo | Nulo | Identidad | Valor por defecto | Completitud | Relación |
|---|---|---|---|---|---|---|---|
| 1 | `IdTipoEnvase` 🔑 | int | no | sí |  | — |  |
| 2 | `Descripcion` | nvarchar(80) | sí |  |  | — |  |
| 3 | `IdUsuario` | int | sí |  |  | — | → [[PV-TAB-S_Usuario\|S_Usuario]] (inferida) |
| 4 | `FechaReg` | datetime | sí |  |  | — |  |

## Índices y claves
- `PK_M_TipoEnvase` (clustered, PK): IdTipoEnvase

## Perfil de fechas
| Columna | Mínimo | Máximo | No nulos | Antes de 2004 | Después de la fecha de corte |
|---|---|---|---|---|---|
| `FechaReg` |  |  | 0 |  |  |

## Códigos observados
Sin columnas de código corto.

## Evidencia
- `04_datos/_extraccion/columnas.md`, `indices.md`, `claves_foraneas.md`, `completitud.md`, `perfil_fechas.md`, `perfil_codigos.md`, `filas.md`
- Relaciones «inferidas»: la columna coincide con la clave primaria de otra tabla y no hay FK declarada.
