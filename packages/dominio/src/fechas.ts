/** Fechas de negocio: días calendario en la zona del comercio (America/Asuncion), como texto AAAA-MM-DD. */

export const ZONA_NEGOCIO = 'America/Asuncion';

const PARTES = new Intl.DateTimeFormat('en-CA', { timeZone: ZONA_NEGOCIO, year: 'numeric', month: '2-digit', day: '2-digit' });

/** Fecha local (AAAA-MM-DD) del instante dado en la zona del negocio. */
export function fechaLocal(instante: Date = new Date()): string {
  return PARTES.format(instante);
}

function aUtc(fecha: string): number {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(fecha);
  if (!m) throw new RangeError(`Fecha inválida: ${fecha}`);
  const t = Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
  if (new Date(t).toISOString().slice(0, 10) !== fecha) throw new RangeError(`Fecha inexistente: ${fecha}`);
  return t;
}

/** Días calendario de «desde» a «hasta» (negativo si «hasta» es anterior). */
export function diasEntre(desde: string, hasta: string): number {
  return Math.round((aUtc(hasta) - aUtc(desde)) / 86_400_000);
}

export function sumarDias(fecha: string, dias: number): string {
  return new Date(aUtc(fecha) + dias * 86_400_000).toISOString().slice(0, 10);
}

/** Suma meses conservando el día; si el mes destino es más corto, usa su último día (31/01 + 1 mes = 28 o 29/02). */
export function sumarMeses(fecha: string, meses: number): string {
  const t = new Date(aUtc(fecha));
  const dia = t.getUTCDate();
  const destino = new Date(Date.UTC(t.getUTCFullYear(), t.getUTCMonth() + meses, 1));
  const ultimo = new Date(Date.UTC(destino.getUTCFullYear(), destino.getUTCMonth() + 1, 0)).getUTCDate();
  destino.setUTCDate(Math.min(dia, ultimo));
  return destino.toISOString().slice(0, 10);
}
