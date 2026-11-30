# ADR-012 · Reglas de negocio en un paquete puro y contratos Zod compartidos

- **Estado:** Aceptada (29/11/2026)

## Contexto

Las reglas de IVA, intereses, cuotas, arqueo y numeración deben dar el mismo resultado en la pantalla (vista previa) y en el servidor (registro), y tienen que poder probarse sin base de datos.

## Decisión

- **`packages/dominio`** reúne funciones puras, sin E/S ni dependencias:

  | Archivo | Contenido |
  |---|---|
  | `dinero.ts` | Redondeo, milésimas e importe de línea |
  | `iva.ts` | Liquidación con IVA incluido |
  | `fechas.ts` | Fechas en `America/Asuncion` y suma de meses con fin de mes |
  | `cuotas.ts` | Plan de cuotas, intereses moratorio 3 % y punitorio 0,2 % diario, imputación a la cuota más antigua |
  | `caja.ts` | Denominaciones, resumen del turno con los dos cálculos, diferencia de cierre |
  | `ventas.ts` | Validación, totales, estados, formato `001-001-0000123`, timbrado |
  | `ruc.ts` | Dígito verificador módulo 11 |
  | `stock.ts` | Movimientos con signo y aviso de stock negativo |

- **`packages/contratos`** reúne los esquemas Zod 4.6.7 de cada entrada, los tipos de respuesta, la lista de permisos y el mapa `RUTAS` de la API. La API valida con estos esquemas (`zVenta.parse(req.body)`) y la web los usa para validar formularios.

## Alternativas consideradas

| Alternativa | Motivo para descartarla |
|---|---|
| Reglas dentro de las rutas de la API | No se reutilizan en la interfaz y se prueban peor. |
| OpenAPI generado | Útil para terceros. Aquí API y web viven en el mismo monorepo y comparten tipos directamente. |

## Consecuencias

- **Positivas:** 26 pruebas unitarias del dominio, sin base de datos. La interfaz y el servidor no pueden divergir en las reglas.
- **Negativas:** el dominio no debe importar módulos de Node, porque se empaqueta para el navegador. La criptografía, por ejemplo, vive en `apps/api`.

## Evidencia

`packages/dominio/src/*.ts`, `packages/dominio/test/dominio.test.ts`, `packages/contratos/src/index.ts`.
