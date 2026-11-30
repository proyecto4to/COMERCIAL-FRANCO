---
id: "PV-TAB-M_CondicionVenta"
titulo: "Tabla M_CondicionVenta"
tipo: "tabla"
nivel: 3
modulos: ["ventas"]
estado_conocimiento: "MIXTA"
estado_esquema: "VERIFICADA"
estado_proposito: "INFERIDA"
confianza: "alta"
resumen: "Condiciones de venta: contado y crédito a 30 días. 2 filas."
fuentes: ["04_datos/_extraccion/columnas.md", "04_datos/_extraccion/filas.md"]
tags: ["puntov/datos/tabla", "modulo/ventas"]
generado_por: "herramientas/generar_notas.md"
actualizado: "2026-11-29"
---

# Tabla `M_CondicionVenta`

> Condiciones de venta: contado y crédito a 30 días.
> Estado: **VERIFICADA** (esquema y conteos) · propósito: **INFERIDA**

| Dato | Valor |
|---|---|
| Filas | 2 |
| Creada / última modificación del esquema | 2010-09-16 / 2019-07-21 |
| Módulos | [[ventas-y-facturacion\|Ventas y facturación]] |
| Referencias en el exe | 19 cadenas |
| Vistas que la usan | [[PV-VIS-V_FiltroEspecialFacturaCliente\|V_FiltroEspecialFacturaCliente]], [[PV-VIS-V_FiltroEspecialFacturaProveedor\|V_FiltroEspecialFacturaProveedor]] |

## Columnas

| # | Columna | Tipo | Nulo | Identidad | Valor por defecto | Completitud | Relación |
|---|---|---|---|---|---|---|---|
| 1 | `IdCondicionVenta` 🔑 | int | no | sí |  | 100 % |  |
| 2 | `Descripcion` | nvarchar(80) | sí |  |  | 100 % |  |
| 3 | `TipoFactura` | nvarchar(2) | sí |  |  | 100 % |  |
| 4 | `CantidadDias` | int | sí |  |  | 100 % |  |
| 5 | `PorcAumento` | int | sí |  |  | 100 % |  |
| 6 | `FechaVenc` | datetime | sí |  |  | 0 % |  |
| 7 | `IdUsuario` | int | sí |  |  | 100 % | → [[PV-TAB-S_Usuario\|S_Usuario]] (inferida) |
| 8 | `FechaReg` | datetime | sí |  |  | 100 % |  |

## Índices y claves
- `PK_M_CondicionVenta` (clustered, PK): IdCondicionVenta

## Perfil de fechas
| Columna | Mínimo | Máximo | No nulos | Antes de 2004 | Después de la fecha de corte |
|---|---|---|---|---|---|
| `FechaVenc` |  |  | 0 | 0 | 0 |
| `FechaReg` | 2004-08-02 01:42 | 2011-02-24 10:07 | 2 | 0 | 0 |

## Códigos observados
- `TipoFactura`: `R`=1, `C`=1

## Evidencia
- `04_datos/_extraccion/columnas.md`, `indices.md`, `claves_foraneas.md`, `completitud.md`, `perfil_fechas.md`, `perfil_codigos.md`, `filas.md`
- Relaciones «inferidas»: la columna coincide con la clave primaria de otra tabla y no hay FK declarada.
