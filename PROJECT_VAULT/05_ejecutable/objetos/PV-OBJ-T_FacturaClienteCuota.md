---
id: "PV-OBJ-T_FacturaClienteCuota"
titulo: "Formulario T_FacturaClienteCuota"
tipo: "objeto-vb6"
nivel: 3
modulos: ["ventas"]
estado_conocimiento: "MIXTA"
estado_estructura: "VERIFICADA"
estado_proposito: "INFERIDA"
confianza: "alta"
resumen: "Formulario. Pantalla de la transacción/maestro `T_FacturaClienteCuota`: Plan de cuotas de una venta a crédito, con saldo y pagos parciales por cuota.. Título: «Nuevo Registro»."
fuentes: ["05_ejecutable/_extraccion/exe_estructura.md"]
tags: ["puntov/exe/objeto", "modulo/ventas"]
generado_por: "herramientas/generar_notas.md"
actualizado: "2026-11-29"
---

# Formulario `T_FacturaClienteCuota`

| Dato | Valor |
|---|---|
| Propósito | Pantalla de la transacción/maestro `T_FacturaClienteCuota`: Plan de cuotas de una venta a crédito, con saldo y pagos parciales por cuota. (**INFERIDA** por nombre y textos) |
| Módulos | [[ventas-y-facturacion\|Ventas y facturación]] |
| Bandera de tipo VB6 | `0x18083` |
| Controles | 13 |
| Procedimientos declarados | 9 (con nombre recuperado: 0) |
| Tabla homónima | [[PV-TAB-T_FacturaClienteCuota\|T_FacturaClienteCuota]] |

## Procedimientos con nombre
Ninguno recuperable (el código es nativo y los procedimientos privados no guardan nombre).

## Controles (agrupados por nombre base)
`menu`, `Grid`, `Label`, `Tbar`, `lbl_Aux`, `ModiCuota`, `Agregar`, `BorrarT`, `lblTitulo`, `cmdC`, `Command`, `m`, `Form`

## Textos de interfaz recuperados (captions, etiquetas, nombres)
Nuevo Registro · Form1 · Command1 · Imprimir 1 Pagare Total · CALCULADORA · ModiCuota · Modificar Cuota · Imprimir el Pagare Selec. · Imprimir todos los Pagares · Agregar · Aceptar y Salir - F5 · BorrarT · Borrar Todo y Salir - F8 · Grid · CrystalReport · Tbar · Label1 · Act.Tot.: · lbl_Aux · Cuotas: · Fecha: · Nro. Fact.: · Cliente: · Total Gral.: · lblTitulo · Cuotas · menu · Aceptar y Salir · Borrar Todo

## Evidencia
- `05_ejecutable/_extraccion/exe_estructura.md` → objeto índice 62, formulario GUI 59.
- Extraído por análisis estático con `herramientas/extraer_exe.md`; el exe no se ejecutó para obtener esto.
