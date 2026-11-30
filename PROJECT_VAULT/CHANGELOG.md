---
id: "PV-CHANGELOG"
titulo: "Historial de actualización del conocimiento"
tipo: "historial"
nivel: 1
estado_conocimiento: "VERIFICADA"
confianza: "alta"
resumen: "Registro cronológico de cada sesión que creó o modificó la bóveda."
tags: ["puntov/historial"]
actualizado: "2026-11-29"
---

# CHANGELOG

## 2026-11-30 · v1.2 — TO-BE: Franco Gestión
**Nueva carpeta [[modernizacion|11_modernizacion]]** (TO-BE): [[arquitectura-to-be]], [[migracion-resultados]], [[equivalencia-y-decisiones]] y [[operacion-y-calidad]]. Resume el sistema nuevo construido en `C:UsersDell VostroFrancoGestion`. El original no se modificó.

**AS-IS ampliado** con hallazgos de la migración: Q-17 a Q-21 en [[calidad-de-datos]]:
- 4 vistas rotas en el propio SQL Server;
- saldos que la vista heredada calcula distinto;
- tres series de numeración de facturas;
- ajustes con cantidades atípicas;
- el 0 usado como «sin valor» en claves.

**Verificado:**
- capa A 61/61 tablas idénticas por SHA-256;
- capa B 60/60 entidades reconciliadas ida y vuelta;
- 8/8 controles de negocio;
- 80 pruebas automáticas y 5 E2E con accesibilidad;
- revisión independiente de seguridad: 0 hallazgos críticos ni altos; 13 medios y bajos, corregidos o documentados;
- recuperación de respaldo probada;
- `npm audit` sin vulnerabilidades.

## 2026-11-29 · v1.1 — revisión independiente, todo en Markdown y Obsidian
**Revisión independiente (8/10):** se corrigieron todas las deficiencias altas y medias. Detalle en [[INFORME_VALIDACION]].
- Privacidad: los datos por persona se reemplazaron por agregados y se enmascararon nombres de equipo que parecen de persona.
- U-014 resuelta con VQ-22; nuevas U-016 y U-017; VQ-02 y VQ-07 con fechas relativas; VQ-23 (borrados por año).
- Brecha exe-base como cota superior: **hasta 231** (35 nombres de formularios descontados). Grafo sin dependencias falsas.
- `MIXTA` en el frontmatter (30 notas) y `estado_mas_debil` en el índice.

**Todo `.md` (pedido del usuario):** CSV, JSON, Python, PowerShell y SQL viven en bloques de código. Hay herramientas con lanzador, `CONTEXT_INDEX_DATOS`, `grafo-datos`, `modulos`, `mapa_impacto`, `manifiesto`, `relaciones_generadas` y `validacion`. El validador marca como error cualquier archivo que no sea `.md`.

**Obsidian (pedido del usuario):** `.obsidian/` replica la configuración de MI BOVEDA (núcleo, tema, paneles, vista gráfica con colores). Se agregaron [[Home]] con Bases y KPIs, marcadores, plantillas (`00_sistema/plantillas`), inbox (`00_sistema/inbox`) y bitácora (`07_historia/bitacora`). Se borró por error el `.obsidian/` que había creado Obsidian y quedó reemplazado.


## 2026-11-29 · Creación de la bóveda (v1.0)
**Alcance:** carpeta `COMERCIAL-FRANCO` completa, base montada y recursos `C:\PuntoV`.

**Hecho:**
- Inventario con hashes, flujos alternativos y procedencia; historial git; visibilidad del remoto.
- Ingeniería inversa estática del exe: cabeceras, 109 objetos, 1.125 controles, 64 Declares, 16 componentes, datos de 99 formularios, menú, 187 `.rpt` y cadenas redactadas.
- Extracción completa de la base: 60 tablas, 61 vistas, 30 procedimientos `dt_*`, índices, FK, dependencias, perfiles, completitud y catálogos.
- 21 consultas de verificación (VQ-01…VQ-21); corrección de VQ-01 (de 9 a 11 vistas renombradas).
- Notas generadas: 60 tablas, 61 vistas, 109 objetos, índices, brecha, SQL, API, mensajes y menú.
- Notas de análisis: contexto, arquitectura, 12 de funcional, datos, historia, riesgos y operación.
- Grafo de conocimiento (JSON + Mermaid), índice de contexto (MD + JSON), scripts de mantenimiento, validación automática e independiente.

**Correcciones a lo dicho antes en la conversación:**
- Cuentas por cobrar: **Gs 110,8 M** (VQ-02), no Gs 205,8 M. El cálculo anterior no descontaba pagos parciales.
- Objetos que espera el exe y faltan en la base: hasta 231, descontadas las variantes de mayúsculas y 35 nombres que son de formularios del exe (en la conversación se dijo 269).
- El fabricante aparece en el exe como TURING INFORMATICA; «EGsys» es el nombre en `S_Parametro`.

**Cambios del entorno del proyecto detectados:** la carpeta se renombró de `COMERCIALFRANCO` a `COMERCIAL-FRANCO`; se agregaron el repositorio git y `HTML_FRANCO`.
