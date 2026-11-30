---
id: "PV-TAB-S_Usuario"
titulo: "Tabla S_Usuario"
tipo: "tabla"
nivel: 3
modulos: ["seguridad"]
estado_conocimiento: "MIXTA"
estado_esquema: "VERIFICADA"
estado_proposito: "INFERIDA"
confianza: "alta"
resumen: "Usuarios del sistema con su clave de seguridad (guardada en texto plano). 5 filas."
fuentes: ["04_datos/_extraccion/columnas.md", "04_datos/_extraccion/filas.md"]
tags: ["puntov/datos/tabla", "modulo/seguridad"]
generado_por: "herramientas/generar_notas.md"
actualizado: "2026-11-29"
---

# Tabla `S_Usuario`

> Usuarios del sistema con su clave de seguridad (guardada en texto plano).
> Estado: **VERIFICADA** (esquema y conteos) · propósito: **INFERIDA**

| Dato | Valor |
|---|---|
| Filas | 5 |
| Creada / última modificación del esquema | 2006-07-21 / 2006-07-21 |
| Módulos | [[usuarios-permisos-auditoria\|Usuarios, permisos y auditoría]] |
| Referencias en el exe | 43 cadenas |
| Vistas que la usan | [[PV-VIS-V_Arqueo\|V_Arqueo]], [[PV-VIS-V_FiltroEspecialFacturaCliente\|V_FiltroEspecialFacturaCliente]], [[PV-VIS-V_FiltroEspecialFacturaProveedor\|V_FiltroEspecialFacturaProveedor]] |

## Columnas

| # | Columna | Tipo | Nulo | Identidad | Valor por defecto | Completitud | Relación |
|---|---|---|---|---|---|---|---|
| 1 | `IdUsuario` 🔑 | int | no | sí |  | 100 % |  |
| 2 | `Descripcion` | nvarchar(80) | sí |  |  | 100 % |  |
| 3 | `Tipo` | nvarchar(2) | sí |  |  | 100 % |  |
| 4 | `ClaveSeguridad` | nvarchar(20) | sí |  |  | 100 % |  |
| 5 | `IdAdm` | int | sí |  |  | 60 % |  |
| 6 | `FechaReg` | datetime | sí |  |  | 80 % |  |

## Índices y claves
- `PK_S_Usuarios` (clustered, PK): IdUsuario

## Perfil de fechas
| Columna | Mínimo | Máximo | No nulos | Antes de 2004 | Después de la fecha de corte |
|---|---|---|---|---|---|
| `FechaReg` | 2009-02-10 13:53 | 2011-02-24 16:44 | 4 | 0 | 0 |

## Códigos observados
- `Tipo`: `A`=5

## Evidencia
- `04_datos/_extraccion/columnas.md`, `indices.md`, `claves_foraneas.md`, `completitud.md`, `perfil_fechas.md`, `perfil_codigos.md`, `filas.md`
- Relaciones «inferidas»: la columna coincide con la clave primaria de otra tabla y no hay FK declarada.
