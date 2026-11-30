---
id: "PV-OBJ-frmBackRest"
titulo: "Formulario frmBackRest"
tipo: "objeto-vb6"
nivel: 3
modulos: ["administracion"]
estado_conocimiento: "MIXTA"
estado_estructura: "VERIFICADA"
estado_proposito: "INFERIDA"
confianza: "alta"
resumen: "Formulario. Copia de seguridad y restauración de la base. Título: «Copia de Seguridad de BD»."
fuentes: ["05_ejecutable/_extraccion/exe_estructura.md"]
tags: ["puntov/exe/objeto", "modulo/administracion"]
generado_por: "herramientas/generar_notas.md"
actualizado: "2026-11-29"
---

# Formulario `frmBackRest`

| Dato | Valor |
|---|---|
| Propósito | Copia de seguridad y restauración de la base (**INFERIDA** por nombre y textos) |
| Módulos | [[administracion-y-utilidades\|Administración, utilidades y soporte técnico]] |
| Bandera de tipo VB6 | `0x18083` |
| Controles | 24 |
| Procedimientos declarados | 9 (con nombre recuperado: 4) |
| Tabla homónima | — |

## Procedimientos con nombre
`Inicializador`, `Form_Load`, `cmdBackup_Click`, `CopiaSeguridadServicioTecnico`

## Controles (agrupados por nombre base)
`Label`×2, `txtPassword`, `lblBD`, `cmbDatabaseName`, `lblPassword`, `Drive`, `txtUserName`, `txtDataFileName`, `txtStatus`, `Form`, `frmAuthorization`, `frmConnectionInfo`, `lblQueryResults`, `cmdConnect`, `cmdBackup`, `cmdRestore`, `cmdDisconnect`, `cmdBrowse`, `optWinNTAuth`, `optSSAuth`, `lblServer`, `txtServerName`, `lblUserName`

## Textos de interfaz recuperados (captions, etiquetas, nombres)
Copia de Seguridad de BD · Form1 · Drive1 · CommonDialog1 · cmdBrowse · Examinar... · cmbDatabaseName · txtDataFileName · frmConnectionInfo · Conección: · txtServerName · lblServer · Servidor: · frmAuthorization · Autorización: · txtUserName · txtPassword · optWinNTAuth · Usar Windows NT autenticación · optSSAuth · Usar SQL Server autenticación · lblUserName · Inicio de Seción: · lblPassword · Clave: · txtStatus · cmdDisconnect · Desconectar · cmdConnect · Conectar · cmdRestore · Restaurar · cmdBackup · Realizar Copia de Seguridad · Label3 · Seleccione Unidad de Disco y Nombre de la Copia de Seguridad: · Label2 · Servidor / Base de Datos: · lblQueryResults · Estado:

## Evidencia
- `05_ejecutable/_extraccion/exe_estructura.md` → objeto índice 26, formulario GUI 23.
- Extraído por análisis estático con `herramientas/extraer_exe.md`; el exe no se ejecutó para obtener esto.
