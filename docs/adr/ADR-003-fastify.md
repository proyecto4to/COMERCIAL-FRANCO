# ADR-003 · Fastify 5 como servidor HTTP

- **Estado:** Aceptada (29/11/2026)

## Contexto

La API debe:

- validar cada entrada;
- responder errores con un formato único;
- aplicar seguridad transversal (cabeceras, límite de frecuencia, cookies, CSRF);
- servir los archivos de la web;
- poder probarse sin abrir puertos.

## Decisión

**Fastify 5.12.8** con los plugins oficiales:

| Plugin | Versión | Uso |
|---|---|---|
| `@fastify/helmet` | 13.2.0 | Cabeceras de seguridad y CSP |
| `@fastify/rate-limit` | 11.3.0 | Límite de frecuencia |
| `@fastify/cookie` | 11.1.5 | Cookies |
| `@fastify/static` | 11.0.0 | Archivos de la web |

La validación usa los esquemas Zod de `packages/contratos`. Las pruebas usan `app.inject`, que simula pedidos HTTP en memoria contra la aplicación completa.

## Alternativas consideradas

| Alternativa | Motivo para descartarla |
|---|---|
| Express 4/5 | Más difundido, pero con menos estructura: plugins, ganchos y manejo de errores asíncronos quedan a cargo de cada desarrollador. |
| NestJS | Agrega decoradores, inyección de dependencias y metadatos. Además, sus decoradores no son compatibles con el *type stripping* ([ADR-002](ADR-002-node-typescript.md)). |
| Hono | Liviano y moderno, pero con menos plugins oficiales para lo que se necesitaba (rate limit, archivos estáticos, helmet). |
| .NET minimal API | Descartado por el lenguaje único elegido en [ADR-002](ADR-002-node-typescript.md). |

## Consecuencias

- **Positivas:**
  - `app.inject` permite probar la API entera contra PostgreSQL real sin red: 42 pruebas de integración en `apps/api/test/api.test.ts`;
  - el manejador de errores es único (`apps/api/src/errores.ts`);
  - el log es estructurado y oculta cookies y cabeceras de autorización.
- **Negativas:** Fastify 5 exige Node 20 o superior. Algunos tipos de las opciones (por ejemplo `https`) requieren conversiones explícitas en `app.ts`.

## Evidencia

`apps/api/src/app.ts`, `apps/api/src/errores.ts`, `apps/api/test/api.test.ts`.
