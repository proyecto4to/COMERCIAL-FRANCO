---
id: "PV-TAB-S_Parametro"
titulo: "Tabla S_Parametro"
tipo: "tabla"
nivel: 3
modulos: ["administracion"]
estado_conocimiento: "MIXTA"
estado_esquema: "VERIFICADA"
estado_proposito: "INFERIDA"
confianza: "alta"
resumen: "Parámetros generales: empresa, proveedor del software, IVA, ítems por factura, opciones de facturación. 1 filas."
fuentes: ["04_datos/_extraccion/columnas.md", "04_datos/_extraccion/filas.md"]
tags: ["puntov/datos/tabla", "modulo/administracion"]
generado_por: "herramientas/generar_notas.md"
actualizado: "2026-11-29"
---

# Tabla `S_Parametro`

> Parámetros generales: empresa, proveedor del software, IVA, ítems por factura, opciones de facturación.
> Estado: **VERIFICADA** (esquema y conteos) · propósito: **INFERIDA**

| Dato | Valor |
|---|---|
| Filas | 1 |
| Creada / última modificación del esquema | 2009-02-10 / 2009-02-10 |
| Módulos | [[administracion-y-utilidades\|Administración, utilidades y soporte técnico]] |
| Referencias en el exe | 9 cadenas |
| Vistas que la usan | — |

## Columnas

| # | Columna | Tipo | Nulo | Identidad | Valor por defecto | Completitud | Relación |
|---|---|---|---|---|---|---|---|
| 1 | `Compania` | nvarchar(100) | sí |  |  | 100 % |  |
| 2 | `RUC` | nvarchar(30) | sí |  |  | 100 % |  |
| 3 | `Telefono` | nvarchar(40) | sí |  |  | 100 % |  |
| 4 | `Direccion` | nvarchar(100) | sí |  |  | 100 % |  |
| 5 | `EmpresaSoftware` | nvarchar(60) | sí |  |  | 100 % |  |
| 6 | `TelefonoEmpSoft` | nvarchar(40) | sí |  |  | 100 % |  |
| 7 | `UltimaVerifAct` | datetime | sí |  |  | 0 % |  |
| 8 | `UltimaVerifDB` | datetime | sí |  |  | 0 % |  |
| 9 | `EstaFechaHora` | nvarchar(2) | sí |  |  | 0 % |  |
| 10 | `Moneda` | nvarchar(20) | sí |  |  | 0 % |  |
| 11 | `IVA` | int | sí |  |  | 100 % |  |
| 12 | `CantidadItemFact` | int | sí |  |  | 100 % |  |
| 13 | `MontoCompra` | int | sí |  |  | 0 % |  |
| 14 | `UtilizaMultiMoneda` | char(1) | sí |  |  | 0 % |  |
| 15 | `UtilizaRepartidor` | char(1) | sí |  |  | 0 % |  |
| 16 | `IdTimbrado` | int | sí |  | (1) | 100 % | → [[PV-TAB-M_Timbrado\|M_Timbrado]] (inferida) |
| 17 | `FactDecimal` | int | sí |  | (0) | 100 % |  |
| 18 | `FactRapida` | char(1) | sí |  | ('N') | 100 % |  |
| 19 | `FactCantImpr` | int | sí |  | (1) | 100 % |  |
| 20 | `FactBarrPrVe` | char(1) | sí |  | ('N') | 100 % |  |
| 21 | `CantDecimal` | int | sí |  | (0) | 100 % |  |
| 22 | `IdUsuario` | int | sí |  |  | 100 % | → [[PV-TAB-S_Usuario\|S_Usuario]] (inferida) |
| 23 | `FechaReg` | datetime | sí |  |  | 100 % |  |

## Índices y claves
- Sin índices.

## Perfil de fechas
| Columna | Mínimo | Máximo | No nulos | Antes de 2004 | Después de la fecha de corte |
|---|---|---|---|---|---|
| `UltimaVerifAct` |  |  | 0 | 0 | 0 |
| `UltimaVerifDB` |  |  | 0 | 0 | 0 |
| `FechaReg` | 2011-02-24 17:21 | 2011-02-24 17:21 | 1 | 0 | 0 |

## Códigos observados
- `EstaFechaHora`: `<NULL>`=1
- `UtilizaMultiMoneda`: `<NULL>`=1
- `UtilizaRepartidor`: `<NULL>`=1
- `FactRapida`: `N`=1
- `FactBarrPrVe`: `N`=1

## Evidencia
- `04_datos/_extraccion/columnas.md`, `indices.md`, `claves_foraneas.md`, `completitud.md`, `perfil_fechas.md`, `perfil_codigos.md`, `filas.md`
- Relaciones «inferidas»: la columna coincide con la clave primaria de otra tabla y no hay FK declarada.
