---
id: "PV-TAB-T_NotaCreditoCliente"
titulo: "Tabla T_NotaCreditoCliente"
tipo: "tabla"
nivel: 3
modulos: ["documentos"]
estado_conocimiento: "MIXTA"
estado_esquema: "VERIFICADA"
estado_proposito: "INFERIDA"
confianza: "alta"
resumen: "Nota de crédito emitida a un cliente (devolución o descuento). 3 filas; fechas 2011-04-08 → 2014-08-10."
fuentes: ["04_datos/_extraccion/columnas.md", "04_datos/_extraccion/filas.md"]
tags: ["puntov/datos/tabla", "modulo/documentos"]
generado_por: "herramientas/generar_notas.md"
actualizado: "2026-11-29"
---

# Tabla `T_NotaCreditoCliente`

> Nota de crédito emitida a un cliente (devolución o descuento).
> Estado: **VERIFICADA** (esquema y conteos) · propósito: **INFERIDA**

| Dato | Valor |
|---|---|
| Filas | 3 |
| Creada / última modificación del esquema | 2006-10-07 / 2017-05-16 |
| Módulos | [[presupuestos-remisiones-notas-credito\|Presupuestos, remisiones y notas de crédito]] |
| Referencias en el exe | 111 cadenas · formulario homónimo: [[PV-OBJ-T_NotaCreditoCliente\|T_NotaCreditoCliente]] |
| Vistas que la usan | [[PV-VIS-V_NotaCreditoCliente\|V_NotaCreditoCliente]], [[PV-VIS-V_NotaCreditoClienteIVA105\|V_NotaCreditoClienteIVA105]], [[PV-VIS-V_NotaCreditoClienteProducto\|V_NotaCreditoClienteProducto]] |

## Columnas

| # | Columna | Tipo | Nulo | Identidad | Valor por defecto | Completitud | Relación |
|---|---|---|---|---|---|---|---|
| 1 | `IdNotaCreditoCliente` 🔑 | int | no | sí |  | 100 % |  |
| 2 | `NroNotaCreditoCliente` | int | no |  |  | 100 % |  |
| 3 | `Fecha` | datetime | no |  |  | 100 % |  |
| 4 | `IdCliente` | int | sí |  |  | 67 % | → [[PV-TAB-M_Cliente\|M_Cliente]] (declarada) |
| 5 | `IdFacturaCliente` | int | sí |  |  | 67 % | → [[PV-TAB-T_FacturaCliente\|T_FacturaCliente]] (inferida) |
| 6 | `TipoEstado` | nvarchar(2) | sí |  |  | 100 % |  |
| 7 | `FechaCanc` | datetime | sí |  |  | 0 % |  |
| 8 | `IdUsuario` | int | sí |  |  | 100 % | → [[PV-TAB-S_Usuario\|S_Usuario]] (inferida) |
| 9 | `FechaReg` | datetime | sí |  |  | 100 % |  |

## Índices y claves
- `PK_T_NotaCtoCliente` (clustered, PK): IdNotaCreditoCliente

## Perfil de fechas
| Columna | Mínimo | Máximo | No nulos | Antes de 2004 | Después de la fecha de corte |
|---|---|---|---|---|---|
| `Fecha` | 2011-04-08 00:00 | 2014-08-10 00:00 | 3 | 0 | 0 |
| `FechaCanc` |  |  | 0 | 0 | 0 |
| `FechaReg` | 2011-04-08 18:37 | 2014-08-10 09:44 | 3 | 0 | 0 |

## Códigos observados
- `TipoEstado`: `N`=2, `A`=1

## Evidencia
- `04_datos/_extraccion/columnas.md`, `indices.md`, `claves_foraneas.md`, `completitud.md`, `perfil_fechas.md`, `perfil_codigos.md`, `filas.md`
- Relaciones «inferidas»: la columna coincide con la clave primaria de otra tabla y no hay FK declarada.
