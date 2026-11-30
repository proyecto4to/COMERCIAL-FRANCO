---
id: "PV-TAB-M_TipoAjustePositivo"
titulo: "Tabla M_TipoAjustePositivo"
tipo: "tabla"
nivel: 3
modulos: ["stock"]
estado_conocimiento: "MIXTA"
estado_esquema: "VERIFICADA"
estado_proposito: "INFERIDA"
confianza: "alta"
resumen: "Motivos de ajuste positivo. 3 filas."
fuentes: ["04_datos/_extraccion/columnas.md", "04_datos/_extraccion/filas.md"]
tags: ["puntov/datos/tabla", "modulo/stock"]
generado_por: "herramientas/generar_notas.md"
actualizado: "2026-11-29"
---

# Tabla `M_TipoAjustePositivo`

> Motivos de ajuste positivo.
> Estado: **VERIFICADA** (esquema y conteos) · propósito: **INFERIDA**

| Dato | Valor |
|---|---|
| Filas | 3 |
| Creada / última modificación del esquema | 2006-10-05 / 2006-10-05 |
| Módulos | [[productos-y-stock\|Productos, precios y stock]] |
| Referencias en el exe | 4 cadenas |
| Vistas que la usan | [[PV-VIS-V_FiltroEspecialAjustePositivo\|V_FiltroEspecialAjustePositivo]] |

## Columnas

| # | Columna | Tipo | Nulo | Identidad | Valor por defecto | Completitud | Relación |
|---|---|---|---|---|---|---|---|
| 1 | `IdTipoAjustePositivo` 🔑 | int | no | sí |  | 100 % |  |
| 2 | `Descripcion` | varchar(100) | no |  |  | 100 % |  |
| 3 | `IdUsuario` | int | sí |  |  | 100 % | → [[PV-TAB-S_Usuario\|S_Usuario]] (inferida) |
| 4 | `FechaReg` | datetime | sí |  |  | 100 % |  |

## Índices y claves
- `PK_M_TipoAjustePositivo` (clustered, PK): IdTipoAjustePositivo

## Perfil de fechas
| Columna | Mínimo | Máximo | No nulos | Antes de 2004 | Después de la fecha de corte |
|---|---|---|---|---|---|
| `FechaReg` | 2011-02-24 16:58 | 2011-02-24 18:03 | 3 | 0 | 0 |

## Códigos observados
Sin columnas de código corto.

## Evidencia
- `04_datos/_extraccion/columnas.md`, `indices.md`, `claves_foraneas.md`, `completitud.md`, `perfil_fechas.md`, `perfil_codigos.md`, `filas.md`
- Relaciones «inferidas»: la columna coincide con la clave primaria de otra tabla y no hay FK declarada.
