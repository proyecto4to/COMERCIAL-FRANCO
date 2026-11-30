---
id: "PV-OBJ-T_OtroEgreso"
titulo: "Formulario T_OtroEgreso"
tipo: "objeto-vb6"
nivel: 3
modulos: ["caja"]
estado_conocimiento: "MIXTA"
estado_estructura: "VERIFICADA"
estado_proposito: "INFERIDA"
confianza: "alta"
resumen: "Formulario. Pantalla de la transacción/maestro `T_OtroEgreso`: Egreso de caja que no es compra (sueldos, servicios, retiros, cargas de saldo), con IVA discriminado.. Título: «Registros de los Egresos (Otros)»."
fuentes: ["05_ejecutable/_extraccion/exe_estructura.md"]
tags: ["puntov/exe/objeto", "modulo/caja"]
generado_por: "herramientas/generar_notas.md"
actualizado: "2026-11-29"
---

# Formulario `T_OtroEgreso`

| Dato | Valor |
|---|---|
| Propósito | Pantalla de la transacción/maestro `T_OtroEgreso`: Egreso de caja que no es compra (sueldos, servicios, retiros, cargas de saldo), con IVA discriminado. (**INFERIDA** por nombre y textos) |
| Módulos | [[caja-y-arqueo\|Caja: arqueo, ingresos y egresos]] |
| Bandera de tipo VB6 | `0x18083` |
| Controles | 16 |
| Procedimientos declarados | 9 (con nombre recuperado: 0) |
| Tabla homónima | [[PV-TAB-T_OtroEgreso\|T_OtroEgreso]] |

## Procedimientos con nombre
Ninguno recuperable (el código es nativo y los procedimientos privados no guardan nombre).

## Controles (agrupados por nombre base)
`Label`×5, `Form`, `lbl_Aux`, `TbarDetalle`, `DTPicker`, `m`, `ExportarExel`, `FitrarFechas`, `NE`, `cmdC`, `GridDetalle`, `Text`

## Textos de interfaz recuperados (captions, etiquetas, nombres)
Registros de los Egresos (Otros) · Form1 · Imprimir · Agregar Proveedor · Agregar Grupo · Agregar Tipo de Egreso · Informe de todos los Ingresos y Egresos · ExportarExel · Exportar a Exel · Borrar · Modificar · Text1 · FitrarFechas · Filtrar Fechas · Nuevo - F5 · DTPicker · GridDetalle · TbarDetalle · CrystalReport · Label4 · Tipo de Egreso: · Label3 · Grupo: · Label2 · Proveedor: · Label · Nro. de Fact.: · Label1 · Hasta: · Desde: · Totales entre estas Fechas: · lbl_Aux · menu · Nuevo Egreso

## Evidencia
- `05_ejecutable/_extraccion/exe_estructura.md` → objeto índice 68, formulario GUI 65.
- Extraído por análisis estático con `herramientas/extraer_exe.md`; el exe no se ejecutó para obtener esto.
