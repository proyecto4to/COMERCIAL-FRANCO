---
id: "PV-OBJ-InfoBarr"
titulo: "Formulario InfoBarr"
tipo: "objeto-vb6"
nivel: 3
modulos: ["informes"]
estado_conocimiento: "MIXTA"
estado_estructura: "VERIFICADA"
estado_proposito: "INFERIDA"
confianza: "alta"
resumen: "Formulario. Informe con filtros. Título: «Form1»."
fuentes: ["05_ejecutable/_extraccion/exe_estructura.md"]
tags: ["puntov/exe/objeto", "modulo/informes"]
generado_por: "herramientas/generar_notas.md"
actualizado: "2026-11-29"
---

# Formulario `InfoBarr`

| Dato | Valor |
|---|---|
| Propósito | Informe con filtros (**INFERIDA** por nombre y textos) |
| Módulos | [[informes\|Informes y gráficos]] |
| Bandera de tipo VB6 | `0x18083` |
| Controles | 12 |
| Procedimientos declarados | 6 (con nombre recuperado: 0) |
| Tabla homónima | — |

## Procedimientos con nombre
Ninguno recuperable (el código es nativo y los procedimientos privados no guardan nombre).

## Controles (agrupados por nombre base)
`Text`×2, `Frame`, `cmdCerrar`, `optOption`, `DataCombo`, `Adodc`, `cmdCommand`, `lblLabel`, `sbStatusBar`, `Form`, `ver`

## Textos de interfaz recuperados (captions, etiquetas, nombres)
Form1 · Text1 · ver · Ver · Text · cmdCerrar · Cerrar · cmdCommand · Imprimir Listado · Tahoma%% · Imprime el listado que a seleccionado · Frame · Listar por · optOption · A Excel · Pantalla · Impresora · sbStatusBar · CrystalReport · DataCombo · BooF · TahomaC · Adodc(0) · Adodc · lblLabel · Precio: · Codigo: · Producto:

## Evidencia
- `05_ejecutable/_extraccion/exe_estructura.md` → objeto índice 27, formulario GUI 24.
- Extraído por análisis estático con `herramientas/extraer_exe.md`; el exe no se ejecutó para obtener esto.
