---
id: "PV-TAB-S_Diccionario"
titulo: "Tabla S_Diccionario"
tipo: "tabla"
nivel: 3
modulos: ["administracion"]
estado_conocimiento: "MIXTA"
estado_esquema: "VERIFICADA"
estado_proposito: "INFERIDA"
confianza: "alta"
resumen: "Diccionario de datos que usa el exe para armar grillas y filtros genéricos (alias, ancho, formato, agrupación). 640 filas."
fuentes: ["04_datos/_extraccion/columnas.md", "04_datos/_extraccion/filas.md"]
tags: ["puntov/datos/tabla", "modulo/administracion"]
generado_por: "herramientas/generar_notas.md"
actualizado: "2026-11-29"
---

# Tabla `S_Diccionario`

> Diccionario de datos que usa el exe para armar grillas y filtros genéricos (alias, ancho, formato, agrupación).
> Estado: **VERIFICADA** (esquema y conteos) · propósito: **INFERIDA**

| Dato | Valor |
|---|---|
| Filas | 640 |
| Creada / última modificación del esquema | 2006-11-06 / 2006-11-06 |
| Módulos | [[administracion-y-utilidades\|Administración, utilidades y soporte técnico]] |
| Referencias en el exe | 19 cadenas |
| Vistas que la usan | — |

## Columnas

| # | Columna | Tipo | Nulo | Identidad | Valor por defecto | Completitud | Relación |
|---|---|---|---|---|---|---|---|
| 1 | `IdDiccionario` 🔑 | int | no | sí |  | 100 % |  |
| 2 | `tabla` | varchar(50) | sí |  |  | 100 % |  |
| 3 | `columna` | varchar(50) | sí |  |  | 100 % |  |
| 4 | `alias` | varchar(50) | sí |  |  | 100 % |  |
| 5 | `tipo` | varchar(50) | sí |  |  | 100 % |  |
| 6 | `sqlaux` | varchar(350) | sí |  |  | 28 % |  |
| 7 | `sqlpivot` | varchar(250) | sí |  |  | 2 % |  |
| 8 | `ancho` | int | sí |  |  | 88 % |  |
| 9 | `alto` | int | sí |  |  | 0 % |  |
| 10 | `grupo` | int | sí |  |  | 63 % |  |
| 11 | `notas` | varchar(50) | sí |  |  | 0 % |  |
| 12 | `numformato` | int | sí |  |  | 25 % |  |
| 13 | `Agrupar` | int | sí |  |  | 0 % |  |
| 14 | `Ordenar` | int | sí |  |  | 0 % |  |
| 15 | `TipoOrden` | varchar(50) | sí |  |  | 0 % |  |
| 16 | `IdUsuario` | int | sí |  |  | 18 % | → [[PV-TAB-S_Usuario\|S_Usuario]] (inferida) |
| 17 | `FechaReg` | datetime | sí |  |  | 20 % |  |

## Índices y claves
- `PK_S_Diccionario` (clustered, PK): IdDiccionario

## Perfil de fechas
| Columna | Mínimo | Máximo | No nulos | Antes de 2004 | Después de la fecha de corte |
|---|---|---|---|---|---|
| `FechaReg` | 2004-08-15 16:19 | 2021-08-17 09:32 | 130 | 0 | 0 |

## Códigos observados
Sin columnas de código corto.

## Evidencia
- `04_datos/_extraccion/columnas.md`, `indices.md`, `claves_foraneas.md`, `completitud.md`, `perfil_fechas.md`, `perfil_codigos.md`, `filas.md`
- Relaciones «inferidas»: la columna coincide con la clave primaria de otra tabla y no hay FK declarada.
