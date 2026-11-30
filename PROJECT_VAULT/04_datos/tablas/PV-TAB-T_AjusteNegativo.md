---
id: "PV-TAB-T_AjusteNegativo"
titulo: "Tabla T_AjusteNegativo"
tipo: "tabla"
nivel: 3
modulos: ["stock"]
estado_conocimiento: "MIXTA"
estado_esquema: "VERIFICADA"
estado_proposito: "INFERIDA"
confianza: "alta"
resumen: "Cabecera de ajuste negativo de stock (salida sin venta: rotura, vencimiento, consumo). 5.193 filas; fechas 2002-01-01 → 2022-06-11 (15 fuera de rango: fechas inválidas)."
fuentes: ["04_datos/_extraccion/columnas.md", "04_datos/_extraccion/filas.md"]
tags: ["puntov/datos/tabla", "modulo/stock"]
generado_por: "herramientas/generar_notas.md"
actualizado: "2026-11-29"
---

# Tabla `T_AjusteNegativo`

> Cabecera de ajuste negativo de stock (salida sin venta: rotura, vencimiento, consumo).
> Estado: **VERIFICADA** (esquema y conteos) · propósito: **INFERIDA**

| Dato | Valor |
|---|---|
| Filas | 5.193 |
| Creada / última modificación del esquema | 2006-10-05 / 2006-10-05 |
| Módulos | [[productos-y-stock\|Productos, precios y stock]] |
| Referencias en el exe | 22 cadenas · formulario homónimo: [[PV-OBJ-T_AjusteNegativo\|T_AjusteNegativo]] |
| Vistas que la usan | — |

## Columnas

| # | Columna | Tipo | Nulo | Identidad | Valor por defecto | Completitud | Relación |
|---|---|---|---|---|---|---|---|
| 1 | `IdAjusteNegativo` 🔑 | int | no | sí |  | 100 % |  |
| 2 | `NroAjusteNegativo` | int | no |  |  | 100 % |  |
| 3 | `Fecha` | datetime | no |  |  | 100 % |  |
| 4 | `IdTipoAjusteNegativo` | int | sí |  |  | 0 % | → [[PV-TAB-M_TipoAjusteNegativo\|M_TipoAjusteNegativo]] (inferida) |
| 5 | `Descripcion` | nvarchar(100) | sí |  |  | 0 % |  |
| 6 | `IdUsuario` | int | sí |  |  | 100 % | → [[PV-TAB-S_Usuario\|S_Usuario]] (inferida) |
| 7 | `FechaReg` | datetime | sí |  |  | 100 % |  |

## Índices y claves
- `PK_T_AjusteNegativo` (clustered, PK): IdAjusteNegativo

## Perfil de fechas
| Columna | Mínimo | Máximo | No nulos | Antes de 2004 | Después de la fecha de corte |
|---|---|---|---|---|---|
| `Fecha` | 2002-01-01 00:00 | 2022-06-11 00:00 | 5.193 | 15 | 0 |
| `FechaReg` | 2002-01-01 00:11 | 2022-06-11 11:42 | 5.193 | 15 | 0 |

## Códigos observados
Sin columnas de código corto.

## Evidencia
- `04_datos/_extraccion/columnas.md`, `indices.md`, `claves_foraneas.md`, `completitud.md`, `perfil_fechas.md`, `perfil_codigos.md`, `filas.md`
- Relaciones «inferidas»: la columna coincide con la clave primaria de otra tabla y no hay FK declarada.
