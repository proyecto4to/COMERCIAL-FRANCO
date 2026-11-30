---
id: "PV-TAB-T_PresupuestoDetalle"
titulo: "Tabla T_PresupuestoDetalle"
tipo: "tabla"
nivel: 3
modulos: ["documentos"]
estado_conocimiento: "MIXTA"
estado_esquema: "VERIFICADA"
estado_proposito: "INFERIDA"
confianza: "alta"
resumen: "Líneas del presupuesto. 2.679 filas."
fuentes: ["04_datos/_extraccion/columnas.md", "04_datos/_extraccion/filas.md"]
tags: ["puntov/datos/tabla", "modulo/documentos"]
generado_por: "herramientas/generar_notas.md"
actualizado: "2026-11-29"
---

# Tabla `T_PresupuestoDetalle`

> Líneas del presupuesto.
> Estado: **VERIFICADA** (esquema y conteos) · propósito: **INFERIDA**

| Dato | Valor |
|---|---|
| Filas | 2.679 |
| Creada / última modificación del esquema | 2018-10-26 / 2018-10-26 |
| Módulos | [[presupuestos-remisiones-notas-credito\|Presupuestos, remisiones y notas de crédito]] |
| Referencias en el exe | 25 cadenas |
| Vistas que la usan | — |

## Columnas

| # | Columna | Tipo | Nulo | Identidad | Valor por defecto | Completitud | Relación |
|---|---|---|---|---|---|---|---|
| 1 | `IdPresupuestoDetalle` 🔑 | int | no | sí |  | 100 % |  |
| 2 | `IdPresupuesto` | int | no |  | ((0)) | 100 % | → [[PV-TAB-T_Presupuesto\|T_Presupuesto]] (inferida) |
| 3 | `Cantidad` | float | no |  | ((0)) | 100 % |  |
| 4 | `IdProducto` | int | no |  | ('') | 100 % | → [[PV-TAB-M_Producto\|M_Producto]] (inferida) |
| 5 | `IdImpuesto` | int | no |  | ((0)) | 100 % | → [[PV-TAB-M_Impuesto\|M_Impuesto]] (inferida) |
| 6 | `PrecioUnitario` | float | no |  | ((0)) | 100 % |  |
| 7 | `CantidadCuota` | int | sí |  | ((0)) | 100 % |  |
| 8 | `MontoCuota` | float | sí |  |  | 8 % |  |
| 9 | `PrecioVenta` | float | no |  | ((0)) | 100 % |  |
| 10 | `PrecioCompra` | float | no |  | ((0)) | 100 % |  |
| 11 | `ObsDetalle2` | nvarchar(300) | sí |  |  | 0 % |  |
| 12 | `IdUsuario` | int | sí |  |  | 100 % | → [[PV-TAB-S_Usuario\|S_Usuario]] (inferida) |
| 13 | `FechaReg` | datetime | sí |  |  | 100 % |  |

## Índices y claves
- `PK_T_PresupuestoDetalle` (clustered, PK): IdPresupuestoDetalle

## Perfil de fechas
| Columna | Mínimo | Máximo | No nulos | Antes de 2004 | Después de la fecha de corte |
|---|---|---|---|---|---|
| `FechaReg` | 2014-11-26 14:52 | 2022-06-04 15:48 | 2.679 | 0 | 0 |

## Códigos observados
Sin columnas de código corto.

## Evidencia
- `04_datos/_extraccion/columnas.md`, `indices.md`, `claves_foraneas.md`, `completitud.md`, `perfil_fechas.md`, `perfil_codigos.md`, `filas.md`
- Relaciones «inferidas»: la columna coincide con la clave primaria de otra tabla y no hay FK declarada.
