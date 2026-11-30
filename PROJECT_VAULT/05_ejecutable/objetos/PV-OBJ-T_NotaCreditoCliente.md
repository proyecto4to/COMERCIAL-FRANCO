---
id: "PV-OBJ-T_NotaCreditoCliente"
titulo: "Formulario T_NotaCreditoCliente"
tipo: "objeto-vb6"
nivel: 3
modulos: ["documentos"]
estado_conocimiento: "MIXTA"
estado_estructura: "VERIFICADA"
estado_proposito: "INFERIDA"
confianza: "alta"
resumen: "Formulario. Pantalla de la transacción/maestro `T_NotaCreditoCliente`: Nota de crédito emitida a un cliente (devolución o descuento).. Título: «Form1»."
fuentes: ["05_ejecutable/_extraccion/exe_estructura.md"]
tags: ["puntov/exe/objeto", "modulo/documentos"]
generado_por: "herramientas/generar_notas.md"
actualizado: "2026-11-29"
---

# Formulario `T_NotaCreditoCliente`

| Dato | Valor |
|---|---|
| Propósito | Pantalla de la transacción/maestro `T_NotaCreditoCliente`: Nota de crédito emitida a un cliente (devolución o descuento). (**INFERIDA** por nombre y textos) |
| Módulos | [[presupuestos-remisiones-notas-credito\|Presupuestos, remisiones y notas de crédito]] |
| Bandera de tipo VB6 | `0x18083` |
| Controles | 14 |
| Procedimientos declarados | 14 (con nombre recuperado: 3) |
| Tabla homónima | [[PV-TAB-T_NotaCreditoCliente\|T_NotaCreditoCliente]] |

## Procedimientos con nombre
`cmdC_Click`, `DesplegarCompleto`, `GenerarNotaCreditoElectronica`

## Controles (agrupados por nombre base)
`GridCabecera`, `m`, `Toolbar`, `cmdC`, `GridDetalle`, `TextoJson`, `TbarCabecera`, `TbarDetalle`, `Picture`, `lblName`, `ImagenQR`, `Label`, `menu`, `Form`

## Textos de interfaz recuperados (captions, etiquetas, nombres)
Form1 · Diferencia de Precio - F12 · Selec. Producto - F11 · Selec. Producto x Unidad · Borrar Fila · Fitros Nt.Cr. Cliente · Descuento · Selec. Producto/Promo · TextoJson · Arial0 · Picture1 · Seleccionar Factura Cliente - F9 · Anular · GridCabecera · GridDetalle · CrystalReport · ImageList2 · gop · OOp · 77ODODD · úrr · cac · kik · Toolbar1 · TbarCabecera · TbarDetalle · ImagenQR · Label · Total Gral.: · lblName · Nota Credito de Cliente · Cantidad: · Teclas = · menu · Nueva · Borrar · Buscar · Imprimir P. · Selec. F. · Producto · Dif. Pr..

## Evidencia
- `05_ejecutable/_extraccion/exe_estructura.md` → objeto índice 39, formulario GUI 36.
- Extraído por análisis estático con `herramientas/extraer_exe.md`; el exe no se ejecutó para obtener esto.
