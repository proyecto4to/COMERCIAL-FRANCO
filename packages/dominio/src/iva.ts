/**
 * IVA paraguayo con precios IVA incluido (regla VERIFICADA en V_FacturaClienteIVA105 del sistema anterior):
 *   base gravada 10 % = total / 1,1   ·   base gravada 5 % = total / 1,05   ·   exenta = total
 * La liquidación del comprobante se hace sobre los totales por tasa: IVA 10 % = total10 / 11 y IVA 5 % = total5 / 21.
 */
import { redondear, sumar } from './dinero.ts';

export type Tasa = 0 | 5 | 10;

export interface LineaIva { importe: number; tasa: Tasa }

export interface LiquidacionIva {
  total: number;
  gravado10: number; // importes con IVA incluido
  gravado5: number;
  exento: number;
  iva10: number;
  iva5: number;
  ivaTotal: number;
  base10: number;
  base5: number;
}

export function tasaValida(t: number): t is Tasa {
  return t === 0 || t === 5 || t === 10;
}

export function liquidarIva(lineas: LineaIva[]): LiquidacionIva {
  for (const l of lineas) if (!tasaValida(l.tasa)) throw new RangeError(`Tasa de IVA no admitida: ${l.tasa}`);
  const gravado10 = sumar(lineas.filter((l) => l.tasa === 10).map((l) => l.importe));
  const gravado5 = sumar(lineas.filter((l) => l.tasa === 5).map((l) => l.importe));
  const exento = sumar(lineas.filter((l) => l.tasa === 0).map((l) => l.importe));
  const iva10 = redondear(gravado10 / 11);
  const iva5 = redondear(gravado5 / 21);
  return { total: gravado10 + gravado5 + exento, gravado10, gravado5, exento, iva10, iva5, ivaTotal: iva10 + iva5, base10: gravado10 - iva10, base5: gravado5 - iva5 };
}

/** Base imponible de una línea según la fórmula del sistema anterior (sin redondear, para informes comparables). */
export function baseImponible(importe: number, tasa: Tasa): number {
  return tasa === 0 ? importe : importe / (1 + tasa / 100);
}
