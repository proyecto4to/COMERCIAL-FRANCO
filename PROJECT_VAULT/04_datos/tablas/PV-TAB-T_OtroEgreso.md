---
id: "PV-TAB-T_OtroEgreso"
titulo: "Tabla T_OtroEgreso"
tipo: "tabla"
nivel: 3
modulos: ["caja"]
estado_conocimiento: "MIXTA"
estado_esquema: "VERIFICADA"
estado_proposito: "INFERIDA"
confianza: "alta"
resumen: "Egreso de caja que no es compra (sueldos, servicios, retiros, cargas de saldo), con IVA discriminado. 858 filas; fechas 2018-10-26 → 2022-06-10."
fuentes: ["04_datos/_extraccion/columnas.md", "04_datos/_extraccion/filas.md"]
tags: ["puntov/datos/tabla", "modulo/caja"]
generado_por: "herramientas/generar_notas.md"
actualizado: "2026-11-29"
---

# Tabla `T_OtroEgreso`

> Egreso de caja que no es compra (sueldos, servicios, retiros, cargas de saldo), con IVA discriminado.
> Estado: **VERIFICADA** (esquema y conteos) · propósito: **INFERIDA**

| Dato | Valor |
|---|---|
| Filas | 858 |
| Creada / última modificación del esquema | 2019-07-21 / 2019-07-21 |
| Módulos | [[caja-y-arqueo\|Caja: arqueo, ingresos y egresos]] |
| Referencias en el exe | 8 cadenas · formulario homónimo: [[PV-OBJ-T_OtroEgreso\|T_OtroEgreso]] |
| Vistas que la usan | [[PV-VIS-V_EgresoOtroEgreso\|V_EgresoOtroEgreso]], [[PV-VIS-V_OtroEgreso\|V_OtroEgreso]] |

## Columnas

| # | Columna | Tipo | Nulo | Identidad | Valor por defecto | Completitud | Relación |
|---|---|---|---|---|---|---|---|
| 1 | `IdOtroEgreso` 🔑 | int | no | sí |  | 100 % |  |
| 2 | `NroComprobante` | float | sí |  | ((0)) | 100 % |  |
| 3 | `Fecha` | datetime | sí |  | (getdate()) | 100 % |  |
| 4 | `IdProveedorEgreso` | int | sí |  | ((0)) | 100 % | → [[PV-TAB-M_ProveedorEgreso\|M_ProveedorEgreso]] (inferida) |
| 5 | `IdTipoEgreso` | int | sí |  | ((0)) | 100 % | → [[PV-TAB-M_TipoEgreso\|M_TipoEgreso]] (inferida) |
| 6 | `TotalE` | float | sí |  | ((0)) | 100 % |  |
| 7 | `Total5` | float | sí |  | ((0)) | 100 % |  |
| 8 | `Total10` | float | sí |  | ((0)) | 100 % |  |
| 9 | `Obs` | nvarchar(510) | sí |  |  | 100 % |  |
| 10 | `TipoEstado` | nvarchar(2) | sí |  | (N'A') | 100 % |  |
| 11 | `IdArqueo` | int | sí |  |  | 69 % | → [[PV-TAB-T_Arqueo\|T_Arqueo]] (inferida) |
| 12 | `IdUsuario` | int | sí |  | ((0)) | 100 % | → [[PV-TAB-S_Usuario\|S_Usuario]] (inferida) |
| 13 | `FechaReg` | datetime | sí |  | (getdate()) | 100 % |  |

## Índices y claves
- `PK_Z_OTROEGRESO$` (clustered, PK): IdOtroEgreso

## Perfil de fechas
| Columna | Mínimo | Máximo | No nulos | Antes de 2004 | Después de la fecha de corte |
|---|---|---|---|---|---|
| `Fecha` | 2018-10-26 00:00 | 2022-06-10 00:00 | 858 | 0 | 0 |
| `FechaReg` | 2018-10-26 23:47 | 2022-06-10 12:59 | 858 | 0 | 0 |

## Códigos observados
- `TipoEstado`: `S`=858

## Evidencia
- `04_datos/_extraccion/columnas.md`, `indices.md`, `claves_foraneas.md`, `completitud.md`, `perfil_fechas.md`, `perfil_codigos.md`, `filas.md`
- Relaciones «inferidas»: la columna coincide con la clave primaria de otra tabla y no hay FK declarada.
