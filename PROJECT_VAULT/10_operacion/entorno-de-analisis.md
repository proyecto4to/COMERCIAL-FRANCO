---
id: "PV-OPS-ENTORNO"
titulo: "Entorno de análisis y cambios en la PC"
tipo: "operacion"
nivel: 2
estado_conocimiento: "VERIFICADA"
confianza: "alta"
resumen: "Herramientas usadas, cambios hechos en la PC durante el análisis (base montada, C:\\PuntoV, aBase.ini) y cómo revertirlos o consultar la base."
tags: ["puntov/operacion"]
actualizado: "2026-11-29"
---

# Entorno de análisis y cambios en la PC

## Herramientas
| Herramienta | Uso |
|---|---|
| Windows 11 · Git Bash · PowerShell 7 | Shell |
| Python 3.12, solo biblioteca estándar (sin pyodbc ni pandas) | Extracción del exe y generación de notas |
| SQL Server 2022 Express `.\SQLEXPRESS` · `sqlcmd` 17 · `System.Data.SqlClient` | Base |
| 7-Zip | Lectura y extracción del RAR |
| Windows Defender `MpCmdRun` | Escaneo del exe |
| Windows PowerShell de 32 bits + `System.Data.OleDb` | Prueba de los proveedores OLE DB de 32 bits |

## Cambios hechos fuera de la bóveda (todos reversibles)
| Cambio | Cuándo | Cómo revertir |
|---|---|---|
| Base `PUNTOV` montada en `.\SQLEXPRESS` (actualizada a la versión 957) | 29/11 ~08:00 | `EXEC sp_detach_db 'PUNTOV'` (desde `master`) |
| `C:\PuntoV\Datos\` con la copia de MDF y LDF y permisos NTFS para `NT Service\MSSQL$SQLEXPRESS` y el usuario | ídem | Desmontar y borrar la carpeta |
| `C:\PuntoV\OCX\MSCOMCTL.OCX` (copia de Office) y `C:\PuntoV\registrar_ocx.bat` | 29/11 ~09:00 | Borrar. No se registró nada |
| `COMERCIAL-FRANCO\aBase.ini` (servidor `BLASTEC\SQLEXPRESS`, `TIPO=SQLSERVER2022`) | 29/11 08:36 | Borrarlo; el original es `Sin confirmar 484255.crdownload` |
| Dos ejecuciones de `PuntoV.exe` (procesos cerrados) | 07:56 y 08:36 | — |

**No se hizo:** instalar software, registrar OCX, crear un DSN ODBC, tocar el registro, conectarse a servidores remotos, ni commitear o pushear en el repositorio.

## Consultar la base
```powershell
sqlcmd -S .\SQLEXPRESS -E -C -d PUNTOV -Q "SELECT TOP 5 * FROM V_FacturaCliente ORDER BY Fecha DESC"
```
- Compatibilidad 100: para `STRING_AGG … WITHIN GROUP`, consultar desde `master` con `PUNTOV.dbo.…`.
- Montarla otra vez desde el RAR: extraer con 7-Zip en una carpeta fuera de OneDrive, dar permisos NTFS al servicio **y al usuario** y ejecutar `CREATE DATABASE PUNTOV ON (FILENAME=…MDF),(FILENAME=…LDF) FOR ATTACH`. Sin el permiso al usuario sale «Msg 5120 … error 5».

## Restaurar un respaldo nuevo (`.bak` de `Ctrl+F1`)
PuntoV genera la copia con `BACKUP DATABASE` (un `.bak`), no con archivos MDF y LDF. Se restaura **con otro nombre** para no pisar la copia analizada:
```sql
RESTORE FILELISTONLY FROM DISK = N'C:\PuntoV\Datos\PUNTOV_nuevo.bak';   -- devuelve los nombres lógicos
RESTORE DATABASE [PUNTOV_2026] FROM DISK = N'C:\PuntoV\Datos\PUNTOV_nuevo.bak'
  WITH MOVE N'<nombre lógico de datos>' TO N'C:\PuntoV\Datos\PUNTOV_2026.mdf',
       MOVE N'<nombre lógico de log>'   TO N'C:\PuntoV\Datos\PUNTOV_2026_log.ldf', RECOVERY;
```
Después hay que correr [[extraer_bd]] con `-Base PUNTOV_2026`, ejecutar [[verificaciones]] cambiando `-d PUNTOV` por `-d PUNTOV_2026` y seguir el flujo de [[mantenimiento-de-la-boveda]]. Las fechas de corte son relativas al respaldo (VQ-02, `-FechaCorte`).

