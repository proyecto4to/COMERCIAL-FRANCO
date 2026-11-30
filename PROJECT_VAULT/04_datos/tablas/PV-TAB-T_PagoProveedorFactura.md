---
id: "PV-TAB-T_PagoProveedorFactura"
titulo: "Tabla T_PagoProveedorFactura"
tipo: "tabla"
nivel: 3
modulos: ["compras"]
estado_conocimiento: "MIXTA"
estado_esquema: "VERIFICADA"
estado_proposito: "INFERIDA"
confianza: "alta"
resumen: "Imputación de un pago a facturas de proveedor. 66 filas."
fuentes: ["04_datos/_extraccion/columnas.md", "04_datos/_extraccion/filas.md"]
tags: ["puntov/datos/tabla", "modulo/compras"]
generado_por: "herramientas/generar_notas.md"
actualizado: "2026-11-29"
---

# Tabla `T_PagoProveedorFactura`

> Imputación de un pago a facturas de proveedor.
> Estado: **VERIFICADA** (esquema y conteos) · propósito: **INFERIDA**

| Dato | Valor |
|---|---|
| Filas | 66 |
| Creada / última modificación del esquema | 2006-09-19 / 2006-09-19 |
| Módulos | [[compras-y-proveedores\|Compras, proveedores y pagos]] |
| Referencias en el exe | 7 cadenas |
| Vistas que la usan | [[PV-VIS-V_FacturaProveedorSaldo\|V_FacturaProveedorSaldo]], [[PV-VIS-V_FiltroEspecialPagoProveedor\|V_FiltroEspecialPagoProveedor]], [[PV-VIS-V_PagoProveedorFactura\|V_PagoProveedorFactura]], [[PV-VIS-V_PagoProveedorFacturaA\|V_PagoProveedorFacturaA]] |

## Columnas

| # | Columna | Tipo | Nulo | Identidad | Valor por defecto | Completitud | Relación |
|---|---|---|---|---|---|---|---|
| 1 | `IdPagoProveedorFactura` 🔑 | int | no | sí |  | 100 % |  |
| 2 | `IdPagoProveedor` | int | no |  |  | 100 % | → [[PV-TAB-T_PagoProveedor\|T_PagoProveedor]] (inferida) |
| 3 | `IdFacturaProveedor` | int | no |  |  | 100 % | → [[PV-TAB-T_FacturaProveedor\|T_FacturaProveedor]] (inferida) |
| 4 | `Importe` | float | no |  | (0) | 100 % |  |
| 5 | `IdUsuario` | int | sí |  |  | 100 % | → [[PV-TAB-S_Usuario\|S_Usuario]] (inferida) |
| 6 | `FechaReg` | datetime | sí |  |  | 100 % |  |

## Índices y claves
- `PK_T_PagoProveedorFactura` (clustered, PK): IdPagoProveedorFactura

## Perfil de fechas
| Columna | Mínimo | Máximo | No nulos | Antes de 2004 | Después de la fecha de corte |
|---|---|---|---|---|---|
| `FechaReg` | 2013-06-12 13:27 | 2019-03-19 06:39 | 66 | 0 | 0 |

## Códigos observados
Sin columnas de código corto.

## Evidencia
- `04_datos/_extraccion/columnas.md`, `indices.md`, `claves_foraneas.md`, `completitud.md`, `perfil_fechas.md`, `perfil_codigos.md`, `filas.md`
- Relaciones «inferidas»: la columna coincide con la clave primaria de otra tabla y no hay FK declarada.
