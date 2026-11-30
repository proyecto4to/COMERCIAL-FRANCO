# Estrategia de pruebas

**Estado al cierre de la construcción: 80 pruebas automáticas en verde.**

| Nivel | Cantidad | Dónde | Contra qué |
|---|---:|---|---|
| Unitarias del dominio | 26 | `packages/dominio/test/dominio.test.ts` | Funciones puras (sin base) |
| Integración de la API | 30 | `apps/api/test/api.test.ts` | La aplicación Fastify completa (`app.inject`) contra **PostgreSQL real** en la base aislada `franco_prueba` |
| Migración | 12 | `migracion/test/migracion.test.ts` | 7 sin base y 5 sobre la base migrada `franco`, **solo en lectura** |
| E2E y accesibilidad | 5 en verde | `tests/e2e/flujo.e2e.ts` (Playwright + axe, WCAG 2.2 AA) | Chrome real + API + web compilada + base `franco_prueba` |
| Rendimiento | Medido | Ver [rendimiento.md](rendimiento.md) | 8 operaciones frente al sistema anterior, más escritura y concurrencia |

## 1. Unitarias del dominio (26)

Cubren las reglas de negocio de `packages/dominio`:

- **Dinero:** redondeo «mitad hacia afuera», importe de línea con milésimas (0,333 × 12.345 = 4.111), rechazo de más de 3 decimales, formato «Gs 1.234.567».
- **IVA incluido:** liquidación de 10 %, 5 % y exentas, redondeo del IVA y base imponible igual a `V_FacturaClienteIVA105`.
- **Fechas:** suma de meses con fin de mes (31/01 + 1 mes = 28 o 29/02), días entre fechas, zona de Asunción.
- **Cuotas:** reparto con el resto en la última, intervalos en días, moratorio 3 % y punitorio 0,2 % diario, sin intereses si está al día o pagada, imputación a la cuota más antigua.
- **Caja:** conteo por denominaciones, resumen del turno con los dos cálculos, diferencia de cierre.
- **Ventas:** validaciones (sin líneas, precio mínimo, más de 20 ítems, cantidad cero), totales con IVA, estados, anulación, formato `001-002-0000123`, series históricas, timbrado (vigencia y rango).
- **RUC:** dígito verificador módulo 11, con casos calculados a mano.
- **Stock:** movimientos con signo, agrupación por producto, aviso de stock negativo.

## 2. Integración de la API (30)

Se ejecutan contra PostgreSQL real porque las reglas críticas dependen de la base: bloqueo de fila, triggers, privilegios y vistas.

`apps/api/test/preparar.ts`:

1. Recrea los esquemas de `franco_prueba` con **las mismas migraciones de producción** (`db/sql/*.sql`).
2. Carga datos mínimos ficticios.
3. Se niega a trabajar sobre otra base que no sea `franco_prueba`.

| Grupo | Pruebas |
|---|---|
| Salud y transporte | Cabeceras de seguridad y CSP · CSRF (sin cabecera y con origen ajeno) · 404 en JSON |
| Autenticación | No revela usuarios · cookie `HttpOnly` y `SameSite=Strict` · exige sesión · cambio obligatorio de la clave temporal · bloqueo tras 5 fallos · límite de frecuencia por IP · permisos por rol |
| Ventas, caja y cobranzas | Sin turno no se vende · un turno por usuario · contado con IVA, número `001-001-0000001`, stock y auditoría · precio bajo el mínimo · producto inactivo, cliente suspendido y datos inválidos · crédito con 3 cuotas y cuenta del cliente · cobro parcial, total y anulación del recibo · anulación con devolución de stock · **6 ventas simultáneas sin números repetidos** · egreso y cierre con conteo · timbrado vencido |
| Compras, stock y presupuestos | Compra que suma stock y actualiza el costo · pago al proveedor desde la caja · ajuste negativo con motivo coherente · presupuesto convertido una sola vez |
| Informes e integridad | Tablero, ventas por producto, libro IVA igual al informe de ventas, cuentas por cobrar · inyección SQL · administración de usuarios (alta, restablecimiento, autobloqueo) · auditoría inmutable incluso para el dueño · la aplicación no borra documentos ni ve `origen` |

## 3. Migración (12)

- **Sin base (7):**
  - normalización canónica: nulo frente a texto vacío, binarios en hexadecimal, rechazo de `Date` y huellas estables;
  - claves con scrypt sin texto plano;
  - el mapeo genera la carga (códigos, 0 → NULL, flotante → `numeric` exacto) y la verificación de ida y vuelta;
  - traducciones biyectivas y destinos únicos.
- **Sobre la base migrada, solo en lectura (5):**
  - el mapeo cubre todas las tablas y columnas;
  - las 61 tablas de la capa A coinciden;
  - todas las entidades de la capa B están reconciliadas y ninguna fila quedó afuera;
  - los controles de negocio no tienen diferencias sin explicar;
  - las transformaciones 0 → NULL quedaron registradas.

  Estas 5 se **omiten solas** si no hay `.env` (por ejemplo, en CI).

Además, la migración tiene su propia verificación completa, reproducible con `npm run migracion:reconciliar`:

- huella SHA-256 fila por fila contra el SQL Server de origen (capa A);
- ida y vuelta columna por columna (capa B);
- 8 controles de negocio.

Ver [migracion.md](migracion.md).

## 4. E2E y accesibilidad

Las escribe y ejecuta el agente principal con Playwright 1.65.1 y `@axe-core/playwright` 4.14.1 (`npm run e2e`, configuración en `tests/e2e/playwright.config.ts`, canal `chrome`). Deben cubrir como mínimo:

- ingreso con cambio de clave;
- apertura de turno;
- venta de contado con lector de barras y atajos;
- venta a crédito con cuotas;
- cobro;
- cierre de caja;
- análisis axe sin violaciones WCAG 2.2 AA en las pantallas principales.

**Resultado (2026-11-30): 5 pruebas E2E en verde** en Chrome real (`npm run web:build && npm run e2e`), con la API y la web compilada sobre la base aislada `franco_prueba`:

1. ingreso accesible y rechazo de credenciales incorrectas;
2. primer ingreso con cambio obligatorio de la clave temporal;
3. día de caja completo: apertura del turno, venta con lector de código de barras y `F9`, comprobante 001-001-0000001 y cierre con conteo por denominaciones sin diferencia; el menú del cajero no muestra Administración;
4. revisión axe (WCAG 2.0, 2.1 y 2.2, niveles A y AA) de 12 pantallas del administrador;
5. alta de una marca desde Administración → Catálogos.

axe revisa también cada diálogo y paso intermedio, y la prueba falla ante cualquier violación grave o crítica. **Defectos que estas pruebas encontraron y que se corrigieron:**

- el parámetro `activos` de la búsqueda de productos no coincidía entre la web y la API, y la búsqueda fallaba;
- contraste insuficiente de la tecla `F9` dentro del botón primario;
- el nombre accesible del botón «Confirmar F9» no contenía su texto visible (WCAG 2.5.3).

## 5. Cómo correrlas

Prerrequisitos (una vez):

```powershell
pwsh -File ops/postgres-local.ps1 -Accion start      # clúster local
pwsh -File ops/postgres-local.ps1 -Accion pruebas    # crea la base aislada franco_prueba si no existe
```

| Comando | Qué corre |
|---|---|
| `npm test` | Todo: dominio, API y migración (68) |
| `npm run test:unit` | Solo `packages` (dominio) |
| `npm run test:api` | Solo la integración de la API |
| `npx vitest run migracion` | Solo las pruebas de migración |
| `npm run typecheck` | Tipos de todo el monorepo salvo la web |
| `npm run e2e` | E2E con Playwright (requiere `npm run web:build`) |
| `npm run migracion:reconciliar` | Vuelve a verificar la migración y regenera los informes |

Las pruebas de integración **nunca** escriben en la base migrada `franco`. Las de migración la leen sin modificarla.
