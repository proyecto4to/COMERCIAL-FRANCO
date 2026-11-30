---
id: "PV-TAB-M_Vendedor"
titulo: "Tabla M_Vendedor"
tipo: "tabla"
nivel: 3
modulos: ["ventas"]
estado_conocimiento: "MIXTA"
estado_esquema: "VERIFICADA"
estado_proposito: "INFERIDA"
confianza: "alta"
resumen: "Vendedores (coinciden con los usuarios del sistema). 4 filas."
fuentes: ["04_datos/_extraccion/columnas.md", "04_datos/_extraccion/filas.md"]
tags: ["puntov/datos/tabla", "modulo/ventas"]
generado_por: "herramientas/generar_notas.md"
actualizado: "2026-11-29"
---

# Tabla `M_Vendedor`

> Vendedores (coinciden con los usuarios del sistema).
> Estado: **VERIFICADA** (esquema y conteos) · propósito: **INFERIDA**

| Dato | Valor |
|---|---|
| Filas | 4 |
| Creada / última modificación del esquema | 2010-09-16 / 2010-09-16 |
| Módulos | [[ventas-y-facturacion\|Ventas y facturación]] |
| Referencias en el exe | 12 cadenas |
| Vistas que la usan | [[PV-VIS-V_FiltroEspecialFacturaCliente\|V_FiltroEspecialFacturaCliente]] |

## Columnas

| # | Columna | Tipo | Nulo | Identidad | Valor por defecto | Completitud | Relación |
|---|---|---|---|---|---|---|---|
| 1 | `IdVendedor` 🔑 | int | no | sí |  | 100 % |  |
| 2 | `Descripcion` | nvarchar(300) | sí |  |  | 100 % |  |
| 3 | `FechaNac` | smalldatetime | sí |  |  | 75 % |  |
| 4 | `Direccion` | nvarchar(100) | sí |  |  | 75 % |  |
| 5 | `Telefonos` | nvarchar(100) | sí |  |  | 75 % |  |
| 6 | `Comision` | float | sí |  |  | 0 % |  |
| 7 | `TipoEstado` | nvarchar(2) | sí |  |  | 25 % |  |
| 8 | `IdCiudad` | int | sí |  |  | 75 % | → [[PV-TAB-M_Ciudad\|M_Ciudad]] (inferida) |
| 9 | `Email` | varchar(100) | sí |  |  | 0 % |  |
| 10 | `IdUsuario` | int | sí |  |  | 75 % | → [[PV-TAB-S_Usuario\|S_Usuario]] (inferida) |
| 11 | `FechaReg` | datetime | sí |  |  | 75 % |  |

## Índices y claves
- `PK_M_Vendedor` (clustered, PK): IdVendedor

## Perfil de fechas
| Columna | Mínimo | Máximo | No nulos | Antes de 2004 | Después de la fecha de corte |
|---|---|---|---|---|---|
| `FechaNac` | 1968-08-29 00:00 | 1998-01-18 00:00 | 3 | 3 | 0 |
| `FechaReg` | 2016-12-08 08:47 | 2016-12-08 12:40 | 3 | 0 | 0 |

## Códigos observados
- `TipoEstado`: `<NULL>`=3, `N`=1

## Evidencia
- `04_datos/_extraccion/columnas.md`, `indices.md`, `claves_foraneas.md`, `completitud.md`, `perfil_fechas.md`, `perfil_codigos.md`, `filas.md`
- Relaciones «inferidas»: la columna coincide con la clave primaria de otra tabla y no hay FK declarada.
