---
id: "PV-TAB-M_TipoEgreso"
titulo: "Tabla M_TipoEgreso"
tipo: "tabla"
nivel: 3
modulos: ["caja"]
estado_conocimiento: "MIXTA"
estado_esquema: "VERIFICADA"
estado_proposito: "INFERIDA"
confianza: "alta"
resumen: "Tipos de egreso de caja (sueldos, ANDE, Tigo, publicidad, préstamos, etc.). 30 filas."
fuentes: ["04_datos/_extraccion/columnas.md", "04_datos/_extraccion/filas.md"]
tags: ["puntov/datos/tabla", "modulo/caja"]
generado_por: "herramientas/generar_notas.md"
actualizado: "2026-11-29"
---

# Tabla `M_TipoEgreso`

> Tipos de egreso de caja (sueldos, ANDE, Tigo, publicidad, préstamos, etc.).
> Estado: **VERIFICADA** (esquema y conteos) · propósito: **INFERIDA**

| Dato | Valor |
|---|---|
| Filas | 30 |
| Creada / última modificación del esquema | 2009-12-29 / 2009-12-29 |
| Módulos | [[caja-y-arqueo\|Caja: arqueo, ingresos y egresos]] |
| Referencias en el exe | 7 cadenas |
| Vistas que la usan | [[PV-VIS-V_OtroEgreso\|V_OtroEgreso]], [[PV-VIS-V_TipoEgreso\|V_TipoEgreso]] |

## Columnas

| # | Columna | Tipo | Nulo | Identidad | Valor por defecto | Completitud | Relación |
|---|---|---|---|---|---|---|---|
| 1 | `IdTipoEgreso` 🔑 | int | no | sí |  | 100 % |  |
| 2 | `Descripcion` | nvarchar(200) | sí |  |  | 100 % |  |
| 3 | `IdTipoGrupoEgreso` | int | sí |  |  | 27 % | → [[PV-TAB-M_TipoGrupoEgreso\|M_TipoGrupoEgreso]] (inferida) |
| 4 | `IdUsuario` | int | sí |  |  | 100 % | → [[PV-TAB-S_Usuario\|S_Usuario]] (inferida) |
| 5 | `FechaReg` | datetime | sí |  |  | 100 % |  |

## Índices y claves
- `PK_M_TipoEgreso` (clustered, PK): IdTipoEgreso

## Perfil de fechas
| Columna | Mínimo | Máximo | No nulos | Antes de 2004 | Después de la fecha de corte |
|---|---|---|---|---|---|
| `FechaReg` | 2011-02-24 17:00 | 2020-01-26 09:17 | 30 | 0 | 0 |

## Códigos observados
Sin columnas de código corto.

## Evidencia
- `04_datos/_extraccion/columnas.md`, `indices.md`, `claves_foraneas.md`, `completitud.md`, `perfil_fechas.md`, `perfil_codigos.md`, `filas.md`
- Relaciones «inferidas»: la columna coincide con la clave primaria de otra tabla y no hay FK declarada.
