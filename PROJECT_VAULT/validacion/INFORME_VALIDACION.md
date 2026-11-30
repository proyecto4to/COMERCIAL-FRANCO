---
id: "PV-VALIDACION"
titulo: "Informe de validación y registro de limitaciones"
tipo: "validacion"
nivel: 1
estado_conocimiento: "VERIFICADA"
confianza: "alta"
resumen: "Resultado de la validación automática y de la revisión independiente (8/10 antes de corregir), deficiencias corregidas, diferencias detectadas y limitaciones que siguen vigentes."
fuentes: ["estado/validacion.md", "herramientas/validar_boveda.md"]
tags: ["puntov/validacion"]
actualizado: "2026-11-29"
---

# Informe de validación (29/11/2026)

## 1. Validación automática — [[validar_boveda]]
| Control | Resultado |
|---|---|
| Todos los archivos de la bóveda son `.md` (excepto la configuración de Obsidian en `.obsidian/`) | ✅ 334 de 334 |
| Frontmatter con `id`, `titulo`, `tipo`, `nivel`, `resumen`, `estado_conocimiento`, `actualizado` | ✅ |
| Identificadores únicos | ✅ |
| Enlaces internos que resuelven (fuera de los bloques de código) | ✅ |
| Bloques de código cerrados | ✅ |
| Secretos y datos personales (contraseñas, IPs, correos, teléfonos, RUC o CI de personas) | ✅ ninguno sin redactar. Los hallazgos se informan sin transcribir el valor |
| Una nota por cada tabla (60), vista (61) y objeto del exe (109) | ✅ |
| Notas huérfanas | ✅ ninguna |

Detalle de la última corrida: [[validacion]].

## 2. Revisión independiente
**Método:** un agente sin contexto previo leyó solo la bóveda siguiendo [[AGENTS]]. Contestó 10 preguntas de comprensión, contrastó afirmaciones con la base (solo `SELECT`) y con las extracciones, y revisó calidad, secretos y datos personales.
**Resultado antes de corregir: «Sí, con salvedades» — 8/10.** Contestó las 10 preguntas solo con la bóveda (8 fáciles y 2 de dificultad media) y las cifras contrastadas coincidieron con la base.

### Diferencias contra las fuentes (corregidas)
| Afirmación | Era | Ahora |
|---|---|---|
| Facturas impresas desde 2020 | 97–99 % | **96–99 %** (2020: 96,4 %) |
| Facturas con arqueo desde 2020 | 100 % | **99,9–100 %** |
| Extracciones de la base | «30 archivos CSV» | **29 notas `.md` con bloque CSV** |
| Dependencias `lee` del grafo | 3 falsas, tomadas del encabezado de vistas renombradas | Se quitan los encabezados: **306 relaciones** |

### Deficiencias y su estado
| ID | Deficiencia | Severidad | Corrección | Estado |
|---|---|---|---|---|
| A1 | Nombres de empleados ligados al largo de su clave y a sus borrados | Alta | Solo agregados: `claves_agregado.md`, borrados por año (VQ-23); nombres de equipo de persona enmascarados (`E***`) | ✅ Corregida |
| A2 | La actualización con un respaldo nuevo no cubría el `.bak`, tenía fechas fijas y el mapa de impacto estaba incompleto | Alta | `RESTORE … WITH MOVE` en [[entorno-de-analisis]]; VQ-02 y VQ-07 relativas; `-FechaCorte` en [[extraer_bd]]; [[mapa_impacto]] completo y con regla para `*.bak` | ✅ Corregida |
| M1 | 3 dependencias falsas en el grafo | Media | Se quita el encabezado `CREATE VIEW` antes de buscar referencias | ✅ Corregida |
| M2 | «266 objetos ausentes» presentado como hecho | Media | «**Hasta 231**» como cota superior INFERIDA, descontando 35 nombres de formularios | ✅ Corregida |
| M3 | Estado de `TipoEstado` sin evidencia por valor | Media | N y A VERIFICADOS, S INFERIDO; se aclaran las 410 N sin detalle | ✅ Corregida |
| M4 | U-014 se podía resolver | Media | VQ-22: 273 cuotas pendientes de facturas cobradas o anuladas; cartera de Gs 110,8 M a 124,0 M | ✅ Resuelta |
| M5 | El estado del frontmatter no servía para filtrar | Media | `MIXTA` en 30 notas y `estado_mas_debil` en [[CONTEXT_INDEX_DATOS]] | ✅ Corregida |
| M6 | Un desconocido sin registrar | Media | U-016 (y U-017) en [[UNKNOWNS]] | ✅ Corregida |
| B1 | Rutas citadas que no existían (`validacion/`, «métricas» en `estado/`) | Baja | Existen y el README las describe bien | ✅ Corregida |
| B2 | Conteos que no cuadraban (formularios, OCX, cadenas) | Baja | 98 formularios + 1 control = 99 entradas GUI; «no instalados»; 53 cadenas vacías | ✅ Corregida |
| B3 | El ranking de nodos prometido no existía | Baja | `estadisticas.top_dependidos` en [[grafo-datos]] | ✅ Corregida |
| B4 | 13 enlaces sin escapar dentro de tablas y 17 objetos sin propósito | Baja | Escapado en el generador; propósitos curados (0 sin propósito) | ✅ Corregida |
| B5 | Índice JSON pesado y estimación de tokens | Baja | Una nota por línea; incorporación ≈ 5.000 tokens | ✅ Corregida |
| B6 | `modulos` vacío en las notas transversales | Baja | Se documenta en [[AGENTS]]; es intencional | ➖ Se mantiene |

### Identificadores que se mantienen a propósito
`CIATER` (empresa de una instalación anterior, evidencia del rubro ganadero), `BLASTEC` (equipo de análisis del usuario, necesario en `aBase.ini`) y «FRANCO ISLA» (localidad del comercio). Ninguno es dato personal de clientes ni de empleados.

## 3. Cambios estructurales posteriores (pedidos por el usuario)
- **Todo en `.md`:** los datos (CSV y JSON) y las herramientas (Python, PowerShell, SQL) pasaron a bloques de código dentro de notas. Las herramientas se ejecutan con un lanzador de una línea ([[mantenimiento-de-la-boveda]]). La cadena completa se volvió a correr desde las notas `.md` y dio los mismos resultados.
- **Obsidian como MI BOVEDA:** la configuración de `.obsidian/` replica la bóveda personal: plugins del núcleo, tema, paneles, barra lateral y vista gráfica con grupos de colores y las mismas fuerzas. Se agregaron [[Home]] con Bases y KPIs, marcadores, plantillas, inbox y bitácora diaria. Durante la conversión se borró por error la carpeta `.obsidian/` que Obsidian había creado al abrir la bóveda; quedó reemplazada por esta configuración.

## 4. Limitaciones vigentes (registro)
| Limitación | Impacto | Estado |
|---|---|---|
| No hay código fuente; la lógica nativa del exe no se descompiló (1.217 de 1.351 procedimientos sin nombre) | Algoritmos de stock, intereses en factura, impresión y activación DESCONOCIDOS | Vigente ([[UNKNOWNS]] U-011) |
| El exe no se pudo ejecutar (faltan 9 OCX) | Sin análisis dinámico de los módulos | Vigente |
| Faltan los 187 `.rpt` | Fórmulas de los informes sin verificar | Vigente (U-004) |
| La base es de jun/2022 | Las métricas no reflejan 2022–2026 | Vigente (U-001) |
| No se accedieron los servidores remotos | Exposición de R-005 no confirmada | Decisión (D-A07) |
| Jerarquía de menús y textos de interfaz por heurística | Confianza media en [[menu-principal]] | Vigente |
| Las tablas Bases de [[Home]] no se vieron renderizadas desde el análisis (no hay acceso a la interfaz de Obsidian) | Si alguna sintaxis falla, Obsidian muestra el error en ese bloque | Para verificar al abrir |
| La revisión independiente no se repitió después de las correcciones | Las correcciones se verificaron con el validador y consultas, no con un segundo revisor | Pendiente opcional |
