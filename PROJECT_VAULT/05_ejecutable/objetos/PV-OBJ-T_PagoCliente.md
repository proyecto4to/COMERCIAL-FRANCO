---
id: "PV-OBJ-T_PagoCliente"
titulo: "Formulario T_PagoCliente"
tipo: "objeto-vb6"
nivel: 3
modulos: ["cobranzas"]
estado_conocimiento: "MIXTA"
estado_estructura: "VERIFICADA"
estado_proposito: "INFERIDA"
confianza: "alta"
resumen: "Formulario. Pantalla de la transacción/maestro `T_PagoCliente`: Recibo de cobro a un cliente (efectivo, crédito a favor, montos a acreditar o debitar).. Título: «Form1»."
fuentes: ["05_ejecutable/_extraccion/exe_estructura.md"]
tags: ["puntov/exe/objeto", "modulo/cobranzas"]
generado_por: "herramientas/generar_notas.md"
actualizado: "2026-11-29"
---

# Formulario `T_PagoCliente`

| Dato | Valor |
|---|---|
| Propósito | Pantalla de la transacción/maestro `T_PagoCliente`: Recibo de cobro a un cliente (efectivo, crédito a favor, montos a acreditar o debitar). (**INFERIDA** por nombre y textos) |
| Módulos | [[creditos-y-cobranzas\|Créditos, cuotas y cobranzas]] |
| Bandera de tipo VB6 | `0x18083` |
| Controles | 19 |
| Procedimientos declarados | 19 (con nombre recuperado: 2) |
| Tabla homónima | [[PV-TAB-T_PagoCliente\|T_PagoCliente]] |

## Procedimientos con nombre
`DesplegarCompleto`, `VerificarTipoImpresionPagoCliente`

## Controles (agrupados por nombre base)
`Label`×2, `Toolbar`, `menu`, `GridNot`, `GridFac`, `TbarCab`, `TbarNot`, `TbarFac`, `m`, `TbarTar`, `Form`, `GridPago`, `TbarPago`, `GridCab`, `cmdC`, `Cuotas`, `GridTar`, `lblName`

## Textos de interfaz recuperados (captions, etiquetas, nombres)
Form1 · Movimiento Gral. Cliente · Fitros de Cheques · Anular · Borrar · Agregar Tarjeta · Info. Cuotas · Filtros de Cuotas · Cuotas · Agregar Pago · Est.Cuenta Cliente · Arqueo Cobr. · Fitros de Pagos · Selec. Notas Cred. · Selec. Facturas - F11 · Clientes F9 · Actualizar Totales - F12 · GridCab · GridNot · CrystalReport · GridPago · GridFac · TbarCab · TbarNot · TbarPago · TbarFac · ImageList2 · gop · OOp · 77ODODD · úrr · cac · kik · Toolbar1 · GridTar · TbarTar · CrystalReport2 · Label1 · Tarjetas Credito/Deb. · Label · Total Intereses: · Total Cheques: · Total Notas Creditos: · Saldo a favor Cliente: · Notas de Creditos · lblName · Cobranzas de las Facturas de Clientes · Pagos · Facturas a Pagar · Total Facturas/Cuotas: · Efectivo + Tarjetas: · Diferencia: · Teclas = · menu · Nueva · Buscar · Imprimir P. · Buscar Cli. · Filtrar Fac. · Act. Tot.

## Evidencia
- `05_ejecutable/_extraccion/exe_estructura.md` → objeto índice 103, formulario GUI 93.
- Extraído por análisis estático con `herramientas/extraer_exe.md`; el exe no se ejecutó para obtener esto.
