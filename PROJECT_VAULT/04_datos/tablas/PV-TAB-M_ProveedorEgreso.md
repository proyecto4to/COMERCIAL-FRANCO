---
id: "PV-TAB-M_ProveedorEgreso"
titulo: "Tabla M_ProveedorEgreso"
tipo: "tabla"
nivel: 3
modulos: ["caja"]
estado_conocimiento: "MIXTA"
estado_esquema: "VERIFICADA"
estado_proposito: "INFERIDA"
confianza: "alta"
resumen: "Beneficiarios de otros egresos (servicios, personas). 27 filas."
fuentes: ["04_datos/_extraccion/columnas.md", "04_datos/_extraccion/filas.md"]
tags: ["puntov/datos/tabla", "modulo/caja"]
generado_por: "herramientas/generar_notas.md"
actualizado: "2026-11-29"
---

# Tabla `M_ProveedorEgreso`

> Beneficiarios de otros egresos (servicios, personas).
> Estado: **VERIFICADA** (esquema y conteos) · propósito: **INFERIDA**

| Dato | Valor |
|---|---|
| Filas | 27 |
| Creada / última modificación del esquema | 2018-10-26 / 2018-10-26 |
| Módulos | [[caja-y-arqueo\|Caja: arqueo, ingresos y egresos]] |
| Referencias en el exe | 8 cadenas |
| Vistas que la usan | [[PV-VIS-V_OtroEgreso\|V_OtroEgreso]] |

## Columnas

| # | Columna | Tipo | Nulo | Identidad | Valor por defecto | Completitud | Relación |
|---|---|---|---|---|---|---|---|
| 1 | `IdProveedorEgreso` 🔑 | int | no | sí |  | 100 % |  |
| 2 | `Descripcion` | nvarchar(300) | no |  |  | 100 % |  |
| 3 | `RUC` | nvarchar(40) | no |  |  | 100 % |  |
| 4 | `Direccion` | nvarchar(200) | sí |  |  | 100 % |  |
| 5 | `Telefono` | nvarchar(100) | sí |  |  | 0 % |  |
| 6 | `Fax` | nvarchar(100) | sí |  |  | 0 % |  |
| 7 | `FechaIncorporacion` | nchar(40) | sí |  |  | 0 % |  |
| 8 | `NombreContacto` | nvarchar(100) | sí |  |  | 0 % |  |
| 9 | `CodigoInterno` | nvarchar(40) | sí |  |  | 0 % |  |
| 10 | `IdCiudad` | nchar(8) | sí |  | ((0)) | 100 % | → [[PV-TAB-M_Ciudad\|M_Ciudad]] (inferida) |
| 11 | `CorreoElectronico` | nvarchar(200) | sí |  |  | 0 % |  |
| 12 | `WEB` | nvarchar(200) | sí |  |  | 0 % |  |
| 13 | `IdUsuario` | int | sí |  |  | 100 % | → [[PV-TAB-S_Usuario\|S_Usuario]] (inferida) |
| 14 | `FechaReg` | datetime | sí |  |  | 100 % |  |

## Índices y claves
- `PK_M_ProveedorEgreso` (clustered, PK): IdProveedorEgreso

## Perfil de fechas
| Columna | Mínimo | Máximo | No nulos | Antes de 2004 | Después de la fecha de corte |
|---|---|---|---|---|---|
| `FechaReg` | 2018-10-26 23:46 | 2020-06-08 18:14 | 27 | 0 | 0 |

## Códigos observados
Sin columnas de código corto.

## Evidencia
- `04_datos/_extraccion/columnas.md`, `indices.md`, `claves_foraneas.md`, `completitud.md`, `perfil_fechas.md`, `perfil_codigos.md`, `filas.md`
- Relaciones «inferidas»: la columna coincide con la clave primaria de otra tabla y no hay FK declarada.
