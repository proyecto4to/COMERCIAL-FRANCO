# ADR-006 · Modelo de datos en dos capas (`origen` y `app`) más el esquema `migracion`

- **Estado:** Aceptada (29/11/2026)

## Contexto

El pedido exige dos cosas a la vez:

1. replicar fielmente la estructura y los datos del sistema anterior;
2. contar con un modelo modernizado, con un mapeo explícito entre ambos y sin corregir anomalías en silencio.

Un solo esquema no cumple las dos: o conserva los defectos del modelo anterior o pierde la fidelidad.

## Decisión

Una base `franco` con tres esquemas, todos del rol `franco_owner`:

| Esquema | Contenido | Quién escribe |
|---|---|---|
| `origen` (**capa A**) | Réplica fiel de PUNTOV: 61 tablas y 57 vistas traducidas de T-SQL. Nombres en minúsculas, tipos equivalentes e intercalación `origen.es_ci` equivalente a `Modern_Spanish_CI_AS`. La única excepción es `S_Usuario.ClaveSeguridad`, que se guarda como hash scrypt (ver [ADR-008](ADR-008-sesiones-scrypt-csrf.md)). | Solo el motor de migración |
| `app` (**capa B**) | Modelo que usa la aplicación: ids originales conservados, estados legibles con `CHECK`, dinero en `numeric`, libro de stock, seguridad y auditoría. | Migración (carga inicial) y API |
| `migracion` | Control del motor: ejecuciones, puntos de control, inventario de objetos y columnas del origen, reconciliación, anomalías y versiones de esquema. | Solo el motor de migración |

El paso de la capa A a la B es **declarativo**: `migracion/src/capa_b.ts` define, para cada columna del origen, su destino y su regla (copia, traducción de códigos, 0 → NULL, derivada…). La misma declaración:

- genera las sentencias de carga (`migracion/generado/capa_b_carga.sql`);
- genera la verificación de ida y vuelta;
- genera el informe `migracion/informes/MAPEO_CAPA_A_B.md`.

## Alternativas consideradas

| Alternativa | Motivo para descartarla |
|---|---|
| Migrar directo al modelo nuevo | Sin réplica fiel no hay contra qué verificar. Además, las anomalías se pierden o se corrigen sin dejar rastro. |
| Capa A en otra base | Complica las verificaciones cruzadas, que hoy son una sola consulta `JOIN` dentro de la misma base. |
| Modelo nuevo idéntico al viejo | Arrastra códigos ambiguos (`S`/`N`/`A`), ceros usados como «sin valor», `float` para dinero y stock sin trazabilidad. |

## Consecuencias

- **Positivas:**
  - fidelidad verificable: capa A idéntica por SHA-256 y capa B reconciliada fila por fila;
  - el modelo nuevo es limpio sin perder lo heredado: columnas `*_legado` donde el significado no está verificado y tablas `legado_*` para rubros sin uso;
  - la aplicación no ve `origen` ni `migracion`: solo vistas agregadas `app.v_migracion_*`.
- **Negativas:** la base ocupa más espacio, porque los datos quedan dos veces. Con 315.258 filas es irrelevante.
- **Regla de cierre:** si aparece una columna nueva en el origen, por ejemplo al migrar un respaldo de 2026, la carga se detiene hasta que alguien la mapee (`validarMapeo`).

## Evidencia

`db/sql/0001_fundamentos.sql`, `migracion/src/capa_a.ts`, `migracion/src/capa_b.ts`, `migracion/informes/MAPEO_CAPA_A_B.md`.
