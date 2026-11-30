---
id: "PV-TAB-T_NotaCreditoProveedor"
titulo: "Tabla T_NotaCreditoProveedor"
tipo: "tabla"
nivel: 3
modulos: ["compras"]
estado_conocimiento: "MIXTA"
estado_esquema: "VERIFICADA"
estado_proposito: "INFERIDA"
confianza: "alta"
resumen: "Nota de crédito recibida de un proveedor. 2 filas; fechas 2011-04-08 → 2011-05-09."
fuentes: ["04_datos/_extraccion/columnas.md", "04_datos/_extraccion/filas.md"]
tags: ["puntov/datos/tabla", "modulo/compras"]
generado_por: "herramientas/generar_notas.md"
actualizado: "2026-11-29"
---

# Tabla `T_NotaCreditoProveedor`

> Nota de crédito recibida de un proveedor.
> Estado: **VERIFICADA** (esquema y conteos) · propósito: **INFERIDA**

| Dato | Valor |
|---|---|
| Filas | 2 |
| Creada / última modificación del esquema | 2006-10-07 / 2006-10-07 |
| Módulos | [[compras-y-proveedores\|Compras, proveedores y pagos]] |
| Referencias en el exe | 33 cadenas · formulario homónimo: [[PV-OBJ-T_NotaCreditoProveedor\|T_NotaCreditoProveedor]] |
| Vistas que la usan | [[PV-VIS-V_NotaCreditoProveedor\|V_NotaCreditoProveedor]] |

## Columnas

| # | Columna | Tipo | Nulo | Identidad | Valor por defecto | Completitud | Relación |
|---|---|---|---|---|---|---|---|
| 1 | `IdNotaCreditoProveedor` 🔑 | int | no | sí |  | 100 % |  |
| 2 | `NroNotaCreditoProveedor` | int | no |  |  | 100 % |  |
| 3 | `Fecha` | datetime | no |  |  | 100 % |  |
| 4 | `IdProveedor` | int | sí |  |  | 0 % | → [[PV-TAB-M_Proveedor\|M_Proveedor]] (inferida) |
| 5 | `IdFacturaProveedor` | int | sí |  |  | 0 % | → [[PV-TAB-T_FacturaProveedor\|T_FacturaProveedor]] (inferida) |
| 6 | `TipoEstado` | nvarchar(2) | sí |  |  | 100 % |  |
| 7 | `FechaCanc` | datetime | sí |  |  | 0 % |  |
| 8 | `IdUsuario` | int | sí |  |  | 100 % | → [[PV-TAB-S_Usuario\|S_Usuario]] (inferida) |
| 9 | `FechaReg` | datetime | sí |  |  | 100 % |  |

## Índices y claves
- `PK_T_NotaCtoProveedor` (clustered, PK): IdNotaCreditoProveedor

## Perfil de fechas
| Columna | Mínimo | Máximo | No nulos | Antes de 2004 | Después de la fecha de corte |
|---|---|---|---|---|---|
| `Fecha` | 2011-04-08 00:00 | 2011-05-09 00:00 | 2 | 0 | 0 |
| `FechaCanc` |  |  | 0 | 0 | 0 |
| `FechaReg` | 2011-04-08 18:31 | 2011-05-09 19:50 | 2 | 0 | 0 |

## Códigos observados
- `TipoEstado`: `N`=2

## Evidencia
- `04_datos/_extraccion/columnas.md`, `indices.md`, `claves_foraneas.md`, `completitud.md`, `perfil_fechas.md`, `perfil_codigos.md`, `filas.md`
- Relaciones «inferidas»: la columna coincide con la clave primaria de otra tabla y no hay FK declarada.
