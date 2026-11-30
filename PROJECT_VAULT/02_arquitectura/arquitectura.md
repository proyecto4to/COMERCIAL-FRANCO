---
id: "PV-ARQ-ARQUITECTURA"
titulo: "Arquitectura de PuntoV"
tipo: "arquitectura"
nivel: 2
estado_conocimiento: "MIXTA"
confianza: "alta"
resumen: "Cliente VB6 nativo (MDI) de dos capas sobre SQL Server vía ADO/OLE DB; Crystal Reports por ODBC; lógica en el exe y en 61 vistas; integraciones web y una conexión remota embebida."
fuentes: ["05_ejecutable/_extraccion/exe_estructura.md", "04_datos/_extraccion/objetos.md"]
tags: ["puntov/arquitectura"]
actualizado: "2026-11-29"
---

# Arquitectura

## Vista de despliegue
```mermaid
flowchart LR
  subgraph Puesto["Puesto de caja · Windows (FRANCO01 u otra PC)"]
    EXE["PuntoV.exe<br/>VB6 nativo · MDI"]
    INI["aBase.ini"]
    OCX["9 OCX<br/>GridEX20 · Crystl32 · MSCOMCTL …"]
    RPT["187 informes .rpt"]
    AUX["CopiaSegRestaurar.exe · Logo.bmp · INICACCE.bmp"]
  end
  SQL[("SQL Server<br/>base PUNTOV")]
  EXE -->|lee al iniciar| INI
  EXE -->|"ADO / OLE DB (según TIPO)"| SQL
  EXE --> OCX
  OCX -->|Crystal Reports| RPT
  RPT -->|"ODBC DSN 'PUNTOV'"| SQL
  EXE -.->|HTTP| WEB["api.qrserver.com · zxing.org · wa.me"]
  EXE -.->|"SMTP (CDO)"| MAIL["Servidor de correo"]
  EXE -.->|"OLE DB con 'sa' embebido"| REM[("Servidor remoto ajeno<br/>base DAVORIO")]
```

| Elemento | Detalle | Estado |
|---|---|---|
| Cliente | `PuntoV.exe`: VB6 SP6 (runtime 9782, `VB6ES.DLL`, LCID 3082), **código nativo**, MDI `MenuPrin` + 97 formularios | VERIFICADA · [[estructura-del-ejecutable]] |
| Acceso a datos | ADO con OLE DB. El proveedor depende de `TIPO` en `aBase.ini`: SQLOLEDB, SQLNCLI, SQLNCLI10 o MSOLEDBSQL. Hay control `Adodc` y rutina `ConectarAdodc` | VERIFICADA · [[configuracion-abase-ini]] |
| Servidor | SQL Server. La base nació en SQL 2000 (`dtproperties`, procs `dt_*`) y se respaldó en SQL 2008 (archivo v655) | VERIFICADA |
| Lógica | SQL **concatenado** en el exe (864 fragmentos DML) y 61 vistas. **Cero** procedimientos o triggers propios | VERIFICADA · [[sql-embebido]] |
| Informes | Crystal Reports 8.x (rutas `Seagate Software\Crystal Reports`), control `Crystl32.OCX`, 187 `.rpt` externos. El exe lee la clave del registro `SOFTWARE\ODBC\ODBC.INI` | VERIFICADA (referencias); DSN `PUNTOV` = clave `DNS` del ini: INFERIDA alta |
| Interfaz | Grillas **Janus GridEX 2000** con utilidades genéricas (buscar, ordenar, agrupar, imprimir: `frm*`) y metadatos de `S_Diccionario` | VERIFICADA (objetos); metadatos: INFERIDA alta |
| Integraciones | QR (`api.qrserver.com` + clase `ClsQrCode`), decodificación (`zxing.org`), WhatsApp (`wa.me/595…`), correo SMTP (CDO), cámara web (`avicap32`), Excel de balanza («Act. Excel Balanza a Productos»), RUC de la DNIT | VERIFICADA (referencias) · [[api-y-componentes]] |
| Conexión embebida | Cadena OLE DB fija a un servidor con IP pública, base `DAVORIO`, usuario `sa` y contraseña en claro. La usa la «Importación de Clientes Fieles» | VERIFICADA · `PuntoV.exe@0xae050` · [[seguridad]] R-001 |

## Capas dentro del exe (INFERIDA alta por nombres y estructura)
1. **Presentación:** el MDI `MenuPrin` y los formularios transaccionales con el **mismo nombre que su tabla** (`T_FacturaCliente`, `T_Arqueo`, `T_PagoCliente`…). Patrón común: botones `cmdC` en arreglo, `DesplegarCompleto` (carga el documento), `ActualizarTotales`.
2. **Mantenimiento genérico:** `MantGral`, `NuevoRegistro`, `EditarRegistro` y `V_FiltroEspecial` arman las pantallas ABM y los filtros desde `S_Diccionario` (alias, ancho, formato, agrupación) y `S_Formulario`.
3. **Servicios compartidos:** `ModuloPrincipal` (131 procedimientos), `ModuloAuxiliar` (35), `New_Funciones` (30), `Grafico`, `JSON`, `MdlWebCam`, `DBBynary`; clases `cStringBuilder`, `cJSONScript`, `ClsQrCode`; control de usuario `JanusCADTbar`.
4. **Datos:** ADO con SQL armado por concatenación; ayuda `EjecutaSQL`.

## Flujo de arranque (INFERIDA media)
No hay `Sub Main` (`sub_main_va = 0`), así que arranca un formulario. Secuencia probable:
1. `PantInic` (presentación, `INICACCE.bmp`).
2. Lectura de `aBase.ini`. Si falta: «No se encontro el archivo aBase.ini, Verifique».
3. `AccesoLogin`: número de usuario y clave; `SelectEstancia`; `ModificarTablas`, que aplica migraciones de esquema.
4. `MenuPrin`.

Con los OCX faltantes, la ejecución se corta antes del paso 2: el error 339 aparece antes que el aviso del ini (VERIFICADA en las dos pruebas).

## Topología del comercio (INFERIDA media)
- El servidor SQL está en `FRANCO01` (ini local) y hay al menos dos puestos o cajas (`TipoCaja` 001 y 002).
- El ini remoto apunta a una **IP pública con `sa`**. Puede ser acceso desde fuera, del dueño o del proveedor, al SQL Server del comercio. Ver [[UNKNOWNS]] U-007 y [[registro-de-riesgos]] R-005.
