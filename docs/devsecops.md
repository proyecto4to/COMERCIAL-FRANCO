# DevSecOps: integración continua, dependencias, licencias y secretos

## 1. Pipeline (`.github/workflows/ci.yml`)

Se ejecuta en cada *push* a `main`, en cada *pull request* y a demanda (`workflow_dispatch`).

| Paso | Comando | Falla si… |
|---|---|---|
| Base efímera | Contenedor `postgres:18` (ICU es-PY, *checksums*) con roles `franco_owner` y `franco_app` y la base `franco_prueba`, creados igual que `ops/postgres-local.ps1 -Accion pruebas` | No arranca la base |
| Instalación reproducible | `npm ci` (respeta `package-lock.json`) | El *lockfile* no coincide con los `package.json` |
| Tipos | `npm run typecheck` | Hay un error de tipos |
| Pruebas | `npm test`: dominio, integración de la API contra `franco_prueba` y migración | Falla una prueba |
| Interfaz | `npm run web:build` | No compila la web |
| Dependencias | `npm audit --audit-level=high` | Hay una vulnerabilidad alta o crítica conocida |
| E2E (opcional) | `npm run e2e` con Playwright y axe, solo si se pide al lanzar el flujo a mano | Falla un flujo o hay violaciones de accesibilidad |

Notas:

- Las claves de los roles de la base se **generan en cada ejecución** (`openssl rand`) y no se versionan. La del superusuario del contenedor puede venir del secreto `CI_PG_SUPER`. Si no existe, se usa un valor de un solo uso: el contenedor es efímero y solo accesible dentro del *runner*.
- Las 5 pruebas de migración que leen la base migrada real se **omiten solas** en CI, porque no hay `.env` ni datos del comercio. Las otras 7 sí corren.
- **PENDIENTE:**
  - validar la primera ejecución en GitHub. `msnodesqlv8`, el driver ODBC del motor de migración, es nativo; por eso se instala `unixodbc-dev`.
  - activar la protección de la rama `main`: CI obligatorio y revisión antes de fusionar. Es configuración del repositorio, no del código.

## 2. Política de dependencias

- **Versiones exactas** en todos los `package.json` (por ejemplo `fastify` 5.12.8, `pg` 8.23.1, `zod` 4.6.7, `react` 19.3.1, `vite` 8.4.0). La excepción es `@types/node` `^24`, solo de desarrollo. `package-lock.json` está versionado.
- **Pocas dependencias:**
  - en tiempo de ejecución, la API usa Fastify y 4 plugins oficiales, `pg` y `zod`;
  - la web usa React, TanStack Query, lucide-react y zod;
  - el motor de migración usa `msnodesqlv8` y `pg`;
  - sin ORM, sin router externo y sin librerías de interfaz de terceros.
- **Actualización:** mensual, o inmediata ante un aviso de seguridad. Pasos:
  1. Correr `npm outdated` y `npm audit`.
  2. Actualizar en una rama.
  3. CI completo en verde.
  4. Probar a mano el flujo de venta y de cierre de caja.
  5. Fusionar.

  Las versiones mayores (Node, PostgreSQL, React, Fastify) se planifican aparte, con una ADR nueva si cambia una decisión.
- **Calendario a vigilar** (aprox., según la política publicada de cada proyecto):
  - Node 24 LTS: hasta abril de 2028;
  - PostgreSQL 18: hasta noviembre de 2030.

## 3. Licencias

Las licencias de las dependencias directas se verificaron en el campo `license` de cada `node_modules/*/package.json` (29/11/2026).

| Componente | Licencia |
|---|---|
| Node.js | MIT |
| TypeScript | Apache-2.0 |
| Fastify y plugins `@fastify/*` | MIT |
| `pg` | MIT |
| Zod | MIT |
| React, React DOM | MIT |
| Vite, `@vitejs/plugin-react` | MIT |
| TanStack Query | MIT |
| lucide-react | ISC |
| Vitest | MIT |
| Playwright | Apache-2.0 |
| `@axe-core/playwright` | MPL-2.0 |
| `msnodesqlv8` | Apache-2.0 |
| PostgreSQL | PostgreSQL License (tipo BSD/MIT) |

**PENDIENTE:** revisión automática de las licencias del árbol completo de dependencias transitivas, por ejemplo con `npx license-checker --summary` en CI. Ninguna dependencia directa tiene licencia copyleft fuerte.

El proyecto se declara `"license": "UNLICENSED"` (privado) en `package.json`. La licencia del software propio es una decisión del dueño.

## 4. Secretos

| Secreto | Dónde vive | Protección |
|---|---|---|
| Claves de `franco_app` y `franco_owner` | `.env` en la raíz del proyecto, generado por `ops/postgres-local.ps1 init` con claves aleatorias | ACL solo del usuario; `.env*` en `.gitignore` |
| Clave del superusuario `franco_super` | `%USERPROFILE%\FrancoGestionDatos\secretos\superusuario.txt` | ACL solo del usuario, fuera del repositorio y de OneDrive |
| Claves de los usuarios de la aplicación | `app.usuarios.password_hash` (scrypt) | Nunca en texto plano. `cli-admin.ts` muestra la clave temporal una sola vez |
| Tokens de sesión | Cookie del navegador; en la base, solo su SHA-256 | `HttpOnly`, `SameSite=Strict` |
| Credenciales de CI | Generadas por ejecución; opcional `CI_PG_SUPER` en los secretos del repositorio | No se versionan |

Reglas:

- Nunca copiar secretos a la documentación, a la bóveda, a tickets ni a los logs.
- El origen se lee con autenticación integrada de Windows (`Trusted_Connection=yes`), sin contraseña en el `.env`.
- Las credenciales embebidas en el ejecutable anterior (R-001, R-002) **no se usan ni se copian**.

## 5. Seguridad en el ciclo de desarrollo

- Toda entrada se valida con los esquemas de `packages/contratos`, y toda consulta es parametrizada ([ADR-005](adr/ADR-005-sql-explicito-migraciones.md)).
- Las pruebas de seguridad forman parte de `npm test` (ver [seguridad/informe-seguridad.md](seguridad/informe-seguridad.md)).
- Las migraciones de esquema se verifican con SHA-256: una migración aplicada no se edita.
- Las ADR registran cada decisión de seguridad relevante ([ADR-008](adr/ADR-008-sesiones-scrypt-csrf.md), [ADR-011](adr/ADR-011-anulacion-auditoria.md)).
