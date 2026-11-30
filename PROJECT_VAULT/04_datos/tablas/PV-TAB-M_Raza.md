---
id: "PV-TAB-M_Raza"
titulo: "Tabla M_Raza"
tipo: "tabla"
nivel: 3
modulos: ["rubros"]
estado_conocimiento: "MIXTA"
estado_esquema: "VERIFICADA"
estado_proposito: "INFERIDA"
confianza: "alta"
resumen: "Razas bovinas: resto del rubro ganadero (centro de inseminación) de otro cliente del producto. 13 filas."
fuentes: ["04_datos/_extraccion/columnas.md", "04_datos/_extraccion/filas.md"]
tags: ["puntov/datos/tabla", "modulo/rubros"]
generado_por: "herramientas/generar_notas.md"
actualizado: "2026-11-29"
---

# Tabla `M_Raza`

> Razas bovinas: resto del rubro ganadero (centro de inseminación) de otro cliente del producto.
> Estado: **VERIFICADA** (esquema y conteos) · propósito: **INFERIDA**

| Dato | Valor |
|---|---|
| Filas | 13 |
| Creada / última modificación del esquema | 2009-02-10 / 2009-02-10 |
| Módulos | [[rubros-no-usados\|Rubros de otros clientes del producto (no usados por Franco)]] |
| Referencias en el exe | 1 cadenas |
| Vistas que la usan | — |

## Columnas

| # | Columna | Tipo | Nulo | Identidad | Valor por defecto | Completitud | Relación |
|---|---|---|---|---|---|---|---|
| 1 | `IdRaza` 🔑 | int | no | sí |  | 100 % |  |
| 2 | `Descripcion` | nvarchar(100) | no |  |  | 100 % |  |
| 3 | `IdUsuario` | int | sí |  |  | 100 % | → [[PV-TAB-S_Usuario\|S_Usuario]] (inferida) |
| 4 | `FechaReg` | datetime | sí |  |  | 100 % |  |

## Índices y claves
- `PK_M_Raza` (clustered, PK): IdRaza

## Perfil de fechas
| Columna | Mínimo | Máximo | No nulos | Antes de 2004 | Después de la fecha de corte |
|---|---|---|---|---|---|
| `FechaReg` | 2009-02-10 02:07 | 2009-02-10 02:07 | 13 | 0 | 0 |

## Códigos observados
Sin columnas de código corto.

## Evidencia
- `04_datos/_extraccion/columnas.md`, `indices.md`, `claves_foraneas.md`, `completitud.md`, `perfil_fechas.md`, `perfil_codigos.md`, `filas.md`
- Relaciones «inferidas»: la columna coincide con la clave primaria de otra tabla y no hay FK declarada.
