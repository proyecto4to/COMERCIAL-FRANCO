---
id: "PV-TAB-T_PagoClienteNotaCredito"
titulo: "Tabla T_PagoClienteNotaCredito"
tipo: "tabla"
nivel: 3
modulos: ["cobranzas"]
estado_conocimiento: "MIXTA"
estado_esquema: "VERIFICADA"
estado_proposito: "INFERIDA"
confianza: "alta"
resumen: "Notas de crédito aplicadas como medio de pago de un recibo. 0 filas."
fuentes: ["04_datos/_extraccion/columnas.md", "04_datos/_extraccion/filas.md"]
tags: ["puntov/datos/tabla", "modulo/cobranzas"]
generado_por: "herramientas/generar_notas.md"
actualizado: "2026-11-29"
---

# Tabla `T_PagoClienteNotaCredito`

> Notas de crédito aplicadas como medio de pago de un recibo.
> Estado: **VERIFICADA** (esquema y conteos) · propósito: **INFERIDA**

| Dato | Valor |
|---|---|
| Filas | 0 |
| Creada / última modificación del esquema | 2006-09-19 / 2006-09-19 |
| Módulos | [[creditos-y-cobranzas\|Créditos, cuotas y cobranzas]] |
| Referencias en el exe | 5 cadenas |
| Vistas que la usan | [[PV-VIS-V_IngresoPagoClienteNotaCredito\|V_IngresoPagoClienteNotaCredito]], [[PV-VIS-V_PagoClienteNC\|V_PagoClienteNC]], [[PV-VIS-V_PagoClienteNotaCredito\|V_PagoClienteNotaCredito]] |

## Columnas

| # | Columna | Tipo | Nulo | Identidad | Valor por defecto | Completitud | Relación |
|---|---|---|---|---|---|---|---|
| 1 | `IdPagoClienteNotaCredito` 🔑 | int | no | sí |  | — |  |
| 2 | `IdPagoCliente` | int | no |  |  | — | → [[PV-TAB-T_PagoCliente\|T_PagoCliente]] (inferida) |
| 3 | `IdNotaCreditoCliente` | int | no |  |  | — | → [[PV-TAB-T_NotaCreditoCliente\|T_NotaCreditoCliente]] (inferida) |
| 4 | `IdUsuario` | int | sí |  |  | — | → [[PV-TAB-S_Usuario\|S_Usuario]] (inferida) |
| 5 | `FechaReg` | datetime | sí |  |  | — |  |

## Índices y claves
- `PK_T_PagoClienteNotaCredito` (clustered, PK): IdPagoClienteNotaCredito

## Perfil de fechas
| Columna | Mínimo | Máximo | No nulos | Antes de 2004 | Después de la fecha de corte |
|---|---|---|---|---|---|
| `FechaReg` |  |  | 0 |  |  |

## Códigos observados
Sin columnas de código corto.

## Evidencia
- `04_datos/_extraccion/columnas.md`, `indices.md`, `claves_foraneas.md`, `completitud.md`, `perfil_fechas.md`, `perfil_codigos.md`, `filas.md`
- Relaciones «inferidas»: la columna coincide con la clave primaria de otra tabla y no hay FK declarada.
