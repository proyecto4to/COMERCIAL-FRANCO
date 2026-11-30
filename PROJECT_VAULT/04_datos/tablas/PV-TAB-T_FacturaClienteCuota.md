---
id: "PV-TAB-T_FacturaClienteCuota"
titulo: "Tabla T_FacturaClienteCuota"
tipo: "tabla"
nivel: 3
modulos: ["cobranzas"]
estado_conocimiento: "MIXTA"
estado_esquema: "VERIFICADA"
estado_proposito: "INFERIDA"
confianza: "alta"
resumen: "Plan de cuotas de una venta a crédito, con saldo y pagos parciales por cuota. 2.012 filas; fechas 2002-01-01 → 2023-04-16 (6 fuera de rango: fechas inválidas)."
fuentes: ["04_datos/_extraccion/columnas.md", "04_datos/_extraccion/filas.md"]
tags: ["puntov/datos/tabla", "modulo/cobranzas"]
generado_por: "herramientas/generar_notas.md"
actualizado: "2026-11-29"
---

# Tabla `T_FacturaClienteCuota`

> Plan de cuotas de una venta a crédito, con saldo y pagos parciales por cuota.
> Estado: **VERIFICADA** (esquema y conteos) · propósito: **INFERIDA**

| Dato | Valor |
|---|---|
| Filas | 2.012 |
| Creada / última modificación del esquema | 2015-08-16 / 2019-07-21 |
| Módulos | [[creditos-y-cobranzas\|Créditos, cuotas y cobranzas]] |
| Referencias en el exe | 40 cadenas · formulario homónimo: [[PV-OBJ-T_FacturaClienteCuota\|T_FacturaClienteCuota]] |
| Vistas que la usan | [[PV-VIS-V_Cuota\|V_Cuota]], [[PV-VIS-V_FacturaClienteCuota\|V_FacturaClienteCuota]], [[PV-VIS-V_FacturaClienteCuotaDiasAtraso\|V_FacturaClienteCuotaDiasAtraso]], [[PV-VIS-V_FacturaClienteCuotaIntereses\|V_FacturaClienteCuotaIntereses]], [[PV-VIS-V_PagoClienteFactura\|V_PagoClienteFactura]] |

## Columnas

| # | Columna | Tipo | Nulo | Identidad | Valor por defecto | Completitud | Relación |
|---|---|---|---|---|---|---|---|
| 1 | `IdFacturaClienteCuota` 🔑 | int | no | sí |  | 100 % |  |
| 2 | `IdFacturaCliente` | int | no |  |  | 100 % | → [[PV-TAB-T_FacturaCliente\|T_FacturaCliente]] (declarada) |
| 3 | `NroCuota` | int | no |  |  | 100 % |  |
| 4 | `Fecha` | datetime | no |  |  | 100 % |  |
| 5 | `MontoCuota` | float | no |  |  | 100 % |  |
| 6 | `SaldoCuota` | float | no |  | ((0)) | 100 % |  |
| 7 | `PagoParcial` | float | no |  | ((0)) | 100 % |  |
| 8 | `TipoEstado` | char(1) | no |  |  | 100 % |  |
| 9 | `IdUsuario` | int | sí |  |  | 100 % | → [[PV-TAB-S_Usuario\|S_Usuario]] (inferida) |
| 10 | `FechaReg` | datetime | sí |  |  | 100 % |  |

## Índices y claves
- `PK_2T_FacturaClienteCuota` (clustered, PK): IdFacturaClienteCuota

## Perfil de fechas
| Columna | Mínimo | Máximo | No nulos | Antes de 2004 | Después de la fecha de corte |
|---|---|---|---|---|---|
| `Fecha` | 2002-01-01 00:00 | 2023-04-16 00:00 | 2.012 | 6 | 0 |
| `FechaReg` | 2002-01-01 17:42 | 2022-06-05 12:31 | 2.012 | 6 | 0 |

## Códigos observados
- `TipoEstado`: `S`=1.477, `N`=535

## Evidencia
- `04_datos/_extraccion/columnas.md`, `indices.md`, `claves_foraneas.md`, `completitud.md`, `perfil_fechas.md`, `perfil_codigos.md`, `filas.md`
- Relaciones «inferidas»: la columna coincide con la clave primaria de otra tabla y no hay FK declarada.
