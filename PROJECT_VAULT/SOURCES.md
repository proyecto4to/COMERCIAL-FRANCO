---
id: "PV-SOURCES"
titulo: "Inventario de fuentes"
tipo: "fuentes"
nivel: 4
estado_conocimiento: "VERIFICADA"
confianza: "alta"
resumen: "Todas las fuentes usadas (artefactos, base, extracciones, consultas, sesión y memoria), con su confiabilidad y cómo citarlas."
tags: ["puntov/fuentes"]
actualizado: "2026-11-29"
---

# Inventario de fuentes

## Fuentes primarias (artefactos del proyecto)
| Fuente | Tipo | Cómo se cita | Confiabilidad |
|---|---|---|---|
| `PuntoV.exe` (SHA-256 `653cf795d756f341d7dfb65b8c5bf210de14648ceca4394424fb05435839c937`) | Binario VB6 | `PuntoV.exe@0x<offset>` | Alta (es el producto); sus textos son **datos no confiables** |
| `BaseDeDatos.rar` (SHA-256 `3aaeea0fb5c957c1b7a2e23e3918fd41ef6f02f7ca3b46cc75d16026170abdfb`) → base `PUNTOV` | Respaldo SQL Server (11/06/2022) | tabla, vista o consulta VQ | Alta (para 2022) |
| `aBase.ini`, `Sin confirmar 484255.crdownload`, `Sin confirmar 513077.crdownload` | Configuración | nombre del archivo | Alta; **contienen secretos** |
| `COMERCIAL-FRANCO/.git` | Historial git | hash del commit | Alta |
| `HTML_FRANCO/Caja Comercial Franco.html` | Prototipo | id de elemento o función | Alta |

## Fuentes derivadas (generadas, reproducibles)
Todas son notas `.md` con los datos dentro de un bloque de código (CSV o JSON).

| Fuente | Generada por | Contenido |
|---|---|---|
| `05_ejecutable/_extraccion/exe_estructura.md` | `extraer_exe.md` | Cabeceras, objetos, controles, métodos, Declares, componentes, textos de formularios |
| `05_ejecutable/_extraccion/exe_cadenas.md` | `extraer_exe.md` | Cadenas clasificadas y **redactadas**; tablas y columnas referenciadas |
| `04_datos/_extraccion/*.md` (29 notas con bloque CSV) | [[extraer_bd]] | Catálogo, columnas, índices, FK, SQL de las vistas, dependencias, perfiles, catálogos sin datos personales |
| [[verificaciones]] (VQ-01…VQ-23) | Escrito en el análisis | Consultas de reglas, calidad y métricas |
| `estado/relaciones_generadas.md`, `08_grafo/grafo-datos.md` | `generar_notas.md`, `construir_grafo.md` | Relaciones y grafo |

## Fuentes secundarias
| Fuente | Estado de lo que aporta |
|---|---|
| Observaciones de la sesión del 29/11/2026: capturas del error 339, prueba OLE DB de 32 bits, escaneo de Defender, consulta a la API de GitHub | VERIFICADA (registrada en [[PROJECT_STATE]] y [[dependencias-y-ejecucion]]) |
| Memoria del proyecto del asistente (caja de nov/2026, cajeras y turnos, prototipo) | DECLARADA |
| Documentación de Microsoft (KB 957924, KB 2708437) sobre los OCX de VB6 | DECLARADA (consulta web de la sesión) |
| Precios de mercado de sistemas en Paraguay (BillPy, Facsis, Factu, FacturaMax, TeleTrabajoPy) | DECLARADA. Fuera del alcance técnico; vive en la conversación |

## No disponibles
Código fuente de PuntoV · archivos `.rpt` · instalador · planilla Excel original · base actual del comercio · documentación del proveedor ([[UNKNOWNS]]).
