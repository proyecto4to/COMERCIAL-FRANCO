---
id: "PV-TAB-T_PagoClienteCheque"
titulo: "Tabla T_PagoClienteCheque"
tipo: "tabla"
nivel: 3
modulos: ["cobranzas"]
estado_conocimiento: "MIXTA"
estado_esquema: "VERIFICADA"
estado_proposito: "INFERIDA"
confianza: "alta"
resumen: "Cheques recibidos como medio de pago de un recibo. 0 filas."
fuentes: ["04_datos/_extraccion/columnas.md", "04_datos/_extraccion/filas.md"]
tags: ["puntov/datos/tabla", "modulo/cobranzas"]
generado_por: "herramientas/generar_notas.md"
actualizado: "2026-11-29"
---

# Tabla `T_PagoClienteCheque`

> Cheques recibidos como medio de pago de un recibo.
> Estado: **VERIFICADA** (esquema y conteos) · propósito: **INFERIDA**

| Dato | Valor |
|---|---|
| Filas | 0 |
| Creada / última modificación del esquema | 2006-09-19 / 2006-09-19 |
| Módulos | [[creditos-y-cobranzas\|Créditos, cuotas y cobranzas]] |
| Referencias en el exe | 12 cadenas |
| Vistas que la usan | [[PV-VIS-V_IngresoPagoClienteCheque\|V_IngresoPagoClienteCheque]], [[PV-VIS-V_PagoClienteCQ\|V_PagoClienteCQ]], [[PV-VIS-V_PagoClienteCheque\|V_PagoClienteCheque]] |

## Columnas

| # | Columna | Tipo | Nulo | Identidad | Valor por defecto | Completitud | Relación |
|---|---|---|---|---|---|---|---|
| 1 | `IdPagoClienteCheque` 🔑 | int | no | sí |  | — |  |
| 2 | `IdPagoCliente` | int | no |  |  | — | → [[PV-TAB-T_PagoCliente\|T_PagoCliente]] (inferida) |
| 3 | `IdBanco` | int | no |  |  | — | → [[PV-TAB-M_Banco\|M_Banco]] (declarada) |
| 4 | `NroCuenta` | varchar(30) | no |  |  | — |  |
| 5 | `NroCheque` | varchar(30) | no |  |  | — |  |
| 6 | `FechaVenc` | datetime | sí |  |  | — |  |
| 7 | `Librador` | nvarchar(60) | sí |  |  | — |  |
| 8 | `MontoCheque` | float | no |  |  | — |  |
| 9 | `TipoEstado` | varchar(1) | sí |  |  | — |  |
| 10 | `IdUsuario` | int | sí |  |  | — | → [[PV-TAB-S_Usuario\|S_Usuario]] (inferida) |
| 11 | `FechaReg` | datetime | sí |  |  | — |  |

## Índices y claves
- `PK_T_PagoClienteCheque` (clustered, PK): IdPagoClienteCheque

## Perfil de fechas
| Columna | Mínimo | Máximo | No nulos | Antes de 2004 | Después de la fecha de corte |
|---|---|---|---|---|---|
| `FechaVenc` |  |  | 0 |  |  |
| `FechaReg` |  |  | 0 |  |  |

## Códigos observados
Sin columnas de código corto.

## Evidencia
- `04_datos/_extraccion/columnas.md`, `indices.md`, `claves_foraneas.md`, `completitud.md`, `perfil_fechas.md`, `perfil_codigos.md`, `filas.md`
- Relaciones «inferidas»: la columna coincide con la clave primaria de otra tabla y no hay FK declarada.
