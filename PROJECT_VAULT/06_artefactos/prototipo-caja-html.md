---
id: "PV-ART-PROTOTIPO"
titulo: "Prototipo de caja (HTML_FRANCO)"
tipo: "artefacto"
nivel: 2
estado_conocimiento: "MIXTA"
confianza: "alta"
resumen: "Página web autocontenida (105 KB) con 4 vistas, 51 turnos de noviembre de 2026 embebidos y guardado local; modela la planilla Excel de caja, no se conecta a PuntoV."
fuentes: ["HTML_FRANCO/Caja Comercial Franco.html"]
tags: ["puntov/artefacto", "prototipo", "modulo/caja"]
actualizado: "2026-11-29"
---

# Prototipo de caja `HTML_FRANCO/Caja Comercial Franco.html`

| Dato | Valor | Estado |
|---|---|---|
| Autoría | Hecho por el usuario con Claude el 28/11/2026, «para mostrarlo» al comercio | DECLARADA (memoria del proyecto) |
| Tecnología | Un solo HTML con CSS y JS en línea; fuentes de Google (Bricolage Grotesque, Inter, JetBrains Mono); sin librerías externas | VERIFICADA |
| Vistas | `v-resumen` (Resumen), `v-cierres` (Cierres de turno), `v-nuevo` (Nuevo cierre), `v-control` (Control de errores) | VERIFICADA (ids) |
| Datos | Arreglo `DATA` con **51 turnos**. Campos: `d` día, `t` turno, `caj` cajera, `ini` inicial, `si`/`sf` saldos, `v` ventas, `cob` cobranzas, `cr` crédito, `pag` pagos, `tr` transferencias, `ot` otros, `arq` arqueo | VERIFICADA |
| Persistencia | `localStorage` con la clave `caja-franco-demo-v1` (cierres nuevos, solo en ese navegador) | VERIFICADA |
| Funciones | 45 funciones JS: arqueo por billetes (`g-denoms`), conciliación de plataformas (`reconPlat`), gráficos SVG propios (`chartDias`, `chartDif`), alertas (`revisar`) | VERIFICADA |
| Fuente de datos | Planilla `NOVIEMBRE caja comercial franco 2026.xlsx`, una hoja por día. No está en el proyecto | DECLARADA |
| Publicación | Artifact privado en claude.ai y copia en `Escritorio\Proyectos\caja_comercial` (con `fuente/` y sus scripts) | DECLARADA (memoria) |

## Relación con PuntoV
- **No se conecta** a PuntoV ni a la base: usa los datos de la planilla. VERIFICADA.
- Modela lo que PuntoV resuelve a medias: plataformas de cobro (Pagoexpress, Caja Web, Wepa, Mini/Maxi carga), arqueo por denominaciones y control de errores. Ver [[caja-y-arqueo]].
- Reglas que trae, según la memoria del proyecto: saldo = inicial + ventas contado + cobranzas − egresos; plataforma: final = inicial − contado − crédito + pagos.
- **PROPUESTA:** si se construye un sistema propio, este prototipo es el módulo de caja. La lógica de ventas, stock y créditos sale de [[mapa-funcional]].
