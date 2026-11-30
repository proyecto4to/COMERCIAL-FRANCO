# Modelo de amenazas (STRIDE)

**Alcance:** Franco Gestión tal como está construido (API, base, motor de migración, scripts de operación) y su despliegue previsto en la LAN del comercio. Los controles citados están en el código, y la evidencia de cada uno está en [informe-seguridad.md](informe-seguridad.md).

## 1. Activos

| Id | Activo | Por qué importa |
|---|---|---|
| A1 | Datos del negocio: ventas, cuotas, caja, stock, compras | Operación diaria y obligaciones fiscales |
| A2 | Datos personales de clientes: nombre, RUC/CI, teléfono, dirección, codeudores | Privacidad (R-013 en la bóveda) |
| A3 | Credenciales de usuarios (hashes scrypt) y sesiones (`app.sesiones`) | Acceso al sistema |
| A4 | Secretos del servidor: `.env` (claves de `franco_app` y `franco_owner`) y `FrancoGestionDatos\secretos\superusuario.txt` | Acceso directo a la base |
| A5 | Auditoría (`app.auditoria`) | Trazabilidad y control interno |
| A6 | Numeración fiscal y timbrado (`puntos_expedicion`, `timbrados`) | Validez de los comprobantes |
| A7 | Respaldos (`FrancoGestionDatos\respaldos\*.dump`) | Contienen todo lo anterior |
| A8 | Sistema original: PuntoV y su base | Debe quedar intacto |

## 2. Flujos y fronteras de confianza

```mermaid
flowchart LR
  subgraph LAN["LAN (no confiable: cualquier equipo conectado)"]
    nav[Navegador de una PC]
  end
  subgraph SRV["Servidor (confiable: acceso físico o administrador)"]
    api[API Fastify :8080]
    pg[(PostgreSQL 127.0.0.1:55432)]
    con[Consola: migración, cli-admin, respaldo]
    disco[(Datos, secretos y respaldos)]
  end
  ss[(SQL Server con la copia de PUNTOV)]
  nav -- "F1: HTTP o HTTPS, cookie de sesión" --> api
  api -- "F2: rol franco_app" --> pg
  con -- "F4: rol franco_owner / franco_super" --> pg
  con -- "F3: ODBC, solo lectura" --> ss
  pg -- "F5: pg_dump" --> disco
```

## 3. Amenazas y controles

| Id | STRIDE | Amenaza | Activo/flujo | Control implementado | Riesgo residual |
|---|---|---|---|---|---|
| S1 | Suplantación | Adivinar claves por fuerza bruta | A3, F1 | scrypt (N=2^15). Bloqueo de 15 min al quinto fallo. Límite de 10 ingresos/min por IP. Clave nueva de al menos 10 caracteres y sin el nombre de usuario | **Alto mientras sigan las claves heredadas** (había claves de 1 y 4 dígitos, R-003): ver recomendación R1 |
| S2 | Suplantación | Robo de la cookie de sesión | A3, F1 | `HttpOnly` (JavaScript no la lee). `SameSite=Strict`. Token aleatorio de 32 bytes guardado como SHA-256. 12 h de duración y 2 h de inactividad. Revocación al salir, al cambiar o restablecer la clave y al desactivar al usuario | **Medio** en HTTP: alguien en la LAN puede capturar tráfico. Se cierra con TLS (D-15) |
| S3 | Suplantación | Fijación de sesión | A3 | El token se genera en el servidor en cada ingreso | Bajo |
| S4 | Suplantación | Un servidor falso en la LAN | F1 | — | **Medio** sin TLS. Con TLS y la CA interna instalada en las PC se mitiga |
| S5 | Suplantación | Uso de credenciales robadas de la base | A4 | PostgreSQL escucha solo en 127.0.0.1. `.env` y `secretos` con ACL solo del usuario. scram-sha-256 | Bajo desde la red; **alto si alguien accede al servidor** (ver R4) |
| T1 | Manipulación | Inyección SQL | A1, F2 | Consultas parametrizadas. Fragmentos dinámicos solo de listas fijas en el código. Validación Zod de toda entrada | Bajo |
| T2 | Manipulación | CSRF desde otro sitio | F1 | Cabecera `X-Requested-With: fetch` obligatoria. Verificación de `Origin`. Cookie `SameSite=Strict`. Sin CORS | Bajo |
| T3 | Manipulación | Alterar o borrar la auditoría | A5 | `franco_app` sin `UPDATE`/`DELETE`. Trigger que rechaza `UPDATE`, `DELETE` y `TRUNCATE` incluso al dueño | **Medio**: el superusuario puede desactivar triggers. Proteger su secreto y los respaldos |
| T4 | Manipulación | Un cajero cambia precios o vende bajo el mínimo | A1 | Permiso `productos.precios`. `autorizado_por` en la línea. Auditoría de cambios de precio | Bajo |
| T5 | Manipulación | Saltear o repetir números de factura | A6 | `UPDATE … proximo_numero` con bloqueo de fila. Índice único por punto. Timbrado validado. Cambios del punto auditados | Bajo |
| T6 | Manipulación | Modificar el sistema original durante la migración | A8, F3 | La guardia del motor rechaza todo lo que no sea `SELECT`/`WITH`. `ApplicationIntent=ReadOnly`. Se trabaja sobre una copia restaurada | Bajo |
| T7 | Manipulación | XSS que ejecute código en el navegador | F1 | React escapa por defecto. CSP con `script-src 'self'`, `object-src 'none'` y `base-uri 'self'` | Bajo. `style-src 'unsafe-inline'` permite inyectar estilos, no scripts |
| T8 | Manipulación | *Clickjacking* | F1 | `frame-ancestors 'none'` | Bajo |
| R1 | Repudio | Un usuario niega haber hecho una operación | A5 | Auditoría de solo inserción con usuario, IP, hora y datos. Ingresos fallidos registrados | Bajo (en HTTP la IP puede falsearse dentro de la LAN) |
| R2 | Repudio | Borrados del sistema anterior | A5 | 15.746 registros de `S_RegistroBorrado` migrados como `borrado_legado` | — |
| I1 | Revelación | Enumerar usuarios por el ingreso | A3 | Mensaje único. Verificación contra un hash ficticio si el usuario no existe | Bajo |
| I2 | Revelación | Detalles internos en los errores | F1 | Respuesta 500 genérica. El detalle va solo al log del servidor | Bajo |
| I3 | Revelación | Cookies en los logs | F1 | El logger oculta `cookie`, `authorization` y `set-cookie` | Bajo |
| I4 | Revelación | La aplicación lee `origen` o `migracion` | A2, F2 | `franco_app` sin privilegios en esos esquemas. Solo vistas agregadas `app.v_migracion_*` | Bajo |
| I5 | Revelación | Robo de un respaldo | A7 | Fuera del repositorio y de OneDrive (`.gitignore` excluye `*.dump` y `respaldos`) | **Medio**: los `.dump` no están cifrados (ver R5) |
| I6 | Revelación | Captura de datos en tránsito | F1 | HTTPS opcional | **Medio** sin TLS (D-15) |
| D1 | Denegación | Inundación de pedidos | F1 | 600 pedidos/min por IP en general. Cuerpo de 1 MB como máximo. `statement_timeout` de 20 s. Páginas de 200 filas como máximo. Rango de informes acotado (unos 10 años) | Bajo en la LAN |
| D2 | Denegación | Agotar la CPU con ingresos (scrypt cuesta) | F1 | 10 ingresos/min por IP | Bajo |
| D3 | Denegación | Falla de disco o base dañada | A1 | `--data-checksums`. Respaldo con huella SHA-256 y **prueba de recuperación superada** (`ops/respaldo.ps1 verificar`) | **Medio** hasta programar el respaldo diario y la copia fuera del equipo |
| D4 | Denegación | Caída del servidor (punto único) | A1 | Restauración documentada y probada | **Medio**: falta un equipo de reemplazo preparado y el arranque automático (PENDIENTE) |
| E1 | Elevación | Un cajero entra a funciones de administración | F1 | Permisos por ruta (`requiere(...)`). Roles administrador, cajero y consulta | Bajo |
| E2 | Elevación | Escalada con el rol de la base | F2 | `franco_app`: solo DML sobre `app`, sin DDL, sin `DELETE` en documentos | Bajo |
| E3 | Elevación | Operar con una clave temporal sin cambiarla | A3 | `403 cambio_clave_requerido` en toda ruta salvo ingreso, salida y cambio de clave | Bajo |
| E4 | Elevación | Un administrador se quita su propio acceso o el de todos | A3 | No puede desactivarse ni quitarse el rol de administrador a sí mismo | Bajo. `cli-admin.ts` permite recuperar el acceso desde la consola |
| E5 | Elevación | Funciones destructivas heredadas (vaciar tablas, consola SQL) | A1 | No existen en el sistema nuevo (D-12) | — |
| E6 | Elevación | Uso indebido de la consola del servidor | F4 | Requiere acceso al servidor y al `.env`. `cli-admin.ts` audita con origen «consola del servidor» y muestra la clave temporal una sola vez | **Medio**: quien administra el servidor tiene control total (ver R4) |

## 4. Recomendaciones antes del corte

| Id | Recomendación | Cierra |
|---|---|---|
| R1 | **Restablecer las claves de todos los usuarios migrados** con `node --env-file=.env apps/api/src/cli-admin.ts restablecer <usuario>`. Genera claves temporales de 16 caracteres y se cambian al primer ingreso. Así no se usan las claves heredadas de 1 a 4 dígitos ni siquiera una vez | S1 |
| R2 | Activar HTTPS con un certificado de una CA interna instalada en las PC (`TLS_CERT`, `TLS_KEY`). Así la cookie pasa a `Secure` y se activa HSTS | S2, S4, I6 |
| R3 | Firewall de Windows: abrir el puerto 8080 solo para la red privada y **no abrir el 55432** | S5, D1 |
| R4 | Cifrar el disco del servidor (BitLocker). Limitar quién administra el equipo. Guardar una copia del secreto del superusuario fuera del equipo, en un sobre o gestor de contraseñas | S5, T3, E6 |
| R5 | Programar el respaldo diario y la verificación semanal. Llevar una copia **cifrada** fuera del equipo, por ejemplo un archivo 7-Zip AES-256 en un disco externo | D3, I5 |
| R6 | Ejecutar la API con una cuenta de Windows dedicada y sin privilegios de administrador (PENDIENTE, junto con el arranque automático) | E6 |
| R7 | Revisar `npm audit` en cada actualización (último resultado: 0 vulnerabilidades, en [informe-seguridad.md](informe-seguridad.md)) | Dependencias |

## 5. Riesgos del sistema anterior que siguen vigentes mientras se use PuntoV

Están fuera del alcance del sistema nuevo, pero el dueño debe conocerlos (bóveda: `09_riesgos/registro-de-riesgos.md`):

- **R-001 y R-002:** credenciales de servidores ajenos dentro del ejecutable y en un archivo de la carpeta.
- **R-005:** SQL Server posiblemente expuesto a Internet con `sa`.
- **R-006:** inyección SQL en el ingreso.
- **R-007:** funciones destructivas accesibles desde el menú.

Mientras PuntoV siga en uso, incluso durante la operación en paralelo, conviene:

- cerrar el puerto 1433 hacia Internet;
- cambiar las claves de `sa`.

Esas acciones requieren la **autorización del dueño**, porque modifican la instalación actual.
