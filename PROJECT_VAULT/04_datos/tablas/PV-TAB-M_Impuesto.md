---
id: "PV-TAB-M_Impuesto"
titulo: "Tabla M_Impuesto"
tipo: "tabla"
nivel: 3
modulos: ["ventas"]
estado_conocimiento: "MIXTA"
estado_esquema: "VERIFICADA"
estado_proposito: "INFERIDA"
confianza: "alta"
resumen: "Tasas de IVA: 1 = 10 %, 2 = exentas, 3 = 5 %. 3 filas."
fuentes: ["04_datos/_extraccion/columnas.md", "04_datos/_extraccion/filas.md"]
tags: ["puntov/datos/tabla", "modulo/ventas"]
generado_por: "herramientas/generar_notas.md"
actualizado: "2026-11-29"
---

# Tabla `M_Impuesto`

> Tasas de IVA: 1 = 10 %, 2 = exentas, 3 = 5 %.
> Estado: **VERIFICADA** (esquema y conteos) · propósito: **INFERIDA**

| Dato | Valor |
|---|---|
| Filas | 3 |
| Creada / última modificación del esquema | 2009-02-06 / 2019-10-25 |
| Módulos | [[ventas-y-facturacion\|Ventas y facturación]] |
| Referencias en el exe | 22 cadenas |
| Vistas que la usan | [[PV-VIS-V_FacturaClienteDetalleP\|V_FacturaClienteDetalleP]] |

## Columnas

| # | Columna | Tipo | Nulo | Identidad | Valor por defecto | Completitud | Relación |
|---|---|---|---|---|---|---|---|
| 1 | `IdImpuesto` 🔑 | int | no | sí |  | 100 % |  |
| 2 | `Descripcion` | nvarchar(100) | no |  |  | 100 % |  |
| 3 | `TipoImpuesto` | char(1) | sí |  |  | 100 % |  |
| 4 | `PorcRecargo` | float | no |  |  | 100 % |  |
| 5 | `IdUsuario` | int | sí |  |  | 100 % | → [[PV-TAB-S_Usuario\|S_Usuario]] (inferida) |
| 6 | `FechaReg` | datetime | sí |  |  | 100 % |  |

## Índices y claves
- `PK_M_Impuesto` (clustered, PK): IdImpuesto

## Perfil de fechas
| Columna | Mínimo | Máximo | No nulos | Antes de 2004 | Después de la fecha de corte |
|---|---|---|---|---|---|
| `FechaReg` | 2010-09-10 14:31 | 2010-09-10 14:31 | 3 | 0 | 0 |

## Códigos observados
- `TipoImpuesto`: `G`=2, `E`=1

## Evidencia
- `04_datos/_extraccion/columnas.md`, `indices.md`, `claves_foraneas.md`, `completitud.md`, `perfil_fechas.md`, `perfil_codigos.md`, `filas.md`
- Relaciones «inferidas»: la columna coincide con la clave primaria de otra tabla y no hay FK declarada.
