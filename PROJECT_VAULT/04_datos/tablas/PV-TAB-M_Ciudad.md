---
id: "PV-TAB-M_Ciudad"
titulo: "Tabla M_Ciudad"
tipo: "tabla"
nivel: 3
modulos: ["ventas"]
estado_conocimiento: "MIXTA"
estado_esquema: "VERIFICADA"
estado_proposito: "INFERIDA"
confianza: "alta"
resumen: "Ciudades para clientes. 293 filas."
fuentes: ["04_datos/_extraccion/columnas.md", "04_datos/_extraccion/filas.md"]
tags: ["puntov/datos/tabla", "modulo/ventas"]
generado_por: "herramientas/generar_notas.md"
actualizado: "2026-11-29"
---

# Tabla `M_Ciudad`

> Ciudades para clientes.
> Estado: **VERIFICADA** (esquema y conteos) · propósito: **INFERIDA**

| Dato | Valor |
|---|---|
| Filas | 293 |
| Creada / última modificación del esquema | 2009-02-06 / 2009-02-06 |
| Módulos | [[ventas-y-facturacion\|Ventas y facturación]] |
| Referencias en el exe | 3 cadenas |
| Vistas que la usan | — |

## Columnas

| # | Columna | Tipo | Nulo | Identidad | Valor por defecto | Completitud | Relación |
|---|---|---|---|---|---|---|---|
| 1 | `IdCiudad` 🔑 | int | no | sí |  | 100 % |  |
| 2 | `Descripcion` | nvarchar(200) | sí |  |  | 100 % |  |
| 3 | `Departamento` | nvarchar(200) | sí |  |  | 100 % |  |
| 4 | `Pais` | nvarchar(100) | sí |  |  | 100 % |  |
| 5 | `IdUsuario` | int | sí |  |  | 0 % | → [[PV-TAB-S_Usuario\|S_Usuario]] (inferida) |
| 6 | `FechaReg` | datetime | sí |  |  | 0 % |  |

## Índices y claves
- `PK_M_Ciudad` (clustered, PK): IdCiudad

## Perfil de fechas
| Columna | Mínimo | Máximo | No nulos | Antes de 2004 | Después de la fecha de corte |
|---|---|---|---|---|---|
| `FechaReg` |  |  | 0 | 0 | 0 |

## Códigos observados
Sin columnas de código corto.

## Evidencia
- `04_datos/_extraccion/columnas.md`, `indices.md`, `claves_foraneas.md`, `completitud.md`, `perfil_fechas.md`, `perfil_codigos.md`, `filas.md`
- Relaciones «inferidas»: la columna coincide con la clave primaria de otra tabla y no hay FK declarada.
