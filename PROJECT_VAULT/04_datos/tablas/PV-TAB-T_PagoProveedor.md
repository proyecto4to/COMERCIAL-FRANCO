---
id: "PV-TAB-T_PagoProveedor"
titulo: "Tabla T_PagoProveedor"
tipo: "tabla"
nivel: 3
modulos: ["compras"]
estado_conocimiento: "MIXTA"
estado_esquema: "VERIFICADA"
estado_proposito: "INFERIDA"
confianza: "alta"
resumen: "Pago a proveedor (orden o recibo de pago). 36 filas; fechas 2012-03-01 → 2019-03-19."
fuentes: ["04_datos/_extraccion/columnas.md", "04_datos/_extraccion/filas.md"]
tags: ["puntov/datos/tabla", "modulo/compras"]
generado_por: "herramientas/generar_notas.md"
actualizado: "2026-11-29"
---

# Tabla `T_PagoProveedor`

> Pago a proveedor (orden o recibo de pago).
> Estado: **VERIFICADA** (esquema y conteos) · propósito: **INFERIDA**

| Dato | Valor |
|---|---|
| Filas | 36 |
| Creada / última modificación del esquema | 2019-07-21 / 2019-07-21 |
| Módulos | [[compras-y-proveedores\|Compras, proveedores y pagos]] |
| Referencias en el exe | 27 cadenas · formulario homónimo: [[PV-OBJ-T_PagoProveedor\|T_PagoProveedor]] |
| Vistas que la usan | [[PV-VIS-V_EgresoPagoProveedorCheque\|V_EgresoPagoProveedorCheque]], [[PV-VIS-V_EgresoPagoProveedorEfectivo\|V_EgresoPagoProveedorEfectivo]], [[PV-VIS-V_EgresoPagoProveedorNotaCredito\|V_EgresoPagoProveedorNotaCredito]], [[PV-VIS-V_FiltroEspecialPagoProveedor\|V_FiltroEspecialPagoProveedor]] |

## Columnas

| # | Columna | Tipo | Nulo | Identidad | Valor por defecto | Completitud | Relación |
|---|---|---|---|---|---|---|---|
| 1 | `IdPagoProveedor` 🔑 | int | no | sí |  | 100 % |  |
| 2 | `NroRecibo` | int | no |  |  | 100 % |  |
| 3 | `IdProveedor` | int | no |  | ((0)) | 100 % | → [[PV-TAB-M_Proveedor\|M_Proveedor]] (declarada) |
| 4 | `Fecha` | datetime | no |  |  | 100 % |  |
| 5 | `MontoEfectivo` | float | sí |  |  | 36 % |  |
| 6 | `MontoCredito` | float | sí |  |  | 0 % |  |
| 7 | `MontoAcreditar` | float | sí |  |  | 100 % |  |
| 8 | `MontoAdebitar` | float | sí |  |  | 0 % |  |
| 9 | `IdArqueo` | int | sí |  |  | 0 % | → [[PV-TAB-T_Arqueo\|T_Arqueo]] (inferida) |
| 10 | `IdUsuario` | int | sí |  |  | 100 % | → [[PV-TAB-S_Usuario\|S_Usuario]] (inferida) |
| 11 | `FechaReg` | datetime | sí |  |  | 100 % |  |

## Índices y claves
- `PK_T_PagoProveedor` (clustered, PK): IdPagoProveedor

## Perfil de fechas
| Columna | Mínimo | Máximo | No nulos | Antes de 2004 | Después de la fecha de corte |
|---|---|---|---|---|---|
| `Fecha` | 2012-03-01 00:00 | 2019-03-19 00:00 | 36 | 0 | 0 |
| `FechaReg` | 2012-03-01 15:44 | 2019-03-19 06:39 | 36 | 0 | 0 |

## Códigos observados
Sin columnas de código corto.

## Evidencia
- `04_datos/_extraccion/columnas.md`, `indices.md`, `claves_foraneas.md`, `completitud.md`, `perfil_fechas.md`, `perfil_codigos.md`, `filas.md`
- Relaciones «inferidas»: la columna coincide con la clave primaria de otra tabla y no hay FK declarada.
