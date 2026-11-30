---
id: "PV-OBJ-T_Arqueo"
titulo: "Formulario T_Arqueo"
tipo: "objeto-vb6"
nivel: 3
modulos: ["caja"]
estado_conocimiento: "MIXTA"
estado_estructura: "VERIFICADA"
estado_proposito: "INFERIDA"
confianza: "alta"
resumen: "Formulario. Pantalla de la transacción/maestro `T_Arqueo`: Turno de caja: apertura, cierre, cajero y monto de apertura. Agrupa facturas y egresos del turno.. Título: «Form1»."
fuentes: ["05_ejecutable/_extraccion/exe_estructura.md"]
tags: ["puntov/exe/objeto", "modulo/caja"]
generado_por: "herramientas/generar_notas.md"
actualizado: "2026-11-29"
---

# Formulario `T_Arqueo`

| Dato | Valor |
|---|---|
| Propósito | Pantalla de la transacción/maestro `T_Arqueo`: Turno de caja: apertura, cierre, cajero y monto de apertura. Agrupa facturas y egresos del turno. (**INFERIDA** por nombre y textos) |
| Módulos | [[caja-y-arqueo\|Caja: arqueo, ingresos y egresos]] |
| Bandera de tipo VB6 | `0x18083` |
| Controles | 13 |
| Procedimientos declarados | 12 (con nombre recuperado: 2) |
| Tabla homónima | [[PV-TAB-T_Arqueo\|T_Arqueo]] |

## Procedimientos con nombre
`Form_Load`, `DesplegarCompleto`

## Controles (agrupados por nombre base)
`Label`×2, `GridIE`, `lbl_Aux`, `TbarIE`, `CerrarArqueoAbierto`, `ObsB`, `ImprimirArqueo`, `Abrir`, `BuscarArqueo`, `MontoAperturaB`, `ExportarExel`, `Form`

## Textos de interfaz recuperados (captions, etiquetas, nombres)
Form1 · ImprimirArqueo · Stock Minimo · Info. Utilidad/Productos · Info. Productos · CerrarArqueoAbierto · Cerrar esta Ventana y Continuar con este Arqueo Abierto · ObsB · Obs. · MontoAperturaB · Monto Apertura · BuscarArqueo · Buscar Arqueo · Abrir · Abrir Factura · ExportarExel · Exportar a Exel · Cerrar e Imprimir Arqueo · GridIE · CrystalReport · TbarIE · Label1 · Diferencia: · lbl_Aux · Entregado: · Total Egreso: · Total Vent.Credito: · Total Vent.Contado: · Label · Obs: · Monto Apertura: · Usuario: · Fech/Hora Cierre: · Fech/Hora Apertura: · Nro de Arqueo: · Cant.: · Total Ventas Contado + Monto Apertura - Gastos:

## Evidencia
- `05_ejecutable/_extraccion/exe_estructura.md` → objeto índice 70, formulario GUI 67.
- Extraído por análisis estático con `herramientas/extraer_exe.md`; el exe no se ejecutó para obtener esto.
