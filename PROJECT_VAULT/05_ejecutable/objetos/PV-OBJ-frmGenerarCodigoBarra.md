---
id: "PV-OBJ-frmGenerarCodigoBarra"
titulo: "Formulario frmGenerarCodigoBarra"
tipo: "objeto-vb6"
nivel: 3
modulos: ["stock", "administracion"]
estado_conocimiento: "MIXTA"
estado_estructura: "VERIFICADA"
estado_proposito: "INFERIDA"
confianza: "alta"
resumen: "Formulario. Utilidad de grilla (buscar, ordenar, agrupar, imprimir). Título: «Generador de Códigos de Barras»."
fuentes: ["05_ejecutable/_extraccion/exe_estructura.md"]
tags: ["puntov/exe/objeto", "modulo/stock", "modulo/administracion"]
generado_por: "herramientas/generar_notas.md"
actualizado: "2026-11-29"
---

# Formulario `frmGenerarCodigoBarra`

| Dato | Valor |
|---|---|
| Propósito | Utilidad de grilla (buscar, ordenar, agrupar, imprimir) (**INFERIDA** por nombre y textos) |
| Módulos | [[productos-y-stock\|Productos, precios y stock]], [[administracion-y-utilidades\|Administración, utilidades y soporte técnico]] |
| Bandera de tipo VB6 | `0x18083` |
| Controles | 11 |
| Procedimientos declarados | 12 (con nombre recuperado: 0) |
| Tabla homónima | — |

## Procedimientos con nombre
Ninguno recuperable (el código es nativo y los procedimientos privados no guardan nombre).

## Controles (agrupados por nombre base)
`Command`×2, `Label`×2, `Asignar`, `txtCodigoBarras`, `bGenerar`, `imgEAN`, `Form`, `ImgVisita`, `ImgVisitaBorrar`

## Textos de interfaz recuperados (captions, etiquetas, nombres)
Generador de Códigos de Barras · Form1 · Command2 · &Grabar · MS Sans Serif%6 · Genera el código de barras según el número introducido · Asignar · &Asignar · Command1 · &Imprimir · txtCodigoBarras · MS Sans Serif3 · Introduzca 8 ó 13 dígitos · bGenerar · &Generar · imgEAN · CrystalReport · ImgVisitaBorrar · Label2 · Codigo de Barra: · ImgVisita · Label1

## Evidencia
- `05_ejecutable/_extraccion/exe_estructura.md` → objeto índice 88, formulario GUI 83.
- Extraído por análisis estático con `herramientas/extraer_exe.md`; el exe no se ejecutó para obtener esto.
