---
id: "PV-TAB-S_Formulario"
titulo: "Tabla S_Formulario"
tipo: "tabla"
nivel: 3
modulos: ["seguridad"]
estado_conocimiento: "MIXTA"
estado_esquema: "VERIFICADA"
estado_proposito: "INFERIDA"
confianza: "alta"
resumen: "Catálogo de formularios de mantenimiento con su título y visibilidad. 20 filas."
fuentes: ["04_datos/_extraccion/columnas.md", "04_datos/_extraccion/filas.md"]
tags: ["puntov/datos/tabla", "modulo/seguridad"]
generado_por: "herramientas/generar_notas.md"
actualizado: "2026-11-29"
---

# Tabla `S_Formulario`

> Catálogo de formularios de mantenimiento con su título y visibilidad.
> Estado: **VERIFICADA** (esquema y conteos) · propósito: **INFERIDA**

| Dato | Valor |
|---|---|
| Filas | 20 |
| Creada / última modificación del esquema | 2006-07-21 / 2006-07-21 |
| Módulos | [[usuarios-permisos-auditoria\|Usuarios, permisos y auditoría]] |
| Referencias en el exe | 16 cadenas |
| Vistas que la usan | — |

## Columnas

| # | Columna | Tipo | Nulo | Identidad | Valor por defecto | Completitud | Relación |
|---|---|---|---|---|---|---|---|
| 1 | `IdFormulario` 🔑 | int | no | sí |  | 100 % |  |
| 2 | `NombreFormulario` | nvarchar(200) | sí |  |  | 100 % |  |
| 3 | `TituloFormulario` | nvarchar(200) | sí |  |  | 100 % |  |
| 4 | `TipoModulo` | char(1) | sí |  |  | 100 % |  |
| 5 | `Visible` | char(1) | sí |  |  | 100 % |  |
| 6 | `Posicion` | int | sí |  |  | 100 % |  |
| 7 | `IdUsuario` | int | sí |  |  | 85 % | → [[PV-TAB-S_Usuario\|S_Usuario]] (inferida) |
| 8 | `FechaReg` | datetime | sí |  |  | 85 % |  |

## Índices y claves
- `PK_S_Formularios` (clustered, PK): IdFormulario

## Perfil de fechas
| Columna | Mínimo | Máximo | No nulos | Antes de 2004 | Después de la fecha de corte |
|---|---|---|---|---|---|
| `FechaReg` | 2006-02-08 15:47 | 2013-07-09 16:19 | 17 | 0 | 0 |

## Códigos observados
- `TipoModulo`: `M`=20
- `Visible`: `S`=14, `N`=6

## Evidencia
- `04_datos/_extraccion/columnas.md`, `indices.md`, `claves_foraneas.md`, `completitud.md`, `perfil_fechas.md`, `perfil_codigos.md`, `filas.md`
- Relaciones «inferidas»: la columna coincide con la clave primaria de otra tabla y no hay FK declarada.
