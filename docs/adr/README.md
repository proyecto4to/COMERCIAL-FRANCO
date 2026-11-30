# Registros de decisión de arquitectura (ADR)

Cada ADR registra una decisión, su contexto, las alternativas que se evaluaron y sus consecuencias. Una ADR aceptada no se edita para cambiar la decisión: se escribe otra que la reemplace.

| ADR | Decisión | Estado |
|---|---|---|
| [ADR-001](ADR-001-monolito-web-lan.md) | Monolito modular web en la red local | Aceptada |
| [ADR-002](ADR-002-node-typescript.md) | Node.js 24 LTS + TypeScript con *type stripping* | Aceptada |
| [ADR-003](ADR-003-fastify.md) | Fastify 5 como servidor HTTP | Aceptada |
| [ADR-004](ADR-004-postgresql.md) | PostgreSQL 18 en un clúster propio y aislado | Aceptada |
| [ADR-005](ADR-005-sql-explicito-migraciones.md) | SQL explícito con `pg` y migraciones SQL versionadas con SHA-256 | Aceptada |
| [ADR-006](ADR-006-dos-capas.md) | Modelo de datos en dos capas (`origen` y `app`) más el esquema `migracion` | Aceptada |
| [ADR-007](ADR-007-react-vite.md) | React 19 + Vite + TanStack Query, sin router externo | Aceptada |
| [ADR-008](ADR-008-sesiones-scrypt-csrf.md) | Sesiones del lado del servidor, scrypt y CSRF por cabecera | Aceptada |
| [ADR-009](ADR-009-libro-de-stock.md) | Stock como libro de movimientos | Aceptada |
| [ADR-010](ADR-010-dinero-numeric.md) | Dinero en `numeric` y guaraníes enteros; cantidades en milésimas | Aceptada |
| [ADR-011](ADR-011-anulacion-auditoria.md) | Anulación en lugar de borrado y auditoría de solo inserción | Aceptada |
| [ADR-012](ADR-012-dominio-contratos.md) | Reglas de negocio en un paquete puro y contratos Zod compartidos | Aceptada |

La comparación puntuada de tecnologías está en [matriz-comparativa.md](matriz-comparativa.md).
