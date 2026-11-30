---
id: "PV-STATE"
titulo: "Estado actual verificado"
tipo: "estado"
nivel: 1
estado_conocimiento: "VERIFICADA"
confianza: "alta"
resumen: "Estado comprobado al 29/11/2026: qué funciona, qué está bloqueado, qué se cambió en la PC y próximos pasos priorizados."
fuentes: ["10_operacion/entorno-de-analisis.md", "estado/manifiesto.md"]
tags: ["puntov/estado"]
actualizado: "2026-11-29"
---

# Estado actual (verificado el 29/11/2026)

## Artefactos del proyecto
| Artefacto | Estado | Evidencia |
|---|---|---|
| `PuntoV.exe` (7,7 MB, SHA-256 `653cf795…`) | Defender: sin amenazas. **No arranca**: «Component 'comdlg32.ocx' … not correctly registered» (error 339). Se probó 2 veces: sin `aBase.ini` y con él. | Capturas de la sesión; [[dependencias-y-ejecucion]] |
| `BaseDeDatos.rar` (5,5 MB) | Íntegro. Trae `PUNTOV_Data.MDF` (37 MB) y `PUNTOV_Log.LDF` (1 MB) del 11/06/2022. Bajado de WhatsApp Web (Zone.Identifier). | [[SOURCES]] |
| Base `PUNTOV` | **Montada** como copia en `.\SQLEXPRESS` desde `C:\PuntoV\Datos`. Se actualizó de la versión 655 (SQL 2008) a la 957 (SQL 2022). Nivel de compatibilidad 100. | [[entorno-de-analisis]] |
| `aBase.ini` | Creado en el análisis a partir de la configuración local del comercio: servidor `BLASTEC\SQLEXPRESS`, `TIPO=SQLSERVER2022`. La conexión de 32 bits funciona con MSOLEDBSQL y con SQLOLEDB. | [[configuracion-abase-ini]] |
| `Sin confirmar 484255/513077.crdownload` | Variantes local y remota de `aBase.ini`. La remota trae **credenciales de terceros**. | [[seguridad]] |
| Repositorio `COMERCIAL-FRANCO/` | Clon de un repositorio de GitHub de la cuenta del usuario (`git remote -v`), **privado**: la API sin autenticar responde 404. Tiene 2 commits; el «1» sube exe, rar, ini y `.crdownload`. | [[repositorio-git]] |
| `HTML_FRANCO/Caja Comercial Franco.html` | Prototipo autocontenido con 51 turnos de noviembre de 2026. | [[prototipo-caja-html]] |

## Qué funciona
- Consultar la base montada con SQL, con cualquier cliente y autenticación de Windows.
- Regenerar toda la bóveda con los scripts de [[mantenimiento-de-la-boveda]].
- Abrir el prototipo HTML en un navegador.

## Qué está bloqueado
| Bloqueo | Causa | Para destrabar |
|---|---|---|
| Ejecutar PuntoV | Ninguno de los 9 OCX está instalado; de `MSCOMCTL.OCX` solo hay una copia de Office sin registrar en `C:\PuntoV\OCX` | Copiar los OCX de la PC del comercio con PuntoV cerrado, o pedir el instalador al proveedor. Después, `C:\PuntoV\registrar_ocx.bat` como administrador |
| Informes | Faltan los 187 `.rpt` y el runtime de Crystal Reports 8 | Copiarlos de la carpeta de instalación del comercio ([[UNKNOWNS]] U-004) |
| Módulos nuevos del exe (RG 90, depósitos, factura electrónica) | La base de 2022 no tiene sus tablas | Conseguir un respaldo actual (Ctrl+F1 en PuntoV) |
| Conclusiones sobre 2023–2026 | No hay datos posteriores a jun/2022 | Lo mismo: respaldo actual |

## Cambios hechos en la PC durante el análisis (reversibles)
Ver [[entorno-de-analisis]]: carpeta `C:\PuntoV` (Datos, OCX, `registrar_ocx.bat`), base `PUNTOV` montada, `aBase.ini` en la carpeta del proyecto. No se instaló ni registró nada en Windows.

## Próximos pasos priorizados (PROPUESTA)
1. **Seguridad:** sacar del repositorio el `.crdownload` con credenciales ajenas y reescribir su historial antes de compartirlo; avisar al proveedor de la credencial `sa` embebida (R-001, R-002).
2. Conseguir en el comercio los OCX, los `.rpt`, `CopiaSegRestaurar.exe`, `Logo.bmp` y un **respaldo actual** de la base.
3. Volver a correr `herramientas/` sobre el respaldo nuevo y actualizar [[metricas-del-negocio]], [[calidad-de-datos]] y [[brecha-exe-vs-base]].
4. Si se va a construir un sistema propio: tomar [[mapa-funcional]], [[codigos-y-estados]] y las reglas de [[caja-y-arqueo]] y [[creditos-y-cobranzas]] como requisitos.

## Estado TO-BE (2026-11-30)
El paso 4 de la lista anterior ya está hecho: el sistema propio, **Franco Gestión**, está construido y probado en la PC de desarrollo. Ver [[modernizacion]].

Antes del corte faltan:
- las decisiones del negocio, con D-02 (timbrado) y D-18 (respaldo actual) como **bloqueantes** ([[equivalencia-y-decisiones]]);
- probar con el hardware y las impresoras del comercio;
- instalar en el servidor definitivo.

PuntoV sigue siendo el sistema en uso.
