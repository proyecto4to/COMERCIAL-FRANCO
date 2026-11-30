---
id: "PV-README"
titulo: "PROJECT_VAULT · Comercial Franco / PuntoV"
tipo: "navegacion"
nivel: 0
estado_conocimiento: "VERIFICADA"
confianza: "alta"
resumen: "Qué es esta bóveda, cómo está organizada, cómo leerla por niveles y qué convenciones usa."
tags: ["puntov/navegacion", "tipo/moc"]
actualizado: "2026-11-29"
---

# PROJECT_VAULT · Comercial Franco / PuntoV

Esta bóveda reúne el conocimiento del proyecto `COMERCIAL-FRANCO`: el sistema de gestión **PuntoV**, que usa el comercio «FRANCO COMERCIAL» en Paraguay. El sistema es de terceros, está hecho en Visual Basic 6 sobre SQL Server y no tenemos su código fuente. En la carpeta hay, además, su base de datos, su configuración, un repositorio git y un prototipo web de caja hecho por el usuario.

Sirve para que **una persona o un agente que no participó del análisis** entienda el proyecto y siga trabajando sin depender de conversaciones anteriores.

## Por dónde empezar

| Si necesitás… | Leé |
|---|---|
| Un tablero para navegar en Obsidian | [[Home]] (se abre al iniciar) |
| Ubicarte en 2 minutos | [[MASTER_CONTEXT]] → [[PROJECT_STATE]] |
| Encontrar la nota justa para una pregunta | [[CONTEXT_INDEX]] (tabla de ruteo) o `CONTEXT_INDEX_DATOS.md` |
| Trabajar como agente | [[AGENTS]] |
| Saber qué no se sabe | [[UNKNOWNS]] |
| Ver de dónde sale cada dato | [[SOURCES]] |
| Saber cuánto se analizó | [[COVERAGE]] |

## Niveles de contexto

| Nivel | Para qué | Notas |
|---|---|---|
| 0 · Descubrimiento | Saber qué es y orientarse | README, [[CONTEXT_INDEX]], [[AGENTS]] |
| 1 · Contexto global | Propósito, arquitectura, estado, restricciones | [[MASTER_CONTEXT]], [[PROJECT_STATE]], [[GLOSSARY]], [[UNKNOWNS]] |
| 2 · Especializado | Un módulo, un componente, un tema | `01_contexto` … `10_operacion` |
| 3 · Tarea | Una tabla, un formulario, una regla concreta | `04_datos/tablas`, `05_ejecutable/objetos` |
| 4 · Evidencia | Fuentes crudas y SQL completo | `04_datos/vistas`, `*/_extraccion`, [[SOURCES]] |

Cada nota declara su `nivel` y un `resumen` de una línea en el frontmatter. Así un agente puede elegir qué leer sin abrir todo.

## Estructura

```
PROJECT_VAULT/
├── README · MASTER_CONTEXT · PROJECT_STATE · CONTEXT_INDEX (+ CONTEXT_INDEX_DATOS) · AGENTS
├── GLOSSARY · SOURCES · UNKNOWNS · CHANGELOG · COVERAGE
├── 01_contexto/      naturaleza, negocio, actores, inventario de artefactos
├── 02_arquitectura/  arquitectura, aBase.ini, dependencias y ejecución, seguridad
├── 03_funcional/     mapa funcional y 11 módulos
├── 04_datos/         modelo, códigos, calidad, métricas · tablas/ (60) · vistas/ (61) · _extraccion/
├── 05_ejecutable/    estructura VB6, menú, informes, brecha, SQL, API · objetos/ (109) · _extraccion/
├── 06_artefactos/    repositorio git, prototipo de caja HTML
├── 07_historia/      línea de tiempo, decisiones
├── 08_grafo/         GRAFO (Mermaid), grafo-datos (JSON), modulos (JSON curado)
├── 09_riesgos/       registro de riesgos, deuda técnica
├── 10_operacion/     entorno de análisis (cambios en la PC), mantenimiento de la bóveda
├── herramientas/     herramientas como notas .md con el código en bloques (Python, PowerShell, SQL)
├── estado/           manifiesto de fuentes, mapa de impacto, relaciones generadas, resultado de la validación
└── validacion/       informe de validación
```

## Uso en Obsidian
Abrí la carpeta `PROJECT_VAULT` como bóveda. Tiene la misma configuración que tu bóveda personal: los mismos plugins del núcleo, el tema, la vista gráfica con grupos de colores (leyenda en [[Home]]), marcadores, plantillas (`00_sistema/plantillas`), bandeja de entrada (`00_sistema/inbox`) y bitácora diaria (`07_historia/bitacora`). No requiere plugins de la comunidad: las tablas vivas de [[Home]] usan **Bases**, que viene con Obsidian.
La carpeta `.obsidian/` es configuración de la aplicación, no contenido. Hay una copia restaurable en [[configuracion-obsidian]]. Es la única excepción a la regla de «todo `.md`», y el validador la ignora.

## Convenciones

- **Identificadores:** `PV-<ÁREA>-<nombre>`. En las notas generadas, el nombre de archivo es el propio id (`PV-TAB-T_FacturaCliente`). Esto evita choques entre una tabla y el formulario que se llama igual.
- **Estado de cada afirmación:** `VERIFICADA`, `INFERIDA`, `DECLARADA`, `PROPUESTA`, `PLANIFICADA`, `CONTRADICTORIA`, `OBSOLETA` o `DESCONOCIDA`, más la confianza (`alta`, `media` o `baja`). La evidencia se cita como `ev:` con ruta, offset del binario (`PuntoV.exe@0x…`) o consulta (`VQ-xx` en [[verificaciones]]). En el frontmatter, `MIXTA` indica que la nota combina afirmaciones con estados distintos; [[CONTEXT_INDEX_DATOS]] trae el estado más débil de cada nota.
- **Notas generadas** (`generado_por` en el frontmatter): se reescriben con los scripts. No las edites a mano; si hace falta, corregí el script o `08_grafo/modulos.md`.
- **Secretos y datos personales:** no se guardan. Las contraseñas, IPs de servidores y credenciales aparecen como `[REDACTADO]`. De clientes y proveedores solo hay conteos y perfiles.
- Formato compatible con Obsidian (wikilinks, frontmatter YAML, tags `puntov/...` y `modulo/...`). Sin plugins obligatorios.
- **Todo es Markdown:** cada archivo de la bóveda es `.md`. Los datos (CSV, JSON) y el código (Python, PowerShell, SQL) viven en bloques de código de su nota, y las herramientas los leen y escriben ahí. Para ejecutar una herramienta, ver [[mantenimiento-de-la-boveda]]. El validador marca como error cualquier archivo que no sea `.md`.
