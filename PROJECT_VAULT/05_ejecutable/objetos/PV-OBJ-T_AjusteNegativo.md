---
id: "PV-OBJ-T_AjusteNegativo"
titulo: "Formulario T_AjusteNegativo"
tipo: "objeto-vb6"
nivel: 3
modulos: ["stock"]
estado_conocimiento: "MIXTA"
estado_estructura: "VERIFICADA"
estado_proposito: "INFERIDA"
confianza: "alta"
resumen: "Formulario. Pantalla de la transacción/maestro `T_AjusteNegativo`: Cabecera de ajuste negativo de stock (salida sin venta: rotura, vencimiento, consumo).. Título: «Form1»."
fuentes: ["05_ejecutable/_extraccion/exe_estructura.md"]
tags: ["puntov/exe/objeto", "modulo/stock"]
generado_por: "herramientas/generar_notas.md"
actualizado: "2026-11-29"
---

# Formulario `T_AjusteNegativo`

| Dato | Valor |
|---|---|
| Propósito | Pantalla de la transacción/maestro `T_AjusteNegativo`: Cabecera de ajuste negativo de stock (salida sin venta: rotura, vencimiento, consumo). (**INFERIDA** por nombre y textos) |
| Módulos | [[productos-y-stock\|Productos, precios y stock]] |
| Bandera de tipo VB6 | `0x18083` |
| Controles | 11 |
| Procedimientos declarados | 14 (con nombre recuperado: 2) |
| Tabla homónima | [[PV-TAB-T_AjusteNegativo\|T_AjusteNegativo]] |

## Procedimientos con nombre
`cmdC_Click`, `DesplegarCompleto`

## Controles (agrupados por nombre base)
`GridDetalle`, `Label`, `cmdC`, `Toolbar`, `Form`, `m`, `lblName`, `TbarCabecera`, `GridCabecera`, `TbarDetalle`, `menu`

## Textos de interfaz recuperados (captions, etiquetas, nombres)
Form1 · Cambiar Deposito - F3 · Tahoma% · Buscar Nuevo Paciente · Deposito/Producto · Borrar Fila · Fitros-Ajuste Neg. · CERRAR - Ctrl+F12 · CALCULADORA · Seleccionar Producto - F11 · Ajustar el Stock Directamente - F12 · GridCabecera · GridDetalle · CrystalReport · ImageList2 · gop · OOp · 77ODODD · úrr · TbarCabecera · TbarDetalle · Toolbar1 · Label · Total Gral.: · lblName · Ajustes de Stock · Cantidad: · Teclas = · menu · Nueva · Borrar · Buscar · Imprimir · Producto · Ajustar Stk Direct. · Cerrar

## Evidencia
- `05_ejecutable/_extraccion/exe_estructura.md` → objeto índice 63, formulario GUI 60.
- Extraído por análisis estático con `herramientas/extraer_exe.md`; el exe no se ejecutó para obtener esto.
