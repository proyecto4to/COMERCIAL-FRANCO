---
id: "PV-OPS-MANTENIMIENTO"
titulo: "Mantenimiento de la bóveda"
tipo: "operacion"
nivel: 2
estado_conocimiento: "VERIFICADA"
confianza: "alta"
resumen: "Herramientas de la bóveda (todas notas .md con el código en bloques), cómo ejecutarlas con el lanzador, flujo incremental, detección de cambios y mapa de impacto."
tags: ["puntov/operacion", "mantenimiento"]
actualizado: "2026-11-29"
---

# Mantenimiento de la bóveda

**Todos los archivos de la bóveda son `.md`.** Cada herramienta es una nota con su código en un bloque (` ```python `, ` ```powershell ` o ` ```sql `). Las herramientas leen y escriben los datos (CSV y JSON) dentro de bloques de otras notas `.md`. No hay archivos `.py`, `.json` ni `.csv` sueltos: [[validar_boveda]] lo verifica.

## Cómo ejecutar una herramienta
Siempre desde la carpeta `PROJECT_VAULT`.

**Python** (PowerShell o Git Bash). El lanzador extrae el bloque `python` de la nota y lo ejecuta en modo aislado. Los argumentos van después de la ruta de la nota:
```text
python -I -c "import re,sys;p=sys.argv[1];sys.argv=sys.argv[1:];t=open(p,encoding='utf-8').read();m=re.search(r'(\x60{3,})python\n(.*?)\n\1(\n|$)',t,re.S);exec(compile(m.group(2),p,'exec'))" herramientas/<herramienta>.md <argumentos>
```

**PowerShell** ([[extraer_bd]]) y **SQL** ([[verificaciones]]): cada nota trae en su sección «Ejecutar» el comando de una línea que extrae el bloque y lo corre.

## Herramientas
| Herramienta | Argumentos | Lee | Escribe | Cuándo |
|---|---|---|---|---|
| [[extraer_exe]] | `../PuntoV.exe 05_ejecutable/_extraccion` | `PuntoV.exe` (solo lectura) | `exe_estructura.md`, `exe_cadenas.md` (redactados) | Exe nuevo |
| [[extraer_bd]] | `-Servidor -Base -Salida -FechaCorte` | Base montada (solo `SELECT`) | 29 notas `04_datos/_extraccion/*.md` (bloques CSV) | Respaldo nuevo |
| [[verificaciones]] | — | Base montada | Resultados en pantalla (VQ-01…VQ-23) | Respaldo nuevo; para actualizar cifras |
| [[generar_notas]] | `.` | Extracciones y [[modulos]] | Notas `PV-TAB-*`, `PV-VIS-*`, `PV-OBJ-*`, índices, menú, informes, brecha, SQL, API, mensajes y [[relaciones_generadas]] | Después de cualquier extracción |
| [[construir_grafo]] | `.` | Extracciones, [[modulos]], relaciones y notas | [[grafo-datos]] | Después de generar notas |
| [[generar_indice]] | `.` | Frontmatter de todas las notas | [[CONTEXT_INDEX_DATOS]] y los bloques automáticos de [[CONTEXT_INDEX]] y [[COVERAGE]] | Después de cualquier cambio en las notas |
| [[detectar_cambios]] | `. [--actualizar]` | Archivos del proyecto (fuera de la bóveda) y [[mapa_impacto]] | [[manifiesto]] (con `--actualizar`) | Al empezar cada sesión |
| [[validar_boveda]] | `.` | Toda la bóveda | [[validacion]] | Antes de cerrar una sesión |

Ninguna escribe fuera de `PROJECT_VAULT/`. Las de base de datos solo hacen `SELECT`.

## Flujo incremental
```mermaid
flowchart TD
  A[detectar_cambios] -->|nada cambió| Z[Fin]
  A -->|cambió el exe| B[extraer_exe] --> D[generar_notas]
  A -->|respaldo nuevo .rar o .bak| C[montar o restaurar → extraer_bd → verificaciones] --> D
  A -->|cambió un ini o el prototipo| M[editar la nota manual que indica mapa_impacto]
  D --> E[construir_grafo] --> F[generar_indice] --> G[validar_boveda]
  M --> F
  G --> H[CHANGELOG + COVERAGE + detectar_cambios --actualizar]
```

## Mapa de impacto
[[mapa_impacto]] asocia cada fuente del proyecto con las notas que dependen de ella. [[detectar_cambios]] lo usa para decir **qué notas revisar**, así no hay que reconstruir toda la bóveda. Las notas generadas se reescriben solas; las manuales se revisan a mano.

## Reglas
- No edites a mano las notas con `generado_por`: corregí la herramienta o [[modulos]].
- Toda cifra nueva tiene que salir de una consulta guardada (VQ-xx) o de una extracción.
- No se transcriben datos por persona (ver [[actores-y-roles]]).
- Anotá cada sesión en [[CHANGELOG]].
