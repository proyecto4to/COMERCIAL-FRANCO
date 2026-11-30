---
id: "PV-OBJ-T_Produccion"
titulo: "Formulario T_Produccion"
tipo: "objeto-vb6"
nivel: 3
modulos: ["stock"]
estado_conocimiento: "MIXTA"
estado_estructura: "VERIFICADA"
estado_proposito: "INFERIDA"
confianza: "alta"
resumen: "Formulario. Formulario transaccional. Título: «Ventas a Clientes»."
fuentes: ["05_ejecutable/_extraccion/exe_estructura.md"]
tags: ["puntov/exe/objeto", "modulo/stock"]
generado_por: "herramientas/generar_notas.md"
actualizado: "2026-11-29"
---

# Formulario `T_Produccion`

| Dato | Valor |
|---|---|
| Propósito | Formulario transaccional (**INFERIDA** por nombre y textos) |
| Módulos | [[productos-y-stock\|Productos, precios y stock]] |
| Bandera de tipo VB6 | `0x18083` |
| Controles | 11 |
| Procedimientos declarados | 14 (con nombre recuperado: 3) |
| Tabla homónima | — |

## Procedimientos con nombre
`cmdC_Click`, `DesplegarCompleto`, `ActualizarTotales`

## Controles (agrupados por nombre base)
`GridDetalle`, `Label`, `cmdC`, `Toolbar`, `Form`, `m`, `lblName`, `TbarCabecera`, `GridCabecera`, `TbarDetalle`, `menu`

## Textos de interfaz recuperados (captions, etiquetas, nombres)
Ventas a Clientes · Form1 · Borrar Fila · Pagos - Ctrl+P · Cuotas - Ctrl+U · Est.Cuenta Cliente · Cliente - Ctrl+M · Consulta · Informe de Stock · Fitros de Ventas · Arqueo de Caja · Egresos - Ctrl+E · Sel.Prod.Cod.Barra - F12 · Producto - Ctrl+D · Sel.Prod.- Pr.Total - F3 · Cambiar Nro.F. · Vuelto - Ctrl+V · Anular - Ctrl+A · Factura - F8 · Imprimir - F9 · Sel.Fact.Impr.R. · N. Cliente - Ctrl+C · CALCULADORA · Cerrar - Ctrl+F12 · GridCabecera · GridDetalle · CrystalReport · TbarCabecera · TbarDetalle · ImageList2 · gop · OOp · 77ODODD · úrr · cac · kik · Toolbar1 · Label · Cantidad: · lblName · Elaboración de Combos · Total Gral.: · Teclas= · menu · Nueva F. · Borrar F. · Buscar F. · Imp. F.L. · Imp. F.I. · Producto · Nuevo Cliente · Producto/Pr.Tot · Selec. Vendedor · Anular · Vuelto · Cerrar · Producto Cod.Barra · Nueva FT · Nueva FTC · Nueva FTCC · Cliente · Cuotas · Pagos

## Evidencia
- `05_ejecutable/_extraccion/exe_estructura.md` → objeto índice 58, formulario GUI 55.
- Extraído por análisis estático con `herramientas/extraer_exe.md`; el exe no se ejecutó para obtener esto.
