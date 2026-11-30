# ADR-007 · React 19 + Vite + TanStack Query, sin router externo

- **Estado:** Aceptada (29/11/2026). La implementación de `apps/web` la construye un agente separado; esta ADR registra la decisión, no el resultado.

## Contexto

La interfaz reemplaza pantallas densas de punto de venta: facturación con lector de código de barras, cuotas, conteo de caja e informes. Tiene que:

- funcionar sin Internet (sin CDN);
- poder usarse con teclado;
- cumplir WCAG 2.2 AA;
- ser liviana en PC modestas.

## Decisión

Componentes y versiones:

| Componente | Versión | Uso |
|---|---|---|
| React | 19.3.1 | Interfaz |
| Vite | 8.4.0 | Construcción, con `@vitejs/plugin-react` 6.3.0 |
| TanStack Query | 5.108.4 | Caché y estado de los datos del servidor |
| lucide-react | 1.84.0 | Íconos |

Además:

- Router propio mínimo sobre la History API, sin dependencia externa, con división de código por ruta (`React.lazy`).
- Design system propio basado en tokens CSS, con modo claro y oscuro.
- Fuente del sistema: no se cargan fuentes externas, porque la LAN puede quedar sin Internet.
- La validación de formularios usa los mismos esquemas Zod que la API ([ADR-012](ADR-012-dominio-contratos.md)).

## Alternativas consideradas

| Alternativa | Motivo para descartarla |
|---|---|
| Angular | Más pesado y opinado; curva mayor para un equipo chico. |
| Vue 3 | Equivalente técnico. Se eligió React por su ecosistema y por las herramientas de accesibilidad y prueba (axe + Playwright). |
| Páginas del servidor (htmx o plantillas) | Menos JavaScript, pero la facturación interactiva (IVA en vivo, plan de cuotas, lector de barras) quedaría más torpe. |
| React Router / TanStack Router | Útiles, pero innecesarios para unas pocas decenas de rutas. Una dependencia menos que actualizar. |

## Consecuencias

- **Positivas:** carga rápida en la LAN; el navegador guarda en caché los archivos estáticos; los tipos se comparten con la API.
- **Negativas:** el router propio debe mantenerse. Es poco código, pero propio.
- Medido: paquete inicial de 419,7 kB (129,4 kB gzip), con cada pantalla en un fragmento diferido de 0,5 a 10 kB. axe no encontró violaciones graves ni críticas en las pantallas y diálogos revisados; 5 pruebas E2E en verde ([pruebas.md](../pruebas.md)).

## Evidencia

`apps/web/package.json` (dependencias exactas) y, cuando se termine, `apps/web/src/` y el resultado de `npm run web:build`.
