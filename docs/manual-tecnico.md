# Manual técnico

Para quien instala, opera y mantiene Franco Gestión en el servidor del comercio. Los comandos se escriben en **PowerShell 7** (`pwsh`), desde la carpeta del proyecto.

## 1. Requisitos

| Componente | Versión | Para qué |
|---|---|---|
| Windows 10/11 o Windows Server | — | Servidor de la LAN |
| PowerShell | 7 o superior | Scripts de `ops/` |
| Node.js | 24 LTS (probado con 24.18.0) | API, migración y herramientas |
| PostgreSQL | 18 (binarios en `C:\Program Files\PostgreSQL\18\bin`) | Base de datos. El proyecto crea **su propio clúster**: no usa ni toca otro PostgreSQL instalado |
| SQL Server Express y ODBC Driver 17 for SQL Server | — | **Solo para migrar**: restaurar el respaldo de PUNTOV y leerlo |
| Navegador moderno (Chrome, Edge o Firefox) | — | En cada PC de la LAN |

Ubique el proyecto en una carpeta **fuera de OneDrive** y sin datos de otros sistemas, por ejemplo `C:\FrancoGestion`. Los datos de PostgreSQL, los secretos, los respaldos y los logs viven en `%USERPROFILE%\FrancoGestionDatos`, también fuera de OneDrive.

## 2. Instalación desde cero

```powershell
# 1. Dependencias exactas (respeta package-lock.json)
npm ci

# 2. Clúster propio de PostgreSQL: crea la base franco, los roles franco_owner y franco_app y el .env con claves aleatorias
pwsh -File ops/postgres-local.ps1 -Accion init

# 3. Esquema: aplica db/sql/0001… en orden, con verificación SHA-256
npm run db:migrar

# 4. Migración de datos desde la copia restaurada de PUNTOV (ver docs/migracion.md)
npm run migracion:todo

# 5. Interfaz web (genera apps/web/dist)
npm run web:build

# 6. Servidor (API + web)
npm run api
```

Otras acciones de `ops/postgres-local.ps1`:

| Acción | Qué hace |
|---|---|
| `init` | Crea el clúster: UTF-8, ICU es-PY, *checksums*, scram-sha-256, solo 127.0.0.1, puerto 55432, zona America/Asuncion. También crea roles, base y `.env`. Es **idempotente**: si un paso ya está hecho, lo saltea |
| `start` / `stop` / `status` | Inicia, detiene (modo *fast*) o informa el estado del clúster |
| `pruebas` | Crea la base aislada `franco_prueba` para las pruebas, si no existe |

El `.env` y el archivo `secretos\superusuario.txt` quedan con permisos **solo del usuario** que ejecutó `init`.

**Use siempre el mismo usuario de Windows** para operar el clúster, los respaldos y las tareas programadas, porque las rutas dependen de `%USERPROFILE%`.

## 3. Primer acceso

Los usuarios migrados tienen sus claves heredadas, que eran débiles. **Restablézcalas todas antes de habilitar el uso** (ver [modelo de amenazas](seguridad/modelo-amenazas.md), R1):

```powershell
node --env-file=.env apps/api/src/cli-admin.ts listar
node --env-file=.env apps/api/src/cli-admin.ts restablecer <usuario>          # muestra UNA vez una clave temporal de 16 caracteres (no reactiva la cuenta)
node --env-file=.env apps/api/src/cli-admin.ts reactivar <usuario>            # vuelve a habilitar una cuenta inactiva (auditado)
node --env-file=.env apps/api/src/cli-admin.ts crear <usuario> "<Nombre>" cajero   # roles: administrador | cajero | consulta
```

La clave temporal se entrega en persona. El usuario debe cambiarla al primer ingreso: mínimo 10 caracteres y sin contener el nombre de usuario. Cada acción de la consola queda en la auditoría con el origen «consola del servidor».

Después, desde la interfaz con un administrador:

1. Administración › Empresa: datos y cantidad de ítems por factura.
2. Administración › Timbrados: cargar el timbrado vigente (8 dígitos, vigencia, rango de números).
3. Administración › Puntos de expedición: asignar el timbrado al punto 001-001, fijar el **próximo número** y activarlo (D-02).

## 4. Variables de entorno (`.env`)

| Variable | Uso | Valor típico |
|---|---|---|
| `PGHOST`, `PGPORT` | Conexión a PostgreSQL | `127.0.0.1`, `55432` |
| `PGDATABASE` | Base | `franco` (las pruebas usan `franco_prueba`) |
| `APP_DB_USER`, `APP_DB_PASSWORD` | Rol de la API: solo DML sobre `app` | `franco_app`, aleatoria |
| `OWNER_DB_USER`, `OWNER_DB_PASSWORD` | Migraciones de esquema y carga de datos | `franco_owner`, aleatoria |
| `ORIGEN_ODBC` | Origen de la migración, **solo lectura** | `Driver={ODBC Driver 17 for SQL Server};Server=.\SQLEXPRESS;Database=PUNTOV;Trusted_Connection=yes;TrustServerCertificate=yes;ApplicationIntent=ReadOnly;` |
| `HOST` | Dirección en la que escucha la API | `0.0.0.0` para la LAN. Si falta: `127.0.0.1`, solo local |
| `PORT` | Puerto | `8080` |
| `TLS_CERT`, `TLS_KEY` | Rutas a un certificado y una clave **PEM**. Si están, la API sirve por HTTPS, la cookie pasa a `Secure` y se activa HSTS | — |
| `COOKIE_SEGURA` | `1` para forzar la cookie `Secure` (por ejemplo, detrás de un proxy con TLS) | — |
| `REGISTRO` | `0` apaga el log (lo usan las pruebas) | — |
| `TZ_NEGOCIO` | Referencia. La zona `America/Asuncion` está fijada en el código y en la sesión de la base | `America/Asuncion` |
| `SESSION_SECRET` | Reservada. La versión actual no la usa: el token de sesión es aleatorio y la base guarda solo su hash | — |

## 5. Red, firewall y HTTPS

- **Firewall de Windows:** permitir la entrada al puerto **8080 solo en el perfil de red privada**. **No** abrir el 55432, porque PostgreSQL escucha solo en 127.0.0.1.
- **Acceso desde las PC:** `http://<nombre-del-servidor>:8080` (o `https://` si hay TLS).
- **HTTPS (recomendado, D-15):**
  1. Emitir un certificado para el nombre del servidor con una CA interna.
  2. Instalar el certificado de la CA en las PC del comercio.
  3. Configurar `TLS_CERT` y `TLS_KEY`.

  PENDIENTE: procedimiento probado de emisión del certificado.

## 6. Arranque automático

`pwsh -File ops/servicio.ps1 instalar` registra en el Programador de tareas tres tareas del usuario que creó el clúster:

- **FrancoGestion-Servidor**: al iniciar sesión, inicia PostgreSQL y la API, con hasta 10 reinicios ante una caída. El registro queda en `%USERPROFILE%\FrancoGestionDatos\logs\api.log`.
- **FrancoGestion-Respaldo**: todos los días a las 23:00.
- **FrancoGestion-Recuperacion**: los domingos a las 23:30, la prueba de recuperación.

`estado` muestra el último resultado y `desinstalar` quita las tareas sin tocar datos ni respaldos. El script está escrito pero **no se instaló** en la PC de desarrollo: se instala en el servidor definitivo, con autorización. PENDIENTE: ejecutarlo con una cuenta de Windows **sin privilegios de administrador** (R6).

Hasta entonces se arranca a mano con `npm run api`, después de `pwsh -File ops/postgres-local.ps1 -Accion start`.

## 7. Respaldo y restauración

Script: `ops/respaldo.ps1`. Los respaldos quedan en `%USERPROFILE%\FrancoGestionDatos\respaldos` y el registro en `logs\respaldos.log`.

| Acción | Comando | Qué hace |
|---|---|---|
| Respaldar | `pwsh -File ops/respaldo.ps1 respaldar` | `pg_dump` en formato personalizado comprimido, con su **huella SHA-256** al lado. Conserva los últimos 30 (`-Conservar N`); solo borra respaldos viejos de esa carpeta |
| Verificar (prueba de recuperación) | `pwsh -File ops/respaldo.ps1 verificar` | Restaura el respaldo más reciente (o `-Archivo`) en una base temporal `franco_restauracion`. Compara el **conteo exacto de filas de todas las tablas** y las huellas de contenido de las tablas clave contra la base viva, y borra la base temporal. **No toca `franco`** |
| Restaurar | `pwsh -File ops/respaldo.ps1 restaurar -Archivo <ruta.dump> -Confirmar` | **Reemplaza la base `franco`**. Antes guarda un respaldo de seguridad del estado actual. Solo en un rollback autorizado |

**Cómo restaura** (revisión independiente, hallazgo 5):

1. Verifica la huella SHA-256 del archivo.
2. Restaura en una base nueva (`franco_restaurando`) en **una sola transacción**: si algo falla, la base en uso queda intacta.
3. Guarda un respaldo de seguridad del estado actual.
4. Deja de aceptar conexiones nuevas, corta las abiertas e **intercambia** las bases. La anterior queda como `franco_antes_AAAAMMDD_hhmmss`, sin conexiones, para volver atrás; se borra a mano cuando ya no haga falta.
5. Si el intercambio falla a mitad, devuelve la base original a su nombre.

Conviene detener antes la API (`Stop-ScheduledTask FrancoGestion-Servidor`). Se probó el 2026-11-30 en la PC de desarrollo.

**Resultado de la prueba de recuperación real** (PC de desarrollo):

- respaldo de 9,94 MB en 6,1 s;
- restauración verificada con 133 tablas y 635.117 filas idénticas, y huellas md5 de 6 tablas clave iguales, en 22 s.

**Programación sugerida** (PENDIENTE de probar en el servidor definitivo; usar el mismo usuario que creó el clúster):

```powershell
$accion = New-ScheduledTaskAction -Execute 'pwsh.exe' -Argument '-NoProfile -File "C:\FrancoGestion\ops\respaldo.ps1" respaldar'
Register-ScheduledTask -TaskName 'FrancoGestion - Respaldo diario' -Action $accion -Trigger (New-ScheduledTaskTrigger -Daily -At 22:30)
$verif = New-ScheduledTaskAction -Execute 'pwsh.exe' -Argument '-NoProfile -File "C:\FrancoGestion\ops\respaldo.ps1" verificar'
Register-ScheduledTask -TaskName 'FrancoGestion - Verificar respaldo' -Action $verif -Trigger (New-ScheduledTaskTrigger -Weekly -DaysOfWeek Sunday -At 23:00)
```

En el Programador de tareas, marque «Ejecutar tanto si el usuario inició sesión como si no».

**Copia fuera del equipo:** al menos una vez por semana, copie el último `.dump` y su `.sha256` a un disco externo o a otro equipo, **cifrado**: por ejemplo, un archivo 7-Zip con AES-256 y una contraseña guardada fuera del servidor. Sin copia externa, un daño del disco del servidor es irrecuperable.

Procedimiento manual equivalente, si hiciera falta sin el script:

```powershell
$env:PGPASSWORD = (Get-Content "$env:USERPROFILE\FrancoGestionDatos\secretos\superusuario.txt" -Raw).Trim()
& 'C:\Program Files\PostgreSQL\18\bin\pg_dump.exe' -h 127.0.0.1 -p 55432 -U franco_super -d franco -Fc -Z 6 -f franco_manual.dump
& 'C:\Program Files\PostgreSQL\18\bin\pg_restore.exe' --list franco_manual.dump | Out-Null   # el archivo es legible
Remove-Item Env:PGPASSWORD
```

## 8. Monitoreo

| Qué | Dónde |
|---|---|
| Salud de la API y de la base | `GET http://<servidor>:8080/api/salud` → `{ ok, version, base, hora }` |
| Log de la API | Salida estándar en JSON. Las cookies y la autorización van ocultas. Redirigirlo a un archivo al arrancar la API |
| Log de PostgreSQL (incluye consultas de más de 500 ms) | `%USERPROFILE%\FrancoGestionDatos\logs\postgres.log` |
| Log de respaldos | `%USERPROFILE%\FrancoGestionDatos\logs\respaldos.log` |
| Auditoría funcional | Administración › Auditoría (`GET /api/admin/auditoria`) |
| Estado de la migración | Administración › Migración (`GET /api/admin/migracion`) |

PENDIENTE: alerta automática si `/api/salud` falla o si un respaldo no se genera.

## 9. Actualizar el sistema

1. `pwsh -File ops/respaldo.ps1 respaldar`.
2. Detener la API.
3. Reemplazar el código con la versión nueva.
4. `npm ci`.
5. `npm run db:migrar`: aplica solo las migraciones nuevas, y se detiene si alguien editó una ya aplicada.
6. `npm run web:build`.
7. `npm test` contra `franco_prueba`.
8. Arrancar la API y comprobar `/api/salud`.

## 10. Estructura del proyecto

| Carpeta | Contenido |
|---|---|
| `apps/api` | API Fastify: `src/servidor.ts`, `app.ts`, `rutas/`, `seguridad.ts`, `cli-admin.ts`; pruebas en `test/` |
| `apps/web` | Interfaz React (Vite) |
| `packages/dominio` | Reglas de negocio puras y sus pruebas |
| `packages/contratos` | Esquemas Zod, tipos y mapa de rutas |
| `db/sql` | Migraciones de esquema versionadas. `db/migrar.ts` las aplica. `db/reiniciar_app_dev.ts` es **solo para desarrollo** |
| `migracion` | Motor de migración (`src/cli.ts`, `capa_a.ts`, `vistas.ts`, `capa_b.ts`, `informes.ts`), SQL generado en `generado/`, informes en `informes/`, pruebas en `test/` |
| `ops` | `postgres-local.ps1` y `respaldo.ps1` |
| `docs` | Esta documentación |

## 11. Resolución de problemas

| Síntoma | Causa probable | Qué hacer |
|---|---|---|
| `Falta la variable de entorno …` al arrancar | No hay `.env` | `pwsh -File ops/postgres-local.ps1 -Accion init` (si los roles ya existen sin `.env`, el script avisa: restablecer las claves de los roles con `ALTER ROLE`) |
| `ECONNREFUSED 127.0.0.1:55432` | El clúster está detenido | `pwsh -File ops/postgres-local.ps1 -Accion status` y luego `start` |
| Desde otra PC no se abre la página | `HOST=127.0.0.1` o el firewall bloquea | `HOST=0.0.0.0` y la regla del puerto 8080 en la red privada |
| Un usuario migrado no puede entrar con su clave de siempre | Clave heredada distinta (el sistema anterior podía no distinguir mayúsculas) o cuenta bloqueada | `cli-admin.ts restablecer <usuario>`. El bloqueo dura 15 minutos |
| «Abra un turno de caja antes de operar» | Venta, cobro o egreso sin turno | Caja › Abrir turno |
| «El punto de expedición no existe o está inactivo» o error de timbrado | Falta configurar el timbrado o venció | Administración › Timbrados y Puntos de expedición (D-02) |
| La migración dice «Mapeo de la capa B incompleto» | El origen trae columnas o tablas nuevas (respaldo más reciente) | Mapearlas en `migracion/src/capa_b.ts` y volver a ejecutar |
| La migración dice «Códigos del origen sin traducción definida» | Aparecieron códigos nuevos | Ampliar `codigos` en el mapeo |
| «La capa B ya tiene actividad propia… la carga se cancela» | Protección: hay datos nuevos en la base | Migrar sobre una base limpia; nunca sobre la de producción en uso |
| Una migración de esquema «cambió» y `db:migrar` se detiene | Se editó un `db/sql/*.sql` ya aplicado | Revertir la edición y crear una migración nueva |

### Trampas conocidas de Windows

- **`pg_ctl` hereda la tubería de salida.** Si se lo lanza con la salida redirigida (`| Out-Null`), el servidor queda atado a la consola y el comando no termina nunca. El script lo lanza con `[Diagnostics.Process]::Start` y `UseShellExecute = $true`.
- **`Start-Process -Wait` espera también a los procesos hijos.** Como `pg_ctl` deja corriendo `postgres`, nunca vuelve. El script espera solo al proceso `pg_ctl` (`WaitForExit()`).
- **PowerShell 7 no se detiene cuando falla un programa externo.** `$ErrorActionPreference = 'Stop'` no alcanza: hay que revisar `$LASTEXITCODE` después de cada `psql`, `pg_dump` o `pg_restore`, como hacen los scripts de `ops/`.
- **Si se mata el servidor a la fuerza**, pueden aparecer errores como `0xC0000142` o el error 487 de memoria compartida al reiniciar. Solución: `pg_ctl -D <datos> -m immediate stop`, terminar los procesos `postgres` restantes y volver a iniciar.
- **Git Bash y los *heredocs*:** convierten `\\` en `\`. Los scripts con barras invertidas se escriben en archivos, no en *heredocs*.

## Demostración con datos anonimizados

Para mostrar la aplicación con el volumen real de datos sin exponer personas ni tocar la base migrada:

1. `pwsh -File ops/postgres-local.ps1 -Accion demo` crea `franco_demo`, una copia de `franco`. Se recrea en cada uso.
2. `ops/anonimizar-demo.sql` se aplica como `franco_owner` y **solo corre en `franco_demo`**:
   - reemplaza los nombres, RUC, teléfonos y direcciones de clientes, proveedores, beneficiarios, vendedores y usuarios;
   - vacía los textos libres y quita la réplica del origen;
   - conserva las ventas, los montos y los informes.
3. Servidor de la demo: `PGDATABASE=franco_demo HOST=127.0.0.1 node --env-file=.env apps/api/src/servidor.ts`.
4. Para mostrarla fuera de la red local:
   - `ACCESO_BASICO=usuario:clave` agrega una contraseña HTTP delante de todo, la página y la API;
   - el puerto se publica con el reenvío de puertos de VS Code o con un túnel HTTPS;
   - la verificación de origen acepta el nombre público que el túnel informa en `X-Forwarded-Host`.
