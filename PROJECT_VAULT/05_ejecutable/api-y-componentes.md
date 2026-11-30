---
id: "PV-EXE-API"
titulo: "API de Windows y componentes ActiveX"
tipo: "dependencia"
nivel: 3
estado_conocimiento: "VERIFICADA"
confianza: "alta"
resumen: "64 Declares de API en 12 librerías y 16 referencias a componentes ActiveX (9 OCX)."
fuentes: ["05_ejecutable/_extraccion/exe_estructura.md"]
tags: ["puntov/exe", "dependencias"]
generado_por: "herramientas/generar_notas.md"
actualizado: "2026-11-29"
---

# API de Windows y componentes ActiveX

## Declares de API (64) — VERIFICADO por la tabla externa del proyecto VB6
| Librería | Funciones | Uso probable (INFERIDO) |
|---|---|---|
| `advapi32` | RegCloseKey, RegCreateKeyA, RegOpenKeyExA, RegQueryValueExA, RegSetValueExA | Leer y escribir el registro de Windows (configuración y, probablemente, activación). |
| `avicap32` | capCreateCaptureWindowA | Capturar video de la cámara web (fotos de presupuestos o recepción de equipos). |
| `gdi32` | BitBlt, CreateCompatibleBitmap, CreateCompatibleDC, CreatePalette, DeleteDC, DeleteObject, GetDeviceCaps, GetSystemPaletteEntries, RealizePalette, SelectObject, SelectPalette | Captura y manejo de imágenes de pantalla. |
| `gdiplus` | GdipCreateBitmapFromHBITMAP, GdipCreateHBITMAPFromBitmap, GdipDisposeImage, GdipLoadImageFromFile, GdipLoadImageFromStream, GdipSaveImageToStream, GdiplusShutdown, GdiplusStartup | Cargar y guardar imágenes (JPG/PNG), QR. |
| `kernel32` | GetComputerNameA, GetVolumeInformationA, GlobalAlloc, GlobalLock, GlobalSize, GlobalUnlock, MultiByteToWideChar, RtlMoveMemory, Sleep, WideCharToMultiByte | Memoria, nombre del equipo y número de serie del disco (GetVolumeInformationA). |
| `msvbvm60` | VarPtr | Punteros del runtime VB6. |
| `msvfw32` | DrawDibClose, DrawDibDraw, DrawDibOpen | Dibujar cuadros de video (cámara). |
| `ole32` | CLSIDFromString, CreateStreamOnHGlobal, GetHGlobalFromStream | Flujos COM para imágenes. |
| `oleaut32` | OleTranslateColor | Colores OLE. |
| `olepro32` | OleCreatePictureIndirect | Crear imágenes OLE. |
| `user32` | DestroyWindow, FindWindowA, GetDC, GetDesktopWindow, GetForegroundWindow, GetParent, GetWindowDC, GetWindowRect, ReleaseDC, SendMessageA, SetWindowPos | Ventanas: buscar, posicionar, capturar. |
| `wininet` | HttpOpenRequestA, HttpQueryInfoA, HttpSendRequestA, InternetCloseHandle, InternetConnectA, InternetOpenA, InternetOpenUrlA, InternetReadFile | HTTP: descargar recursos web (QR, decodificación, consultas). |

## Componentes ActiveX referenciados (16) — VERIFICADO por la tabla de componentes de la cabecera VB6
| Archivo | ProgID |
|---|---|
| `interno` | `PuntoV.JanusCADTbar` |
| `comdlg32.ocx` | `MSComDlg.CommonDialog` |
| `comctl32.Ocx` | `ComctlLib.StatusBar` |
| `Crystl32.OCX` | `Crystal.CrystalReport` |
| `MSChrt20.ocx` | `MSChart20Lib.MSChart` |
| `mscomct2.ocx` | `MSComCtl2.MonthView` |
| `mscomct2.ocx` | `MSComCtl2.DTPicker` |
| `MSAdoDc.ocx` | `MSAdodcLib.Adodc` |
| `MSDatLst.Ocx` | `MSDataListLib.DataCombo` |
| `GridEX20.ocx` | `GridEX20.GridEX` |
| `GridEX20.ocx` | `GridEX20.GEXPreview` |
| `mscomctl.ocx` | `MSComctlLib.TabStrip` |
| `mscomctl.ocx` | `MSComctlLib.Toolbar` |
| `mscomctl.ocx` | `MSComctlLib.StatusBar` |
| `mscomctl.ocx` | `MSComctlLib.TreeView` |
| `mscomctl.ocx` | `MSComctlLib.ImageList` |

Estado en la PC de análisis y cómo instalarlos: [[dependencias-y-ejecucion]].
