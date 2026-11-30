---
id: "PV-TAB-M_Timbrado"
titulo: "Tabla M_Timbrado"
tipo: "tabla"
nivel: 3
modulos: ["fiscal"]
estado_conocimiento: "MIXTA"
estado_esquema: "VERIFICADA"
estado_proposito: "INFERIDA"
confianza: "alta"
resumen: "Timbrados fiscales de la DNIT (sin filas en esta base). 0 filas."
fuentes: ["04_datos/_extraccion/columnas.md", "04_datos/_extraccion/filas.md"]
tags: ["puntov/datos/tabla", "modulo/fiscal"]
generado_por: "herramientas/generar_notas.md"
actualizado: "2026-11-29"
---

# Tabla `M_Timbrado`

> Timbrados fiscales de la DNIT (sin filas en esta base).
> Estado: **VERIFICADA** (esquema y conteos) · propósito: **INFERIDA**

| Dato | Valor |
|---|---|
| Filas | 0 |
| Creada / última modificación del esquema | 2007-03-12 / 2007-03-12 |
| Módulos | [[fiscal-paraguay\|Fiscal Paraguay: IVA, timbrado, RG 90 y factura electrónica]] |
| Referencias en el exe | 0 cadenas |
| Vistas que la usan | — |

## Columnas

| # | Columna | Tipo | Nulo | Identidad | Valor por defecto | Completitud | Relación |
|---|---|---|---|---|---|---|---|
| 1 | `IdTimbrado` 🔑 | int | no | sí |  | — |  |
| 2 | `Descripcion` | varchar(50) | sí |  |  | — |  |
| 3 | `ValidoHasta` | datetime | sí |  |  | — |  |
| 4 | `CantidadTalonarios` | int | sí |  |  | — |  |
| 5 | `NroFacturaDesde` | int | sí |  |  | — |  |
| 6 | `NroFacturaHasta` | int | sí |  |  | — |  |
| 7 | `IdUsuario` | int | sí |  |  | — | → [[PV-TAB-S_Usuario\|S_Usuario]] (inferida) |
| 8 | `FechaReg` | datetime | sí |  |  | — |  |

## Índices y claves
- `PK_M_Timbrado` (clustered, PK): IdTimbrado

## Perfil de fechas
| Columna | Mínimo | Máximo | No nulos | Antes de 2004 | Después de la fecha de corte |
|---|---|---|---|---|---|
| `ValidoHasta` |  |  | 0 |  |  |
| `FechaReg` |  |  | 0 |  |  |

## Códigos observados
Sin columnas de código corto.

## Evidencia
- `04_datos/_extraccion/columnas.md`, `indices.md`, `claves_foraneas.md`, `completitud.md`, `perfil_fechas.md`, `perfil_codigos.md`, `filas.md`
- Relaciones «inferidas»: la columna coincide con la clave primaria de otra tabla y no hay FK declarada.
