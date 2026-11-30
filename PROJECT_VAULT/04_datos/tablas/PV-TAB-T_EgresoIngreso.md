---
id: "PV-TAB-T_EgresoIngreso"
titulo: "Tabla T_EgresoIngreso"
tipo: "tabla"
nivel: 3
modulos: ["caja"]
estado_conocimiento: "MIXTA"
estado_esquema: "VERIFICADA"
estado_proposito: "INFERIDA"
confianza: "alta"
resumen: "Movimientos varios de ingreso/egreso (sin uso en esta base). 0 filas; fechas  → ."
fuentes: ["04_datos/_extraccion/columnas.md", "04_datos/_extraccion/filas.md"]
tags: ["puntov/datos/tabla", "modulo/caja"]
generado_por: "herramientas/generar_notas.md"
actualizado: "2026-11-29"
---

# Tabla `T_EgresoIngreso`

> Movimientos varios de ingreso/egreso (sin uso en esta base).
> Estado: **VERIFICADA** (esquema y conteos) · propósito: **INFERIDA**

| Dato | Valor |
|---|---|
| Filas | 0 |
| Creada / última modificación del esquema | 2009-04-14 / 2009-04-14 |
| Módulos | [[caja-y-arqueo\|Caja: arqueo, ingresos y egresos]] |
| Referencias en el exe | 0 cadenas |
| Vistas que la usan | — |

## Columnas

| # | Columna | Tipo | Nulo | Identidad | Valor por defecto | Completitud | Relación |
|---|---|---|---|---|---|---|---|
| 1 | `IdEgresoIngreso` 🔑 | int | no | sí |  | — |  |
| 2 | `NroComprobante` | int | no |  |  | — |  |
| 3 | `Fecha` | datetime | no |  |  | — |  |
| 4 | `IdTipoEgresoIngreso` | int | no |  |  | — | → [[PV-TAB-M_TipoEgresoIngreso\|M_TipoEgresoIngreso]] (inferida) |
| 5 | `Descripcion` | nvarchar(300) | sí |  |  | — |  |
| 6 | `TipoEstado` | char(1) | sí |  |  | — |  |
| 7 | `Monto` | float | sí |  |  | — |  |
| 8 | `Obs` | nvarchar(100) | sí |  |  | — |  |
| 9 | `IdUsuario` | int | sí |  |  | — | → [[PV-TAB-S_Usuario\|S_Usuario]] (inferida) |
| 10 | `FechaReg` | datetime | sí |  |  | — |  |

## Índices y claves
- `PK_T_EgresoIngreso` (clustered, PK): IdEgresoIngreso

## Perfil de fechas
| Columna | Mínimo | Máximo | No nulos | Antes de 2004 | Después de la fecha de corte |
|---|---|---|---|---|---|
| `Fecha` |  |  | 0 |  |  |
| `FechaReg` |  |  | 0 |  |  |

## Códigos observados
Sin columnas de código corto.

## Evidencia
- `04_datos/_extraccion/columnas.md`, `indices.md`, `claves_foraneas.md`, `completitud.md`, `perfil_fechas.md`, `perfil_codigos.md`, `filas.md`
- Relaciones «inferidas»: la columna coincide con la clave primaria de otra tabla y no hay FK declarada.
