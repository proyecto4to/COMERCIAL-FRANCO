---
id: "PV-TAB-T_FacturaProveedor"
titulo: "Tabla T_FacturaProveedor"
tipo: "tabla"
nivel: 3
modulos: ["compras"]
estado_conocimiento: "MIXTA"
estado_esquema: "VERIFICADA"
estado_proposito: "INFERIDA"
confianza: "alta"
resumen: "Cabecera de factura de compra a proveedor. 3.564 filas; fechas 2000-01-03 → 8400-08-08 (28 fuera de rango: fechas inválidas)."
fuentes: ["04_datos/_extraccion/columnas.md", "04_datos/_extraccion/filas.md"]
tags: ["puntov/datos/tabla", "modulo/compras"]
generado_por: "herramientas/generar_notas.md"
actualizado: "2026-11-29"
---

# Tabla `T_FacturaProveedor`

> Cabecera de factura de compra a proveedor.
> Estado: **VERIFICADA** (esquema y conteos) · propósito: **INFERIDA**

| Dato | Valor |
|---|---|
| Filas | 3.564 |
| Creada / última modificación del esquema | 2006-08-11 / 2006-08-11 |
| Módulos | [[compras-y-proveedores\|Compras, proveedores y pagos]] |
| Referencias en el exe | 69 cadenas · formulario homónimo: [[PV-OBJ-T_FacturaProveedor\|T_FacturaProveedor]] |
| Vistas que la usan | [[PV-VIS-V_FacturaProveedor\|V_FacturaProveedor]], [[PV-VIS-V_FacturaProveedorDetalle\|V_FacturaProveedorDetalle]], [[PV-VIS-V_FiltroEspecialFacturaProveedor\|V_FiltroEspecialFacturaProveedor]] |

## Columnas

| # | Columna | Tipo | Nulo | Identidad | Valor por defecto | Completitud | Relación |
|---|---|---|---|---|---|---|---|
| 1 | `IdFacturaProveedor` 🔑 | int | no | sí |  | 100 % |  |
| 2 | `NroFacturaProveedor` | int | no |  |  | 100 % |  |
| 3 | `TipoFactura` | char(1) | no |  | ('C') | 100 % |  |
| 4 | `Fecha` | datetime | no |  |  | 100 % |  |
| 5 | `IdProveedor` | int | no |  | (0) | 100 % | → [[PV-TAB-M_Proveedor\|M_Proveedor]] (declarada) |
| 6 | `IdCondicionVenta` | int | no |  | (1) | 100 % | → [[PV-TAB-M_CondicionVenta\|M_CondicionVenta]] (inferida) |
| 7 | `TipoEstado` | char(1) | no |  | ('N') | 100 % |  |
| 8 | `FechaCanc` | datetime | sí |  |  | 27 % |  |
| 9 | `Obs` | nvarchar(300) | sí |  |  | 0 % |  |
| 10 | `IdUsuario` | int | sí |  |  | 100 % | → [[PV-TAB-S_Usuario\|S_Usuario]] (inferida) |
| 11 | `FechaReg` | datetime | sí |  |  | 100 % |  |

## Índices y claves
- `PK_T_FacturaProveedor` (clustered, PK): IdFacturaProveedor

## Perfil de fechas
| Columna | Mínimo | Máximo | No nulos | Antes de 2004 | Después de la fecha de corte |
|---|---|---|---|---|---|
| `Fecha` | 2000-01-03 00:00 | 8400-08-08 00:00 | 3.564 | 26 | 2 |
| `FechaCanc` | 2002-01-01 00:00 | 2022-05-21 00:00 | 962 | 7 | 0 |
| `FechaReg` | 2000-01-03 12:04 | 8400-08-08 02:53 | 3.564 | 26 | 2 |

## Códigos observados
- `TipoFactura`: `R`=2.662, `C`=902
- `TipoEstado`: `S`=2.547, `N`=1.017

## Evidencia
- `04_datos/_extraccion/columnas.md`, `indices.md`, `claves_foraneas.md`, `completitud.md`, `perfil_fechas.md`, `perfil_codigos.md`, `filas.md`
- Relaciones «inferidas»: la columna coincide con la clave primaria de otra tabla y no hay FK declarada.
