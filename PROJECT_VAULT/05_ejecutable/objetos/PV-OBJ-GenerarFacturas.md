---
id: "PV-OBJ-GenerarFacturas"
titulo: "Formulario GenerarFacturas"
tipo: "objeto-vb6"
nivel: 3
modulos: ["ventas"]
estado_conocimiento: "MIXTA"
estado_estructura: "VERIFICADA"
estado_proposito: "INFERIDA"
confianza: "alta"
resumen: "Formulario. Generación de facturas en lote. Título: «Generar Facturas Grupal - SOLO CLIENTES ACTIVOS»."
fuentes: ["05_ejecutable/_extraccion/exe_estructura.md"]
tags: ["puntov/exe/objeto", "modulo/ventas"]
generado_por: "herramientas/generar_notas.md"
actualizado: "2026-11-29"
---

# Formulario `GenerarFacturas`

| Dato | Valor |
|---|---|
| Propósito | Generación de facturas en lote (**INFERIDA** por nombre y textos) |
| Módulos | [[ventas-y-facturacion\|Ventas y facturación]] |
| Bandera de tipo VB6 | `0x18083` |
| Controles | 11 |
| Procedimientos declarados | 4 (con nombre recuperado: 0) |
| Tabla homónima | — |

## Procedimientos con nombre
Ninguno recuperable (el código es nativo y los procedimientos privados no guardan nombre).

## Controles (agrupados por nombre base)
`Text`×2, `DTPicker`, `Label`, `List`, `chk`, `Command`, `Precio`, `cmd`, `Form`, `lblLabel`

## Textos de interfaz recuperados (captions, etiquetas, nombres)
Generar Facturas Grupal - SOLO CLIENTES ACTIVOS · Form1 · Command1 · a minusculas · text1 · DataAux(0) · Text2 · IMPRIMIR FACTURAS DESDE - HASTA · INTERNET A: · Precio · INTERNET B: · Marcar Todos · Desmarcar Todos · GENERAR FACTURAS · List1 · Arial3 · CrystalReport · DTPicker · Label1 · Clientes Activos: · lblLabel · Mes /Año a Facturar:

## Evidencia
- `05_ejecutable/_extraccion/exe_estructura.md` → objeto índice 57, formulario GUI 54.
- Extraído por análisis estático con `herramientas/extraer_exe.md`; el exe no se ejecutó para obtener esto.
