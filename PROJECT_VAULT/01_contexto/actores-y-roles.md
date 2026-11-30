---
id: "PV-CTX-ACTORES"
titulo: "Actores y roles"
tipo: "contexto"
nivel: 2
estado_conocimiento: "MIXTA"
confianza: "media"
resumen: "Quién usa, mantiene, regula y analiza el sistema: dueño, cajeras, soporte del proveedor, DNIT y el usuario analista; sin datos personales."
fuentes: ["herramientas/verificaciones.md", "04_datos/_extraccion/usuarios_agregado.md", "04_datos/_extraccion/principales.md"]
tags: ["puntov/contexto", "actores"]
actualizado: "2026-11-29"
---

# Actores y roles

Solo se registran **nombres de usuario del sistema** (logins) y roles. No hay nombres completos, documentos ni teléfonos. Por privacidad, **no se atribuyen a personas** volúmenes de trabajo, borrados ni características de claves: solo se publican agregados. Quien tenga acceso autorizado a la base puede verlos con VQ-20.

| Actor | Rol | Evidencia · estado |
|---|---|---|
| `JUSTINO` | **Dueño** del comercio y usuario administrador. | VERIFICADA (usuario); dueño: INFERIDA alta (README del repo y vendedor con el apellido del comercio) |
| `MIRNA` | Cajera y vendedora; turno mañana en 2026. | VERIFICADA (usuario); turno: DECLARADA (planilla 2026) |
| `GISELL` | Cajera y vendedora; turno tarde y domingos en 2026. | VERIFICADA (usuario); turno: DECLARADA |
| `SOLE` | Usuaria anterior, sin facturas a su nombre en la base. | VERIFICADA |
| `Servicio Tecnico` | Usuario del **proveedor** (`IdUsuario=0`, creado el 10/02/2009). | VERIFICADA |
| TURING INFORMATICA / «EGsys» | **Proveedor** de PuntoV: desarrollo, instalación, migraciones («SOPORTE TECNICO REQUERIDO… LLAMAR AL…») y activación por número de serie. | VERIFICADA (textos); misma empresa: INFERIDA alta |
| DNIT | Autoridad tributaria. Fija el RUC, el timbrado, la RG 90 y el SIFEN. | VERIFICADA (referencias en el exe) |
| Clientes (1.081) y proveedores (70) | Contrapartes comerciales. Los datos personales están en la base y **no se copian** aquí. | VERIFICADA |
| Usuario de esta sesión | Analista y desarrollador: analiza el sistema, armó el prototipo de caja y evalúa precio y licencia de un sistema propio. | VERIFICADA (sesión) |

## Equipos que usaron la base (principales de la base de datos)
| Principal | Creado | Lectura |
|---|---|---|
| `E***\Invitado` | 2006-09-20 | Equipo donde se creó la base modelo (INFERIDA: desarrollo del proveedor). Nombre enmascarado porque parece de persona |
| `Invitado` | 2006-10-02 | — |
| `CIATER\Invitado` | 2009-02-10 | Instalación previa en otro cliente (INFERIDA: un centro de inseminación, por `M_Raza` y el menú «Central de I.A.») |
| `FRANCOCOMERCIO\Administrador` | 2015-10-29 | PC del comercio (2015) |
| `administrador` | 2015-12-02 | — |
| `FRANCO\Administrador` | 2019-12-16 | PC del comercio (2019). En 2026, `aBase.ini` apunta a `FRANCO01` |

## Permisos efectivos
- Los 5 usuarios son de tipo `A` (`S_Usuario.Tipo`). La lectura más probable es «administrador» (INFERIDA). Solo hay 2 permisos explícitos, ambos del mismo usuario (una cajera): factura (formulario 81) y agenda (formulario 66). Ver [[usuarios-permisos-auditoria]].
