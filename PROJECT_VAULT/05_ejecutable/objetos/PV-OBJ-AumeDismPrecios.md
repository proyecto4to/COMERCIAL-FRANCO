---
id: "PV-OBJ-AumeDismPrecios"
titulo: "Formulario AumeDismPrecios"
tipo: "objeto-vb6"
nivel: 3
modulos: ["stock"]
estado_conocimiento: "MIXTA"
estado_estructura: "VERIFICADA"
estado_proposito: "INFERIDA"
confianza: "alta"
resumen: "Formulario. Aumentar o disminuir precios en lote. Título: «ACTUALIZAR PRECIO + O -»."
fuentes: ["05_ejecutable/_extraccion/exe_estructura.md"]
tags: ["puntov/exe/objeto", "modulo/stock"]
generado_por: "herramientas/generar_notas.md"
actualizado: "2026-11-29"
---

# Formulario `AumeDismPrecios`

| Dato | Valor |
|---|---|
| Propósito | Aumentar o disminuir precios en lote (**INFERIDA** por nombre y textos) |
| Módulos | [[productos-y-stock\|Productos, precios y stock]] |
| Bandera de tipo VB6 | `0x18083` |
| Controles | 8 |
| Procedimientos declarados | 3 (con nombre recuperado: 0) |
| Tabla homónima | — |

## Procedimientos con nombre
Ninguno recuperable (el código es nativo y los procedimientos privados no guardan nombre).

## Controles (agrupados por nombre base)
`Label`, `Frame`, `Form`, `cmdCommand`, `lblLabel`, `DataCombo`, `Adodc`, `Text`

## Textos de interfaz recuperados (captions, etiquetas, nombres)
ACTUALIZAR PRECIO + O - · Form1 · Frame1 · ACTUALIZAR DESDE EL PRECIO DE COSTO · Text1 · cmdCommand · ACEPTAR · Tahoma%% · Imprime el listado que a seleccionado · Label · Aumentar/Disminuir % el Precio Venta Minimo de este Precio Actual: · Aumentar/Disminuir % el Precio Venta Estandar de este Precio Actual: · ACTUALIZAR DESDE EL PRECIO DE VENTA ESTANDAR Y MINIMO · Aumentar/Disminuir % el Precio Venta Estandar desde este Precio Actual: · Aumentar/Disminuir % el Precio Venta Minimo desde este Precio Actual: · DataCombo · BooF · TahomaC · Adodc(0) · Adodc · Adodc(1) · CrystalReport · lblLabel

## Evidencia
- `05_ejecutable/_extraccion/exe_estructura.md` → objeto índice 5, formulario GUI 4.
- Extraído por análisis estático con `herramientas/extraer_exe.md`; el exe no se ejecutó para obtener esto.
