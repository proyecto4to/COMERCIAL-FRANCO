---
id: "PV-TAB-T_Arqueo"
titulo: "Tabla T_Arqueo"
tipo: "tabla"
nivel: 3
modulos: ["caja"]
estado_conocimiento: "MIXTA"
estado_esquema: "VERIFICADA"
estado_proposito: "INFERIDA"
confianza: "alta"
resumen: "Turno de caja: apertura, cierre, cajero y monto de apertura. Agrupa facturas y egresos del turno. 1.635 filas; fechas 2019-10-25 → 2022-06-11."
fuentes: ["04_datos/_extraccion/columnas.md", "04_datos/_extraccion/filas.md"]
tags: ["puntov/datos/tabla", "modulo/caja"]
generado_por: "herramientas/generar_notas.md"
actualizado: "2026-11-29"
---

# Tabla `T_Arqueo`

> Turno de caja: apertura, cierre, cajero y monto de apertura. Agrupa facturas y egresos del turno.
> Estado: **VERIFICADA** (esquema y conteos) · propósito: **INFERIDA**

| Dato | Valor |
|---|---|
| Filas | 1.635 |
| Creada / última modificación del esquema | 2019-10-25 / 2019-10-25 |
| Módulos | [[caja-y-arqueo\|Caja: arqueo, ingresos y egresos]] |
| Referencias en el exe | 42 cadenas · formulario homónimo: [[PV-OBJ-T_Arqueo\|T_Arqueo]] |
| Vistas que la usan | [[PV-VIS-V_Arqueo\|V_Arqueo]] |

## Columnas

| # | Columna | Tipo | Nulo | Identidad | Valor por defecto | Completitud | Relación |
|---|---|---|---|---|---|---|---|
| 1 | `IdArqueo` 🔑 | int | no | sí |  | 100 % |  |
| 2 | `NroArqueo` | int | no |  | ((0)) | 100 % |  |
| 3 | `FechaHoraApertura` | datetime | no |  | (getdate()) | 100 % |  |
| 4 | `FechaHoraCierre` | datetime | no |  | (getdate()) | 100 % |  |
| 5 | `IdUsuarioArqueo` | int | no |  | ((-1)) | 100 % |  |
| 6 | `MontoApertura` | int | no |  | ((0)) | 100 % |  |
| 7 | `Obs` | nvarchar(300) | sí |  |  | 0 % |  |
| 8 | `TipoEstado` | char(1) | no |  | ('A') | 100 % |  |
| 9 | `IdUsuario` | int | sí |  |  | 0 % | → [[PV-TAB-S_Usuario\|S_Usuario]] (inferida) |
| 10 | `FechaReg` | datetime | sí |  |  | 0 % |  |

## Índices y claves
- `PK_T_Arqueo` (clustered, PK): IdArqueo

## Perfil de fechas
| Columna | Mínimo | Máximo | No nulos | Antes de 2004 | Después de la fecha de corte |
|---|---|---|---|---|---|
| `FechaHoraApertura` | 2019-10-25 10:42 | 2022-06-11 17:31 | 1.635 | 0 | 0 |
| `FechaHoraCierre` | 2019-10-25 22:13 | 2022-06-11 17:31 | 1.635 | 0 | 0 |
| `FechaReg` |  |  | 0 | 0 | 0 |

## Códigos observados
- `TipoEstado`: `C`=1.632, `A`=3

## Evidencia
- `04_datos/_extraccion/columnas.md`, `indices.md`, `claves_foraneas.md`, `completitud.md`, `perfil_fechas.md`, `perfil_codigos.md`, `filas.md`
- Relaciones «inferidas»: la columna coincide con la clave primaria de otra tabla y no hay FK declarada.
