---
id: "PV-TAB-T_AjustePositivo"
titulo: "Tabla T_AjustePositivo"
tipo: "tabla"
nivel: 3
modulos: ["stock"]
estado_conocimiento: "MIXTA"
estado_esquema: "VERIFICADA"
estado_proposito: "INFERIDA"
confianza: "alta"
resumen: "Cabecera de ajuste positivo de stock (ingreso sin compra: inventario inicial, sobrante). 1.986 filas; fechas 2002-01-01 → 2022-06-11 (7 fuera de rango: fechas inválidas)."
fuentes: ["04_datos/_extraccion/columnas.md", "04_datos/_extraccion/filas.md"]
tags: ["puntov/datos/tabla", "modulo/stock"]
generado_por: "herramientas/generar_notas.md"
actualizado: "2026-11-29"
---

# Tabla `T_AjustePositivo`

> Cabecera de ajuste positivo de stock (ingreso sin compra: inventario inicial, sobrante).
> Estado: **VERIFICADA** (esquema y conteos) · propósito: **INFERIDA**

| Dato | Valor |
|---|---|
| Filas | 1.986 |
| Creada / última modificación del esquema | 2006-10-05 / 2006-10-05 |
| Módulos | [[productos-y-stock\|Productos, precios y stock]] |
| Referencias en el exe | 20 cadenas · formulario homónimo: [[PV-OBJ-T_AjustePositivo\|T_AjustePositivo]] |
| Vistas que la usan | [[PV-VIS-V_FiltroEspecialAjustePositivo\|V_FiltroEspecialAjustePositivo]] |

## Columnas

| # | Columna | Tipo | Nulo | Identidad | Valor por defecto | Completitud | Relación |
|---|---|---|---|---|---|---|---|
| 1 | `IdAjustePositivo` 🔑 | int | no | sí |  | 100 % |  |
| 2 | `NroAjustePositivo` | int | no |  |  | 100 % |  |
| 3 | `Fecha` | datetime | no |  |  | 100 % |  |
| 4 | `IdTipoAjustePositivo` | int | sí |  |  | 0 % | → [[PV-TAB-M_TipoAjustePositivo\|M_TipoAjustePositivo]] (inferida) |
| 5 | `Descripcion` | nvarchar(300) | sí |  |  | 0 % |  |
| 6 | `IdUsuario` | int | sí |  |  | 100 % | → [[PV-TAB-S_Usuario\|S_Usuario]] (inferida) |
| 7 | `FechaReg` | datetime | sí |  |  | 100 % |  |

## Índices y claves
- `PK_T_AjustePositivo` (clustered, PK): IdAjustePositivo

## Perfil de fechas
| Columna | Mínimo | Máximo | No nulos | Antes de 2004 | Después de la fecha de corte |
|---|---|---|---|---|---|
| `Fecha` | 2002-01-01 00:00 | 2022-06-11 00:00 | 1.986 | 7 | 0 |
| `FechaReg` | 2002-01-01 00:06 | 2022-06-11 09:06 | 1.986 | 7 | 0 |

## Códigos observados
Sin columnas de código corto.

## Evidencia
- `04_datos/_extraccion/columnas.md`, `indices.md`, `claves_foraneas.md`, `completitud.md`, `perfil_fechas.md`, `perfil_codigos.md`, `filas.md`
- Relaciones «inferidas»: la columna coincide con la clave primaria de otra tabla y no hay FK declarada.
