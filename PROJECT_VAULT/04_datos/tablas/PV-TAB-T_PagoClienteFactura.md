---
id: "PV-TAB-T_PagoClienteFactura"
titulo: "Tabla T_PagoClienteFactura"
tipo: "tabla"
nivel: 3
modulos: ["cobranzas"]
estado_conocimiento: "MIXTA"
estado_esquema: "VERIFICADA"
estado_proposito: "INFERIDA"
confianza: "alta"
resumen: "Imputación de un recibo de cobro a facturas: importe aplicado a cada factura. 8.740 filas."
fuentes: ["04_datos/_extraccion/columnas.md", "04_datos/_extraccion/filas.md"]
tags: ["puntov/datos/tabla", "modulo/cobranzas"]
generado_por: "herramientas/generar_notas.md"
actualizado: "2026-11-29"
---

# Tabla `T_PagoClienteFactura`

> Imputación de un recibo de cobro a facturas: importe aplicado a cada factura.
> Estado: **VERIFICADA** (esquema y conteos) · propósito: **INFERIDA**

| Dato | Valor |
|---|---|
| Filas | 8.740 |
| Creada / última modificación del esquema | 2015-08-22 / 2019-07-21 |
| Módulos | [[creditos-y-cobranzas\|Créditos, cuotas y cobranzas]] |
| Referencias en el exe | 37 cadenas |
| Vistas que la usan | [[PV-VIS-V_FacturaClienteCuota\|V_FacturaClienteCuota]], [[PV-VIS-V_FacturaClienteSaldo\|V_FacturaClienteSaldo]], [[PV-VIS-V_FiltroEspecialPagoCliente\|V_FiltroEspecialPagoCliente]], [[PV-VIS-V_PagoClienteFactura\|V_PagoClienteFactura]], [[PV-VIS-V_PagoClienteFacturaA\|V_PagoClienteFacturaA]] |

## Columnas

| # | Columna | Tipo | Nulo | Identidad | Valor por defecto | Completitud | Relación |
|---|---|---|---|---|---|---|---|
| 1 | `IdPagoClienteFactura` 🔑 | int | no | sí |  | 100 % |  |
| 2 | `IdPagoCliente` | int | no |  |  | 100 % | → [[PV-TAB-T_PagoCliente\|T_PagoCliente]] (inferida) |
| 3 | `IdFacturaCliente` | int | no |  |  | 100 % | → [[PV-TAB-T_FacturaCliente\|T_FacturaCliente]] (declarada) |
| 4 | `Importe` | float | no |  | ((0)) | 100 % |  |
| 5 | `IdFacturaClienteCuota` | int | no |  | ((0)) | 100 % | → [[PV-TAB-T_FacturaClienteCuota\|T_FacturaClienteCuota]] (inferida) |
| 6 | `InteresMoratorio` | float | no |  | ((0)) | 100 % |  |
| 7 | `InteresPunitorio` | float | no |  | ((0)) | 100 % |  |
| 8 | `IdUsuario` | int | sí |  |  | 100 % | → [[PV-TAB-S_Usuario\|S_Usuario]] (inferida) |
| 9 | `FechaReg` | datetime | sí |  |  | 100 % |  |

## Índices y claves
- `PK_T_PagoClienteFactura` (clustered, PK): IdPagoClienteFactura

## Perfil de fechas
| Columna | Mínimo | Máximo | No nulos | Antes de 2004 | Después de la fecha de corte |
|---|---|---|---|---|---|
| `FechaReg` | 2002-01-01 00:13 | 2022-06-11 17:35 | 8.740 | 6 | 0 |

## Códigos observados
Sin columnas de código corto.

## Evidencia
- `04_datos/_extraccion/columnas.md`, `indices.md`, `claves_foraneas.md`, `completitud.md`, `perfil_fechas.md`, `perfil_codigos.md`, `filas.md`
- Relaciones «inferidas»: la columna coincide con la clave primaria de otra tabla y no hay FK declarada.
