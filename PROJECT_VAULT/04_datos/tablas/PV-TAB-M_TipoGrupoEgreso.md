---
id: "PV-TAB-M_TipoGrupoEgreso"
titulo: "Tabla M_TipoGrupoEgreso"
tipo: "tabla"
nivel: 3
modulos: ["caja"]
estado_conocimiento: "MIXTA"
estado_esquema: "VERIFICADA"
estado_proposito: "INFERIDA"
confianza: "alta"
resumen: "Grupos de egreso: hogar, comercial, particular, depósito en efectivo. 4 filas."
fuentes: ["04_datos/_extraccion/columnas.md", "04_datos/_extraccion/filas.md"]
tags: ["puntov/datos/tabla", "modulo/caja"]
generado_por: "herramientas/generar_notas.md"
actualizado: "2026-11-29"
---

# Tabla `M_TipoGrupoEgreso`

> Grupos de egreso: hogar, comercial, particular, depósito en efectivo.
> Estado: **VERIFICADA** (esquema y conteos) · propósito: **INFERIDA**

| Dato | Valor |
|---|---|
| Filas | 4 |
| Creada / última modificación del esquema | 2009-12-29 / 2009-12-29 |
| Módulos | [[caja-y-arqueo\|Caja: arqueo, ingresos y egresos]] |
| Referencias en el exe | 4 cadenas |
| Vistas que la usan | [[PV-VIS-V_OtroEgreso\|V_OtroEgreso]], [[PV-VIS-V_TipoEgreso\|V_TipoEgreso]] |

## Columnas

| # | Columna | Tipo | Nulo | Identidad | Valor por defecto | Completitud | Relación |
|---|---|---|---|---|---|---|---|
| 1 | `IdTipoGrupoEgreso` 🔑 | int | no | sí |  | 100 % |  |
| 2 | `Descripcion` | nvarchar(300) | sí |  |  | 100 % |  |
| 3 | `IdUsuario` | int | sí |  |  | 100 % | → [[PV-TAB-S_Usuario\|S_Usuario]] (inferida) |
| 4 | `FechaReg` | datetime | sí |  |  | 100 % |  |

## Índices y claves
- `PK_T_TipoGrupoEgreso` (clustered, PK): IdTipoGrupoEgreso

## Perfil de fechas
| Columna | Mínimo | Máximo | No nulos | Antes de 2004 | Después de la fecha de corte |
|---|---|---|---|---|---|
| `FechaReg` | 2011-02-24 17:00 | 2019-11-19 10:58 | 4 | 0 | 0 |

## Códigos observados
Sin columnas de código corto.

## Evidencia
- `04_datos/_extraccion/columnas.md`, `indices.md`, `claves_foraneas.md`, `completitud.md`, `perfil_fechas.md`, `perfil_codigos.md`, `filas.md`
- Relaciones «inferidas»: la columna coincide con la clave primaria de otra tabla y no hay FK declarada.
