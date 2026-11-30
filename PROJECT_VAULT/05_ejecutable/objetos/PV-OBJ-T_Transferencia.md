---
id: "PV-OBJ-T_Transferencia"
titulo: "Formulario T_Transferencia"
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

# Formulario `T_Transferencia`

| Dato | Valor |
|---|---|
| Propósito | Formulario transaccional (**INFERIDA** por nombre y textos) |
| Módulos | [[productos-y-stock\|Productos, precios y stock]] |
| Bandera de tipo VB6 | `0x18083` |
| Controles | 11 |
| Procedimientos declarados | 12 (con nombre recuperado: 2) |
| Tabla homónima | — |

## Procedimientos con nombre
`cmdC_Click`, `DesplegarCompleto`

## Controles (agrupados por nombre base)
`GridDetalle`, `Label`, `cmdC`, `Toolbar`, `Form`, `m`, `lblName`, `TbarCabecera`, `GridCabecera`, `TbarDetalle`, `menu`

## Textos de interfaz recuperados (captions, etiquetas, nombres)
Titulo · Form1 · Info.Stk. Deposito/Producto · Suc. Libertad - Destino · Informe de Transferencias · Filtrar Deposito/Producto · Responzable · Tahoma% · Buscar Nuevo Paciente · Fitros de Transferencias · Borrar Fila · Cambiar Deposito Destino - F2 · Cambiar Deposito Origen - F3 · Selec. Producto/Lote  - F9 · Tranf. Automática - F11 · Actualizar Totales · GridCabecera · CrystalReport · ImageList2 · gop · OOp · 77ODODD · úrr · cac · kik · Toolbar1 · TbarCabecera · TbarDetalle · GridDetalle · Label · Total Gral.: · Cantidad: · lblName · Transferencia de Productos entre Depositos · Teclas de Función = · menu · Nuevo · Eliminar · Buscar · Imprimir · Seleccionar Producto · Transf. Automatica

## Evidencia
- `05_ejecutable/_extraccion/exe_estructura.md` → objeto índice 87, formulario GUI 82.
- Extraído por análisis estático con `herramientas/extraer_exe.md`; el exe no se ejecutó para obtener esto.
