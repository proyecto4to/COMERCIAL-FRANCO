---
id: "PV-CTX-NATURALEZA"
titulo: "Naturaleza del proyecto"
tipo: "contexto"
nivel: 2
estado_conocimiento: "MIXTA"
confianza: "alta"
resumen: "Clasificación con evidencia: proyecto de análisis y posible reemplazo de un sistema legado de terceros (VB6 + SQL Server), con prototipo propio."
fuentes: ["01_contexto/inventario-de-artefactos.md"]
tags: ["puntov/contexto"]
actualizado: "2026-11-29"
---

# Naturaleza del proyecto

## Clasificación
| Pregunta | Respuesta | Estado · evidencia |
|---|---|---|
| ¿Qué es? | Un conjunto de **artefactos de despliegue de un sistema legado de terceros**: binario, respaldo de base y configuración. Se le suman un prototipo propio y un repositorio git. | VERIFICADA · [[inventario-de-artefactos]] |
| ¿Hay código fuente? | **No.** Solo el binario compilado a código nativo. | VERIFICADA · `exe_estructura.md` (`codigo_nativo: true`) |
| ¿Qué clase de sistema es PuntoV? | Gestión comercial y punto de venta para pymes: ventas, compras, stock, caja, cuentas corrientes, informes y cumplimiento fiscal paraguayo. | VERIFICADA · menú y formularios ([[menu-principal]]) |
| ¿Arquitectura? | Escritorio, cliente-servidor de 2 capas: VB6 (MDI) + SQL Server, con ADO/OLE DB y Crystal Reports. | VERIFICADA · [[arquitectura]] |
| ¿Quién lo desarrolló? | «TURING INFORMATICA» según el título del menú; «EGsys» según `S_Parametro.EmpresaSoftware`. Comparten teléfono. | VERIFICADA (los textos) · INFERIDA alta (que es la misma empresa) |
| ¿Quién lo usa? | El comercio «FRANCO COMERCIAL»: dueño y cajeras ([[actores-y-roles]]). | VERIFICADA (datos de la base) |
| ¿Es genérico? | Sí: un solo exe para muchos rubros, configurado por ini y datos. | INFERIDA alta · [[brecha-exe-vs-base]], [[rubros-no-usados]] |
| ¿Problema que resuelve? | Facturar con IVA, controlar stock, caja y créditos de un comercio minorista, y emitir los informes fiscales y de gestión. | VERIFICADA |
| ¿Para qué existe esta carpeta? | Para analizar el sistema del comercio y, posiblemente, reemplazarlo o complementarlo (el prototipo de caja es un primer paso). | INFERIDA media · [[decisiones]] D-A01 |
| ¿Estado? | Legado en producción en el comercio (el exe es de nov/2026). La copia de análisis no arranca y la base es de jun/2022. | VERIFICADA · [[PROJECT_STATE]] |

## Lo que NO es
- No es un proyecto de desarrollo con código propio de PuntoV: no hay `.vbp`, `.frm` ni `.bas`.
- No es un sistema web ni móvil. El único componente web es el prototipo `HTML_FRANCO`, que es independiente y no se conecta a PuntoV.
- No es un sistema distribuido: un solo servidor SQL y uno o más puestos (cajas 001 y 002).

## Límites del proyecto
- **Dentro:** todo lo que está en `C:\Users\<usuario>\OneDrive\Escritorio\COMERCIAL-FRANCO\`. Además se toman como *recursos relacionados* la base montada (`.\SQLEXPRESS/PUNTOV`) y `C:\PuntoV\`, ambos creados en el análisis.
- **Fuera:** la PC del comercio, los servidores remotos de los ini y del exe (no se accedieron), el código fuente del proveedor, la planilla Excel original de caja (solo se conoce por el prototipo) y los archivos `.rpt`.
- **Dependencias, no del proyecto:** runtime VB6, OCX, Crystal Reports y SQL Server.
