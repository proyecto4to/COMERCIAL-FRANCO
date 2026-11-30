---
id: "PV-ARQ-DEPENDENCIAS"
titulo: "Dependencias y ejecución"
tipo: "dependencia"
nivel: 2
estado_conocimiento: "MIXTA"
confianza: "alta"
resumen: "Qué necesita PuntoV para ejecutarse, qué hay y qué falta en la PC de análisis, resultado de las pruebas de ejecución y procedimiento para dejarlo funcionando."
fuentes: ["05_ejecutable/_extraccion/exe_estructura.md", "05_ejecutable/api-y-componentes.md"]
tags: ["puntov/arquitectura", "dependencias", "ejecucion"]
actualizado: "2026-11-29"
---

# Dependencias y ejecución

## Requisitos de ejecución y estado en la PC de análisis (29/11/2026)
| Requisito | Evidencia | ¿Está? |
|---|---|---|
| Runtime VB6 `msvbvm60.dll` | Importación del PE | ✅ viene con Windows |
| `comdlg32.ocx` (CommonDialog) | Tabla de componentes | ❌ **primer error al arrancar** |
| `mscomctl.ocx` (TabStrip, Toolbar, StatusBar, TreeView, ImageList) | ídem | ⚠️ solo la copia de Office en `C:\PuntoV\OCX`, sin registrar |
| `mscomct2.ocx` (MonthView, DTPicker) | ídem | ❌ |
| `comctl32.ocx` (StatusBar v5) | ídem | ❌ |
| `MSAdoDc.ocx` (Adodc) · `MSDatLst.ocx` (DataCombo) · `MSChrt20.ocx` (MSChart) | ídem | ❌ |
| `GridEX20.ocx` (Janus GridEX 2000, **de pago**) | ídem | ❌ |
| `Crystl32.OCX` + runtime de Crystal Reports 8 (`crpe32.dll`…) (**de pago**) | ídem; rutas `Seagate Software` | ❌ |
| 187 informes `.rpt` | [[informes-crystal]] | ❌ |
| `CopiaSegRestaurar.exe`, `Logo.bmp`, `INICACCE.bmp`, carpetas `\PDF` y `\FacturaElectronica` | Cadenas del exe | ❌ |
| Proveedor OLE DB según `TIPO` | [[configuracion-abase-ini]] | ✅ SQLOLEDB y MSOLEDBSQL · ❌ SQLNCLI |
| `aBase.ini` | — | ✅ creado en el análisis |
| Base `PUNTOV` | — | ✅ montada (copia de 2022) |
| DSN ODBC `PUNTOV` (para Crystal) | INFERIDA | ❌ no creado |

## Pruebas de ejecución (análisis dinámico) — VERIFICADO
| # | Cuándo | Condición | Resultado |
|---|---|---|---|
| 1 | 29/11/2026 07:56 | Sin `aBase.ini`, base sin montar | Ventana «PuntoV»: *Component 'comdlg32.ocx' or one of its dependencies not correctly registered*. Proceso cerrado |
| 2 | 29/11/2026 08:36 | Con `aBase.ini` local y la base montada | El mismo error 339. El fallo ocurre antes de leer el ini |

Antes de la ejecución, Windows Defender (`MpCmdRun -ScanType 3`) no encontró amenazas. El usuario declaró que el ejecutable es de confianza.

## Para dejarlo funcionando (PROPUESTA)
1. En el comercio, **con PuntoV cerrado**, copiar de `C:\Windows\SysWOW64` los 9 OCX y las DLL de Crystal (`crpe32.dll` y las que dependen de ella). También la carpeta de instalación de PuntoV completa, con los `.rpt` y los auxiliares. Si no se puede, pedirle el **instalador** a TURING/EGsys.
2. Poner los OCX y las DLL en `C:\PuntoV\OCX` y ejecutar `C:\PuntoV\registrar_ocx.bat` **como administrador**. Copia cada archivo a `SysWOW64` y ejecuta `regsvr32`.
3. Copiar los `.rpt` y los auxiliares junto a `PuntoV.exe`. Crear el DSN ODBC de 32 bits `PUNTOV` apuntando a `.\SQLEXPRESS` (proveedor «SQL Server»).
4. Abrir PuntoV. Al conectarse a la base de 2022, `ModificarTablas` puede **cambiar el esquema** (migraciones). Hacerlo sobre la copia y nunca sobre producción.
5. Para tener los módulos nuevos (RG 90, factura electrónica, depósitos), usar un **respaldo actual** del comercio ([[brecha-exe-vs-base]]).

## Por qué no se descargaron los OCX
Los de Microsoft no tienen un paquete oficial vigente que se instale sin el IDE de VB6 (KB 957924 y KB 2708437). GridEX y Crystal son comerciales y no tienen una fuente confiable. Bajarlos de sitios de DLL es un riesgo de cadena de suministro ([[decisiones]] D-A06).
