---
id: "PV-TAB-M_TipoAjusteNegativo"
titulo: "Tabla M_TipoAjusteNegativo"
tipo: "tabla"
nivel: 3
modulos: ["stock"]
estado_conocimiento: "MIXTA"
estado_esquema: "VERIFICADA"
estado_proposito: "INFERIDA"
confianza: "alta"
resumen: "Motivos de ajuste negativo. 4 filas."
fuentes: ["04_datos/_extraccion/columnas.md", "04_datos/_extraccion/filas.md"]
tags: ["puntov/datos/tabla", "modulo/stock"]
generado_por: "herramientas/generar_notas.md"
actualizado: "2026-11-29"
---

# Tabla `M_TipoAjusteNegativo`

> Motivos de ajuste negativo.
> Estado: **VERIFICADA** (esquema y conteos) · propósito: **INFERIDA**

| Dato | Valor |
|---|---|
| Filas | 4 |
| Creada / última modificación del esquema | 2006-10-05 / 2006-10-05 |
| Módulos | [[productos-y-stock\|Productos, precios y stock]] |
| Referencias en el exe | 4 cadenas |
| Vistas que la usan | — |

## Columnas

| # | Columna | Tipo | Nulo | Identidad | Valor por defecto | Completitud | Relación |
|---|---|---|---|---|---|---|---|
| 1 | `IdTipoAjusteNegativo` 🔑 | int | no | sí |  | 100 % |  |
| 2 | `Descripcion` | varchar(50) | no |  |  | 100 % |  |
| 3 | `IdUsuario` | int | sí |  |  | 100 % | → [[PV-TAB-S_Usuario\|S_Usuario]] (inferida) |
| 4 | `FechaReg` | datetime | sí |  |  | 100 % |  |

## Índices y claves
- `PK_M_TipoAjusteNegativo` (clustered, PK): IdTipoAjusteNegativo

## Perfil de fechas
| Columna | Mínimo | Máximo | No nulos | Antes de 2004 | Después de la fecha de corte |
|---|---|---|---|---|---|
| `FechaReg` | 2011-02-24 16:57 | 2011-02-24 18:03 | 4 | 0 | 0 |

## Códigos observados
Sin columnas de código corto.

## Evidencia
- `04_datos/_extraccion/columnas.md`, `indices.md`, `claves_foraneas.md`, `completitud.md`, `perfil_fechas.md`, `perfil_codigos.md`, `filas.md`
- Relaciones «inferidas»: la columna coincide con la clave primaria de otra tabla y no hay FK declarada.
