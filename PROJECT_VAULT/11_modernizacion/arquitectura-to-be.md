---
id: "PV-TOBE-ARQ"
titulo: "Arquitectura TO-BE de Franco Gestión"
tipo: "arquitectura"
nivel: 2
modulos: ["todos"]
estado_conocimiento: "VERIFICADA"
confianza: "alta"
resumen: "Aplicación web en la LAN: API Fastify (Node 24, TypeScript) y web React 19 sobre PostgreSQL 18 con tres esquemas (origen, app, migracion). Sesiones en el servidor, scrypt, CSRF, roles con mínimo privilegio y auditoría de solo inserción."
fuentes: ["02_arquitectura/arquitectura.md"]
tags: ["puntov/tobe", "puntov/arquitectura"]
actualizado: "2026-11-30"
---

# Arquitectura TO-BE

Volver a [[modernizacion]]. El detalle completo está en `docs/arquitectura.md` y en 12 ADR (`docs/adr/`), con una matriz comparativa de alternativas.

```mermaid
flowchart LR
  N[Navegador en cada caja<br/>React 19 + Vite] -- HTTP(S) en la LAN --> A[API Fastify<br/>Node 24 + TypeScript]
  A -- rol franco_app<br/>solo DML --> B[(PostgreSQL 18<br/>esquema app)]
  M[Motor de migración] -- solo lectura --> S[(SQL Server<br/>PUNTOV)]
  M -- rol franco_owner --> O[(esquemas origen<br/>y migracion)]
  O --> B
```

| Pieza | Elección | Por qué, en una línea |
|---|---|---|
| Despliegue | Monolito modular en un servidor de la LAN | Pocas PC y cortes de Internet: nada depende de la nube |
| Lenguaje | TypeScript en Node 24 (sin compilar, *type stripping*) | Un solo lenguaje en el servidor, la web y la migración |
| API | Fastify 5 + Zod (contratos compartidos) | Rápida, validada, y los mismos esquemas en servidor y web |
| Base | PostgreSQL 18 con ICU es-PY y *checksums* | Sin costo de licencia; transacciones y tipos exactos para dinero |
| Datos | SQL explícito y migraciones versionadas con SHA-256 | Cada cambio de esquema es reproducible y auditable |
| Web | React 19, TanStack Query y un design system propio | Accesible (WCAG 2.2 AA) y usable con teclado y lector de barras |

**Modelo de datos en tres esquemas:**

- `origen` (capa A): réplica fiel de PUNTOV;
- `app` (capa B): modelo nuevo, con el libro de stock por movimientos, la anulación en lugar del borrado y los importes en guaraníes con `numeric`;
- `migracion`: control, reconciliación y anomalías.

**Seguridad:**
- Sesiones del lado del servidor con cookie HttpOnly y SameSite=Strict.
- CSRF por cabecera y por origen.
- Claves con scrypt, nunca en texto plano. Se bloquea la cuenta tras 5 intentos y se limita el ingreso a 10 intentos por minuto.
- CSP estricta.
- El rol de la aplicación no puede borrar documentos, y la auditoría rechaza modificaciones y borrados.

Detalle en `docs/seguridad/modelo-amenazas.md` (STRIDE).

**Relación con el AS-IS:**
- [[arquitectura]] describe el cliente VB6 en cada PC, conectado directo a SQL Server.
- En el TO-BE ninguna PC se conecta a la base: todo pasa por la API, que valida y audita.
