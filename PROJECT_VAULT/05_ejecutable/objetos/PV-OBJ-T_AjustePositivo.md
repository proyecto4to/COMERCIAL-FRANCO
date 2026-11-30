---
id: "PV-OBJ-T_AjustePositivo"
titulo: "Formulario T_AjustePositivo"
tipo: "objeto-vb6"
nivel: 3
modulos: ["stock"]
estado_conocimiento: "MIXTA"
estado_estructura: "VERIFICADA"
estado_proposito: "INFERIDA"
confianza: "alta"
resumen: "Formulario. Pantalla de la transacción/maestro `T_AjustePositivo`: Cabecera de ajuste positivo de stock (ingreso sin compra: inventario inicial, sobrante).. Título: «Form1»."
fuentes: ["05_ejecutable/_extraccion/exe_estructura.md"]
tags: ["puntov/exe/objeto", "modulo/stock"]
generado_por: "herramientas/generar_notas.md"
actualizado: "2026-11-29"
---

# Formulario `T_AjustePositivo`

| Dato | Valor |
|---|---|
| Propósito | Pantalla de la transacción/maestro `T_AjustePositivo`: Cabecera de ajuste positivo de stock (ingreso sin compra: inventario inicial, sobrante). (**INFERIDA** por nombre y textos) |
| Módulos | [[productos-y-stock\|Productos, precios y stock]] |
| Bandera de tipo VB6 | `0x18083` |
| Controles | 13 |
| Procedimientos declarados | 15 (con nombre recuperado: 2) |
| Tabla homónima | [[PV-TAB-T_AjustePositivo\|T_AjustePositivo]] |

## Procedimientos con nombre
`cmdC_Click`, `DesplegarCompleto`

## Controles (agrupados por nombre base)
`Label`, `menu`, `lblName`, `TbarCabecera`, `TbarDetalle`, `GridCabecera`, `cmdProd`, `m`, `Toolbar`, `cmdC`, `GridDetalle`, `Frame`, `Form`

## Textos de interfaz recuperados (captions, etiquetas, nombres)
Form1 · Frame · cmdProd · Borrar Fila · Fitros-Ajuste Pos. · CERRAR - Ctrl+F12 · CALCULADORA · Seleccionar Producto - F11 · Nuevo Producto - F12 · GridCabecera · GridDetalle · CrystalReport · ImageList2 · gop · OOp · 77ODODD · úrr · TbarCabecera · TbarDetalle · Toolbar1 · Label · Total Gral.: · lblName · Ajustes Positivos · Cantidad: · Teclas = · menu · Nueva · Borrar · Buscar · Imprimir · Producto · Nuevo Prod. · Cerrar

## Evidencia
- `05_ejecutable/_extraccion/exe_estructura.md` → objeto índice 45, formulario GUI 42.
- Extraído por análisis estático con `herramientas/extraer_exe.md`; el exe no se ejecutó para obtener esto.
