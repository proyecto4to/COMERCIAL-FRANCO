---
id: "PV-FUN-ADMIN"
titulo: "Administración, utilidades y soporte técnico"
tipo: "modulo"
nivel: 2
modulos: ["administracion"]
estado_conocimiento: "MIXTA"
confianza: "alta"
resumen: "Copias de seguridad, crear/restaurar base, parámetros, diccionario, cotizaciones, activación, consola SQL y el submenú de soporte con operaciones destructivas."
fuentes: ["05_ejecutable/menu-principal.md", "05_ejecutable/sql-embebido.md", "04_datos/_extraccion/parametros_sin_contacto.md"]
tags: ["puntov/funcional", "modulo/administracion"]
actualizado: "2026-11-29"
---

# Administración, utilidades y soporte técnico

## Copias de seguridad y base de datos
| Función | Evidencia | Estado |
|---|---|---|
| Copia de seguridad: `Ctrl + F1` o «Copia de Seguridad de la BD» → `BACKUP DATABASE [` | [[PV-OBJ-frmBackRest\|frmBackRest]] (`cmdBackup_Click`, `CopiaSeguridadServicioTecnico`) | VERIFICADA |
| Restaurar, crear y borrar base: «Esta Seguro de CREAR/RESTAURAR la Base de Datos», `RESTORE DATABASE`, `CREATE DATABASE`, `DROP DATABASE` | [[sql-embebido]] | VERIFICADA |
| Ayudante externo `CopiaSegRestaurar.exe` | Cadena `\CopiaSegRestaurar.exe` | VERIFICADA (referencia) · no está en la carpeta |

`BaseDeDatos.rar` no es un `.bak`: son los archivos MDF y LDF copiados en frío. Así se hacen respaldos sin la utilidad del sistema (INFERIDA alta).

## Parámetros (`S_Parametro`, 1 fila) — VERIFICADA
Compañía «FRANCO COMERCIAL» · empresa de software «EGsys» · IVA 10 · 20 ítems por factura · factura rápida `N` · barras con precio de venta `N`. Multimoneda y repartidor sin definir. El RUC y los teléfonos no se transcriben.

## Utilidades del menú
Aumentar y disminuir precios · Excel de balanza → productos · Modificar costo por factura · **Establecer Cotizaciones del Día** (multimoneda: `SELECT Cotizacion FROM T_Cotizacion…`; la tabla no está en la base) · Configurar impresora · Calculadora (`CALC.EXE`) · Clave de seguridad · Usuarios · Permisos · Diccionario (`MantDicc`, `A_ModifarDicc` sobre `S_Diccionario`, 640 filas desde 2004) · Registros borrados · Bloquear informes · Cambiar de usuario · Acerca de (`MSINFO32.EXE`) · Ventanas y fondo. VERIFICADA · [[menu-principal]].

## Submenú «Soporte Técnico» (destructivo; R-007)
Formularios · Reportes · Parámetros · **Vaciar Tablas Maestras** · **Vaciar Tablas de Transacción** · Bloquear o Desbloquear Stock · **Activar Sistema** · Modificar IVA de Vista · Módulo Auxiliar 1 · **Eliminar Facturas de Venta Hasta la Fecha** · Pasar SentSQL a minúsculas · Insertar TotalGral en la cabecera de factura · Modificar Nro de Facturas 001-005 · Crear y eliminar `V_ProductoPrVentPrComp` · Actualizar-Importar RUC de DNIT.
Además existe el formulario [[PV-OBJ-AccesoLoginEJECTUASQL|AccesoLoginEJECTUASQL]]. **INFERIDA media:** es una consola para ejecutar SQL arbitrario.
Cómo se protege este submenú (¿clave de soporte?) es DESCONOCIDO ([[UNKNOWNS]] U-005).

## Activación y licencia (INFERIDA alta)
Textos «- Sistema en Demo» y «Para registrar introduzca la clave Correspondiente para el NroSerial.:», llamadas `GetVolumeInformationA` (serial del disco) y `GetComputerNameA`, escritura de registro (`RegCreateKeyA`/`RegSetValueExA`). Es una licencia por equipo con clave del proveedor. Cambiar de PC probablemente requiere al proveedor (R-017).
