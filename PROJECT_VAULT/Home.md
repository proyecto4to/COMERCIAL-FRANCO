---
id: "PV-HOME"
titulo: "Inicio · Comercial Franco / PuntoV"
tipo: "dashboard"
nivel: 0
estado_conocimiento: "VERIFICADA"
confianza: "alta"
resumen: "Tablero de inicio: accesos rápidos, KPIs automáticos, tablas vivas (Bases) de módulos, notas de análisis, herramientas e inbox, y leyenda de colores del grafo."
tags: ["tipo/moc", "tipo/dashboard", "puntov/navegacion"]
aliases: ["Inicio", "Dashboard", "Núcleo"]
cssclasses: ["dashboard"]
actualizado: "2026-11-29"
---

# 🧠 Comercial Franco · PuntoV — Núcleo

> [!quote] Proyecto de comprensión y posible reemplazo del sistema de gestión del comercio
> *«El conocimiento no se acumula: se conecta.»* Todo irradia desde acá, desde [[README]] y desde [[MASTER_CONTEXT]].

---

## 🚀 Accesos rápidos

| 🧭 Mapas | 📌 Estado | ⚙️ Sistema |
|---|---|---|
| [[mapa-funcional\|🧩 Mapa funcional]] · [[GRAFO\|🌌 Grafo]] | [[PROJECT_STATE\|📌 Estado actual]] | [[AGENTS\|🤖 Para agentes]] |
| [[INDICE_DATOS\|🗄️ Tablas y vistas]] · [[modelo-de-datos\|🧬 Modelo]] | [[registro-de-riesgos\|⚠️ Riesgos]] · [[deuda-tecnica\|🧱 Deuda]] | [[mantenimiento-de-la-boveda\|🔧 Mantenimiento]] |
| [[INDICE_EJECUTABLE\|🖥️ Pantallas del exe]] · [[menu-principal\|☰ Menú]] | [[UNKNOWNS\|❓ Desconocidos]] | [[CONTEXT_INDEX\|🗂️ Índice de contexto]] |
| [[arquitectura\|🏗️ Arquitectura]] · [[seguridad\|🛡️ Seguridad]] | [[CHANGELOG\|🕐 Cambios]] · [[COVERAGE\|📊 Cobertura]] | [[GLOSSARY\|📖 Glosario]] · [[SOURCES\|📚 Fuentes]] |

## 🌌 KPIs de la bóveda
<!-- AUTO:KPI:INICIO -->
| 🧩 Notas de análisis | 🗄️ Tablas | 🔎 Vistas | 🖥️ Objetos del exe | ⚠️ Riesgos | ❓ Desconocidos | 🔧 Herramientas | 📄 Notas totales |
|---|---|---|---|---|---|---|---|
| 52 | 60 | 61 | 109 | 17 | 16 | 8 | 340 |

*Actualizado el 2026-11-30 por [[generar_indice]]. Grafo: 587 nodos y 2.619 aristas.*
<!-- AUTO:KPI:FIN -->

## 🧩 Módulos funcionales
```base
filters:
  and:
    - file.inFolder("03_funcional")
views:
  - type: table
    name: Módulos funcionales
    order:
      - file.name
      - estado_conocimiento
      - confianza
      - resumen
```

## 📚 Notas de análisis
```base
filters:
  or:
    - file.folder == "01_contexto"
    - file.folder == "02_arquitectura"
    - file.folder == "04_datos"
    - file.folder == "05_ejecutable"
    - file.folder == "06_artefactos"
    - file.folder == "07_historia"
    - file.folder == "09_riesgos"
    - file.folder == "10_operacion"
views:
  - type: table
    name: Notas de análisis
    order:
      - file.name
      - file.folder
      - nivel
      - estado_conocimiento
      - resumen
```

## 📥 Bandeja de entrada (procesar)
Las notas nuevas que crees en Obsidian van a `00_sistema/inbox`. Un agente las clasifica en la carpeta que corresponde (ver [[AGENTS]]).
```base
filters:
  and:
    - file.inFolder("00_sistema/inbox")
views:
  - type: table
    name: Inbox
    order:
      - file.name
      - file.mtime
```

## 🔧 Herramientas
```base
filters:
  and:
    - file.inFolder("herramientas")
views:
  - type: table
    name: Herramientas
    order:
      - file.name
      - resumen
```

## 🎨 Colores de la vista gráfica
| Color | Qué agrupa |
|---|---|
| 🟡 Amarillo | MOCs y tableros (etiqueta `tipo/moc`): Home, README, índices, mapa funcional, grafo |
| 🟠 Naranja | Ejecutable: pantallas y análisis de `PuntoV.exe` (`05_ejecutable`) |
| 🔵 Azul | Datos: tablas, vistas, análisis y extracciones (`04_datos`) |
| 🟢 Verde | Módulos funcionales (`03_funcional`) |
| 🟣 Violeta | Riesgos y deuda técnica (`09_riesgos`) |
| ⚫ Gris | Historia, decisiones y bitácora (`07_historia`) |
| 🔘 Pizarra | Sistema: herramientas, estado, operación y plantillas |
| ⚪ Sin color | Contexto, arquitectura, artefactos y notas raíz |

## 📝 Plantillas y bitácora
- Plantillas (núcleo «Plantillas», carpeta `00_sistema/plantillas`): [[Plantilla - Nota de analisis]] · [[Plantilla - Riesgo o hallazgo]] · [[Plantilla - Decision]] · [[Plantilla - Bitacora]].
- «Abrir la nota de hoy» crea la bitácora del día en `07_historia/bitacora` con la plantilla de bitácora.

---
*Núcleo de la bóveda del proyecto. La versión para agentes está en [[CONTEXT_INDEX]] y [[CONTEXT_INDEX_DATOS]].*
