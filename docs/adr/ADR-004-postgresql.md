# ADR-004 · PostgreSQL 18 en un clúster propio y aislado

- **Estado:** Aceptada (29/11/2026)

## Contexto

- El origen es SQL Server 2008 (nivel 655) con intercalación `Modern_Spanish_CI_AS`.
- La base nueva necesita:
  - transacciones serias y bloqueo de fila para numerar comprobantes;
  - tipos exactos para dinero;
  - intercalación ICU en español;
  - privilegios por rol y triggers (auditoría de solo inserción);
  - costo de licencia cero.
- En la PC de desarrollo ya había otro PostgreSQL instalado, que no debía tocarse.

## Decisión

**PostgreSQL 18** (se usó 18.6), en un **clúster propio** creado por `ops/postgres-local.ps1 -Accion init` con:

- datos en `%USERPROFILE%\FrancoGestionDatos\pg`, fuera de OneDrive y del repositorio;
- `listen_addresses = '127.0.0.1'` y puerto **55432**;
- `--data-checksums`, `-A scram-sha-256`, `-E UTF8`, `--locale-provider=icu --icu-locale=es-PY`;
- zona horaria `America/Asuncion`;
- log de consultas lentas (`log_min_duration_statement = 500` ms);
- roles separados:
  - `franco_super`: superusuario; su clave queda en un archivo con permisos solo del usuario;
  - `franco_owner`: dueño de los esquemas;
  - `franco_app`: lo usa la aplicación, solo con DML.

Para la capa A, la intercalación del origen se reproduce con `origen.es_ci` (ICU `es-u-ks-level2`, no determinista; `db/sql/0001_fundamentos.sql`).

## Alternativas consideradas

| Alternativa | Motivo para descartarla |
|---|---|
| SQL Server Express 2022 | Sin costo, pero con límites de edición (10 GB por base, una CPU física de hasta 4 núcleos y memoria de búfer acotada). Licencias de pago si se crece. Es el mismo motor que hoy está expuesto con `sa` (R-005), y el cambio no habría mejorado esa postura. |
| SQLite | Excelente embebido, pero un solo escritor y sin roles ni privilegios. No sirve con varias cajas a la vez ni para la auditoría por privilegios. |
| MySQL/MariaDB | Viables. Con menos garantías por defecto en tipos y transacciones de DDL, y las migraciones atómicas con DDL transaccional son más difíciles. |

## Consecuencias

- **Positivas:**
  - DDL transaccional: cada migración se aplica completa o no se aplica;
  - `numeric` exacto, `jsonb`, ICU en español y `pg_trgm` para búsquedas (índices GIN sobre `lower(nombre)` de clientes y `lower(descripcion)` de productos);
  - roles con mínimo privilegio y triggers.
- **Negativas:**
  - es otro motor para el técnico del comercio, por eso los procedimientos están documentados en [manual-tecnico.md](../manual-tecnico.md);
  - `pg_ctl` en Windows tiene trampas (ver [manual-tecnico.md](../manual-tecnico.md#trampas-conocidas-de-windows)).
- **Soporte:** según la política de versiones de PostgreSQL, cada versión mayor recibe correcciones durante unos 5 años: la 18 hasta noviembre de 2030 (aprox.).

## Evidencia

`ops/postgres-local.ps1`, `db/sql/0001_fundamentos.sql`, `db/sql/0002_app_modelo.sql` (extensiones `pg_trgm` y `unaccent`).
