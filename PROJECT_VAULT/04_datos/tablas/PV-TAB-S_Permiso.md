---
id: "PV-TAB-S_Permiso"
titulo: "Tabla S_Permiso"
tipo: "tabla"
nivel: 3
modulos: ["seguridad"]
estado_conocimiento: "MIXTA"
estado_esquema: "VERIFICADA"
estado_proposito: "INFERIDA"
confianza: "alta"
resumen: "Permisos por usuario y formulario. 2 filas."
fuentes: ["04_datos/_extraccion/columnas.md", "04_datos/_extraccion/filas.md"]
tags: ["puntov/datos/tabla", "modulo/seguridad"]
generado_por: "herramientas/generar_notas.md"
actualizado: "2026-11-29"
---

# Tabla `S_Permiso`

> Permisos por usuario y formulario.
> Estado: **VERIFICADA** (esquema y conteos) · propósito: **INFERIDA**

| Dato | Valor |
|---|---|
| Filas | 2 |
| Creada / última modificación del esquema | 2006-07-21 / 2006-07-21 |
| Módulos | [[usuarios-permisos-auditoria\|Usuarios, permisos y auditoría]] |
| Referencias en el exe | 11 cadenas |
| Vistas que la usan | — |

## Columnas

| # | Columna | Tipo | Nulo | Identidad | Valor por defecto | Completitud | Relación |
|---|---|---|---|---|---|---|---|
| 1 | `IdPermiso` 🔑 | int | no | sí |  | 100 % |  |
| 2 | `IdUsuario` | int | sí |  |  | 100 % | → [[PV-TAB-S_Usuario\|S_Usuario]] (inferida) |
| 3 | `IdFormulario` | int | sí |  |  | 100 % | → [[PV-TAB-S_Formulario\|S_Formulario]] (inferida) |
| 4 | `TipoPermiso` | nvarchar(2) | sí |  |  | 100 % |  |
| 5 | `IdAdm` | int | sí |  |  | 100 % |  |
| 6 | `FechaReg` | datetime | sí |  |  | 100 % |  |

## Índices y claves
- `PK_S_Permisos` (clustered, PK): IdPermiso

## Perfil de fechas
| Columna | Mínimo | Máximo | No nulos | Antes de 2004 | Después de la fecha de corte |
|---|---|---|---|---|---|
| `FechaReg` | 2011-02-24 18:26 | 2013-07-09 16:21 | 2 | 0 | 0 |

## Códigos observados
- `TipoPermiso`: `S`=2

## Evidencia
- `04_datos/_extraccion/columnas.md`, `indices.md`, `claves_foraneas.md`, `completitud.md`, `perfil_fechas.md`, `perfil_codigos.md`, `filas.md`
- Relaciones «inferidas»: la columna coincide con la clave primaria de otra tabla y no hay FK declarada.
