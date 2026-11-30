---
id: "PV-TAB-M_Repartidor"
titulo: "Tabla M_Repartidor"
tipo: "tabla"
nivel: 3
modulos: ["ventas"]
estado_conocimiento: "MIXTA"
estado_esquema: "VERIFICADA"
estado_proposito: "INFERIDA"
confianza: "alta"
resumen: "Repartidores (sin filas). 0 filas."
fuentes: ["04_datos/_extraccion/columnas.md", "04_datos/_extraccion/filas.md"]
tags: ["puntov/datos/tabla", "modulo/ventas"]
generado_por: "herramientas/generar_notas.md"
actualizado: "2026-11-29"
---

# Tabla `M_Repartidor`

> Repartidores (sin filas).
> Estado: **VERIFICADA** (esquema y conteos) · propósito: **INFERIDA**

| Dato | Valor |
|---|---|
| Filas | 0 |
| Creada / última modificación del esquema | 2006-10-10 / 2006-10-10 |
| Módulos | [[ventas-y-facturacion\|Ventas y facturación]] |
| Referencias en el exe | 5 cadenas |
| Vistas que la usan | — |

## Columnas

| # | Columna | Tipo | Nulo | Identidad | Valor por defecto | Completitud | Relación |
|---|---|---|---|---|---|---|---|
| 1 | `IdRepartidor` 🔑 | int | no | sí |  | — |  |
| 2 | `Descripcion` | varchar(100) | no |  | ('') | — |  |
| 3 | `Direccion` | varchar(100) | sí |  |  | — |  |
| 4 | `Telefonos` | varchar(50) | sí |  |  | — |  |
| 5 | `IdCiudad` | int | sí |  |  | — | → [[PV-TAB-M_Ciudad\|M_Ciudad]] (inferida) |
| 6 | `Email` | varchar(100) | sí |  |  | — |  |
| 7 | `Comision` | float | no |  | (0) | — |  |
| 8 | `IdUsuario` | int | sí |  |  | — | → [[PV-TAB-S_Usuario\|S_Usuario]] (inferida) |
| 9 | `FechaReg` | datetime | sí |  |  | — |  |

## Índices y claves
- `PK_M_Repartidor` (clustered, PK): IdRepartidor

## Perfil de fechas
| Columna | Mínimo | Máximo | No nulos | Antes de 2004 | Después de la fecha de corte |
|---|---|---|---|---|---|
| `FechaReg` |  |  | 0 |  |  |

## Códigos observados
Sin columnas de código corto.

## Evidencia
- `04_datos/_extraccion/columnas.md`, `indices.md`, `claves_foraneas.md`, `completitud.md`, `perfil_fechas.md`, `perfil_codigos.md`, `filas.md`
- Relaciones «inferidas»: la columna coincide con la clave primaria de otra tabla y no hay FK declarada.
