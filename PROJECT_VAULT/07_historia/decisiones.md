---
id: "PV-HIS-DECISIONES"
titulo: "Registro de decisiones"
tipo: "decision"
nivel: 2
estado_conocimiento: "MIXTA"
confianza: "media"
resumen: "Decisiones históricas del sistema (inferidas por evidencia) y decisiones tomadas durante este análisis (verificadas), con su motivo y vigencia."
tags: ["puntov/historia", "decisiones"]
actualizado: "2026-11-29"
---

# Registro de decisiones

## Decisiones históricas de PuntoV (no documentadas: INFERIDAS de la evidencia)
| ID | Decisión | Evidencia | Vigencia |
|---|---|---|---|
| D-H01 | Un **producto genérico multirrubro** con un marco de grillas y ABM conducido por metadatos (`S_Diccionario`) | Diccionario de 2004; hasta 231 objetos del exe ausentes en la base, muchos de otros rubros ([[rubros-no-usados]]) | Vigente |
| D-H02 | Dos capas, VB6 + SQL Server, lógica en el cliente y en vistas, sin procedimientos | Catálogo de la base | Vigente (en 2026 sigue siendo VB6) |
| D-H03 | Claves foráneas agregadas recién entre 2010 y 2019 | `claves_foraneas.md` | Parcial: solo 15 |
| D-H04 | Precios con IVA incluido; la base imponible se calcula en las vistas | `V_FacturaClienteIVA105` | Vigente |
| D-H05 | Adoptar el **arqueo de caja** el 25/10/2019 | Esquema y primer arqueo | Vigente en 2022; en 2026 la caja también se lleva en Excel |
| D-H06 | Registrar Pagoexpress y las cargas como **productos** | VQ-08 | Vigente en 2022 (causa descuadres) |
| D-H07 | Permitir **borrar** documentos, dejando auditoría | `S_RegistroBorrado` | Vigente |
| D-H08 | Licencia por equipo con clave por número de serie | Textos y API | Vigente (INFERIDA) |
| D-H09 | El proveedor migra el esquema: parte desde el exe (`ModificarTablas`) y parte con scripts del soporte (RG 90) | [[sql-embebido]], mensajes | Vigente |

## Decisiones de este análisis (29/11/2026, VERIFICADAS)
| ID | Decisión | Motivo | Alternativa descartada |
|---|---|---|---|
| D-A01 | El proyecto es la carpeta `COMERCIAL-FRANCO` y no el directorio de trabajo de VS Code (`mi_app_flutter`) | Toda la sesión trató sobre esta carpeta; el pedido no nombró otra | Documentar `mi_app_flutter`, que son otros proyectos |
| D-A02 | La bóveda va en `COMERCIAL-FRANCO/PROJECT_VAULT`, **fuera del repositorio git** | No subirla sin querer; el repo ya tiene secretos | Ponerla dentro del repo |
| D-A03 | Redactar secretos y excluir datos personales; las cadenas no clasificadas no se guardan | Seguridad y privacidad (R-001, R-002, R-013) | Volcar todas las cadenas |
| D-A04 | Analizar la base sobre una **copia montada** en `C:\PuntoV\Datos` (SQL 2022) | La actualización de versión es irreversible: nunca sobre el original | Leer el MDF a mano |
| D-A05 | `aBase.ini` local con `TIPO=SQLSERVER2022` | SQLNCLI no está instalado; MSOLEDBSQL sí (probado) | Instalar Native Client, que está obsoleto |
| D-A06 | No descargar OCX de internet | Riesgo de cadena de suministro; los de pago no tienen fuente legítima | Sitios de descarga de DLL |
| D-A07 | No conectarse a servidores remotos aunque haya credenciales | Sin autorización; son de terceros | — |
| D-A08 | El nombre de archivo de las notas generadas es su id (`PV-TAB-…`, `PV-OBJ-…`) | Formularios y tablas se llaman igual | Nombres simples con colisiones |
| D-A09 | Notas generadas por scripts idempotentes, separadas de las notas de análisis manuales | Mantenimiento incremental | Todo a mano |
| D-A10 | Las consultas de verificación quedan en `herramientas/verificaciones.md` (VQ-01…VQ-23) | Trazabilidad de cada cifra | Cifras sin consulta |
| D-A11 | **Todos los archivos de la bóveda son `.md`** (pedido del usuario). Datos CSV/JSON y código Python/PowerShell/SQL van en bloques de código; las herramientas se ejecutan con un lanzador | La bóveda se navega completa en Obsidian; un solo formato | Archivos `.py`, `.json` y `.csv` sueltos |
| D-A12 | Privacidad de empleados: solo agregados (sin atribuir volúmenes, borrados ni claves a personas) y enmascarar nombres de equipo que parecen de persona | Revisión independiente (A1) | Detalle por persona en la bóveda |
