---
id: "PV-TAB-M_TipoCliente"
titulo: "Tabla M_TipoCliente"
tipo: "tabla"
nivel: 3
modulos: ["ventas"]
estado_conocimiento: "MIXTA"
estado_esquema: "VERIFICADA"
estado_proposito: "INFERIDA"
confianza: "alta"
resumen: "Tipos de cliente: minorista y mayorista. 2 filas."
fuentes: ["04_datos/_extraccion/columnas.md", "04_datos/_extraccion/filas.md"]
tags: ["puntov/datos/tabla", "modulo/ventas"]
generado_por: "herramientas/generar_notas.md"
actualizado: "2026-11-29"
---

# Tabla `M_TipoCliente`

> Tipos de cliente: minorista y mayorista.
> Estado: **VERIFICADA** (esquema y conteos) · propósito: **INFERIDA**

| Dato | Valor |
|---|---|
| Filas | 2 |
| Creada / última modificación del esquema | 2006-11-06 / 2006-11-06 |
| Módulos | [[ventas-y-facturacion\|Ventas y facturación]] |
| Referencias en el exe | 3 cadenas |
| Vistas que la usan | — |

## Columnas

| # | Columna | Tipo | Nulo | Identidad | Valor por defecto | Completitud | Relación |
|---|---|---|---|---|---|---|---|
| 1 | `IdTipoCliente` 🔑 | int | no | sí |  | 100 % |  |
| 2 | `Descripcion` | nvarchar(80) | sí |  |  | 100 % |  |
| 3 | `Aumentar` | int | sí |  |  | 0 % |  |
| 4 | `IdUsuario` | int | sí |  |  | 100 % | → [[PV-TAB-S_Usuario\|S_Usuario]] (inferida) |
| 5 | `FechaReg` | datetime | sí |  |  | 100 % |  |

## Índices y claves
- `PK_M_TipoCliente` (clustered, PK): IdTipoCliente

## Perfil de fechas
| Columna | Mínimo | Máximo | No nulos | Antes de 2004 | Después de la fecha de corte |
|---|---|---|---|---|---|
| `FechaReg` | 2011-02-24 10:07 | 2011-02-24 10:07 | 2 | 0 | 0 |

## Códigos observados
Sin columnas de código corto.

## Evidencia
- `04_datos/_extraccion/columnas.md`, `indices.md`, `claves_foraneas.md`, `completitud.md`, `perfil_fechas.md`, `perfil_codigos.md`, `filas.md`
- Relaciones «inferidas»: la columna coincide con la clave primaria de otra tabla y no hay FK declarada.
