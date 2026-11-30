/**
 * Turno de caja (arqueo).
 * Regla del sistema anterior (VERIFICADA en V_ArqueoIE): el turno suma las facturas de CONTADO y resta los otros egresos.
 * El sistema nuevo además registra los cobros en efectivo y los pagos a proveedores hechos desde la caja del turno
 * (en el anterior los cobros no entraban al arqueo: U-016). El desglose muestra ambos cálculos.
 */
import { sumar } from './dinero.ts';

/** Denominaciones vigentes del guaraní (billetes y monedas). */
export const DENOMINACIONES = [100_000, 50_000, 20_000, 10_000, 5_000, 2_000, 1_000, 500, 100, 50] as const;

export type Conteo = Partial<Record<(typeof DENOMINACIONES)[number], number>>;

export function totalConteo(conteo: Conteo): number {
  let total = 0;
  for (const [valor, unidades] of Object.entries(conteo)) {
    const v = Number(valor);
    if (!DENOMINACIONES.includes(v as (typeof DENOMINACIONES)[number])) throw new RangeError(`Denominación inexistente: ${valor}`);
    if (!Number.isInteger(unidades) || (unidades as number) < 0) throw new RangeError(`Cantidad inválida para ${valor}`);
    total += v * (unidades as number);
  }
  return total;
}

export interface MovimientosTurno {
  apertura: number;
  ventasContado: number;
  cobrosEfectivo: number;
  egresos: number;
  pagosProveedorEfectivo: number;
}

export interface ResumenTurno extends MovimientosTurno {
  esperadoSistemaAnterior: number; // ventas contado − egresos (sin apertura), como V_ArqueoIE
  esperadoEnCaja: number;          // apertura + ventas contado + cobros − egresos − pagos
}

export function resumirTurno(m: MovimientosTurno): ResumenTurno {
  return {
    ...m,
    esperadoSistemaAnterior: m.ventasContado - m.egresos,
    esperadoEnCaja: sumar([m.apertura, m.ventasContado, m.cobrosEfectivo]) - m.egresos - m.pagosProveedorEfectivo,
  };
}

/** Diferencia de cierre: positiva = sobrante, negativa = faltante. */
export function diferenciaCierre(esperadoEnCaja: number, declarado: number): number {
  return declarado - esperadoEnCaja;
}
