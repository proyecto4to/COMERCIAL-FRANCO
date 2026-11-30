# Matriz comparativa de tecnologías

**Qué es y qué no es.** Es una **valoración cualitativa** del equipo de reingeniería, de 1 (peor) a 5 (mejor), hecha para el contexto de Comercial Franco: pocas PC en una LAN, cortes de Internet, sin presupuesto de licencias y mantenimiento por un equipo chico. **No son mediciones.** Las mediciones de rendimiento del sistema elegido están en [pruebas.md](../pruebas.md) (PENDIENTE).

## Criterios y pesos

| Criterio | Peso | Qué se valora |
|---|---:|---|
| Costo de licencia | 15 % | Costo inicial y recurrente, y límites de edición gratuita |
| Operación sin Internet | 20 % | Facturar y cobrar con la LAN aislada |
| Mantenibilidad | 20 % | Facilidad de cambiar y probar; cantidad de piezas que se pueden romper |
| Rendimiento | 10 % | Respuesta con el volumen del comercio y varias cajas a la vez |
| Seguridad | 15 % | Superficie de ataque, privilegios, madurez de los controles |
| Curva para el equipo | 10 % | Tiempo para que alguien nuevo lo mantenga |
| Soporte a futuro | 10 % | Comunidad, calendario de versiones y continuidad |

Además se exigen **requisitos excluyentes** por área. Una opción que no los cumple se descarta aunque puntúe alto.

## 1. Plataforma de la aplicación

Excluyente: facturar sin Internet y sin instalar componentes sin soporte.

| Opción | Licencia | Sin Internet | Mantenib. | Rendim. | Seguridad | Curva | Soporte | **Total** | Excluyentes |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---|
| **Web en la LAN, monolito modular (elegida)** | 5 | 5 | 4 | 4 | 4 | 4 | 5 | **4,45** | Cumple |
| Escritorio .NET (WinForms/WPF) | 4 | 5 | 3 | 4 | 3 | 3 | 4 | 3,75 | Cumple |
| Electron | 5 | 5 | 3 | 3 | 3 | 4 | 4 | 3,90 | Cumple |
| SaaS en la nube | 2 | 1 | 4 | 3 | 3 | 4 | 4 | 2,85 | **No** (depende de Internet) |
| Seguir con VB6 | 3 | 5 | 1 | 3 | 1 | 2 | 1 | 2,40 | **No** (sin fuente ni componentes) |

Justificación:

- La web en la LAN permite una sola instalación, deja la base escuchando solo en el servidor y funciona sin Internet.
- Escritorio y Electron exigen instalar en cada PC.
- Con escritorio, además, la base queda expuesta a la LAN.

## 2. Motor de base de datos

Excluyente: varias cajas a la vez por la red, roles con privilegios separados y DDL transaccional.

| Opción | Licencia | Sin Internet | Mantenib. | Rendim. | Seguridad | Curva | Soporte | **Total** | Excluyentes |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---|
| **PostgreSQL 18 (elegida)** | 5 | 5 | 4 | 4 | 5 | 3 | 5 | **4,50** | Cumple |
| SQL Server Express 2022 | 4 | 5 | 4 | 3 | 4 | 4 | 4 | 4,10 | Cumple (con límites de edición) |
| MySQL 8.4 / MariaDB | 5 | 5 | 3 | 4 | 4 | 3 | 4 | 4,05 | Cumple parcialmente (DDL no transaccional) |
| SQLite | 5 | 5 | 4 | 2 | 2 | 5 | 5 | 4,05 | **No** (sin roles; un solo escritor) |

Justificación:

- PostgreSQL ofrece DDL transaccional, `numeric` exacto, ICU en español, triggers y privilegios finos, sin costo y sin límites de edición.
- SQL Server Express es la alternativa más cercana, pero tiene límites de base, CPU y memoria, y las licencias de pago empiezan al crecer.

## 3. Servidor HTTP

Excluyente: ejecutar TypeScript sin compilación ([ADR-002](ADR-002-node-typescript.md)) y compartir contratos con la interfaz.

| Opción | Licencia | Sin Internet | Mantenib. | Rendim. | Seguridad | Curva | Soporte | **Total** | Excluyentes |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---|
| **Fastify 5 (elegida)** | 5 | 5 | 4 | 5 | 4 | 4 | 4 | **4,45** | Cumple |
| .NET minimal API | 5 | 5 | 4 | 5 | 5 | 3 | 5 | 4,60 | **No** (otro lenguaje: no comparte contratos con la web) |
| NestJS | 5 | 5 | 4 | 4 | 4 | 2 | 4 | 4,15 | **No** (decoradores: incompatibles con el *type stripping*) |
| Express 5 | 5 | 5 | 3 | 3 | 3 | 5 | 4 | 4,00 | Cumple |

Justificación: .NET puntúa más alto en abstracto y se reconoce como opción sólida. Se descartó por el requisito de un solo lenguaje y contratos compartidos. Entre las opciones de Node, Fastify aporta plugins oficiales de seguridad y pruebas en memoria (`inject`).

## 4. Interfaz

Excluyente: funcionar sin CDN, operable con teclado y accesible.

| Opción | Licencia | Sin Internet | Mantenib. | Rendim. | Seguridad | Curva | Soporte | **Total** | Excluyentes |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---|
| **React 19 + Vite (elegida)** | 5 | 5 | 4 | 4 | 4 | 4 | 5 | **4,45** | Cumple |
| Vue 3 + Vite | 5 | 5 | 4 | 4 | 4 | 4 | 4 | 4,35 | Cumple |
| Angular | 5 | 5 | 4 | 4 | 4 | 2 | 4 | 4,15 | Cumple |
| Plantillas del servidor + htmx | 5 | 5 | 3 | 4 | 4 | 4 | 3 | 4,05 | Cumple |

Justificación: React y Vue quedan prácticamente empatados. React decide por su ecosistema de pruebas y accesibilidad (Playwright + axe) y por la cantidad de gente que lo conoce.

## 5. Autenticación y sesión

Excluyente: revocación inmediata y funcionamiento sin Internet.

| Opción | Licencia | Sin Internet | Mantenib. | Rendim. | Seguridad | Curva | Soporte | **Total** | Excluyentes |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---|
| **Sesión de servidor + scrypt + CSRF por cabecera (elegida)** | 5 | 5 | 4 | 4 | 5 | 4 | 5 | **4,60** | Cumple |
| JWT en cookie | 5 | 5 | 3 | 4 | 3 | 3 | 4 | 3,90 | Parcial (revocación con estado extra) |
| JWT en `localStorage` | 5 | 5 | 3 | 4 | 2 | 4 | 4 | 3,85 | **No** (robable por XSS y no revocable) |
| Proveedor externo (OIDC) | 3 | 1 | 3 | 4 | 5 | 2 | 5 | 3,10 | **No** (depende de Internet) |

## Cálculo

Total = Σ (puntaje × peso). Ejemplo para PostgreSQL:

5 × 0,15 + 5 × 0,20 + 4 × 0,20 + 4 × 0,10 + 5 × 0,15 + 3 × 0,10 + 5 × 0,10 = **4,50**
