---
id: "PV-TAB-T_AjusteNegativoDetalle"
titulo: "Tabla T_AjusteNegativoDetalle"
tipo: "tabla"
nivel: 3
modulos: ["stock"]
estado_conocimiento: "MIXTA"
estado_esquema: "VERIFICADA"
estado_proposito: "INFERIDA"
confianza: "alta"
resumen: "Productos y cantidades de un ajuste negativo. 8.097 filas."
fuentes: ["04_datos/_extraccion/columnas.md", "04_datos/_extraccion/filas.md"]
tags: ["puntov/datos/tabla", "modulo/stock"]
generado_por: "herramientas/generar_notas.md"
actualizado: "2026-11-29"
---

# Tabla `T_AjusteNegativoDetalle`

> Productos y cantidades de un ajuste negativo.
> Estado: **VERIFICADA** (esquema y conteos) · propósito: **INFERIDA**

| Dato | Valor |
|---|---|
| Filas | 8.097 |
| Creada / última modificación del esquema | 2006-10-05 / 2019-10-25 |
| Módulos | [[productos-y-stock\|Productos, precios y stock]] |
| Referencias en el exe | 20 cadenas |
| Vistas que la usan | — |

## Columnas

| # | Columna | Tipo | Nulo | Identidad | Valor por defecto | Completitud | Relación |
|---|---|---|---|---|---|---|---|
| 1 | `IdAjusteNegativoDetalle` 🔑 | int | no | sí |  | 100 % |  |
| 2 | `IdAjusteNegativo` | int | no |  |  | 100 % | → [[PV-TAB-T_AjusteNegativo\|T_AjusteNegativo]] (declarada) |
| 3 | `Cantidad` | int | no |  |  | 100 % |  |
| 4 | `IdProducto` | int | no |  |  | 100 % | → [[PV-TAB-M_Producto\|M_Producto]] (declarada) |
| 5 | `PrecioUnitario` | float | sí |  |  | 100 % |  |
| 6 | `IdImpuesto` | int | sí |  |  | 100 % | → [[PV-TAB-M_Impuesto\|M_Impuesto]] (inferida) |
| 7 | `IdUsuario` | int | sí |  |  | 100 % | → [[PV-TAB-S_Usuario\|S_Usuario]] (inferida) |
| 8 | `FechaReg` | datetime | sí |  |  | 100 % |  |

## Índices y claves
- `PK_T_AjusteNegativoDetalle` (clustered, PK): IdAjusteNegativoDetalle

## Perfil de fechas
| Columna | Mínimo | Máximo | No nulos | Antes de 2004 | Después de la fecha de corte |
|---|---|---|---|---|---|
| `FechaReg` | 2002-01-01 00:11 | 2022-06-11 11:42 | 8.097 | 18 | 0 |

## Códigos observados
Sin columnas de código corto.

## Evidencia
- `04_datos/_extraccion/columnas.md`, `indices.md`, `claves_foraneas.md`, `completitud.md`, `perfil_fechas.md`, `perfil_codigos.md`, `filas.md`
- Relaciones «inferidas»: la columna coincide con la clave primaria de otra tabla y no hay FK declarada.
