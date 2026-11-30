---
id: "PV-COVERAGE"
titulo: "Cobertura del análisis"
tipo: "cobertura"
nivel: 1
estado_conocimiento: "VERIFICADA"
confianza: "alta"
resumen: "Qué se analizó, en qué profundidad, con denominadores explícitos; recursos excluidos, inaccesibles y pendientes; dimensiones cubiertas."
tags: ["puntov/cobertura"]
actualizado: "2026-11-29"
---

# Cobertura del análisis

**No hay cobertura del 100 %.** Hay recursos ausentes (`.rpt`, fuentes, base actual), la lógica nativa no se descompiló y el exe no se pudo ejecutar.

## Recursos
| Recurso | Estado del análisis | Motivo o detalle |
|---|---|---|
| `PuntoV.exe` | **Parcial**: estructura completa, cadenas, 2 ejecuciones; sin lógica | Código nativo |
| `BaseDeDatos.rar` → `PUNTOV` | **Completo** (esquema, SQL, perfiles, 21 consultas) | — |
| `aBase.ini` y los 2 `.crdownload` | Completo | Secretos sin transcribir |
| Repositorio `COMERCIAL-FRANCO/` | Completo (log, árbol, remoto, visibilidad) | — |
| `HTML_FRANCO/…html` | Estructura y datos (no se auditó cada fórmula JS) | Artefacto propio, ya conocido |
| `.git/objects` | Excluido | Duplica archivos ya analizados |
| Planilla Excel de noviembre, `Proyectos\caja_comercial\fuente` | Excluido (fuera de la carpeta) | Solo se conoce por la memoria |
| 187 `.rpt`, OCX, `CopiaSegRestaurar.exe`, instalador | **Inaccesible** | No están en el proyecto |
| Servidores remotos (DAVORIO e ini remoto) | **Excluido a propósito** | Sin autorización ([[decisiones]] D-A07) |
| Base actual del comercio (2022–2026) | **Inaccesible** | [[UNKNOWNS]] U-001 |

## Métricas
<!-- AUTO:METRICAS:INICIO -->
Calculado el 2026-11-30 por `herramientas/generar_indice.md` (denominadores explícitos).

| Dimensión | Analizado | Total | Cobertura | Nota |
|---|---|---|---|---|
| Tablas con nota atómica | 60 | 60 | 100,0 % | esquema + perfiles |
| Vistas con nota y SQL | 61 | 61 | 100,0 % | definición completa |
| Procedimientos documentados | 30 | 30 | 100,0 % | todos `dt_*` (1 nota agrupada) |
| Columnas con completitud medida | 551 | 552 | 99,8 % | excluye image/text |
| Objetos del exe con nota | 109 | 109 | 100,0 % | estructura, no lógica |
| Formularios con textos de interfaz recuperados | 99 | 99 | 100,0 % | heurística |
| Procedimientos del exe con nombre | 134 | 1.351 | 9,9 % | código nativo: el resto no tiene nombre |
| Lógica del exe descompilada | 0 | 1.351 | 0,0 % | limitación declarada |
| Cadenas del exe clasificadas | 3.510 | 34.076 | 10,3 % | el resto no se guarda (seguridad) |
| Informes `.rpt` analizados | 0 | 187 | 0,0 % | archivos ausentes |
| Ejecución dinámica de módulos | 0 | 11 | 0,0 % | el exe no arranca (OCX) |

**Grafo:** 587 nodos y 2.619 aristas. **Riesgos:** 17. **Desconocidos:** 16 (contradicciones abiertas: 1). **Menciones de estado en notas de análisis:** VERIFICADA 205, INFERIDA 95, DESCONOCIDA 18, DECLARADA 16, PROPUESTA 12, CONTRADICTORIA 6, PLANIFICADA 4, OBSOLETA 4.
<!-- AUTO:METRICAS:FIN -->

## Dimensiones del conocimiento
| Dimensión | Cobertura | Nota |
|---|---|---|
| Propósito, contexto, dominio, actores | Alta | [[naturaleza-del-proyecto]], [[dominio-y-negocio]], [[actores-y-roles]] |
| Arquitectura, configuración, dependencias, despliegue | Alta | `02_arquitectura/` |
| Funcionalidades y reglas de negocio | Media-alta: reglas de las vistas verificadas; las del código nativo, desconocidas | `03_funcional/` |
| Datos: modelo, códigos, calidad, métricas | Alta (hasta 2022) | `04_datos/` |
| Interfaz (menús, pantallas, atajos) | Media: textos sí; comportamiento no | `05_ejecutable/` |
| Seguridad y privacidad | Alta (estática) | [[seguridad]] |
| Historia y decisiones | Media-alta | `07_historia/` |
| Riesgos y deuda técnica | Alta | `09_riesgos/` |
| Rendimiento, concurrencia, escalabilidad | **Baja**: un solo SQL Server con pocas cajas; sin mediciones | No aplica medirlo sin ejecución |
| Pruebas | **No aplica**: no hay suite de pruebas ni fuentes | — |
| Licenciamiento | Media: activación por equipo inferida; software de terceros | [[administracion-y-utilidades]], [[repositorio-git]] |
| Operación y mantenimiento de la bóveda | Alta | `10_operacion/` |

## Afirmaciones pendientes de comprobar
Las marcadas como INFERIDA de confianza media o baja, y todas las de [[UNKNOWNS]]. La contradicción abierta es U-006; U-014 se resolvió con VQ-22.
