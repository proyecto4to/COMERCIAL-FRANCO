---
id: "PV-TAB-T_PagoProveedorCheque"
titulo: "Tabla T_PagoProveedorCheque"
tipo: "tabla"
nivel: 3
modulos: ["compras"]
estado_conocimiento: "MIXTA"
estado_esquema: "VERIFICADA"
estado_proposito: "INFERIDA"
confianza: "alta"
resumen: "Cheques emitidos para pagar a proveedores. 32 filas."
fuentes: ["04_datos/_extraccion/columnas.md", "04_datos/_extraccion/filas.md"]
tags: ["puntov/datos/tabla", "modulo/compras"]
generado_por: "herramientas/generar_notas.md"
actualizado: "2026-11-29"
---

# Tabla `T_PagoProveedorCheque`

> Cheques emitidos para pagar a proveedores.
> Estado: **VERIFICADA** (esquema y conteos) · propósito: **INFERIDA**

| Dato | Valor |
|---|---|
| Filas | 32 |
| Creada / última modificación del esquema | 2006-09-19 / 2006-09-19 |
| Módulos | [[compras-y-proveedores\|Compras, proveedores y pagos]] |
| Referencias en el exe | 5 cadenas |
| Vistas que la usan | [[PV-VIS-V_EgresoPagoProveedorCheque\|V_EgresoPagoProveedorCheque]] |

## Columnas

| # | Columna | Tipo | Nulo | Identidad | Valor por defecto | Completitud | Relación |
|---|---|---|---|---|---|---|---|
| 1 | `IdPagoProveedorCheque` 🔑 | int | no | sí |  | 100 % |  |
| 2 | `IdPagoProveedor` | int | no |  |  | 100 % | → [[PV-TAB-T_PagoProveedor\|T_PagoProveedor]] (inferida) |
| 3 | `IdBanco` | int | no |  |  | 100 % | → [[PV-TAB-M_Banco\|M_Banco]] (inferida) |
| 4 | `NroCuenta` | varchar(30) | no |  |  | 100 % |  |
| 5 | `NroCheque` | varchar(30) | no |  |  | 100 % |  |
| 6 | `FechaVenc` | datetime | no |  |  | 100 % |  |
| 7 | `Librador` | nvarchar(60) | sí |  |  | 53 % |  |
| 8 | `MontoCheque` | float | no |  |  | 100 % |  |
| 9 | `TipoEstado` | varchar(1) | no |  |  | 100 % |  |
| 10 | `IdUsuario` | int | sí |  |  | 100 % | → [[PV-TAB-S_Usuario\|S_Usuario]] (inferida) |
| 11 | `FechaReg` | datetime | sí |  |  | 100 % |  |

## Índices y claves
- `PK_T_PagoProveedorCheque` (clustered, PK): IdPagoProveedorCheque

## Perfil de fechas
| Columna | Mínimo | Máximo | No nulos | Antes de 2004 | Después de la fecha de corte |
|---|---|---|---|---|---|
| `FechaVenc` | 2012-03-25 00:00 | 2019-05-19 00:00 | 32 | 0 | 0 |
| `FechaReg` | 2012-03-01 16:08 | 2019-03-13 18:45 | 32 | 0 | 0 |

## Códigos observados
- `TipoEstado`: `N`=32

## Evidencia
- `04_datos/_extraccion/columnas.md`, `indices.md`, `claves_foraneas.md`, `completitud.md`, `perfil_fechas.md`, `perfil_codigos.md`, `filas.md`
- Relaciones «inferidas»: la columna coincide con la clave primaria de otra tabla y no hay FK declarada.
