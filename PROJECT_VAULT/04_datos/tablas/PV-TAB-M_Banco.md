---
id: "PV-TAB-M_Banco"
titulo: "Tabla M_Banco"
tipo: "tabla"
nivel: 3
modulos: ["caja"]
estado_conocimiento: "MIXTA"
estado_esquema: "VERIFICADA"
estado_proposito: "INFERIDA"
confianza: "alta"
resumen: "Bancos para cheques. 23 filas."
fuentes: ["04_datos/_extraccion/columnas.md", "04_datos/_extraccion/filas.md"]
tags: ["puntov/datos/tabla", "modulo/caja"]
generado_por: "herramientas/generar_notas.md"
actualizado: "2026-11-29"
---

# Tabla `M_Banco`

> Bancos para cheques.
> Estado: **VERIFICADA** (esquema y conteos) · propósito: **INFERIDA**

| Dato | Valor |
|---|---|
| Filas | 23 |
| Creada / última modificación del esquema | 2006-11-06 / 2006-11-06 |
| Módulos | [[caja-y-arqueo\|Caja: arqueo, ingresos y egresos]] |
| Referencias en el exe | 8 cadenas |
| Vistas que la usan | [[PV-VIS-V_PagoClienteCQ\|V_PagoClienteCQ]], [[PV-VIS-V_PagoClienteCheque\|V_PagoClienteCheque]] |

## Columnas

| # | Columna | Tipo | Nulo | Identidad | Valor por defecto | Completitud | Relación |
|---|---|---|---|---|---|---|---|
| 1 | `IdBanco` 🔑 | int | no | sí |  | 100 % |  |
| 2 | `Descripcion` | varchar(50) | sí |  |  | 100 % |  |
| 3 | `RUC` | varchar(20) | sí |  |  | 0 % |  |
| 4 | `Direccion` | varchar(50) | sí |  |  | 57 % |  |
| 5 | `Telefonos` | varchar(50) | sí |  |  | 100 % |  |
| 6 | `IdUsuario` | int | sí |  |  | 100 % | → [[PV-TAB-S_Usuario\|S_Usuario]] (inferida) |
| 7 | `FechaReg` | datetime | sí |  |  | 100 % |  |

## Índices y claves
- `PK_M_Banco` (clustered, PK): IdBanco

## Perfil de fechas
| Columna | Mínimo | Máximo | No nulos | Antes de 2004 | Después de la fecha de corte |
|---|---|---|---|---|---|
| `FechaReg` | 2011-02-24 10:18 | 2018-11-19 19:58 | 23 | 0 | 0 |

## Códigos observados
Sin columnas de código corto.

## Evidencia
- `04_datos/_extraccion/columnas.md`, `indices.md`, `claves_foraneas.md`, `completitud.md`, `perfil_fechas.md`, `perfil_codigos.md`, `filas.md`
- Relaciones «inferidas»: la columna coincide con la clave primaria de otra tabla y no hay FK declarada.
