---
id: "PV-TAB-T_AjustePositivoDetalle"
titulo: "Tabla T_AjustePositivoDetalle"
tipo: "tabla"
nivel: 3
modulos: ["stock"]
estado_conocimiento: "MIXTA"
estado_esquema: "VERIFICADA"
estado_proposito: "INFERIDA"
confianza: "alta"
resumen: "Productos y cantidades de un ajuste positivo. 2.814 filas."
fuentes: ["04_datos/_extraccion/columnas.md", "04_datos/_extraccion/filas.md"]
tags: ["puntov/datos/tabla", "modulo/stock"]
generado_por: "herramientas/generar_notas.md"
actualizado: "2026-11-29"
---

# Tabla `T_AjustePositivoDetalle`

> Productos y cantidades de un ajuste positivo.
> Estado: **VERIFICADA** (esquema y conteos) · propósito: **INFERIDA**

| Dato | Valor |
|---|---|
| Filas | 2.814 |
| Creada / última modificación del esquema | 2006-10-05 / 2019-10-25 |
| Módulos | [[productos-y-stock\|Productos, precios y stock]] |
| Referencias en el exe | 19 cadenas |
| Vistas que la usan | [[PV-VIS-V_FiltroEspecialAjustePositivo\|V_FiltroEspecialAjustePositivo]] |

## Columnas

| # | Columna | Tipo | Nulo | Identidad | Valor por defecto | Completitud | Relación |
|---|---|---|---|---|---|---|---|
| 1 | `IdAjustePositivoDetalle` 🔑 | int | no | sí |  | 100 % |  |
| 2 | `IdAjustePositivo` | int | no |  |  | 100 % | → [[PV-TAB-T_AjustePositivo\|T_AjustePositivo]] (declarada) |
| 3 | `Cantidad` | int | no |  |  | 100 % |  |
| 4 | `IdProducto` | int | no |  |  | 100 % | → [[PV-TAB-M_Producto\|M_Producto]] (declarada) |
| 5 | `PrecioUnitario` | float | sí |  |  | 100 % |  |
| 6 | `IdImpuesto` | int | sí |  |  | 100 % | → [[PV-TAB-M_Impuesto\|M_Impuesto]] (inferida) |
| 7 | `IdUsuario` | int | sí |  |  | 100 % | → [[PV-TAB-S_Usuario\|S_Usuario]] (inferida) |
| 8 | `FechaReg` | datetime | sí |  |  | 100 % |  |

## Índices y claves
- `PK_T_AjustePositivoDetalle` (clustered, PK): IdAjustePositivoDetalle

## Perfil de fechas
| Columna | Mínimo | Máximo | No nulos | Antes de 2004 | Después de la fecha de corte |
|---|---|---|---|---|---|
| `FechaReg` | 2002-01-01 00:07 | 2022-06-11 09:07 | 2.814 | 7 | 0 |

## Códigos observados
Sin columnas de código corto.

## Evidencia
- `04_datos/_extraccion/columnas.md`, `indices.md`, `claves_foraneas.md`, `completitud.md`, `perfil_fechas.md`, `perfil_codigos.md`, `filas.md`
- Relaciones «inferidas»: la columna coincide con la clave primaria de otra tabla y no hay FK declarada.
