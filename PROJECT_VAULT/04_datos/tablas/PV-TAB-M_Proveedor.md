---
id: "PV-TAB-M_Proveedor"
titulo: "Tabla M_Proveedor"
tipo: "tabla"
nivel: 3
modulos: ["compras"]
estado_conocimiento: "MIXTA"
estado_esquema: "VERIFICADA"
estado_proposito: "INFERIDA"
confianza: "alta"
resumen: "Maestro de proveedores. 70 filas."
fuentes: ["04_datos/_extraccion/columnas.md", "04_datos/_extraccion/filas.md"]
tags: ["puntov/datos/tabla", "modulo/compras"]
generado_por: "herramientas/generar_notas.md"
actualizado: "2026-11-29"
---

# Tabla `M_Proveedor`

> Maestro de proveedores.
> Estado: **VERIFICADA** (esquema y conteos) · propósito: **INFERIDA**

| Dato | Valor |
|---|---|
| Filas | 70 |
| Creada / última modificación del esquema | 2010-07-27 / 2019-07-21 |
| Módulos | [[compras-y-proveedores\|Compras, proveedores y pagos]] |
| Referencias en el exe | 29 cadenas |
| Vistas que la usan | [[PV-VIS-V_EgresoFacturaProveedor\|V_EgresoFacturaProveedor]], [[PV-VIS-V_EgresoPagoProveedorCheque\|V_EgresoPagoProveedorCheque]], [[PV-VIS-V_EgresoPagoProveedorEfectivo\|V_EgresoPagoProveedorEfectivo]], [[PV-VIS-V_EgresoPagoProveedorNotaCredito\|V_EgresoPagoProveedorNotaCredito]], [[PV-VIS-V_FiltroEspecialFacturaProveedor\|V_FiltroEspecialFacturaProveedor]], [[PV-VIS-V_FiltroEspecialPagoProveedor\|V_FiltroEspecialPagoProveedor]] |

## Columnas

| # | Columna | Tipo | Nulo | Identidad | Valor por defecto | Completitud | Relación |
|---|---|---|---|---|---|---|---|
| 1 | `IdProveedor` 🔑 | int | no | sí |  | 100 % |  |
| 2 | `Descripcion` | nvarchar(300) | no |  |  | 100 % |  |
| 3 | `RUC` | nvarchar(40) | no |  |  | 100 % |  |
| 4 | `Direccion` | nvarchar(200) | sí |  |  | 100 % |  |
| 5 | `Telefono` | nvarchar(100) | sí |  |  | 64 % |  |
| 6 | `Fax` | nvarchar(100) | sí |  |  | 3 % |  |
| 7 | `FechaIncorporacion` | nchar(40) | sí |  |  | 7 % |  |
| 8 | `NombreContacto` | nvarchar(100) | sí |  |  | 26 % |  |
| 9 | `CodigoInterno` | nvarchar(40) | sí |  |  | 3 % |  |
| 10 | `IdCiudad` | nchar(8) | sí |  | (0) | 99 % | → [[PV-TAB-M_Ciudad\|M_Ciudad]] (inferida) |
| 11 | `CorreoElectronico` | nvarchar(200) | sí |  |  | 4 % |  |
| 12 | `WEB` | nvarchar(200) | sí |  |  | 3 % |  |
| 13 | `IdUsuario` | int | sí |  |  | 100 % | → [[PV-TAB-S_Usuario\|S_Usuario]] (inferida) |
| 14 | `FechaReg` | datetime | sí |  |  | 100 % |  |

## Índices y claves
- `PK_M_Proveedor` (clustered, PK): IdProveedor

## Perfil de fechas
| Columna | Mínimo | Máximo | No nulos | Antes de 2004 | Después de la fecha de corte |
|---|---|---|---|---|---|
| `FechaReg` | 2011-02-24 16:53 | 2022-03-11 17:11 | 70 | 0 | 0 |

## Códigos observados
Sin columnas de código corto.

## Evidencia
- `04_datos/_extraccion/columnas.md`, `indices.md`, `claves_foraneas.md`, `completitud.md`, `perfil_fechas.md`, `perfil_codigos.md`, `filas.md`
- Relaciones «inferidas»: la columna coincide con la clave primaria de otra tabla y no hay FK declarada.
