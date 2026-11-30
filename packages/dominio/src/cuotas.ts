/**
 * Ventas a crédito: plan de cuotas e intereses por atraso.
 * Intereses (regla VERIFICADA en V_FacturaClienteCuotaIntereses del sistema anterior), sobre el MONTO de la cuota:
 *   moratorio = 3 % fijo si la cuota está vencida · punitorio = 0,2 % por día de atraso.
 * El plan de cuotas del sistema anterior no se conoce (código nativo, U-011): aquí la regla es explícita.
 */
import { redondear } from './dinero.ts';
import { diasEntre, sumarDias, sumarMeses } from './fechas.ts';

export const TASA_MORATORIA = 0.03;
export const TASA_PUNITORIA_DIARIA = 0.002;

export interface CuotaPlan { numero: number; vencimiento: string; monto: number }

export interface OpcionesPlan {
  total: number;              // importe a financiar (entero, guaraníes)
  cantidad: number;           // número de cuotas (1–60)
  primerVencimiento: string;  // AAAA-MM-DD
  intervalo?: 'mensual' | { dias: number };
}

/** Reparte el total en cuotas iguales; la diferencia por redondeo va a la última. */
export function generarPlan({ total, cantidad, primerVencimiento, intervalo = 'mensual' }: OpcionesPlan): CuotaPlan[] {
  if (!Number.isInteger(total) || total <= 0) throw new RangeError('El total a financiar debe ser un entero positivo');
  if (!Number.isInteger(cantidad) || cantidad < 1 || cantidad > 60) throw new RangeError('La cantidad de cuotas debe estar entre 1 y 60');
  const base = Math.floor(total / cantidad);
  return Array.from({ length: cantidad }, (_, i) => ({
    numero: i + 1,
    vencimiento: intervalo === 'mensual' ? sumarMeses(primerVencimiento, i) : sumarDias(primerVencimiento, i * intervalo.dias),
    monto: i === cantidad - 1 ? total - base * (cantidad - 1) : base,
  }));
}

export interface Intereses { diasAtraso: number; moratorio: number; punitorio: number; total: number }

/** Intereses de una cuota pendiente a la fecha «hoy» (AAAA-MM-DD). Una cuota pagada no genera intereses. */
export function interesesCuota(cuota: { monto: number; vencimiento: string; pagada?: boolean }, hoy: string): Intereses {
  const diasAtraso = cuota.pagada ? 0 : Math.max(0, diasEntre(cuota.vencimiento, hoy));
  const moratorio = diasAtraso > 0 ? redondear(cuota.monto * TASA_MORATORIA) : 0;
  const punitorio = redondear(cuota.monto * TASA_PUNITORIA_DIARIA * diasAtraso);
  return { diasAtraso, moratorio, punitorio, total: moratorio + punitorio };
}

/**
 * Aplica un pago a las cuotas pendientes, de la más antigua a la más nueva.
 * Devuelve cuánto se imputa a cada cuota y el sobrante (si el pago excede la deuda).
 */
export function imputarPago(cuotas: { id: number; saldo: number; vencimiento: string }[], importe: number): { imputaciones: { id: number; importe: number; saldoRestante: number }[]; sobrante: number } {
  if (!Number.isInteger(importe) || importe <= 0) throw new RangeError('El importe del pago debe ser un entero positivo');
  let resto = importe;
  const imputaciones: { id: number; importe: number; saldoRestante: number }[] = [];
  for (const c of [...cuotas].filter((x) => x.saldo > 0).sort((a, b) => a.vencimiento.localeCompare(b.vencimiento) || a.id - b.id)) {
    if (resto <= 0) break;
    const aplicado = Math.min(resto, c.saldo);
    imputaciones.push({ id: c.id, importe: aplicado, saldoRestante: c.saldo - aplicado });
    resto -= aplicado;
  }
  return { imputaciones, sobrante: resto };
}
