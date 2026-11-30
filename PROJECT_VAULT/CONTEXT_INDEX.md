---
id: "PV-INDEX"
titulo: "Índice de contexto"
tipo: "navegacion"
nivel: 0
estado_conocimiento: "VERIFICADA"
confianza: "alta"
resumen: "Tabla de ruteo por tipo de pregunta y listado de todas las notas con nivel, resumen y costo en tokens; versión programática en CONTEXT_INDEX_DATOS.md."
tags: ["puntov/navegacion", "indice", "tipo/moc"]
actualizado: "2026-11-29"
---

# Índice de contexto

## Ruteo por pregunta (leer solo lo indicado)
| Si la pregunta es sobre… | Nivel 1–2 | Nivel 3–4 (solo si hace falta) |
|---|---|---|
| Qué es el proyecto o su estado | [[MASTER_CONTEXT]], [[PROJECT_STATE]] | [[inventario-de-artefactos]] |
| Por qué PuntoV no arranca o cómo hacerlo andar | [[dependencias-y-ejecucion]] | [[api-y-componentes]], [[configuracion-abase-ini]] |
| Cómo se conecta o qué hay en `aBase.ini` | [[configuracion-abase-ini]] | [[arquitectura]] |
| Arquitectura o tecnologías | [[arquitectura]] | [[estructura-del-ejecutable]] |
| Una regla de negocio (IVA, cuotas, arqueo…) | [[mapa-funcional]] → nota del módulo | `04_datos/vistas/PV-VIS-*` (SQL exacto) |
| Una tabla o columna | [[modelo-de-datos]], [[codigos-y-estados]] | `04_datos/tablas/PV-TAB-<tabla>` |
| Una pantalla o formulario | [[INDICE_EJECUTABLE]], [[menu-principal]] | `05_ejecutable/objetos/PV-OBJ-<objeto>` |
| Cifras del negocio | [[metricas-del-negocio]] | `herramientas/verificaciones.md` (VQ-xx) |
| Errores en los datos | [[calidad-de-datos]] | VQ-xx, `04_datos/_extraccion/` |
| Seguridad, credenciales o privacidad | [[seguridad]], [[registro-de-riesgos]] | [[sql-embebido]] |
| Qué cambió entre el exe 2026 y la base 2022 | [[brecha-exe-vs-base]] | [[sql-embebido]], [[fiscal-paraguay]] |
| Historia o por qué es así | [[linea-de-tiempo]], [[decisiones]] | `04_datos/_extraccion/objetos.md` |
| Reemplazar o reconstruir el sistema | [[mapa-funcional]], [[deuda-tecnica]], [[prototipo-caja-html]] | notas de módulos |
| Relaciones e impacto de un cambio | [[GRAFO]] | `08_grafo/grafo-datos.md` |
| Qué no se sabe | [[UNKNOWNS]] | — |
| Cómo actualizar la bóveda | [[mantenimiento-de-la-boveda]], [[AGENTS]] | `herramientas/` |
| Cuánto se analizó | [[COVERAGE]] | `estado/validacion.md` |

## Recuperación programática
[[CONTEXT_INDEX_DATOS]] tiene, una por línea dentro de un bloque JSON, para cada nota: `id`, `ruta`, `titulo`, `tipo`, `nivel`, `modulos`, `estado_conocimiento`, `confianza`, `resumen`, `tags`, `generada`, `tokens_aprox`, `estados_presentes` y `estado_mas_debil`. Se puede buscar con grep sin cargarlo entero. Filtrá por `modulos` (p. ej. `caja`) y `nivel <= 2` para armar un contexto de tarea barato.

## Listado completo
<!-- AUTO:INDICE:INICIO -->
Generado el 2026-11-30 por `herramientas/generar_indice.md`. 340 notas (52 de análisis, 238 generadas, 8 herramientas y 38 de datos), ~701.139 tokens en total.

### Notas de análisis
| Nivel | Nota | Tipo | Resumen | ~tokens |
|---|---|---|---|---|
| 0 | [[AGENTS]] | navegacion | Protocolo de incorporación para cualquier agente de IA: orden de lectura, ruteo por pregunta, reglas de seguridad, cómo actualizar y trampas conocidas. | 1317 |
| 0 | [[CONTEXT_INDEX]] | navegacion | Tabla de ruteo por tipo de pregunta y listado de todas las notas con nivel, resumen y costo en tokens; versión programática en CONTEXT_INDEX_DATOS.md. | 5094 |
| 0 | [[Home]] | dashboard | Tablero de inicio: accesos rápidos, KPIs automáticos, tablas vivas (Bases) de módulos, notas de análisis, herramientas e inbox, y leyenda de colores del grafo. | 1028 |
| 0 | [[README]] | navegacion | Qué es esta bóveda, cómo está organizada, cómo leerla por niveles y qué convenciones usa. | 1370 |
| 1 | [[modernizacion]] | moc | Mapa de la reconstrucción de PuntoV como Franco Gestión (web en la LAN con Node 24 y PostgreSQL 18): arquitectura, migración verificada, equivalencia funcional, decisiones pendientes, calidad y operación. | 495 |
| 1 | [[CHANGELOG]] | historial | Registro cronológico de cada sesión que creó o modificó la bóveda. | 1058 |
| 1 | [[COVERAGE]] | cobertura | Qué se analizó, en qué profundidad, con denominadores explícitos; recursos excluidos, inaccesibles y pendientes; dimensiones cubiertas. | 1078 |
| 1 | [[GLOSSARY]] | glosario | Términos del negocio paraguayo, del sistema PuntoV y del análisis técnico usados en la bóveda. | 949 |
| 1 | [[MASTER_CONTEXT]] | contexto | Qué es el proyecto, para qué existe, con qué está hecho, cómo funciona, en qué estado está y qué riesgos tiene, en una página. | 1195 |
| 1 | [[PROJECT_STATE]] | estado | Estado comprobado al 29/11/2026: qué funciona, qué está bloqueado, qué se cambió en la PC y próximos pasos priorizados. | 1074 |
| 1 | [[UNKNOWNS]] | pendientes | 16 preguntas abiertas (U-001…U-017; U-014 resuelta) con hipótesis, impacto y cómo resolverlas; incluye la contradicción abierta U-006. | 1073 |
| 1 | [[INFORME_VALIDACION]] | validacion | Resultado de la validación automática y de la revisión independiente (8/10 antes de corregir), deficiencias corregidas, diferencias detectadas y limitaciones que siguen vigentes. | 1696 |
| 2 | [[actores-y-roles]] | contexto | Quién usa, mantiene, regula y analiza el sistema: dueño, cajeras, soporte del proveedor, DNIT y el usuario analista; sin datos personales. | 762 |
| 2 | [[dominio-y-negocio]] | contexto | Comercio multirrubro paraguayo: farmacia, electrodomésticos y ferretería; contado y crédito con cuotas; cobro de servicios (Pagoexpress, cargas); reglas fiscales de Paraguay. | 784 |
| 2 | [[inventario-de-artefactos]] | inventario | Cada archivo y carpeta del proyecto con tamaño, fechas, hash, función y nivel de análisis recibido; duplicados y recursos relacionados. | 824 |
| 2 | [[naturaleza-del-proyecto]] | contexto | Clasificación con evidencia: proyecto de análisis y posible reemplazo de un sistema legado de terceros (VB6 + SQL Server), con prototipo propio. | 793 |
| 2 | [[arquitectura]] | arquitectura | Cliente VB6 nativo (MDI) de dos capas sobre SQL Server vía ADO/OLE DB; Crystal Reports por ODBC; lógica en el exe y en 61 vistas; integraciones web y una conexión remota embebida. | 1164 |
| 2 | [[configuracion-abase-ini]] | configuracion | Formato, claves y significado de aBase.ini; las tres variantes del proyecto (local, remota, adaptada); TIPO → proveedor OLE DB verificado. | 929 |
| 2 | [[dependencias-y-ejecucion]] | dependencia | Qué necesita PuntoV para ejecutarse, qué hay y qué falta en la PC de análisis, resultado de las pruebas de ejecución y procedimiento para dejarlo funcionando. | 891 |
| 2 | [[seguridad]] | seguridad | Hallazgos de seguridad con evidencia: credenciales embebidas y de terceros, claves débiles en texto plano, SQL concatenado, operaciones destructivas, TLS sin validar y política de secretos de la bóveda. | 1094 |
| 2 | [[administracion-y-utilidades]] | modulo | Copias de seguridad, crear/restaurar base, parámetros, diccionario, cotizaciones, activación, consola SQL y el submenú de soporte con operaciones destructivas. | 822 |
| 2 | [[caja-y-arqueo]] | modulo | Turnos de caja (T_Arqueo) desde el 25/10/2019; composición del arqueo (contado − egresos); egresos por tipo; Pagoexpress y cargas como productos; relación con la planilla 2026 y el prototipo. | 936 |
| 2 | [[compras-y-proveedores]] | modulo | Facturas de compra (contado/crédito) que alimentan stock y costo; 70 proveedores; pagos a proveedores casi no se registran; error de carga de 2017 que distorsiona totales. | 657 |
| 2 | [[creditos-y-cobranzas]] | modulo | Cuotas de ventas a crédito, intereses moratorio (3 %) y punitorio (0,2 % diario), recibos imputados a facturas, saldos por cobrar verificados (Gs 110,8 M). | 975 |
| 2 | [[fiscal-paraguay]] | modulo | IVA incluido (10 %, 5 %, exentas) con fórmulas verificadas; timbrado y numeración; RG 90 y factura electrónica SIFEN presentes solo en el exe de 2026. | 820 |
| 2 | [[informes]] | modulo | Menú Informes con 13 grupos y decenas de variantes; 187 .rpt de Crystal Reports ausentes; formularios Info* de filtros y gráficos con MSChart. | 596 |
| 2 | [[mapa-funcional]] | indice | Los 11 módulos de PuntoV, su flujo de negocio, sus tablas y pantallas, y cuánto los usa Comercial Franco. | 674 |
| 2 | [[presupuestos-remisiones-notas-credito]] | modulo | Presupuestos con fotos y envío por correo (982, usados); notas de crédito casi sin uso (3 cliente, 2 proveedor); remisiones y devoluciones ausentes o vacías en la base de 2022. | 578 |
| 2 | [[productos-y-stock]] | modulo | Maestro de 4.010 productos con precios de compra/venta/mínimo; stock guardado en M_Producto que no se reconstruye desde movimientos (1.417 de 4.010 coinciden); ajustes, códigos de barra y utilidades de precios. | 714 |
| 2 | [[rubros-no-usados]] | modulo | Funciones de PuntoV para ganadería, veterinaria, clínica, gastronomía, transporte, educación y servicio técnico que Comercial Franco no usa, con su evidencia. | 636 |
| 2 | [[usuarios-permisos-auditoria]] | modulo | Login por número de usuario y clave en texto plano; permisos por formulario casi sin uso; auditoría de borrados con 15.746 registros y 3.312 facturas borradas. | 721 |
| 2 | [[ventas-y-facturacion]] | modulo | Factura de venta contado/crédito: estados, cálculo del total, anulación vs borrado, impresión, atajos de teclado y reglas observadas en datos y vistas. | 934 |
| 2 | [[calidad-de-datos]] | analisis-datos | Problemas de calidad medidos con consultas reproducibles (VQ-xx): fechas inválidas, montos y cantidades erróneas, stock no reproducible, facturas sin detalle, duplicados y vistas renombradas. | 1359 |
| 2 | [[codigos-y-estados]] | analisis-datos | Diccionario de los códigos de una letra (TipoEstado, TipoFactura, TipoImpresion, etc.) con frecuencia observada y significado verificado o inferido. | 946 |
| 2 | [[metricas-del-negocio]] | analisis-datos | Ventas, margen, rubros, compras, cuentas por cobrar, egresos y operación 2011–jun/2022 en guaraníes nominales, con sus salvedades. | 874 |
| 2 | [[modelo-de-datos]] | analisis-datos | Convenciones (M_/T_/S_/V_, cabecera-detalle, IdUsuario+FechaReg, códigos char(1)), núcleo entidad-relación, 15 FK declaradas y 123 inferidas, dinero en float, sin lógica en procedimientos. | 1135 |
| 2 | [[estructura-del-ejecutable]] | analisis | Cómo se analizó PuntoV.exe sin fuentes: cabeceras PE y VB6, tabla de objetos, controles, Declares, componentes, datos de formularios y cadenas; qué se obtuvo y qué no. | 1052 |
| 2 | [[prototipo-caja-html]] | artefacto | Página web autocontenida (105 KB) con 4 vistas, 51 turnos de noviembre de 2026 embebidos y guardado local; modela la planilla Excel de caja, no se conecta a PuntoV. | 604 |
| 2 | [[repositorio-git]] | artefacto | Clon de un repo privado de GitHub con 2 commits del 29/11/2026 que versiona el exe, el rar y los ini con secretos; recomendaciones de limpieza. | 649 |
| 2 | [[decisiones]] | decision | Decisiones históricas del sistema (inferidas por evidencia) y decisiones tomadas durante este análisis (verificadas), con su motivo y vigencia. | 1008 |
| 2 | [[linea-de-tiempo]] | historia | Cronología de 2004 a 2026 reconstruida con fechas del esquema, de los datos, de los principales de la base, del binario, de los archivos y de git. | 1040 |
| 2 | [[GRAFO]] | grafo | Entidades y relaciones del proyecto (artefactos, base, módulos, tablas, vistas, objetos, componentes, riesgos, notas) en Mermaid y en grafo-datos.md, y cómo usarlo para evaluar el impacto de un cambio. | 850 |
| 2 | [[deuda-tecnica]] | riesgo | 18 ítems de deuda técnica de PuntoV (plataforma, datos, código, operación) con evidencia y su efecto sobre un eventual reemplazo. | 892 |
| 2 | [[registro-de-riesgos]] | riesgo | 17 riesgos (R-001…R-017) de seguridad, privacidad, legales, operativos y de datos, con severidad, estado de conocimiento, evidencia y mitigación propuesta. | 1069 |
| 2 | [[entorno-de-analisis]] | operacion | Herramientas usadas, cambios hechos en la PC durante el análisis (base montada, C:\PuntoV, aBase.ini) y cómo revertirlos o consultar la base. | 790 |
| 2 | [[mantenimiento-de-la-boveda]] | operacion | Herramientas de la bóveda (todas notas .md con el código en bloques), cómo ejecutarlas con el lanzador, flujo incremental, detección de cambios y mapa de impacto. | 968 |
| 2 | [[arquitectura-to-be]] | arquitectura | Aplicación web en la LAN: API Fastify (Node 24, TypeScript) y web React 19 sobre PostgreSQL 18 con tres esquemas (origen, app, migracion). Sesiones en el servidor, scrypt, CSRF, roles con mínimo privilegio y auditoría de solo inserción. | 692 |
| 2 | [[equivalencia-y-decisiones]] | decision | Qué función del sistema anterior está equivalente, mejorada, parcial o retirada en Franco Gestión, y las 21 decisiones del negocio (D-01 a D-21) que deben tomarse antes o después del corte; D-02 y D-18 son bloqueantes. | 1159 |
| 2 | [[migracion-resultados]] | migracion | Capa A: 61/61 tablas idénticas por SHA-256 (315.258 filas). Vistas: 57 equivalentes y 4 rotas en el origen. Capa B: 60/60 entidades reconciliadas ida y vuelta. Controles de negocio: 8/8. Anomalías registradas, nunca corregidas. | 795 |
| 2 | [[operacion-y-calidad]] | operacion | 78 pruebas automáticas y 5 E2E con accesibilidad en verde; la API nueva es entre 1,4 y ~630 veces más rápida que las vistas del sistema anterior en 7 de 8 operaciones; respaldo con recuperación probada; npm audit sin vulnerabilidades. | 757 |
| 4 | [[configuracion-obsidian]] | operacion | Copia en Markdown de la configuración de .obsidian (vista gráfica con colores, plugins del núcleo, paneles, marcadores, plantillas) y comando para restaurarla si Obsidian la pisa. | 2540 |
| 4 | [[SOURCES]] | fuentes | Todas las fuentes usadas (artefactos, base, extracciones, consultas, sesión y memoria), con su confiabilidad y cómo citarlas. | 727 |

### Notas generadas (nivel 3–4)
| Carpeta | Notas generadas | Índice |
|---|---|---|
| `04_datos` | 2 | — |
| `04_datos/tablas` | 60 | [[INDICE_DATOS]] |
| `04_datos/vistas` | 61 | [[INDICE_DATOS]] |
| `05_ejecutable` | 6 | — |
| `05_ejecutable/objetos` | 109 | [[INDICE_EJECUTABLE]] |

### Herramientas (código en bloques)
| Herramienta | Resumen |
|---|---|
| [[construir_grafo]] | Construye el grafo de conocimiento (nodos, aristas con estado y evidencia, grados de impacto) en 08_grafo/grafo-datos.md. |
| [[detectar_cambios]] | Detecta archivos nuevos, modificados o eliminados en el proyecto (fuera de la bóveda) y lista las notas a revisar según el mapa de impacto. |
| [[extraer_bd]] | Extrae de la base montada (solo SELECT) esquema, SQL, dependencias, perfiles y catálogos sin datos personales, como notas .md con bloques CSV. |
| [[extraer_exe]] | Extrae sin ejecutarlo la estructura de PuntoV.exe (VB6) y sus cadenas clasificadas y redactadas. |
| [[generar_indice]] | Genera CONTEXT_INDEX_DATOS.md y los bloques automáticos de CONTEXT_INDEX.md (listado) y COVERAGE.md (métricas con denominadores explícitos). |
| [[generar_notas]] | Genera las notas atómicas de tablas, vistas y objetos del exe, los índices y los análisis derivados (menú, informes, brecha, SQL, API, mensajes). |
| [[validar_boveda]] | Valida la bóveda: todo es .md, frontmatter, ids únicos, enlaces, bloques cerrados, secretos y datos personales, cobertura de notas generadas. |
| [[verificaciones]] | Consultas SQL de solo lectura que respaldan cada cifra de la bóveda (reglas, calidad, métricas); se citan como VQ-xx. |

### Evidencia y datos de máquina (nivel 4)
| Nota | Resumen | ~tokens |
|---|---|---|
| `04_datos/_extraccion/base.md` | Propiedades de la base y del motor (1 filas). | 214 |
| `04_datos/_extraccion/catalogo_M_Banco.md` | Contenido del catálogo M_Banco, sin datos personales (23 filas). | 562 |
| `04_datos/_extraccion/catalogo_M_CondicionVenta.md` | Contenido del catálogo M_CondicionVenta, sin datos personales (2 filas). | 201 |
| `04_datos/_extraccion/catalogo_M_Impuesto.md` | Contenido del catálogo M_Impuesto, sin datos personales (3 filas). | 191 |
| `04_datos/_extraccion/catalogo_M_Raza.md` | Contenido del catálogo M_Raza, sin datos personales (13 filas). | 277 |
| `04_datos/_extraccion/catalogo_M_TipoAjusteNegativo.md` | Contenido del catálogo M_TipoAjusteNegativo, sin datos personales (4 filas). | 205 |
| `04_datos/_extraccion/catalogo_M_TipoAjustePositivo.md` | Contenido del catálogo M_TipoAjustePositivo, sin datos personales (3 filas). | 196 |
| `04_datos/_extraccion/catalogo_M_TipoCliente.md` | Contenido del catálogo M_TipoCliente, sin datos personales (2 filas). | 177 |
| `04_datos/_extraccion/catalogo_M_TipoEgreso.md` | Contenido del catálogo M_TipoEgreso, sin datos personales (30 filas). | 530 |
| `04_datos/_extraccion/catalogo_M_TipoGrupoEgreso.md` | Contenido del catálogo M_TipoGrupoEgreso, sin datos personales (4 filas). | 202 |
| `04_datos/_extraccion/catalogo_M_TipoProducto.md` | Contenido del catálogo M_TipoProducto, sin datos personales (18 filas). | 332 |
| `04_datos/_extraccion/catalogo_S_Diccionario.md` | Contenido del catálogo S_Diccionario, sin datos personales (640 filas). | 18.770 |
| `04_datos/_extraccion/catalogo_S_Formulario.md` | Contenido del catálogo S_Formulario, sin datos personales (20 filas). | 529 |
| `04_datos/_extraccion/catalogo_S_Permiso.md` | Contenido del catálogo S_Permiso, sin datos personales (2 filas). | 174 |
| `04_datos/_extraccion/claves_agregado.md` | Distribución de largos de clave, sin nombres ni claves (3 filas). | 158 |
| `04_datos/_extraccion/claves_foraneas.md` | Claves foráneas declaradas (15 filas). | 652 |
| `04_datos/_extraccion/columnas.md` | Columnas de tablas y vistas con tipo, nulabilidad, identidad y valor por defecto (1138 filas). | 26.364 |
| `04_datos/_extraccion/completitud.md` | Valores no nulos por columna (completitud) (551 filas). | 6.053 |
| `04_datos/_extraccion/dependencias.md` | Dependencias declaradas por SQL Server (sys.sql_expression_dependencies) (168 filas). | 2.599 |
| `04_datos/_extraccion/filas.md` | Cantidad de filas por tabla (60 filas). | 471 |
| `04_datos/_extraccion/indices.md` | Índices y claves primarias y únicas (62 filas). | 1.673 |
| `04_datos/_extraccion/modulos_sql.md` | Definición SQL completa de vistas y procedimientos (91 filas). | 25.603 |
| `04_datos/_extraccion/objetos.md` | Catálogo de objetos (tablas, vistas, procedimientos, restricciones) con fechas de creación y modificación (330 filas). | 9.462 |
| `04_datos/_extraccion/parametros_sin_contacto.md` | Parámetros del sistema sin RUC ni teléfonos (1 filas). | 230 |
| `04_datos/_extraccion/perfil_codigos.md` | Distribución de los códigos cortos (TipoEstado, TipoFactura…) (52 filas). | 676 |
| `04_datos/_extraccion/perfil_fechas.md` | Mínimo, máximo y fechas fuera de rango por columna de fecha (88 filas). | 1.987 |
| `04_datos/_extraccion/principales.md` | Principales de la base: equipos y cuentas de Windows que la usaron (nombres de persona enmascarados) (6 filas). | 266 |
| `04_datos/_extraccion/propiedades_extendidas.md` | Propiedades extendidas (diagramas) (36 filas). | 14.186 |
| `04_datos/_extraccion/usuarios_agregado.md` | Usuarios por tipo, sin nombres (1 filas). | 145 |
| `05_ejecutable/_extraccion/exe_cadenas.md` | Cadenas del exe clasificadas (SQL, mensajes, rutas, URLs, informes, tablas y columnas referenciadas), redactadas. | 109.652 |
| `05_ejecutable/_extraccion/exe_estructura.md` | Cabeceras PE y VB6, objetos, métodos, controles, Declares, componentes y textos de formularios (redactados). | 74.959 |
| `05_ejecutable/mensajes-relevantes.md` | 220 mensajes de usuario filtrados por tema (soporte, activación, borrados, fiscal, caja, stock) de 2148 totales. | 4.155 |
| `08_grafo/grafo-datos.md` | 587 nodos y 2619 aristas con tipo, estado y evidencia. Representación programática de [[GRAFO]]. | 169.531 |
| `08_grafo/modulos.md` | 11 módulos funcionales con patrones de tablas, vistas y objetos, más las descripciones de tablas; lo usan las herramientas. | 2.578 |
| `estado/manifiesto.md` | Huellas SHA-256, tamaño y fecha de 15 archivos del proyecto: línea base para detectar cambios. | 850 |
| `estado/mapa_impacto.md` | Qué notas revisar y qué herramientas correr cuando cambia cada fuente del proyecto; lo usa detectar_cambios. | 799 |
| `estado/relaciones_generadas.md` | 306 relaciones (FK declaradas, FK inferidas y lecturas de vistas) que usa el grafo. | 5.068 |
| `estado/validacion.md` | 0 errores y 0 advertencias en 341 notas y 341 archivos. | 169 |
<!-- AUTO:INDICE:FIN -->
