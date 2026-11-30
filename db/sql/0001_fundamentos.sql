-- 0001 · Fundamentos: esquemas, intercalación del origen y privilegios mínimos.
-- origen    : capa A, réplica fiel de PUNTOV (SQL Server). Solo la escribe el motor de migración.
-- app       : capa B, modelo modernizado que usa la aplicación.
-- migracion : control del motor (ejecuciones, puntos de control, reconciliación, anomalías, mapeo).

CREATE SCHEMA IF NOT EXISTS origen AUTHORIZATION franco_owner;
CREATE SCHEMA IF NOT EXISTS app AUTHORIZATION franco_owner;
CREATE SCHEMA IF NOT EXISTS migracion AUTHORIZATION franco_owner;

-- Equivalente de Modern_Spanish_CI_AS: insensible a mayúsculas, sensible a acentos (ICU nivel 2).
CREATE COLLATION IF NOT EXISTS origen.es_ci (provider = icu, locale = 'es-u-ks-level2', deterministic = false);

-- La aplicación no ve el origen ni el control de migración; en app tiene solo DML (sin DDL).
REVOKE ALL ON SCHEMA origen, migracion FROM PUBLIC;
REVOKE ALL ON SCHEMA app FROM PUBLIC;
GRANT USAGE ON SCHEMA app TO franco_app;
ALTER DEFAULT PRIVILEGES FOR ROLE franco_owner IN SCHEMA app GRANT SELECT, INSERT, UPDATE ON TABLES TO franco_app;
ALTER DEFAULT PRIVILEGES FOR ROLE franco_owner IN SCHEMA app GRANT USAGE, SELECT ON SEQUENCES TO franco_app;
ALTER DEFAULT PRIVILEGES FOR ROLE franco_owner IN SCHEMA app GRANT EXECUTE ON FUNCTIONS TO franco_app;

-- Control del motor de migración
CREATE TABLE migracion.ejecuciones (
  id           bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  etapa        text NOT NULL,               -- capa-a | vistas | capa-b | reconciliar
  inicio       timestamptz NOT NULL DEFAULT now(),
  fin          timestamptz,
  estado       text NOT NULL DEFAULT 'en_curso' CHECK (estado IN ('en_curso', 'ok', 'error')),
  origen       text,                        -- descripción del origen (sin credenciales)
  detalle      jsonb NOT NULL DEFAULT '{}'::jsonb
);

CREATE TABLE migracion.puntos_control (
  etapa        text NOT NULL,
  objeto       text NOT NULL,               -- tabla o vista
  estado       text NOT NULL CHECK (estado IN ('pendiente', 'cargado', 'verificado', 'error')),
  filas_origen bigint,
  filas_destino bigint,
  lotes        integer,
  hash_origen  text,
  hash_destino text,
  mensaje      text,
  actualizado  timestamptz NOT NULL DEFAULT now(),
  ejecucion_id bigint REFERENCES migracion.ejecuciones(id),
  PRIMARY KEY (etapa, objeto)
);

CREATE TABLE migracion.objetos_origen (
  objeto_original text PRIMARY KEY,         -- nombre en SQL Server (con mayúsculas)
  objeto_pg       text NOT NULL,            -- nombre en el esquema origen (minúsculas)
  tipo            text NOT NULL,            -- tabla | vista | procedimiento | ...
  incluido        boolean NOT NULL,
  justificacion   text                      -- obligatoria si incluido = false
    CHECK (incluido OR justificacion IS NOT NULL)
);

CREATE TABLE migracion.columnas_origen (
  objeto_original text NOT NULL,
  columna_original text NOT NULL,
  columna_pg      text NOT NULL,
  ordinal         integer NOT NULL,
  tipo_original   text NOT NULL,
  tipo_pg         text NOT NULL,
  nulo            boolean NOT NULL,
  identidad       boolean NOT NULL,
  defecto_original text,
  defecto_pg      text,
  tratamiento     text,                     -- p. ej. 'secreto: se guarda hash scrypt'
  PRIMARY KEY (objeto_original, columna_original)
);

CREATE TABLE migracion.anomalias (
  id          bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  entidad     text NOT NULL,
  registro_id text,
  tipo        text NOT NULL,
  detalle     text NOT NULL,
  tratamiento text NOT NULL,                -- 'conservado' | 'marcado' | 'corregido: …'
  detectado   timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE migracion.reconciliacion (
  ejecucion_id bigint REFERENCES migracion.ejecuciones(id),
  entidad_origen  text NOT NULL,
  entidad_destino text NOT NULL,
  filas_origen    bigint,
  filas_extraidas bigint,
  filas_transformadas bigint,
  filas_cargadas  bigint,
  filas_reconciliadas bigint,
  filas_rechazadas bigint,
  diferencias     text,
  estado          text NOT NULL CHECK (estado IN ('ok', 'ok_con_diferencias_explicadas', 'error')),
  evidencia       text,
  registrado      timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (entidad_origen, entidad_destino)
);
