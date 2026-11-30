---
id: "PV-TAB-T_DevolucionCliente"
titulo: "Tabla T_DevolucionCliente"
tipo: "tabla"
nivel: 3
modulos: ["ventas"]
estado_conocimiento: "MIXTA"
estado_esquema: "VERIFICADA"
estado_proposito: "INFERIDA"
confianza: "alta"
resumen: "Devolución de mercadería de un cliente (sin uso en esta base). 0 filas; fechas  → ."
fuentes: ["04_datos/_extraccion/columnas.md", "04_datos/_extraccion/filas.md"]
tags: ["puntov/datos/tabla", "modulo/ventas"]
generado_por: "herramientas/generar_notas.md"
actualizado: "2026-11-29"
---

# Tabla `T_DevolucionCliente`

> Devolución de mercadería de un cliente (sin uso en esta base).
> Estado: **VERIFICADA** (esquema y conteos) · propósito: **INFERIDA**

| Dato | Valor |
|---|---|
| Filas | 0 |
| Creada / última modificación del esquema | 2006-09-05 / 2006-09-05 |
| Módulos | [[ventas-y-facturacion\|Ventas y facturación]] |
| Referencias en el exe | 8 cadenas · formulario homónimo: [[PV-OBJ-T_DevolucionCliente\|T_DevolucionCliente]] |
| Vistas que la usan | [[PV-VIS-V_DevolucionClienteDetalle\|V_DevolucionClienteDetalle]] |

## Columnas

| # | Columna | Tipo | Nulo | Identidad | Valor por defecto | Completitud | Relación |
|---|---|---|---|---|---|---|---|
| 1 | `IdDevolucionCliente` 🔑 | int | no | sí |  | — |  |
| 2 | `NroDevolucionCliente` | int | no |  |  | — |  |
| 3 | `Fecha` | datetime | no |  |  | — |  |
| 4 | `IdCliente` | int | sí |  | (0) | — | → [[PV-TAB-M_Cliente\|M_Cliente]] (inferida) |
| 5 | `IdVendedor` | int | sí |  | (0) | — | → [[PV-TAB-M_Vendedor\|M_Vendedor]] (inferida) |
| 6 | `Obs` | nvarchar(300) | sí |  |  | — |  |
| 7 | `IdUsuario` | int | sí |  |  | — | → [[PV-TAB-S_Usuario\|S_Usuario]] (inferida) |
| 8 | `FechaReg` | datetime | sí |  |  | — |  |

## Índices y claves
- `PK_T_DevolucionCliente` (clustered, PK): IdDevolucionCliente

## Perfil de fechas
| Columna | Mínimo | Máximo | No nulos | Antes de 2004 | Después de la fecha de corte |
|---|---|---|---|---|---|
| `Fecha` |  |  | 0 |  |  |
| `FechaReg` |  |  | 0 |  |  |

## Códigos observados
Sin columnas de código corto.

## Evidencia
- `04_datos/_extraccion/columnas.md`, `indices.md`, `claves_foraneas.md`, `completitud.md`, `perfil_fechas.md`, `perfil_codigos.md`, `filas.md`
- Relaciones «inferidas»: la columna coincide con la clave primaria de otra tabla y no hay FK declarada.
