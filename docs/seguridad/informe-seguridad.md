# Informe de seguridad: controles implementados y evidencia

Cada control se asocia a la **prueba automática que lo demuestra** (`apps/api/test/api.test.ts`, salvo que se indique otro archivo) o, si no hay prueba, a la revisión del código. Las pruebas corren contra PostgreSQL real, en la base aislada `franco_prueba`.

Estado al cierre de la construcción: **80 pruebas en verde**:

- 26 del dominio;
- 42 de integración de la API;
- 12 de migración.

## 1. Autenticación y sesiones

| Control | Implementación | Evidencia |
|---|---|---|
| Claves con scrypt (N=2^15, r=8, p=1) y sal aleatoria | `apps/api/src/seguridad.ts` (`hashClave`, `verificarClave`) | Prueba «guarda claves como scrypt con sal y las verifica sin texto plano» (`migracion/test/migracion.test.ts`). En la migración, las 5 claves heredadas se verificaron por hash |
| La clave heredada nunca se guardó en texto plano | `migracion/src/capa_a.ts` (`SECRETOS`) | Revisión de código e inventario `migracion.columnas_origen` (tratamiento «secreto») |
| No se revela si el usuario existe | Mensaje único y hash ficticio | «no revela si el usuario existe» |
| Cookie `HttpOnly` y `SameSite=Strict` | `fijarCookie` | «inicia sesión con cookie HttpOnly y SameSite=Strict» |
| Sin sesión no hay acceso | `requiere()` → 401 | «exige iniciar sesión» |
| Cambio obligatorio de la clave temporal, con política mínima | `requiere()` → 403 `cambio_clave_requerido`; `zCambioClave` (≥ 10 caracteres) | «obliga a cambiar la clave temporal antes de operar» |
| Bloqueo tras 5 fallos (15 min) | `rutas/auth.ts` | «bloquea la cuenta tras 5 intentos fallidos» |
| Límite de frecuencia del ingreso (10/min por IP) | `@fastify/rate-limit` | «limita la frecuencia de intentos de ingreso por dirección» |
| Restablecer la clave revoca las sesiones abiertas | `revocarSesionesDe` | «administra usuarios: alta con clave temporal, restablecimiento y protección contra autobloqueo» |

## 2. Autorización

| Control | Implementación | Evidencia |
|---|---|---|
| Permisos por rol en cada ruta | `requiere('permiso')`; roles en `db/sql/0003_app_seguridad.sql` | «aplica permisos por rol» |
| Anular requiere el permiso `ventas.anular` | `rutas/ventas.ts`, `rutas/cobranzas.ts` | «cobra en parte, cobra el resto y anula el recibo devolviendo el saldo» (el cajero recibe `sin_permiso`) |
| Precio bajo el mínimo solo con permiso, y queda registrado quién | `validarVenta` + `autorizado_por` | «rechaza precio bajo el mínimo sin autorización y lo registra cuando la hay» |
| Nadie puede quitarse su propio acceso de administrador | `rutas/admin.ts` | «administra usuarios…» (409 `autobloqueo`) |

## 3. Protección del navegador y del transporte

| Control | Implementación | Evidencia |
|---|---|---|
| CSP estricta y `nosniff` | `@fastify/helmet` en `app.ts` | «responde la salud y envía cabeceras de seguridad» |
| CSRF: cabecera obligatoria y `Origin` verificado | `registrarSeguridad` | «rechaza operaciones sin la cabecera anti-CSRF y con origen ajeno» |
| Rutas inexistentes devuelven 404 en JSON, sin páginas de error del servidor | `setNotFoundHandler` | «devuelve 404 en JSON para rutas inexistentes» |
| HTTPS, cookie `Secure` y HSTS cuando hay certificado | `config.ts`, `app.ts` | Revisión de código. PENDIENTE: prueba con un certificado real (D-15) |

## 4. Integridad de los datos

| Control | Implementación | Evidencia |
|---|---|---|
| Consultas parametrizadas: resiste inyección | `pg` con `$n`; fragmentos fijos | «resiste inyección SQL en las búsquedas» |
| Validación de toda entrada | Esquemas Zod de `packages/contratos` | «rechaza productos inactivos, clientes suspendidos a crédito y datos inválidos» (cantidad con 4 decimales → `validacion`) |
| La auditoría no se puede modificar ni borrar, ni siquiera el dueño | Privilegios y trigger `auditoria_inmutable` | «la auditoría registra las operaciones y no se puede modificar ni borrar» |
| La aplicación no borra documentos ni ve `origen` ni `migracion` | Privilegios de `franco_app` | «el rol de la aplicación no puede borrar documentos ni ver el esquema de origen» |
| Numeración sin repetidos con concurrencia | Bloqueo de fila en `puntos_expedicion` | «numera sin repetir con ventas simultáneas» (6 ventas a la vez) |
| No se factura sin un timbrado vigente | `validarTimbrado` | «rechaza facturar con timbrado vencido» |
| No se opera la caja sin turno; un turno abierto por usuario | `turnoAbierto`; índice único parcial | «no permite vender sin turno abierto», «abre un solo turno por usuario» |
| El origen se lee solo en lectura | Guardia `^\s*(SELECT\|WITH)` en `migracion/src/entorno.ts`; `ApplicationIntent=ReadOnly` | Revisión de código. Pruebas de base migrada en modo lectura (`migracion/test/migracion.test.ts`) |
| Reconciliación de la migración | Huellas SHA-256 en la capa A; ida y vuelta en la capa B | `migracion/test/migracion.test.ts` (5 pruebas sobre la base migrada) y `migracion/informes/MATRIZ_RECONCILIACION.md` |

## 5. Disponibilidad y recuperación

| Control | Implementación | Evidencia |
|---|---|---|
| Respaldo con huella y retención | `ops/respaldo.ps1 respaldar` (formato personalizado comprimido, SHA-256, conserva 30) | Ejecución real: respaldo de **9,94 MB en 6,1 s** |
| Prueba de recuperación | `ops/respaldo.ps1 verificar`: restaura en `franco_restauracion`, compara las filas de todas las tablas y las huellas de las tablas clave, y borra la base temporal | Ejecución real: **133 tablas y 635.117 filas idénticas**, huellas md5 de 6 tablas clave iguales, en **22 s** |
| La restauración sobre la base viva exige confirmación | `restaurar -Confirmar`, con respaldo de seguridad previo | Revisión de código |
| Integridad de páginas en disco | `--data-checksums` en `initdb` | `ops/postgres-local.ps1` |

## 6. Datos sensibles

- Los informes de migración y esta documentación no tienen datos personales: solo conteos, identificadores técnicos y reglas.
- La auditoría no guarda claves ni tokens. El logger oculta cookies y cabeceras de autorización.
- `.env`, `datos`, `respaldos` y `*.dump` están en `.gitignore`. Los datos viven fuera de OneDrive y del repositorio (`%USERPROFILE%\FrancoGestionDatos`).

## 7. Dependencias

- Versiones exactas en cada `package.json` y `package-lock.json` versionado (ver [devsecops.md](../devsecops.md)).
- **`npm audit` (2026-11-30): 0 vulnerabilidades**: 0 bajas, 0 moderadas, 0 altas y 0 críticas, en 203 dependencias (110 de producción y 93 de desarrollo). Licencias del árbol instalado: MIT 117, Apache-2.0 8, ISC 8, BlueOak-1.0.0 6, BSD-3-Clause 5 y MPL-2.0 4 (herramientas de compilación). Los 5 paquetes propios del monorepo están declarados `UNLICENSED`.

## 8. Pendientes de seguridad

1. Restablecer las claves de los usuarios migrados antes del corte (recomendación R1 del [modelo de amenazas](modelo-amenazas.md)).
2. HTTPS con CA interna (D-15).
3. Firewall: puerto 8080 solo en la red privada.
4. Cifrado del disco y de las copias fuera del equipo.
5. Cuenta de servicio sin privilegios para la API, con arranque automático.
6. Repetir `npm audit` en cada actualización de dependencias (último resultado arriba: 0 vulnerabilidades).
7. Pruebas E2E y de accesibilidad: hechas, con 5 en verde y axe sin violaciones graves ([pruebas.md](../pruebas.md)).

## Revisión independiente (2026-11-30)

Un agente revisor **sin el contexto de la construcción** leyó el código en modo solo lectura (API, SQL, migración y scripts de operación).

**Resultado:**
- 0 hallazgos críticos, 0 altos, 5 medios y 8 bajos.
- Confirmó que no hay inyección SQL y que los permisos son coherentes por ruta.
- Confirmó también las sesiones, el CSRF, la numeración atómica y la auditoría inmutable.

Cada hallazgo se trató así:

| # | Severidad | Hallazgo | Tratamiento | Evidencia |
|---|---|---|---|---|
| 1 | Media | La caja podía levantar la suspensión de un cliente y el límite de crédito no se aplicaba | Nuevo permiso `clientes.credito` (solo administrador, migración 0007). La venta a crédito respeta el límite (0 = sin límite). Editar sin el campo conserva la suspensión. La auditoría guarda el valor anterior y el nuevo | Prueba «el crédito lo administra solo quien tiene el permiso…» |
| 2 | Media | Las anulaciones alteraban turnos cerrados y períodos ya declarados | Ventas y recibos se anulan **solo mientras su turno siga abierto**. Fuera de eso corresponde una nota de crédito (D-07) o un reintegro como egreso. Al cerrar, el turno guarda una copia del arqueo (`resumen_cierre`). Las cuotas de una venta anulada pasan a `anulada` | Prueba «una venta de un turno ya cerrado no se anula…» |
| 3 | Media | Carreras al cerrar el turno (doble cierre, operaciones en curso) | Las operaciones toman el turno con `FOR SHARE`. El cierre usa `FOR UPDATE` y comprueba de nuevo el estado; un segundo cierre responde 409 | Prueba «dos cierres simultáneos…» |
| 4 | Media | Editar el punto de expedición cambiaba el número de facturas ya emitidas | Cada factura guarda su establecimiento. Un punto con facturas no cambia sus códigos ni numera hacia atrás. Se agregó el alta de puntos (API y pantalla) | Prueba «un punto que ya facturó conserva sus códigos…» |
| 5 | Media | `restaurar` no era atómico ni aislaba la base | Verifica la huella del archivo y restaura en una base nueva, en una sola transacción. Luego intercambia las bases sin aceptar conexiones nuevas y conserva la anterior. `-Conservar` queda entre 1 y 365 | Probado: restauración e intercambio en la PC de desarrollo; después, 133 tablas y 635.120 filas idénticas |
| 6 | Baja | La guarda de solo lectura del origen se podía eludir | Rechaza `;` y palabras de escritura (INSERT, DELETE, INTO, EXEC…) fuera de los literales. El sondeo de vistas escapa el nombre. **Riesgo residual:** la protección de fondo (un usuario de solo lectura o la base en READ_ONLY) no se aplicó, para no modificar la base restaurada (L-25) | Revisión de código |
| 7 | Baja | Bloqueo por intentos no atómico; mantener bloqueada una cuenta ajena | El intento se reserva con un UPDATE atómico antes de verificar, y el contador se reinicia al vencer el bloqueo. **Riesgo residual:** desde la LAN se puede bloquear una cuenta con 5 intentos cada 15 minutos (L-26) | Prueba «el bloqueo vencido reinicia el contador…» |
| 8 | Baja | `cli-admin restablecer` reactivaba cuentas | Ya no toca `activo`; se agregó el comando `reactivar`, auditado | Revisión de código |
| 9 | Baja | Bloqueos mutuos entre documentos que tocan los mismos productos | Los movimientos se graban en orden de producto. Los errores 40P01 y 40001 responden 409 «vuelva a intentarlo» | Prueba unitaria del orden y mapeo de errores |
| 10 | Baja | El libro IVA no cuadraba con la factura cuando hay cantidades con decimales | Las facturas nuevas se informan con redondeo por línea, igual que el comprobante. Las heredadas, con la regla del sistema anterior | Prueba de informes (IVA = ventas del día) |
| 11 | Baja | Precio libre cuando el producto no tiene precio mínimo | Vender a precio 0 exige autorización. Usar el precio de lista como piso queda para la decisión D-19 (L-27) | Prueba «…precio 0 sin autorización…» |
| 12 | Baja | Entradas válidas que terminaban en error 500 | Los ids se limitan al entero de la base. `RangeError` del dominio responde 422 y los códigos 22003 y 22P02 tienen respuesta propia | Prueba «ids fuera de rango, crédito sin importe…» |
| 13 | Baja | Cualquier cajero veía los egresos de todos | Sin `caja.supervisar`, cada cajero ve solo los egresos que registró | Prueba «un cajero ve solo los egresos que registró» |

**Defecto adicional encontrado al probar estas correcciones:** la edición de clientes (`PUT /api/clientes/:id`) respondía 500 por un parámetro sobrante. Estaba sin cubrir por pruebas; ahora está corregido y probado.
