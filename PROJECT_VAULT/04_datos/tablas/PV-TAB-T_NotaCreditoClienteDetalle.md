---
id: "PV-TAB-T_NotaCreditoClienteDetalle"
titulo: "Tabla T_NotaCreditoClienteDetalle"
tipo: "tabla"
nivel: 3
modulos: ["documentos"]
estado_conocimiento: "MIXTA"
estado_esquema: "VERIFICADA"
estado_proposito: "INFERIDA"
confianza: "alta"
resumen: "Líneas de la nota de crédito a cliente. 3 filas."
fuentes: ["04_datos/_extraccion/columnas.md", "04_datos/_extraccion/filas.md"]
tags: ["puntov/datos/tabla", "modulo/documentos"]
generado_por: "herramientas/generar_notas.md"
actualizado: "2026-11-29"
---

# Tabla `T_NotaCreditoClienteDetalle`

> Líneas de la nota de crédito a cliente.
> Estado: **VERIFICADA** (esquema y conteos) · propósito: **INFERIDA**

| Dato | Valor |
|---|---|
| Filas | 3 |
| Creada / última modificación del esquema | 2006-07-21 / 2006-07-21 |
| Módulos | [[presupuestos-remisiones-notas-credito\|Presupuestos, remisiones y notas de crédito]] |
| Referencias en el exe | 71 cadenas |
| Vistas que la usan | [[PV-VIS-V_NotaCreditoCliente\|V_NotaCreditoCliente]], [[PV-VIS-V_NotaCreditoClienteIVA105\|V_NotaCreditoClienteIVA105]], [[PV-VIS-V_NotaCreditoClienteProducto\|V_NotaCreditoClienteProducto]] |

## Columnas

| # | Columna | Tipo | Nulo | Identidad | Valor por defecto | Completitud | Relación |
|---|---|---|---|---|---|---|---|
| 1 | `IdNotaCreditoClienteDetalle` 🔑 | int | no | sí |  | 100 % |  |
| 2 | `IdNotaCreditoCliente` | int | no |  |  | 100 % | → [[PV-TAB-T_NotaCreditoCliente\|T_NotaCreditoCliente]] (inferida) |
| 3 | `Cantidad` | float | no |  |  | 100 % |  |
| 4 | `IdProducto` | int | no |  |  | 100 % | → [[PV-TAB-M_Producto\|M_Producto]] (inferida) |
| 5 | `PrecioUnitario` | float | no |  |  | 100 % |  |
| 6 | `IdImpuesto` | int | no |  |  | 100 % | → [[PV-TAB-M_Impuesto\|M_Impuesto]] (inferida) |
| 7 | `IdUsuario` | int | sí |  |  | 100 % | → [[PV-TAB-S_Usuario\|S_Usuario]] (inferida) |
| 8 | `FechaReg` | datetime | sí |  |  | 100 % |  |

## Índices y claves
- `IX_T_NotaCreditoClienteDetalle` (nonclustered, única): IdNotaCreditoCliente, IdProducto
- `PK_T_NotaCtoClienteDetalle` (clustered, PK): IdNotaCreditoClienteDetalle

## Perfil de fechas
| Columna | Mínimo | Máximo | No nulos | Antes de 2004 | Después de la fecha de corte |
|---|---|---|---|---|---|
| `FechaReg` | 2011-04-08 18:38 | 2014-08-10 09:45 | 3 | 0 | 0 |

## Códigos observados
Sin columnas de código corto.

## Evidencia
- `04_datos/_extraccion/columnas.md`, `indices.md`, `claves_foraneas.md`, `completitud.md`, `perfil_fechas.md`, `perfil_codigos.md`, `filas.md`
- Relaciones «inferidas»: la columna coincide con la clave primaria de otra tabla y no hay FK declarada.
