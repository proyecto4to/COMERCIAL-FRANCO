---
id: "PV-TAB-T_PagoCliente"
titulo: "Tabla T_PagoCliente"
tipo: "tabla"
nivel: 3
modulos: ["cobranzas"]
estado_conocimiento: "MIXTA"
estado_esquema: "VERIFICADA"
estado_proposito: "INFERIDA"
confianza: "alta"
resumen: "Recibo de cobro a un cliente (efectivo, crédito a favor, montos a acreditar o debitar). 8.347 filas; fechas 2002-01-01 → 2022-06-11 (4 fuera de rango: fechas inválidas)."
fuentes: ["04_datos/_extraccion/columnas.md", "04_datos/_extraccion/filas.md"]
tags: ["puntov/datos/tabla", "modulo/cobranzas"]
generado_por: "herramientas/generar_notas.md"
actualizado: "2026-11-29"
---

# Tabla `T_PagoCliente`

> Recibo de cobro a un cliente (efectivo, crédito a favor, montos a acreditar o debitar).
> Estado: **VERIFICADA** (esquema y conteos) · propósito: **INFERIDA**

| Dato | Valor |
|---|---|
| Filas | 8.347 |
| Creada / última modificación del esquema | 2020-07-21 / 2020-07-21 |
| Módulos | [[creditos-y-cobranzas\|Créditos, cuotas y cobranzas]] |
| Referencias en el exe | 41 cadenas · formulario homónimo: [[PV-OBJ-T_PagoCliente\|T_PagoCliente]] |
| Vistas que la usan | [[PV-VIS-V_FacturaClienteCuota\|V_FacturaClienteCuota]], [[PV-VIS-V_FiltroEspecialPagoCliente\|V_FiltroEspecialPagoCliente]], [[PV-VIS-V_IngresoPagoClienteCheque\|V_IngresoPagoClienteCheque]], [[PV-VIS-V_IngresoPagoClienteEfectivo\|V_IngresoPagoClienteEfectivo]], [[PV-VIS-V_IngresoPagoClienteNotaCredito\|V_IngresoPagoClienteNotaCredito]], [[PV-VIS-V_PagoClienteCQ\|V_PagoClienteCQ]], [[PV-VIS-V_PagoClienteCheque\|V_PagoClienteCheque]], [[PV-VIS-V_PagoClienteEF\|V_PagoClienteEF]] |

## Columnas

| # | Columna | Tipo | Nulo | Identidad | Valor por defecto | Completitud | Relación |
|---|---|---|---|---|---|---|---|
| 1 | `IdPagoCliente` 🔑 | int | no | sí |  | 100 % |  |
| 2 | `NroRecibo` | int | no |  |  | 100 % |  |
| 3 | `IdCliente` | int | no |  | ((0)) | 100 % | → [[PV-TAB-M_Cliente\|M_Cliente]] (inferida) |
| 4 | `Fecha` | datetime | no |  |  | 100 % |  |
| 5 | `MontoEfectivo` | float | sí |  |  | 81 % |  |
| 6 | `MontoCredito` | float | sí |  |  | 1 % |  |
| 7 | `MontoAcreditar` | float | sí |  |  | 100 % |  |
| 8 | `MontoAdebitar` | float | sí |  |  | 0 % |  |
| 9 | `TipoEstado` | nchar(2) | sí |  | (N'N') | 100 % |  |
| 10 | `TipoImpresion` | nchar(2) | sí |  | (N'N') | 100 % |  |
| 11 | `Descripcion` | nvarchar(200) | sí |  | (N'N') | 100 % |  |
| 12 | `IdUsuario` | int | sí |  |  | 100 % | → [[PV-TAB-S_Usuario\|S_Usuario]] (inferida) |
| 13 | `FechaReg` | datetime | sí |  |  | 100 % |  |

## Índices y claves
- `PK_T_PagoCliente` (clustered, PK): IdPagoCliente

## Perfil de fechas
| Columna | Mínimo | Máximo | No nulos | Antes de 2004 | Después de la fecha de corte |
|---|---|---|---|---|---|
| `Fecha` | 2002-01-01 00:00 | 2022-06-11 00:00 | 8.347 | 4 | 0 |
| `FechaReg` | 2002-01-01 00:13 | 2022-06-11 17:35 | 8.347 | 5 | 0 |

## Códigos observados
- `TipoEstado`: `S`=4.847, `N`=3.489, `A`=11
- `TipoImpresion`: `N`=5.818, `S`=2.529

## Evidencia
- `04_datos/_extraccion/columnas.md`, `indices.md`, `claves_foraneas.md`, `completitud.md`, `perfil_fechas.md`, `perfil_codigos.md`, `filas.md`
- Relaciones «inferidas»: la columna coincide con la clave primaria de otra tabla y no hay FK declarada.
