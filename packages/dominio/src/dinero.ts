/**
 * Dinero en guaraníes: el guaraní no tiene subdivisiones en uso, así que todo importe nuevo es un entero.
 * Las cantidades admiten hasta 3 decimales (venta por kilo o metro) y se operan como milésimas enteras,
 * para que el redondeo no dependa de errores de coma flotante.
 */

/** Redondeo «mitad hacia afuera del cero» (el habitual en comprobantes). */
export function redondear(x: number): number {
  const r = Math.round(Math.abs(x));
  return x < 0 ? -r : r;
}

/** Convierte una cantidad a milésimas enteras; rechaza más de 3 decimales. */
export function aMilesimas(cantidad: number): number {
  const m = Math.round(cantidad * 1000);
  if (Math.abs(m / 1000 - cantidad) > 1e-9) throw new RangeError(`La cantidad ${cantidad} tiene más de 3 decimales`);
  return m;
}

/** Importe de una línea: cantidad × precio, redondeado a guaraníes enteros con aritmética entera. */
export function importeLinea(cantidad: number, precioUnitario: number): number {
  if (!Number.isInteger(precioUnitario)) throw new RangeError('El precio unitario debe ser un entero en guaraníes');
  const producto = aMilesimas(cantidad) * precioUnitario; // entero exacto (< 2^53 para importes reales)
  if (!Number.isSafeInteger(producto)) throw new RangeError('Importe fuera de rango');
  const signo = producto < 0 ? -1 : 1;
  const abs = Math.abs(producto);
  return signo * (Math.floor(abs / 1000) + (abs % 1000 >= 500 ? 1 : 0));
}

export function sumar(importes: number[]): number {
  return importes.reduce((a, b) => a + b, 0);
}

const FORMATO = new Intl.NumberFormat('es-PY', { maximumFractionDigits: 0 });
/** «Gs 1.234.567» */
export function formatearGs(importe: number): string {
  return `Gs ${FORMATO.format(importe)}`;
}
