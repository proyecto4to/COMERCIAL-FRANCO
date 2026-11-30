---
id: "PV-TAB-T_Presupuesto"
titulo: "Tabla T_Presupuesto"
tipo: "tabla"
nivel: 3
modulos: ["documentos"]
estado_conocimiento: "MIXTA"
estado_esquema: "VERIFICADA"
estado_proposito: "INFERIDA"
confianza: "alta"
resumen: "Presupuesto o cotización a cliente. 982 filas; fechas 2002-01-01 → 2022-06-04 (2 fuera de rango: fechas inválidas)."
fuentes: ["04_datos/_extraccion/columnas.md", "04_datos/_extraccion/filas.md"]
tags: ["puntov/datos/tabla", "modulo/documentos"]
generado_por: "herramientas/generar_notas.md"
actualizado: "2026-11-29"
---

# Tabla `T_Presupuesto`

> Presupuesto o cotización a cliente.
> Estado: **VERIFICADA** (esquema y conteos) · propósito: **INFERIDA**

| Dato | Valor |
|---|---|
| Filas | 982 |
| Creada / última modificación del esquema | 2014-11-25 / 2014-11-25 |
| Módulos | [[presupuestos-remisiones-notas-credito\|Presupuestos, remisiones y notas de crédito]] |
| Referencias en el exe | 54 cadenas · formulario homónimo: [[PV-OBJ-T_Presupuesto\|T_Presupuesto]] |
| Vistas que la usan | — |

## Columnas

| # | Columna | Tipo | Nulo | Identidad | Valor por defecto | Completitud | Relación |
|---|---|---|---|---|---|---|---|
| 1 | `IdPresupuesto` 🔑 | int | no | sí |  | 100 % |  |
| 2 | `NroPresupuesto` | int | no |  |  | 100 % |  |
| 3 | `Fecha` | datetime | no |  |  | 100 % |  |
| 4 | `IdCliente` | int | no |  | (0) | 100 % | → [[PV-TAB-M_Cliente\|M_Cliente]] (inferida) |
| 5 | `IdVendedor` | int | no |  | (0) | 100 % | → [[PV-TAB-M_Vendedor\|M_Vendedor]] (inferida) |
| 6 | `TipoEstado` | char(1) | sí |  | ('S') | 100 % |  |
| 7 | `Obs` | nvarchar(300) | sí |  |  | 0 % |  |
| 8 | `IdUsuario` | int | sí |  |  | 100 % | → [[PV-TAB-S_Usuario\|S_Usuario]] (inferida) |
| 9 | `FechaReg` | datetime | sí |  |  | 100 % |  |

## Índices y claves
- `PK_T_Presupuesto` (clustered, PK): IdPresupuesto

## Perfil de fechas
| Columna | Mínimo | Máximo | No nulos | Antes de 2004 | Después de la fecha de corte |
|---|---|---|---|---|---|
| `Fecha` | 2002-01-01 00:00 | 2022-06-04 00:00 | 982 | 2 | 0 |
| `FechaReg` | 2002-01-01 01:02 | 2022-06-04 15:35 | 982 | 2 | 0 |

## Códigos observados
- `TipoEstado`: `S`=943, `N`=34, `A`=5

## Evidencia
- `04_datos/_extraccion/columnas.md`, `indices.md`, `claves_foraneas.md`, `completitud.md`, `perfil_fechas.md`, `perfil_codigos.md`, `filas.md`
- Relaciones «inferidas»: la columna coincide con la clave primaria de otra tabla y no hay FK declarada.
