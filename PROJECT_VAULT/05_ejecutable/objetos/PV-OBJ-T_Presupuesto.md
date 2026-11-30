---
id: "PV-OBJ-T_Presupuesto"
titulo: "Formulario T_Presupuesto"
tipo: "objeto-vb6"
nivel: 3
modulos: ["documentos"]
estado_conocimiento: "MIXTA"
estado_estructura: "VERIFICADA"
estado_proposito: "INFERIDA"
confianza: "alta"
resumen: "Formulario. Pantalla de la transacción/maestro `T_Presupuesto`: Presupuesto o cotización a cliente.. Título: «Form1»."
fuentes: ["05_ejecutable/_extraccion/exe_estructura.md"]
tags: ["puntov/exe/objeto", "modulo/documentos"]
generado_por: "herramientas/generar_notas.md"
actualizado: "2026-11-29"
---

# Formulario `T_Presupuesto`

| Dato | Valor |
|---|---|
| Propósito | Pantalla de la transacción/maestro `T_Presupuesto`: Presupuesto o cotización a cliente. (**INFERIDA** por nombre y textos) |
| Módulos | [[presupuestos-remisiones-notas-credito\|Presupuestos, remisiones y notas de crédito]] |
| Bandera de tipo VB6 | `0x18083` |
| Controles | 19 |
| Procedimientos declarados | 17 (con nombre recuperado: 4) |
| Tabla homónima | [[PV-TAB-T_Presupuesto\|T_Presupuesto]] |

## Procedimientos con nombre
`cmdC_Click`, `DesplegarCompleto`, `TotalCuoteo`, `EnviarCorreo`

## Controles (agrupados por nombre base)
`Label`×3, `TbarNoti`, `cmdProd`, `TbarCabecera`, `menu`, `GridCabecera`, `TbarDetalle`, `Toolbar`, `GridDetalle`, `Timer`, `Command`, `m`, `Form`, `Frame`, `GridNoti`, `cmdC`, `lblName`

## Textos de interfaz recuperados (captions, etiquetas, nombres)
Form1 · Frame · cmdProd · Command1 · dAo · Editar Obs. · Foto2 · Foto1 · Editar Servicio · Impr. O.T. · Timer1 · Editar Vehiculo · Actu. · Impr. Fila Com. - F9 · Actualizar · Ayuda · Todos · No Entregado · Entregado · Notif. · Mesas ABIERTAS - F7 · Impr. Varios · Clonar Pres. · Anular · Borrar Fila · Vendedor · Calc. Pagares · Cambiar Estado · Editar Cliente · Filtros Especial · Impr. Uso Int. - F12 · Imprimir Todos los Pagares · Nuevo Cliente - F12 · Selec. Producto - F11 · CERRAR · GridCabecera · GridDetalle · ImageList2 · gop · OOp · 77ODODD · úrr · cac · kik · Toolbar1 · TbarDetalle · GridNoti · TbarNoti · CrystalReport · TbarCabecera · Label · Label2 · Notificaciones Varias · Label1 · Presupuesto  / Nota de Pedido · Desc.: · Cant.: · lblName · Presupuesto / Nota de Pedido · Total Gral.: · Teclas = · menu · Nueva F. · Borrar F. · Buscar F. · Imprimir F.L. · Imprimir Fila Com. · Producto · Imprimir Uso Int. · Producto/Pr.Tot · Cerrar

## Evidencia
- `05_ejecutable/_extraccion/exe_estructura.md` → objeto índice 95, formulario GUI 90.
- Extraído por análisis estático con `herramientas/extraer_exe.md`; el exe no se ejecutó para obtener esto.
