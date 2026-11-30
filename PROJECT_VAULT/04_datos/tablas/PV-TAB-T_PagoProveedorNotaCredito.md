---
id: "PV-TAB-T_PagoProveedorNotaCredito"
titulo: "Tabla T_PagoProveedorNotaCredito"
tipo: "tabla"
nivel: 3
modulos: ["compras"]
estado_conocimiento: "MIXTA"
estado_esquema: "VERIFICADA"
estado_proposito: "INFERIDA"
confianza: "alta"
resumen: "Notas de crédito de proveedor aplicadas a pagos. 0 filas."
fuentes: ["04_datos/_extraccion/columnas.md", "04_datos/_extraccion/filas.md"]
tags: ["puntov/datos/tabla", "modulo/compras"]
generado_por: "herramientas/generar_notas.md"
actualizado: "2026-11-29"
---

# Tabla `T_PagoProveedorNotaCredito`

> Notas de crédito de proveedor aplicadas a pagos.
> Estado: **VERIFICADA** (esquema y conteos) · propósito: **INFERIDA**

| Dato | Valor |
|---|---|
| Filas | 0 |
| Creada / última modificación del esquema | 2006-09-19 / 2006-09-19 |
| Módulos | [[compras-y-proveedores\|Compras, proveedores y pagos]] |
| Referencias en el exe | 2 cadenas |
| Vistas que la usan | [[PV-VIS-V_EgresoPagoProveedorNotaCredito\|V_EgresoPagoProveedorNotaCredito]], [[PV-VIS-V_PagoProveedorNotaCredito\|V_PagoProveedorNotaCredito]] |

## Columnas

| # | Columna | Tipo | Nulo | Identidad | Valor por defecto | Completitud | Relación |
|---|---|---|---|---|---|---|---|
| 1 | `IdPagoProveedorNotaCredito` 🔑 | int | no | sí |  | — |  |
| 2 | `IdPagoProveedor` | int | no |  |  | — | → [[PV-TAB-T_PagoProveedor\|T_PagoProveedor]] (inferida) |
| 3 | `IdNotaCreditoProveedor` | int | no |  |  | — | → [[PV-TAB-T_NotaCreditoProveedor\|T_NotaCreditoProveedor]] (inferida) |
| 4 | `IdUsuario` | int | sí |  |  | — | → [[PV-TAB-S_Usuario\|S_Usuario]] (inferida) |
| 5 | `FechaReg` | datetime | sí |  |  | — |  |

## Índices y claves
- `PK_T_PagoProveedorNotaCredito` (clustered, PK): IdPagoProveedorNotaCredito

## Perfil de fechas
| Columna | Mínimo | Máximo | No nulos | Antes de 2004 | Después de la fecha de corte |
|---|---|---|---|---|---|
| `FechaReg` |  |  | 0 |  |  |

## Códigos observados
Sin columnas de código corto.

## Evidencia
- `04_datos/_extraccion/columnas.md`, `indices.md`, `claves_foraneas.md`, `completitud.md`, `perfil_fechas.md`, `perfil_codigos.md`, `filas.md`
- Relaciones «inferidas»: la columna coincide con la clave primaria de otra tabla y no hay FK declarada.
