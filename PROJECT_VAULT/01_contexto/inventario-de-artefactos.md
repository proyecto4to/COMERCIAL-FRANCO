---
id: "PV-CTX-INVENTARIO"
titulo: "Inventario de artefactos"
tipo: "inventario"
nivel: 2
estado_conocimiento: "VERIFICADA"
confianza: "alta"
resumen: "Cada archivo y carpeta del proyecto con tamaño, fechas, hash, función y nivel de análisis recibido; duplicados y recursos relacionados."
fuentes: ["estado/manifiesto.md"]
tags: ["puntov/inventario"]
actualizado: "2026-11-29"
---

# Inventario de artefactos (29/11/2026)

Raíz: `…\OneDrive\Escritorio\COMERCIAL-FRANCO\`. Hashes SHA-256 completos en `estado/manifiesto.md`. Se excluyen `PROJECT_VAULT/` y `.git/`.

| Ruta | Tamaño | Modificado | SHA-256 (16) | Función | Análisis |
|---|---|---|---|---|---|
| `PuntoV.exe` | 7.704.576 | 2026-11-29 07:52 (compilado 2026-11-26) | `653CF795D756F341` | Cliente VB6 de PuntoV | Estructura completa; cadenas clasificadas; 2 ejecuciones (falla por OCX); código nativo **no** descompilado |
| `BaseDeDatos.rar` | 5.498.401 | 2026-11-29 07:52 | `3AAEEA0FB5C957C1` | Respaldo de la base (MDF + LDF del 11/06/2022) | Esquema, código SQL, perfiles y verificaciones: completo |
| `aBase.ini` | 189 | 2026-11-29 08:36 | `DE7866A2A95BF481` | Conexión local adaptada en el análisis | Completo ([[configuracion-abase-ini]]) |
| `Sin confirmar 484255.crdownload` | 179 | 2026-11-29 08:33 | `A1A9BBD07C8BEED3` | `aBase.ini` original del comercio (servidor `FRANCO01`, caja 002) | Completo |
| `Sin confirmar 513077.crdownload` | 367 | 2026-11-29 08:33 | `FC5A13B4C4A4B9F8` | `aBase.ini` remoto (IP pública, `sa`) **+ credenciales de 5 servidores ajenos** | Completo; contenido secreto no transcripto |
| `COMERCIAL-FRANCO/` (repo git) | — | 2026-11-29 14:38 | — | Clon de GitHub con los mismos 5 archivos + `README.md` | Completo ([[repositorio-git]]) |
| `COMERCIAL-FRANCO/README.md` | 48 | 2026-11-29 14:37 | `E2124F099990BECB` | Título y una línea con el dueño y la localidad | Completo |
| `HTML_FRANCO/Caja Comercial Franco.html` | 105.795 | 2026-11-28 21:14 | `50E7EEB9A534ADD4` | Prototipo web de caja (propio) | Estructura y datos ([[prototipo-caja-html]]) |

## Contenido del RAR (verificado con 7-Zip)
| Miembro | Tamaño | Fecha | Comentario |
|---|---|---|---|
| `PUNTOV_Data.MDF` | 37.093.376 | 2022-06-11 13:58 | Versión de archivo 655 = SQL Server 2008 |
| `PUNTOV_Log.LDF` | 1.048.576 | 2022-06-11 14:30 | Log |

## Duplicados (VERIFICADO por hash)
Los cinco archivos de la raíz son **idénticos** a los del repositorio. En git, los ini ocupan menos (175 frente a 189 bytes, y 165 frente a 179) porque git normaliza los saltos de línea CRLF→LF.

## Flujos alternativos y procedencia
- `BaseDeDatos.rar` tiene `Zone.Identifier` con `ZoneId=3` y `HostUrl` en `web.whatsapp.com`: **se bajó de WhatsApp Web** (VERIFICADA).
- Los demás archivos no tienen marca de origen.

## Recursos relacionados fuera de la carpeta (creados en el análisis)
| Recurso | Qué es | Ver |
|---|---|---|
| `C:\PuntoV\Datos\` | Copia de MDF y LDF montada en SQL Server | [[entorno-de-analisis]] |
| `C:\PuntoV\OCX\MSCOMCTL.OCX` | Único OCX conseguido, sacado de Office | [[dependencias-y-ejecucion]] |
| `C:\PuntoV\registrar_ocx.bat` | Script para registrar los OCX como administrador | [[dependencias-y-ejecucion]] |
| `.\SQLEXPRESS` → base `PUNTOV` | Copia montada (SQL 2022, compatibilidad 100) | [[entorno-de-analisis]] |
