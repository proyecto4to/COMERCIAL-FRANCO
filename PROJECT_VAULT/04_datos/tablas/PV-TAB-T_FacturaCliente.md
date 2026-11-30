---
id: "PV-TAB-T_FacturaCliente"
titulo: "Tabla T_FacturaCliente"
tipo: "tabla"
nivel: 3
modulos: ["ventas"]
estado_conocimiento: "MIXTA"
estado_esquema: "VERIFICADA"
estado_proposito: "INFERIDA"
confianza: "alta"
resumen: "Cabecera de la factura de venta: número, fecha, cliente, condición (contado/crédito), estado, arqueo, timbrado e impresión. 54.673 filas; fechas 1899-12-30 → 8400-08-08 (169 fuera de rango: fechas inválidas)."
fuentes: ["04_datos/_extraccion/columnas.md", "04_datos/_extraccion/filas.md"]
tags: ["puntov/datos/tabla", "modulo/ventas"]
generado_por: "herramientas/generar_notas.md"
actualizado: "2026-11-29"
---

# Tabla `T_FacturaCliente`

> Cabecera de la factura de venta: número, fecha, cliente, condición (contado/crédito), estado, arqueo, timbrado e impresión.
> Estado: **VERIFICADA** (esquema y conteos) · propósito: **INFERIDA**

| Dato | Valor |
|---|---|
| Filas | 54.673 |
| Creada / última modificación del esquema | 2019-07-21 / 2019-07-21 |
| Módulos | [[ventas-y-facturacion\|Ventas y facturación]] |
| Referencias en el exe | 260 cadenas · formulario homónimo: [[PV-OBJ-T_FacturaCliente\|T_FacturaCliente]] |
| Vistas que la usan | [[PV-VIS-V_Cuota\|V_Cuota]], [[PV-VIS-V_FacturaCliente\|V_FacturaCliente]], [[PV-VIS-V_FacturaClienteCuota\|V_FacturaClienteCuota]], [[PV-VIS-V_FacturaClienteDetalle\|V_FacturaClienteDetalle]], [[PV-VIS-V_FacturaClienteIVA105\|V_FacturaClienteIVA105]], [[PV-VIS-V_FacturaClienteProducto\|V_FacturaClienteProducto]], [[PV-VIS-V_FiltroEspecialFacturaCliente\|V_FiltroEspecialFacturaCliente]], [[PV-VIS-V_NotaCreditoClienteIVA105\|V_NotaCreditoClienteIVA105]] |

## Columnas

| # | Columna | Tipo | Nulo | Identidad | Valor por defecto | Completitud | Relación |
|---|---|---|---|---|---|---|---|
| 1 | `IdFacturaCliente` 🔑 | int | no | sí |  | 100 % |  |
| 2 | `NroFacturaCliente` | int | no |  |  | 100 % |  |
| 3 | `TipoFactura` | char(1) | no |  | ('C') | 100 % |  |
| 4 | `Fecha` | datetime | no |  |  | 100 % |  |
| 5 | `IdCliente` | int | no |  | ((0)) | 100 % | → [[PV-TAB-M_Cliente\|M_Cliente]] (declarada) |
| 6 | `IdCondicionVenta` | int | no |  |  | 100 % | → [[PV-TAB-M_CondicionVenta\|M_CondicionVenta]] (declarada) |
| 7 | `IdVendedor` | int | no |  | ((0)) | 100 % | → [[PV-TAB-M_Vendedor\|M_Vendedor]] (inferida) |
| 8 | `IdRepartidor` | int | sí |  | ((0)) | 100 % | → [[PV-TAB-M_Repartidor\|M_Repartidor]] (inferida) |
| 9 | `TipoEstado` | char(1) | sí |  | ('S') | 100 % |  |
| 10 | `FechaCanc` | datetime | sí |  |  | 45 % |  |
| 11 | `FechaVenc` | datetime | sí |  |  | 0 % |  |
| 12 | `NroNotaRemision` | int | sí |  |  | 0 % |  |
| 13 | `Obs` | nvarchar(300) | sí |  |  | 0 % |  |
| 14 | `TipoSeleccion` | char(1) | sí |  | ('N') | 100 % |  |
| 15 | `IdTimbrado` | int | sí |  | ((0)) | 100 % | → [[PV-TAB-M_Timbrado\|M_Timbrado]] (inferida) |
| 16 | `IdCotizacion` | int | sí |  | ((0)) | 100 % |  |
| 17 | `TipoImpresion` | char(1) | sí |  | ('N') | 100 % |  |
| 18 | `CantidadCuota` | int | sí |  | ((0)) | 100 % |  |
| 19 | `TipoCaja` | char(3) | sí |  | ('001') | 100 % |  |
| 20 | `IdArqueo` | int | sí |  |  | 23 % | → [[PV-TAB-T_Arqueo\|T_Arqueo]] (inferida) |
| 21 | `IdUsuario` | int | sí |  |  | 100 % | → [[PV-TAB-S_Usuario\|S_Usuario]] (inferida) |
| 22 | `FechaReg` | datetime | sí |  |  | 0 % |  |

## Índices y claves
- `IX_T_FacturaCliente` (nonclustered, única): NroFacturaCliente
- `PK_T_FacturaCliente` (clustered, PK): IdFacturaCliente

## Perfil de fechas
| Columna | Mínimo | Máximo | No nulos | Antes de 2004 | Después de la fecha de corte |
|---|---|---|---|---|---|
| `Fecha` | 1899-12-30 18:29 | 8400-08-08 00:00 | 54.673 | 159 | 10 |
| `FechaCanc` | 2002-01-01 00:00 | 8400-08-08 00:00 | 24.698 | 129 | 7 |
| `FechaVenc` | 2017-01-10 00:00 | 2017-08-05 00:00 | 2 | 0 | 0 |
| `FechaReg` | 2000-01-04 03:43 | 2022-06-05 12:32 | 129 | 3 | 0 |

## Códigos observados
- `TipoFactura`: `C`=47.893, `R`=6.780
- `TipoEstado`: `S`=53.363, `N`=1.144, `A`=166
- `TipoSeleccion`: `N`=54.673
- `TipoImpresion`: `N`=34.646, `S`=20.027
- `TipoCaja`: `001`=54.673

## Evidencia
- `04_datos/_extraccion/columnas.md`, `indices.md`, `claves_foraneas.md`, `completitud.md`, `perfil_fechas.md`, `perfil_codigos.md`, `filas.md`
- Relaciones «inferidas»: la columna coincide con la clave primaria de otra tabla y no hay FK declarada.
