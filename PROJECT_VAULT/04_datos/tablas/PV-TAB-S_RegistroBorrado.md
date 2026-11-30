---
id: "PV-TAB-S_RegistroBorrado"
titulo: "Tabla S_RegistroBorrado"
tipo: "tabla"
nivel: 3
modulos: ["seguridad"]
estado_conocimiento: "MIXTA"
estado_esquema: "VERIFICADA"
estado_proposito: "INFERIDA"
confianza: "alta"
resumen: "Auditoría de borrados: fecha, usuario, tabla y hasta 4 campos del registro eliminado. 15.746 filas; fechas 2000-01-03 → 2022-06-11 (34 fuera de rango: fechas inválidas)."
fuentes: ["04_datos/_extraccion/columnas.md", "04_datos/_extraccion/filas.md"]
tags: ["puntov/datos/tabla", "modulo/seguridad"]
generado_por: "herramientas/generar_notas.md"
actualizado: "2026-11-29"
---

# Tabla `S_RegistroBorrado`

> Auditoría de borrados: fecha, usuario, tabla y hasta 4 campos del registro eliminado.
> Estado: **VERIFICADA** (esquema y conteos) · propósito: **INFERIDA**

| Dato | Valor |
|---|---|
| Filas | 15.746 |
| Creada / última modificación del esquema | 2006-07-21 / 2006-07-21 |
| Módulos | [[usuarios-permisos-auditoria\|Usuarios, permisos y auditoría]] |
| Referencias en el exe | 4 cadenas |
| Vistas que la usan | — |

## Columnas

| # | Columna | Tipo | Nulo | Identidad | Valor por defecto | Completitud | Relación |
|---|---|---|---|---|---|---|---|
| 1 | `FechaHora` | datetime | no |  |  | 100 % |  |
| 2 | `IdUsuario` | int | no |  |  | 100 % | → [[PV-TAB-S_Usuario\|S_Usuario]] (inferida) |
| 3 | `NombreTabla` | nvarchar(200) | no |  |  | 100 % |  |
| 4 | `ContCampo_0` | nvarchar(200) | sí |  |  | 100 % |  |
| 5 | `ContCampo_1` | nvarchar(200) | sí |  |  | 100 % |  |
| 6 | `ContCampo_2` | nvarchar(200) | sí |  |  | 100 % |  |
| 7 | `ContCampo_3` | nvarchar(200) | sí |  |  | 100 % |  |

## Índices y claves
- Sin índices.

## Perfil de fechas
| Columna | Mínimo | Máximo | No nulos | Antes de 2004 | Después de la fecha de corte |
|---|---|---|---|---|---|
| `FechaHora` | 2000-01-03 12:06 | 2022-06-11 13:04 | 15.746 | 34 | 0 |

## Códigos observados
Sin columnas de código corto.

## Evidencia
- `04_datos/_extraccion/columnas.md`, `indices.md`, `claves_foraneas.md`, `completitud.md`, `perfil_fechas.md`, `perfil_codigos.md`, `filas.md`
- Relaciones «inferidas»: la columna coincide con la clave primaria de otra tabla y no hay FK declarada.
