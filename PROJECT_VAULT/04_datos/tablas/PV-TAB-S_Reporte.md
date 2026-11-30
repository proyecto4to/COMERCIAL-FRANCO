---
id: "PV-TAB-S_Reporte"
titulo: "Tabla S_Reporte"
tipo: "tabla"
nivel: 3
modulos: ["administracion"]
estado_conocimiento: "MIXTA"
estado_esquema: "VERIFICADA"
estado_proposito: "INFERIDA"
confianza: "alta"
resumen: "Catálogo de reportes (sin filas). 0 filas."
fuentes: ["04_datos/_extraccion/columnas.md", "04_datos/_extraccion/filas.md"]
tags: ["puntov/datos/tabla", "modulo/administracion"]
generado_por: "herramientas/generar_notas.md"
actualizado: "2026-11-29"
---

# Tabla `S_Reporte`

> Catálogo de reportes (sin filas).
> Estado: **VERIFICADA** (esquema y conteos) · propósito: **INFERIDA**

| Dato | Valor |
|---|---|
| Filas | 0 |
| Creada / última modificación del esquema | 2006-07-21 / 2006-07-21 |
| Módulos | [[administracion-y-utilidades\|Administración, utilidades y soporte técnico]] |
| Referencias en el exe | 4 cadenas |
| Vistas que la usan | — |

## Columnas

| # | Columna | Tipo | Nulo | Identidad | Valor por defecto | Completitud | Relación |
|---|---|---|---|---|---|---|---|
| 1 | `IdReporte` 🔑 | int | no | sí |  | — |  |
| 2 | `NombreReporte` | nvarchar(200) | no |  |  | — |  |
| 3 | `TituloReporte` | nvarchar(300) | no |  |  | — |  |
| 4 | `TipoReporte` | char(1) | no |  |  | — |  |
| 5 | `SentenciaSQL1` | nvarchar(500) | sí |  |  | — |  |
| 6 | `SentenciaSQL2` | nvarchar(500) | sí |  |  | — |  |
| 7 | `TipoFechaVisible` | char(1) | sí |  |  | — |  |
| 8 | `NombreSQL1` | nvarchar(100) | sí |  |  | — |  |
| 9 | `NombreSQL2` | nvarchar(100) | sí |  |  | — |  |
| 10 | `Posicion` | int | sí |  |  | — |  |
| 11 | `IdUsuario` | int | sí |  |  | — | → [[PV-TAB-S_Usuario\|S_Usuario]] (inferida) |
| 12 | `FechaReg` | datetime | sí |  |  | — |  |

## Índices y claves
- `PK_S_Reportes` (clustered, PK): IdReporte

## Perfil de fechas
| Columna | Mínimo | Máximo | No nulos | Antes de 2004 | Después de la fecha de corte |
|---|---|---|---|---|---|
| `FechaReg` |  |  | 0 |  |  |

## Códigos observados
Sin columnas de código corto.

## Evidencia
- `04_datos/_extraccion/columnas.md`, `indices.md`, `claves_foraneas.md`, `completitud.md`, `perfil_fechas.md`, `perfil_codigos.md`, `filas.md`
- Relaciones «inferidas»: la columna coincide con la clave primaria de otra tabla y no hay FK declarada.
