---
id: "PV-ARQ-SEGURIDAD"
titulo: "Seguridad"
tipo: "seguridad"
nivel: 2
estado_conocimiento: "MIXTA"
confianza: "alta"
resumen: "Hallazgos de seguridad con evidencia: credenciales embebidas y de terceros, claves débiles en texto plano, SQL concatenado, operaciones destructivas, TLS sin validar y política de secretos de la bóveda."
fuentes: ["05_ejecutable/_extraccion/exe_cadenas.md", "04_datos/_extraccion/claves_agregado.md"]
tags: ["puntov/seguridad", "riesgo"]
actualizado: "2026-11-29"
---

# Seguridad

Se registran **hallazgos**, no exploits. No se probó ningún acceso a servidores remotos. Los valores secretos no se transcriben; se cita su ubicación para que alguien autorizado los verifique.

| ID | Hallazgo | Severidad | Estado · evidencia |
|---|---|---|---|
| R-001 | Cadena OLE DB **fija en el exe** hacia un SQL Server de IP pública, base `DAVORIO`, usuario **`sa`** y contraseña en claro. La usa «Importación de Clientes Fieles». Cualquiera con el exe puede leerla | Crítica | VERIFICADA · `PuntoV.exe@0xae050` (UTF-16) |
| R-002 | `Sin confirmar 513077.crdownload` contiene **IP=contraseña de 5 servidores ajenos** y el `sa` remoto. Está en la carpeta y **commiteado** en el repositorio (privado) | Crítica | VERIFICADA · `git ls-tree HEAD`; API de GitHub sin autenticar → 404 |
| R-003 | `S_Usuario.ClaveSeguridad` en **texto plano**, con claves de 1 a 4 dígitos (dos usuarios con 1 dígito). El login compara en SQL `AND ClaveSeguridad = '…'` | Alta | VERIFICADA · `claves_agregado.md` (distribución sin nombres) y [[sql-embebido]] |
| R-004 | Contraseña de base Access (Jet) embebida: `Jet OLEDB:Database Password=[REDACTADO]` | Media | VERIFICADA · cadenas `rutas_archivos` |
| R-005 | Configuración remota con `USR=sa` contra una IP pública: SQL Server **expuesto a internet** con el usuario administrador | Alta | INFERIDA alta · `513077` ([[UNKNOWNS]] U-007) |
| R-006 | SQL armado **por concatenación** (864 fragmentos DML): permite **inyección SQL**, incluso en el login | Alta | INFERIDA alta (patrón verificado; no se probó en ejecución) |
| R-007 | Menú «Soporte Técnico» con *Vaciar Tablas Maestras/Transacción*, *Eliminar Facturas de Venta Hasta la Fecha*, *Modificar IVA de Vista*, *Modificar Nro de Facturas*. Además el exe trae `DROP/CREATE/RESTORE DATABASE` | Alta | VERIFICADA (menú y SQL); control de acceso: DESCONOCIDO |
| R-009 | Las conexiones nuevas usan `Encrypt=Optional;TrustServerCertificate=yes`: no se valida el certificado | Media | VERIFICADA |
| R-008 | La auditoría registra borrados (`S_RegistroBorrado`), pero el sistema **permite borrar** facturas en vez de anularlas (3.312 facturas y 8.736 líneas borradas) | Media | VERIFICADA |
| R-013 | La base respaldada contiene **datos personales** (1.081 clientes con RUC, teléfono, codeudores) y está en OneDrive y en GitHub | Alta | VERIFICADA |
| R-017 | Activación por número de serie («Sistema en Demo», «clave … para el NroSerial»), con `GetVolumeInformationA` y escritura de registro. La licencia queda atada al equipo | Media | INFERIDA alta |

## Recomendaciones (PROPUESTA)
1. **Repositorio:** quitar `Sin confirmar 513077.crdownload` y el `.rar` del historial (`git filter-repo`) antes de compartirlo. Mantenerlo privado. Agregar un `.gitignore` para `*.rar`, `*.ini` y `*.crdownload`.
2. **Proveedor:** avisar a TURING/EGsys de R-001 y R-002 para que cambien esas contraseñas y saquen la credencial del binario.
3. **Comercio:** no exponer el puerto 1433. Si hace falta acceso remoto, usar VPN y un usuario sin privilegios de `sa`. Cambiar las claves de usuario por otras de 8 caracteres o más (la mejora real, guardar claves con hash, depende del proveedor).
4. **Datos:** cifrar o borrar las copias de la base que no se usen. La bóveda solo guarda agregados.

## Política de secretos de esta bóveda (VERIFICADA por `validar_boveda.md`)
- Contraseñas, IPs, correos y números de 9 dígitos o más se reemplazan por `[REDACTADO]`, `[IP-REDACTADA]`, etc., en las extracciones (`redactar()` de `extraer_exe.md`).
- De `S_Usuario` solo se exportan agregados (usuarios por tipo y distribución de largos de clave), sin nombres. De `S_Parametro` no se exportan RUC ni teléfonos. No se exportan filas de `M_Cliente`, `M_Proveedor` ni `M_Vendedor`.
- Las cadenas del exe que no se pudieron clasificar (30.513) **no se guardan**: podrían contener claves fijas no detectadas.
