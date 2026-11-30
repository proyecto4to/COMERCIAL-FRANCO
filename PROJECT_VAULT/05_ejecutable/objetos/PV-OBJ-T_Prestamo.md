---
id: "PV-OBJ-T_Prestamo"
titulo: "Formulario T_Prestamo"
tipo: "objeto-vb6"
nivel: 3
modulos: ["caja"]
estado_conocimiento: "MIXTA"
estado_estructura: "VERIFICADA"
estado_proposito: "INFERIDA"
confianza: "alta"
resumen: "Formulario. Formulario transaccional. Título: «Form1»."
fuentes: ["05_ejecutable/_extraccion/exe_estructura.md"]
tags: ["puntov/exe/objeto", "modulo/caja"]
generado_por: "herramientas/generar_notas.md"
actualizado: "2026-11-29"
---

# Formulario `T_Prestamo`

| Dato | Valor |
|---|---|
| Propósito | Formulario transaccional (**INFERIDA** por nombre y textos) |
| Módulos | [[caja-y-arqueo\|Caja: arqueo, ingresos y egresos]] |
| Bandera de tipo VB6 | `0x18083` |
| Controles | 11 |
| Procedimientos declarados | 15 (con nombre recuperado: 2) |
| Tabla homónima | — |

## Procedimientos con nombre
`cmdC_Click`, `DesplegarCompleto`

## Controles (agrupados por nombre base)
`GridDetalle`, `Label`, `cmdC`, `Toolbar`, `Form`, `m`, `lblName`, `TbarCabecera`, `GridCabecera`, `TbarDetalle`, `menu`

## Textos de interfaz recuperados (captions, etiquetas, nombres)
Form1 · Vendedor · Selec. Producto / Precio Total - F3 · Calc. Pagares · Vuelto · Anular · Factura - F8 · Factura Interna - F9 · Imprimir Todos los Pagares · Nuevo Cliente - F12 · Selec. Prod/Servicios - F11 · CALCULADORA · CERRAR - Ctrl+F12 · GridCabecera · GridDetalle · TbarCabecera · TbarDetalle · CrystalReport · ImageList2 · gop · OOp · 77ODODD · úrr · cac · kik · Toolbar1 · Label · Desc.: · Cantidad: · lblName · Prestamos · Total Gral.: · Teclas = · menu · Nueva F. · Borrar F. · Buscar F. · Imprimir F.L. · Imprimir F.I. · Producto · Nuevo Cliente · Producto/Pr.Tot · Cerrar

## Evidencia
- `05_ejecutable/_extraccion/exe_estructura.md` → objeto índice 64, formulario GUI 61.
- Extraído por análisis estático con `herramientas/extraer_exe.md`; el exe no se ejecutó para obtener esto.
