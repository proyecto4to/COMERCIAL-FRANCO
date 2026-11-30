---
id: "PV-RSK-REGISTRO"
titulo: "Registro de riesgos y problemas"
tipo: "riesgo"
nivel: 2
estado_conocimiento: "MIXTA"
confianza: "alta"
resumen: "17 riesgos (R-001…R-017) de seguridad, privacidad, legales, operativos y de datos, con severidad, estado de conocimiento, evidencia y mitigación propuesta."
tags: ["puntov/riesgo"]
actualizado: "2026-11-29"
---

# Registro de riesgos y problemas

Severidad = impacto × probabilidad, con criterio cualitativo. «Estado» es el estado del conocimiento sobre el riesgo. Las mitigaciones son **PROPUESTAS**: nada se corrigió, por el principio de no alteración.

| ID | Riesgo | Categoría | Severidad | Estado | Evidencia | Mitigación propuesta |
|---|---|---|---|---|---|---|
| R-001 | Credencial `sa` de un SQL Server ajeno (IP pública, base `DAVORIO`) embebida en el exe | Seguridad / terceros | **Crítica** | VERIFICADA | `PuntoV.exe@0xae050` | Avisar al proveedor para que cambie la clave y la saque del binario |
| R-002 | Archivo con IP=contraseña de 5 servidores ajenos y el `sa` remoto, en la carpeta y en git | Seguridad / terceros | **Crítica** | VERIFICADA | `Sin confirmar 513077.crdownload`; [[repositorio-git]] | Borrarlo del historial; avisar a quien corresponda |
| R-003 | Claves de usuario de 1 a 4 dígitos en texto plano | Seguridad | Alta | VERIFICADA | `claves_agregado.md` | Claves más largas ya; guardarlas con hash depende del proveedor |
| R-004 | Contraseña de base Access embebida | Seguridad | Media | VERIFICADA | Cadenas `rutas_archivos` | Proveedor |
| R-005 | SQL Server del comercio expuesto a internet con `sa` | Seguridad | Alta | INFERIDA alta | ini `513077` | Cerrar el 1433; usar VPN y un usuario de mínimo privilegio |
| R-006 | Inyección SQL por concatenación, incluido el login | Seguridad | Alta | INFERIDA alta | [[sql-embebido]] | Proveedor (consultas parametrizadas) |
| R-007 | Vaciado de tablas, borrado masivo y DROP/RESTORE de base accesibles desde el menú | Operativo / integridad | Alta | VERIFICADA (existencia) · DESCONOCIDO (protección) | [[menu-principal]] | Restringir a soporte y respaldar antes |
| R-008 | Se borran documentos en lugar de anularlos (3.312 facturas y 8.736 líneas) | Control interno / fiscal | Media | VERIFICADA | [[usuarios-permisos-auditoria]] | Política de anulación; revisar los borrados cruzándolos con los arqueos |
| R-009 | TLS sin validar el certificado (`TrustServerCertificate=yes`) | Seguridad | Media | VERIFICADA | [[configuracion-abase-ini]] | Certificado válido en el servidor |
| R-010 | Pila obsoleta y sin soporte: VB6, Crystal Reports 8 (Seagate), Janus GridEX 2000, SQL Native Client | Tecnológico | Alta | VERIFICADA | [[deuda-tecnica]] | Plan de reemplazo |
| R-011 | Faltan componentes y archivos para ejecutar (9 OCX, 187 `.rpt`, auxiliares) | Operativo | Alta (bloqueante para el análisis dinámico) | VERIFICADA | [[dependencias-y-ejecucion]] | Copiarlos de la instalación del comercio |
| R-012 | Base del análisis de 2022 frente a un exe de 2026: conclusiones desactualizadas y migraciones al conectar | Conocimiento | Media | VERIFICADA | [[brecha-exe-vs-base]] | Respaldo actual |
| R-013 | Datos personales de clientes en OneDrive y GitHub | Privacidad | Alta | VERIFICADA | [[inventario-de-artefactos]] | Minimizar copias; borrar las que no se usen |
| R-014 | Redistribuir software de terceros (exe en un repo) | Legal / licencia | Media | VERIFICADA (el hecho) · INFERIDA (la infracción) | [[repositorio-git]] | No publicarlo; sacarlo del repo |
| R-015 | Calidad de datos: fechas inválidas, cantidades y costos erróneos, stock no reproducible | Datos | Media | VERIFICADA | [[calidad-de-datos]] | Limpiar antes de cualquier migración |
| R-016 | Dependencia de un único proveedor para migraciones, activación y soporte | Negocio | Media | INFERIDA alta | Mensajes «LLAMAR AL…», activación | Exportar datos y documentar (esta bóveda) |
| R-017 | Licencia atada al equipo (número de serie del disco): cambiar de PC exige al proveedor | Operativo | Media | INFERIDA alta | [[administracion-y-utilidades]] | Prever el reemplazo de hardware con el proveedor |

## Problemas abiertos que no son riesgos
- La causa de las 13.046 facturas sin detalle ([[UNKNOWNS]] U-003).
- La diferencia de saldos entre cuotas y facturas (U-014).
