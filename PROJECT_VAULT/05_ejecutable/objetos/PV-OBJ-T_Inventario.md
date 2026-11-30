---
id: "PV-OBJ-T_Inventario"
titulo: "Formulario T_Inventario"
tipo: "objeto-vb6"
nivel: 3
modulos: ["stock"]
estado_conocimiento: "MIXTA"
estado_estructura: "VERIFICADA"
estado_proposito: "INFERIDA"
confianza: "alta"
resumen: "Formulario. Formulario transaccional. Título: «Titulo»."
fuentes: ["05_ejecutable/_extraccion/exe_estructura.md"]
tags: ["puntov/exe/objeto", "modulo/stock"]
generado_por: "herramientas/generar_notas.md"
actualizado: "2026-11-29"
---

# Formulario `T_Inventario`

| Dato | Valor |
|---|---|
| Propósito | Formulario transaccional (**INFERIDA** por nombre y textos) |
| Módulos | [[productos-y-stock\|Productos, precios y stock]] |
| Bandera de tipo VB6 | `0x18083` |
| Controles | 15 |
| Procedimientos declarados | 16 (con nombre recuperado: 2) |
| Tabla homónima | — |

## Procedimientos con nombre
`cmdC_Click`, `DesplegarCompleto`

## Controles (agrupados por nombre base)
`Command`×3, `m`, `lblName`, `Label`, `Form`, `Text`, `menu`, `GridCabecera`, `cmdC`, `TbarCabecera`, `TbarDetalle`, `GridDetalle`, `Toolbar`

## Textos de interfaz recuperados (captions, etiquetas, nombres)
Titulo · Form1 · Command3 · Command2 · Text1 · Command1 · Borrar Todo · Imprimir Filtrado · Informe de Inventario · Deposito/Producto · Fitros de Inventario · Borrar Fila · CALCULADORA · Cambiar Deposito - F3 · Tahoma% · Buscar Nuevo Paciente · Actualizar Inventario · Limpiar Filtros · CERRAR · GridCabecera · GridDetalle · CrystalReport · ImageList2 · gop · OOp · 77ODODD · úrr · cac · kik · Toolbar1 · TbarCabecera · TbarDetalle · Label · Prov.: · Producto: · CodBar: · Total Gral.: · Cantidad: · lblName · Inventario de Productos entre Depositos · Teclas de Función = · menu · Nuevo · Eliminar · Buscar · Imprimir · Seleccionar Producto · Transf. Automatica

## Evidencia
- `05_ejecutable/_extraccion/exe_estructura.md` → objeto índice 81, formulario GUI 78.
- Extraído por análisis estático con `herramientas/extraer_exe.md`; el exe no se ejecutó para obtener esto.
