# ADR-010 · Dinero en `numeric` y guaraníes enteros; cantidades en milésimas

- **Estado:** Aceptada (29/11/2026)

## Contexto

- El origen guarda importes y cantidades en `float`. El guaraní no tiene subdivisiones en uso, y los precios del comercio son enteros.
- Hay 3 líneas de venta con cantidades de más de 6 decimales (por ejemplo 0,000166666666666667), así que la migración no podía truncar.

## Decisión

- **Base de datos:**
  - dominio `app.guaranies` = `numeric(18,4)`: conserva exactos los 4 decimales que el origen pueda tener;
  - dominio `app.cantidad` = `numeric` sin escala fija, para conservar exactas las cantidades heredadas.
- **Paso de flotante a `numeric` por texto:** la salida de `float8` en PostgreSQL es la representación decimal exacta más corta. La verificación de ida y vuelta compara `destino::float8 = origen`.
- **Documentos nuevos** (`packages/dominio/src/dinero.ts`):
  - los importes son **enteros en guaraníes**;
  - las cantidades admiten hasta 3 decimales y se operan como **milésimas enteras**, para que el redondeo no dependa de errores de coma flotante;
  - el redondeo es «mitad hacia afuera del cero».
- **IVA incluido**, con la regla verificada del sistema anterior (`V_FacturaClienteIVA105`):
  - IVA 10 % = gravado ÷ 11;
  - IVA 5 % = gravado ÷ 21;
  - se redondea a guaraníes por comprobante (`packages/dominio/src/iva.ts`).

## Alternativas consideradas

| Alternativa | Motivo para descartarla |
|---|---|
| `double precision` como el origen | Errores de redondeo acumulados en totales y saldos. |
| `numeric(18,6)` para cantidades | Perdía precisión en 3 líneas heredadas. |
| Centavos o milésimos de guaraní | Innecesario: el guaraní no se fracciona. |

## Consecuencias

- **Positivas:** los totales del modelo nuevo coinciden con los del sistema anterior. El control «Total vigente de cada venta = `V_FacturaCliente.TotalGral`» da 54.673 ventas, 0 diferencias y una diferencia máxima de 0,000000.
- **Negativas:** para cantidades fraccionarias, el redondeo por línea puede diferir menos de 1 Gs del cálculo en flotante del sistema anterior. Solo afecta a documentos nuevos.

## Evidencia

`db/sql/0002_app_modelo.sql`, `packages/dominio/src/dinero.ts`, `packages/dominio/src/iva.ts`, `packages/dominio/test/dominio.test.ts` (casos «calcula el importe de línea sin errores de coma flotante» y «liquida 10 %, 5 % y exentas»).
