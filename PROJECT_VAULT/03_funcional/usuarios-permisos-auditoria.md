---
id: "PV-FUN-SEGURIDAD"
titulo: "Usuarios, permisos y auditoría"
tipo: "modulo"
nivel: 2
modulos: ["seguridad"]
estado_conocimiento: "MIXTA"
confianza: "alta"
resumen: "Login por número de usuario y clave en texto plano; permisos por formulario casi sin uso; auditoría de borrados con 15.746 registros y 3.312 facturas borradas."
fuentes: ["04_datos/tablas/PV-TAB-S_RegistroBorrado.md", "04_datos/_extraccion/claves_agregado.md", "herramientas/verificaciones.md"]
tags: ["puntov/funcional", "modulo/seguridad"]
actualizado: "2026-11-29"
---

# Usuarios, permisos y auditoría

## Acceso
- **Login** ([[PV-OBJ-AccesoLogin|AccesoLogin]]): se ingresa el número de usuario y la clave («Presione ENTER para Continuar y confirmar el Nro. Usuario y la clave»). El SQL compara `WHERE IdUsuario = … AND ClaveSeguridad = '…'`. VERIFICADA (cadenas). Riesgo de inyección: [[seguridad]] R-006.
- **Claves:** `S_Usuario.ClaveSeguridad` en **texto plano**. Distribución, sin atribuir a personas: 2 claves de 4 dígitos, **2 de 1 dígito** y 1 alfanumérica de 9 caracteres. VERIFICADA · `claves_agregado.md`.
- Cambio de clave ([[PV-OBJ-ClSeCamb|ClSeCamb]]), clave de administrador ([[PV-OBJ-ClSeAdmi|ClSeAdmi]]: «Adm. o Clave NO CORRESPONDEN») y cambio de usuario sin cerrar el programa (menú).

## Permisos
- `S_Formulario` (20 formularios de mantenimiento con título y visibilidad) × `S_Usuario` → `S_Permiso`. Hay **2 permisos** en total, ambos del mismo usuario (factura y agenda). VERIFICADA.
- Los 5 usuarios son `Tipo = 'A'`. **INFERIDA media:** todos son administradores y el control de permisos casi no se usa.
- «Bloquear y Desbloquear Informes» (menú).

## Auditoría de borrados ([[PV-TAB-S_RegistroBorrado|S_RegistroBorrado]])
Cada borrado guarda fecha y hora, usuario, tabla y hasta 4 campos (`ContCampo_0..3`) del registro eliminado. VERIFICADA.

| Tabla | Borrados | Período |
|---|---|---|
| `V_FacturaClienteDetalleP` (líneas de venta) | 8.736 | 2002–2022 |
| `T_FacturaCliente` | 3.312 | 2002–2022 |
| `T_FacturaProveedorDetalle` | 1.074 | 2000–2022 |
| `T_PresupuestoDetalle` | 1.073 | 2002–2022 |
| Otras 19 tablas | 1.551 | 2006–2022 |

Facturas borradas por año: 2019: 770 · 2020: 950 · 2021: 629 · 2022 (semestre): 259. En total son 2.608 entre 2019 y 2022 (VQ-23), la mayoría hechas desde los usuarios de caja. El detalle por persona no se transcribe (VQ-20, solo con acceso autorizado). VERIFICADA.
**Lectura neutral:** borrar puede responder a correcciones legítimas, como facturas mal cargadas, y el sistema lo permite sin exigir anulación. Para auditar, cruzar con los arqueos de esos días. No hay evidencia de mala fe ([[registro-de-riesgos]] R-008).

## Trazabilidad
Todas las tablas tienen `IdUsuario` y `FechaReg`. Pero en `T_FacturaCliente` solo 129 de 54.673 filas tienen `FechaReg`: la trazabilidad por fecha de registro es **débil**. VERIFICADA · `completitud.md`.
