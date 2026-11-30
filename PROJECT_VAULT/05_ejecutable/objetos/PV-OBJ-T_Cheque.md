---
id: "PV-OBJ-T_Cheque"
titulo: "Formulario T_Cheque"
tipo: "objeto-vb6"
nivel: 3
modulos: ["cobranzas"]
estado_conocimiento: "MIXTA"
estado_estructura: "VERIFICADA"
estado_proposito: "INFERIDA"
confianza: "alta"
resumen: "Formulario. Formulario transaccional. Título: «Form1»."
fuentes: ["05_ejecutable/_extraccion/exe_estructura.md"]
tags: ["puntov/exe/objeto", "modulo/cobranzas"]
generado_por: "herramientas/generar_notas.md"
actualizado: "2026-11-29"
---

# Formulario `T_Cheque`

| Dato | Valor |
|---|---|
| Propósito | Formulario transaccional (**INFERIDA** por nombre y textos) |
| Módulos | [[creditos-y-cobranzas\|Créditos, cuotas y cobranzas]] |
| Bandera de tipo VB6 | `0x18083` |
| Controles | 14 |
| Procedimientos declarados | 10 (con nombre recuperado: 1) |
| Tabla homónima | — |

## Procedimientos con nombre
`Form_Load`

## Controles (agrupados por nombre base)
`ExportarExel`, `Check`, `DataCombo`, `Adodc`, `cmdC`, `Label`, `lbl_Aux`, `DTPicker`, `Tbar`, `CERRAR`, `Form`, `Text`, `FitrarFechas`, `Grid`

## Textos de interfaz recuperados (captions, etiquetas, nombres)
Form1 · Nuevo · Borrar · Check · Rechazados · Cobrados · Pendientes · CERRAR · ExportarExel · Exportar a Exel · Text1 · FitrarFechas · Aplicar Filtro · DTPicker · DataCombo · BooF · TahomaC · Adodc(0) · Adodc · Tbar · Grid · Label1 · Filtrar por: · Hasta: · Desde: · Total General: · lbl_Aux

## Evidencia
- `05_ejecutable/_extraccion/exe_estructura.md` → objeto índice 102, formulario GUI 92.
- Extraído por análisis estático con `herramientas/extraer_exe.md`; el exe no se ejecutó para obtener esto.
