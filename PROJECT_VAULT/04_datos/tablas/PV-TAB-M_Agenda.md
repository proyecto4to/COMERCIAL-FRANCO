---
id: "PV-TAB-M_Agenda"
titulo: "Tabla M_Agenda"
tipo: "tabla"
nivel: 3
modulos: ["administracion"]
estado_conocimiento: "MIXTA"
estado_esquema: "VERIFICADA"
estado_proposito: "INFERIDA"
confianza: "alta"
resumen: "Agenda (sin filas). 0 filas."
fuentes: ["04_datos/_extraccion/columnas.md", "04_datos/_extraccion/filas.md"]
tags: ["puntov/datos/tabla", "modulo/administracion"]
generado_por: "herramientas/generar_notas.md"
actualizado: "2026-11-29"
---

# Tabla `M_Agenda`

> Agenda (sin filas).
> Estado: **VERIFICADA** (esquema y conteos) · propósito: **INFERIDA**

| Dato | Valor |
|---|---|
| Filas | 0 |
| Creada / última modificación del esquema | 2006-07-21 / 2006-07-21 |
| Módulos | [[administracion-y-utilidades\|Administración, utilidades y soporte técnico]] |
| Referencias en el exe | 0 cadenas |
| Vistas que la usan | — |

## Columnas

| # | Columna | Tipo | Nulo | Identidad | Valor por defecto | Completitud | Relación |
|---|---|---|---|---|---|---|---|
| 1 | `IdAgenda` 🔑 | int | no | sí |  | — |  |
| 2 | `Descripcion` | nvarchar(200) | sí |  |  | — |  |
| 3 | `NombreContacto` | nvarchar(100) | sí |  |  | — |  |
| 4 | `TeleLineaBajaPart` | nvarchar(100) | sí |  |  | — |  |
| 5 | `TelefLineaBajaOff` | nvarchar(100) | sí |  |  | — |  |
| 6 | `TelefCelular` | nvarchar(100) | sí |  |  | — |  |
| 7 | `email` | nvarchar(120) | sí |  |  | — |  |
| 8 | `Direccion` | nvarchar(200) | sí |  |  | — |  |
| 9 | `Observacion` | nvarchar(400) | sí |  |  | — |  |
| 10 | `IdUsuario` | int | sí |  |  | — | → [[PV-TAB-S_Usuario\|S_Usuario]] (inferida) |
| 11 | `FechaReg` | datetime | sí |  |  | — |  |

## Índices y claves
- `PK_M_Agenda` (clustered, PK): IdAgenda

## Perfil de fechas
| Columna | Mínimo | Máximo | No nulos | Antes de 2004 | Después de la fecha de corte |
|---|---|---|---|---|---|
| `FechaReg` |  |  | 0 |  |  |

## Códigos observados
Sin columnas de código corto.

## Evidencia
- `04_datos/_extraccion/columnas.md`, `indices.md`, `claves_foraneas.md`, `completitud.md`, `perfil_fechas.md`, `perfil_codigos.md`, `filas.md`
- Relaciones «inferidas»: la columna coincide con la clave primaria de otra tabla y no hay FK declarada.
