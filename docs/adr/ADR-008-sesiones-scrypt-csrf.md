# ADR-008 · Sesiones del lado del servidor, scrypt y CSRF por cabecera

- **Estado:** Aceptada (29/11/2026)

## Contexto

En el sistema anterior:

- las claves se guardan en **texto plano**: 2 de 1 dígito, 2 de 4 dígitos y 1 de 9 caracteres (bóveda: `03_funcional/usuarios-permisos-auditoria.md`, R-003);
- el login arma SQL concatenando texto (R-006);
- no hay bloqueo por intentos fallidos.

El pedido prohíbe recuperar claves en texto plano o debilitar hashes.

## Decisión

### Claves

- **scrypt** con N = 2^15, r = 8, p = 1, 32 bytes de salida y 16 de sal. El formato versionado es `scrypt$N$r$p$sal$hash` en base64.
- Se usa el mismo formato en la migración (`migracion/src/normalizar.ts`) y en la API (`apps/api/src/seguridad.ts`).
- La clave heredada se transformó en hash **durante la carga de la capa A**: el texto plano nunca llegó a PostgreSQL. Los usuarios migrados quedan con `debe_cambiar_clave = true`.

### Sesiones

- Token aleatorio de 32 bytes (base64url) en la cookie `fg_sesion`:
  - `HttpOnly`;
  - `SameSite=Strict`;
  - `Secure` si hay TLS o si `COOKIE_SEGURA=1`.
- La base guarda solo el SHA-256 del token (`app.sesiones`).
- Duración de 12 h y cierre por 120 min de inactividad.
- Las sesiones se revocan al salir, al cambiar la clave (salvo la actual), al restablecerla y al desactivar al usuario.

### CSRF

- Toda operación que no sea GET, HEAD ni OPTIONS exige la cabecera `X-Requested-With: fetch`, que un formulario de otro sitio no puede enviar sin CORS. La API no habilita CORS.
- Si el navegador informa `Origin`, su host debe coincidir con `Host`.

### Ingreso

- Mensaje único para usuario inexistente, clave errónea o cuenta bloqueada.
- Si el usuario no existe, igual se verifica contra un hash ficticio, para que el tiempo de respuesta no lo revele.
- Bloqueo de 15 minutos al quinto fallo.
- Límite de 10 intentos por minuto por dirección.

### Claves nuevas

- Al menos 10 caracteres, distinta de la actual y sin contener el nombre de usuario.
- Es obligatorio cambiar la clave temporal antes de operar: `403 cambio_clave_requerido`.

## Alternativas consideradas

| Alternativa | Motivo para descartarla |
|---|---|
| JWT en `localStorage` | Robable con XSS y no revocable sin una lista negra. Ninguna ventaja en un servidor único. |
| JWT en cookie | Revocarlo sigue requiriendo estado en el servidor. Es más complejo que una sesión opaca. |
| bcrypt / Argon2id | bcrypt: buen estándar, con límite de 72 bytes. Argon2id: preferible en teoría, pero requiere un módulo nativo. scrypt está en `node:crypto` y es resistente a GPU por su uso de memoria. |
| Token CSRF sincronizado | Válido. La cabecera personalizada con `SameSite=Strict` y la verificación de `Origin` cubre el riesgo con menos estado. |

## Consecuencias

- **Positivas:** las claves heredadas débiles quedan protegidas y su renovación es obligatoria. Las sesiones son revocables y las pruebas lo verifican (ver [informe de seguridad](../seguridad/informe-seguridad.md)).
- **Negativas:**
  - Si el sistema anterior comparaba la clave sin distinguir mayúsculas (intercalación CI), un usuario migrado podría no poder entrar escribiéndola distinto. El administrador la restablece con `apps/api/src/cli-admin.ts restablecer <usuario>`.
  - En HTTP sin TLS la cookie viaja sin cifrar dentro de la LAN: es un riesgo residual.

## Evidencia

`apps/api/src/seguridad.ts`, `apps/api/src/rutas/auth.ts`, `db/sql/0003_app_seguridad.sql` y las pruebas de autenticación en `apps/api/test/api.test.ts`.
