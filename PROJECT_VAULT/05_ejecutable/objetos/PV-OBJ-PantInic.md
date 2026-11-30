---
id: "PV-OBJ-PantInic"
titulo: "Formulario PantInic"
tipo: "objeto-vb6"
nivel: 3
modulos: ["administracion"]
estado_conocimiento: "MIXTA"
estado_estructura: "VERIFICADA"
estado_proposito: "INFERIDA"
confianza: "alta"
resumen: "Formulario. Pantalla de presentación al iniciar. Título: «Form2»."
fuentes: ["05_ejecutable/_extraccion/exe_estructura.md"]
tags: ["puntov/exe/objeto", "modulo/administracion"]
generado_por: "herramientas/generar_notas.md"
actualizado: "2026-11-29"
---

# Formulario `PantInic`

| Dato | Valor |
|---|---|
| Propósito | Pantalla de presentación al iniciar (**INFERIDA** por nombre y textos) |
| Módulos | [[administracion-y-utilidades\|Administración, utilidades y soporte técnico]] |
| Bandera de tipo VB6 | `0x18083` |
| Controles | 12 |
| Procedimientos declarados | 4 (con nombre recuperado: 0) |
| Tabla homónima | — |

## Procedimientos con nombre
Ninguno recuperable (el código es nativo y los procedimientos privados no guardan nombre).

## Controles (agrupados por nombre base)
`imgLogo`, `lblVersion`, `Frame`, `lblProductName`, `lblLicenseTo`, `lblPlatform`, `Timer`, `lblCompany`, `lblWarning`, `lblCompanyProduct`, `lblCopyright`, `Form`

## Textos de interfaz recuperados (captions, etiquetas, nombres)
Form2 · Frame1 · Timer1 · lblVersion · imgLogo · lblCopyright · Desarrollado por: · lblCompany · lblWarning · Advertencia: Este producto está protegido por leyes y tratados internacionales como se describe en el cuadro de dialogo Acerca De, en el menu de Utilidades. · lblPlatform · Para Windows 7/10 Home o Pro · lblProductName · lblLicenseTo · Se autoriza el uso a: · lblCompanyProduct

## Evidencia
- `05_ejecutable/_extraccion/exe_estructura.md` → objeto índice 6, formulario GUI 5.
- Extraído por análisis estático con `herramientas/extraer_exe.md`; el exe no se ejecutó para obtener esto.
