---
id: "PV-TAB-M_TipoEgresoIngreso"
titulo: "Tabla M_TipoEgresoIngreso"
tipo: "tabla"
nivel: 3
modulos: ["caja"]
estado_conocimiento: "MIXTA"
estado_esquema: "VERIFICADA"
estado_proposito: "INFERIDA"
confianza: "alta"
resumen: "Tipos de egreso/ingreso (sin uso). 0 filas."
fuentes: ["04_datos/_extraccion/columnas.md", "04_datos/_extraccion/filas.md"]
tags: ["puntov/datos/tabla", "modulo/caja"]
generado_por: "herramientas/generar_notas.md"
actualizado: "2026-11-29"
---

# Tabla `M_TipoEgresoIngreso`

> Tipos de egreso/ingreso (sin uso).
> Estado: **VERIFICADA** (esquema y conteos) · propósito: **INFERIDA**

| Dato | Valor |
|---|---|
| Filas | 0 |
| Creada / última modificación del esquema | 2009-04-14 / 2009-04-14 |
| Módulos | [[caja-y-arqueo\|Caja: arqueo, ingresos y egresos]] |
| Referencias en el exe | 3 cadenas |
| Vistas que la usan | — |

## Columnas

| # | Columna | Tipo | Nulo | Identidad | Valor por defecto | Completitud | Relación |
|---|---|---|---|---|---|---|---|
| 1 | `IdTipoEgresoIngreso` 🔑 | int | no | sí |  | — |  |
| 2 | `Descripcion` | varchar(50) | no |  |  | — |  |
| 4 | `IdUsuario` | int | sí |  |  | — | → [[PV-TAB-S_Usuario\|S_Usuario]] (inferida) |
| 5 | `FechaReg` | datetime | sí |  |  | — |  |

## Índices y claves
- `PK_M_TipoEgresoIngreso` (clustered, PK): IdTipoEgresoIngreso

## Perfil de fechas
| Columna | Mínimo | Máximo | No nulos | Antes de 2004 | Después de la fecha de corte |
|---|---|---|---|---|---|
| `FechaReg` |  |  | 0 |  |  |

## Códigos observados
Sin columnas de código corto.

## Evidencia
- `04_datos/_extraccion/columnas.md`, `indices.md`, `claves_foraneas.md`, `completitud.md`, `perfil_fechas.md`, `perfil_codigos.md`, `filas.md`
- Relaciones «inferidas»: la columna coincide con la clave primaria de otra tabla y no hay FK declarada.
