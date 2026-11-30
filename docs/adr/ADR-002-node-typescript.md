# ADR-002 · Node.js 24 LTS + TypeScript con *type stripping*

- **Estado:** Aceptada (29/11/2026)

## Contexto

- Interfaz web y servidor en un mismo lenguaje: menos contexto que mantener, y los tipos y validaciones se comparten (ver [ADR-012](ADR-012-dominio-contratos.md)).
- Se busca la menor cantidad posible de herramientas de compilación: cada herramienta es una pieza más que puede romperse en una PC Windows del comercio.
- Node.js 24 ejecuta archivos `.ts` directamente («type stripping»): borra las anotaciones de tipo sin transpilar.

## Decisión

- **Node.js 24 LTS** como runtime del servidor, del motor de migración y de las herramientas. `package.json` exige `"engines": { "node": ">=24" }`. Durante la construcción se usó v24.18.0.
- **TypeScript 7.0.2 solo para chequear tipos** (`npm run typecheck` = `tsc -p tsconfig.json --noEmit`). No hay paso de compilación: el servidor se ejecuta con `node --env-file=.env apps/api/src/servidor.ts`.
- Restricciones que exige el *type stripping*, activadas en `tsconfig.json`:
  - `erasableSyntaxOnly`: sin `enum`, sin propiedades en parámetros del constructor y sin `namespace` con código;
  - `verbatimModuleSyntax`;
  - `allowImportingTsExtensions`: los imports usan la extensión `.ts`.
- Monorepo con **npm workspaces**: `packages/*`, `apps/*` y `migracion`.

## Alternativas consideradas

| Alternativa | Motivo para descartarla |
|---|---|
| TypeScript compilado con `tsc`/`esbuild` a `dist/` | Agrega un paso de construcción, mapas de código y el riesgo de desplegar algo distinto de lo probado. |
| JavaScript sin tipos | Pierde la verificación estática en un dominio con dinero, impuestos y estados. |
| .NET 8/9 (C#) | Muy buena opción técnica, pero obliga a otro lenguaje en la interfaz y a validar dos veces; la paridad con la web es menor. |
| Deno o Bun | Menor madurez del ecosistema en Windows para drivers nativos (ODBC de SQL Server: `msnodesqlv8`). |

## Consecuencias

- **Positivas:** el código que se ejecuta es el mismo que se prueba. El arranque es instantáneo. Hay una sola cadena de herramientas: `node`, `tsc --noEmit`, `vitest`.
- **Negativas:** depende de que Node mantenga el *type stripping* (es estable en la línea 24). Algunas sintaxis de TypeScript están vedadas, y se usan clases con campos explícitos, por ejemplo `ErrorApi` en `apps/api/src/errores.ts`.
- **Soporte:** Node 24 es LTS. Según el calendario publicado por el proyecto Node.js, recibe mantenimiento hasta abril de 2028 (aprox.). Antes de esa fecha hay que planificar el paso a la siguiente LTS.

## Evidencia

`package.json`, `tsconfig.json`, `apps/api/src/errores.ts`, `npm run typecheck` sin errores al cierre de la construcción.
