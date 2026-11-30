/** Reglas de la venta: validación, totales, estados y numeración del comprobante. */
import { importeLinea, sumar } from './dinero.ts';
import { liquidarIva, type LiquidacionIva, type Tasa } from './iva.ts';

export type EstadoVenta = 'cobrada' | 'pendiente' | 'anulada' | 'borrador';
export type Condicion = 'contado' | 'credito';

export interface LineaVenta {
  productoId: number;
  cantidad: number;
  precioUnitario: number;
  precioMinimo?: number | null;
  tasa: Tasa;
}

export interface ProblemaVenta { codigo: string; mensaje: string; linea?: number }

/** Máximo de líneas por comprobante del sistema anterior (S_Parametro.CantidadItemFact = 20). */
export const ITEMS_POR_FACTURA = 20;

export function validarVenta(lineas: LineaVenta[], opciones: { itemsPorFactura?: number; puedeAutorizarPrecio?: boolean } = {}): ProblemaVenta[] {
  const problemas: ProblemaVenta[] = [];
  const max = opciones.itemsPorFactura ?? ITEMS_POR_FACTURA;
  if (!lineas.length) problemas.push({ codigo: 'sin_lineas', mensaje: 'La venta no tiene productos' });
  if (lineas.length > max) problemas.push({ codigo: 'demasiadas_lineas', mensaje: `El comprobante admite hasta ${max} líneas` });
  lineas.forEach((l, i) => {
    if (!(l.cantidad > 0)) problemas.push({ codigo: 'cantidad', mensaje: 'La cantidad debe ser mayor que cero', linea: i });
    if (!Number.isInteger(l.precioUnitario) || l.precioUnitario < 0) problemas.push({ codigo: 'precio', mensaje: 'El precio debe ser un entero no negativo', linea: i });
    // Regalar un producto (precio 0) siempre requiere autorización, tenga o no precio mínimo (revisión, hallazgo 11).
    if (l.precioUnitario === 0 && !opciones.puedeAutorizarPrecio) problemas.push({ codigo: 'precio_cero', mensaje: 'Vender a precio 0 requiere autorización', linea: i });
    if (l.precioMinimo != null && l.precioUnitario < l.precioMinimo && !opciones.puedeAutorizarPrecio) {
      problemas.push({ codigo: 'precio_minimo', mensaje: 'Precio por debajo del mínimo: requiere autorización', linea: i });
    }
  });
  return problemas;
}

export interface TotalesVenta { lineas: number[]; total: number; iva: LiquidacionIva }

export function totalesVenta(lineas: LineaVenta[]): TotalesVenta {
  const importes = lineas.map((l) => importeLinea(l.cantidad, l.precioUnitario));
  return { lineas: importes, total: sumar(importes), iva: liquidarIva(lineas.map((l, i) => ({ importe: importes[i], tasa: l.tasa }))) };
}

/** Estado inicial: el contado nace cobrado; el crédito, pendiente. */
export function estadoInicial(condicion: Condicion): EstadoVenta {
  return condicion === 'contado' ? 'cobrada' : 'pendiente';
}

/** Una venta solo se anula si no está anulada y no tiene cobros aplicados (primero se anulan los recibos). */
export function puedeAnular(venta: { estado: EstadoVenta; condicion: Condicion }, cobrosAplicados: number): { ok: boolean; motivo?: string } {
  if (venta.estado === 'anulada') return { ok: false, motivo: 'La venta ya está anulada' };
  if (cobrosAplicados > 0) return { ok: false, motivo: 'La venta tiene cobros aplicados: anule primero los recibos' };
  return { ok: true };
}

/** Número de comprobante con el formato fiscal paraguayo: 001-001-0000123. */
export function formatearNumero(establecimiento: string, punto: string, numero: number): string {
  if (!/^\d{3}$/.test(establecimiento) || !/^\d{3}$/.test(punto)) throw new RangeError('Establecimiento y punto deben tener 3 dígitos');
  if (!Number.isInteger(numero) || numero < 1 || numero > 9_999_999) throw new RangeError('El número debe estar entre 1 y 9.999.999');
  return `${establecimiento}-${punto}-${String(numero).padStart(7, '0')}`;
}

/** Número histórico del sistema anterior: se muestra tal cual, indicando la serie. */
export function describirNumeroHistorico(numero: number): string {
  if (numero <= 0) return `${numero} (serie negativa)`;
  if (numero >= 1_000_000) return `${numero} (serie 10.000.000+)`;
  return String(numero);
}

export interface Timbrado { numero: string; vigenteDesde: string; vigenteHasta: string; numeroDesde: number; numeroHasta: number }

/** El comprobante solo se emite con timbrado vigente a la fecha y número dentro del rango autorizado. */
export function validarTimbrado(t: Timbrado | null, fecha: string, numero: number): string | null {
  if (!t) return 'No hay timbrado configurado para el punto de expedición';
  if (fecha < t.vigenteDesde || fecha > t.vigenteHasta) return `El timbrado ${t.numero} no está vigente el ${fecha}`;
  if (numero < t.numeroDesde || numero > t.numeroHasta) return `El número ${numero} está fuera del rango autorizado (${t.numeroDesde}–${t.numeroHasta})`;
  return null;
}
