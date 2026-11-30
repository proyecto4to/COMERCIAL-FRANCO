---
id: "PV-OBJ-T_ProductoCosto"
titulo: "Formulario T_ProductoCosto"
tipo: "objeto-vb6"
nivel: 3
modulos: ["stock"]
estado_conocimiento: "MIXTA"
estado_estructura: "VERIFICADA"
estado_proposito: "INFERIDA"
confianza: "alta"
resumen: "Formulario. Formulario transaccional. Título: «Registros de los Gastos por Costos del Producto»."
fuentes: ["05_ejecutable/_extraccion/exe_estructura.md"]
tags: ["puntov/exe/objeto", "modulo/stock"]
generado_por: "herramientas/generar_notas.md"
actualizado: "2026-11-29"
---

# Formulario `T_ProductoCosto`

| Dato | Valor |
|---|---|
| Propósito | Formulario transaccional (**INFERIDA** por nombre y textos) |
| Módulos | [[productos-y-stock\|Productos, precios y stock]] |
| Bandera de tipo VB6 | `0x18083` |
| Controles | 16 |
| Procedimientos declarados | 10 (con nombre recuperado: 0) |
| Tabla homónima | — |

## Procedimientos con nombre
Ninguno recuperable (el código es nativo y los procedimientos privados no guardan nombre).

## Controles (agrupados por nombre base)
`Label`×5, `Form`, `lbl_Aux`, `TbarDetalle`, `DTPicker`, `m`, `ExportarExel`, `FitrarFechas`, `NE`, `cmdC`, `GridDetalle`, `Text`

## Textos de interfaz recuperados (captions, etiquetas, nombres)
Registros de los Gastos por Costos del Producto · Form1 · Filtro Especial · Informe de todos los Ingresos y Egresos · ExportarExel · Exportar a Exel · Borrar · Modificar · Text1 · FitrarFechas · Filtrar Fechas · Nuevo - F5 · DTPicker · GridDetalle · TbarDetalle · CrystalReport · Label4 · Tipo de Egreso: · Label3 · Tipo: · Label2 · Proveedor: · Label · Nro. Compr.: · Label1 · Hasta: · Desde: · Totales entre estas Fechas: · lbl_Aux · menu · Nuevo Egreso

## Evidencia
- `05_ejecutable/_extraccion/exe_estructura.md` → objeto índice 53, formulario GUI 50.
- Extraído por análisis estático con `herramientas/extraer_exe.md`; el exe no se ejecutó para obtener esto.
