# ADR-005 · SQL explícito con `pg` y migraciones SQL versionadas con SHA-256

- **Estado:** Aceptada (29/11/2026)

## Contexto

- Las reglas críticas viven cerca de los datos:
  - numeración con bloqueo de fila;
  - saldos (`app.v_saldos_venta`);
  - totales con la regla del sistema anterior (`app.v_ventas`).
- La migración compara valores con precisión binaria, y eso exige controlar cada conversión de tipos.
- Un ORM ocultaría las consultas que hay que auditar, y su generación de esquemas no cubre triggers, privilegios ni `NOT VALID`.

## Decisión

- **Acceso a datos con `pg` 8.23.1** y consultas parametrizadas (`$1`, `$2`…), sin ORM. Cuando una consulta necesita un orden o una agrupación variable, ese fragmento sale de una lista fija definida en el código, nunca del usuario: `paginar(…, orden)` en `apps/api/src/db.ts` y `AGRUPACIONES` en `apps/api/src/rutas/informes.ts`.
- **Conversión de tipos explícita** en `apps/api/src/db.ts`:
  - `numeric` e `int8` → `number`;
  - `timestamp` sin zona → texto tal cual: es hora local del comercio y no se convierte;
  - `date` → texto.
- **Migraciones SQL versionadas** en `db/sql/NNNN_nombre.sql`, aplicadas en orden por `db/migrar.ts`. Cada archivo se aplica en una transacción y se registra con su **SHA-256** en `migracion.esquema_versiones`. Si un archivo ya aplicado cambia, el proceso se detiene.
- Migraciones actuales:

  | Archivo | Contenido |
  |---|---|
  | `0001_fundamentos.sql` | Esquemas, intercalación del origen, privilegios y tablas de control |
  | `0002_app_modelo.sql` | Modelo de la capa B |
  | `0003_app_seguridad.sql` | Usuarios, roles, permisos, sesiones y auditoría |
  | `0004_app_integridad.sql` | Claves foráneas, numeración y vistas |
  | `0005_app_operacion.sql` | Timbrado del comprobante, contadores y vistas de saldos y de migración |
  | `0006_app_permisos.sql` | Borrado de vínculos usuario–rol |

## Alternativas consideradas

| Alternativa | Motivo para descartarla |
|---|---|
| Prisma / TypeORM / Sequelize | Ocultan el SQL, sus migraciones no expresan bien triggers, privilegios ni `NOT VALID`, y los decoradores chocan con el *type stripping*. |
| Query builder (Knex, Kysely) | Válido; se prefirió SQL plano porque las consultas son pocas y se leen igual en los informes y en las revisiones de seguridad. |
| Migraciones sin suma de verificación | No detectan que alguien editó una migración ya aplicada. |

## Consecuencias

- **Positivas:** cada consulta puede revisarse tal como se ejecuta. Las migraciones son reproducibles y verificables. La prueba «resiste inyección SQL en las búsquedas» confirma la parametrización.
- **Negativas:**
  - Más SQL escrito a mano.
  - Los cambios de esquema requieren una migración nueva y no se edita una vieja. Excepción: `db/reiniciar_app_dev.ts` borra el esquema `app` en desarrollo, y se niega si hay actividad real.

## Evidencia

`db/migrar.ts`, `db/sql/*.sql`, `apps/api/src/db.ts`, `db/reiniciar_app_dev.ts`.
