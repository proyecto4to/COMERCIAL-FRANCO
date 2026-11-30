---
id: "PV-OBJ-AcercaDe"
titulo: "Formulario AcercaDe"
tipo: "objeto-vb6"
nivel: 3
modulos: ["administracion"]
estado_conocimiento: "MIXTA"
estado_estructura: "VERIFICADA"
estado_proposito: "INFERIDA"
confianza: "alta"
resumen: "Formulario. Acerca de: versión e información del sistema. Título: «Form2»."
fuentes: ["05_ejecutable/_extraccion/exe_estructura.md"]
tags: ["puntov/exe/objeto", "modulo/administracion"]
generado_por: "herramientas/generar_notas.md"
actualizado: "2026-11-29"
---

# Formulario `AcercaDe`

| Dato | Valor |
|---|---|
| Propósito | Acerca de: versión e información del sistema (**INFERIDA** por nombre y textos) |
| Módulos | [[administracion-y-utilidades\|Administración, utilidades y soporte técnico]] |
| Bandera de tipo VB6 | `0x18083` |
| Controles | 10 |
| Procedimientos declarados | 11 (con nombre recuperado: 2) |
| Tabla homónima | — |

## Procedimientos con nombre
`StartSysInfo`, `GetKeyValue`

## Controles (agrupados por nombre base)
`Command`, `Desarrollador`, `cmdSysInfo`, `lblDisclaimer`, `lblDescription`, `picIcon`, `lblTitle`, `Form`, `cmdOK`, `lblVersion`

## Textos de interfaz recuperados (captions, etiquetas, nombres)
Form2 · cmdSysInfo · &Información... · cmdOK · Aceptar · Command1 · Soporte Tecnico · picIcon · lblDescription · Desarrollador · Desarrolado por · lblVersion · Versión · lblTitle · Título de la aplicación · Line1 · lblDisclaimer · Advertencia: Este Sistema estó protegido por las leyes de derechos de autor. La reproducción o distribución ilícita de este Sistema, o cualquier para de del mismo., está peneda por la ley con severas sanciones civiles y penales, y sera objeto de todas las acciones judiciales que correspondan.

## Evidencia
- `05_ejecutable/_extraccion/exe_estructura.md` → objeto índice 25, formulario GUI 22.
- Extraído por análisis estático con `herramientas/extraer_exe.md`; el exe no se ejecutó para obtener esto.
