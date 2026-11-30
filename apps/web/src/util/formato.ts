/** Formatos es-PY para la interfaz. Los importes usan formatearGs del dominio (fuente única). */
import { fechaLocal, formatearGs, ZONA_NEGOCIO } from '@franco/dominio';

export { formatearGs };

const CANTIDAD = new Intl.NumberFormat('es-PY', { maximumFractionDigits: 3 });
const ENTERO = new Intl.NumberFormat('es-PY', { maximumFractionDigits: 0 });
const PORCENTAJE = new Intl.NumberFormat('es-PY', { maximumFractionDigits: 2 });
const FECHA_HORA = new Intl.DateTimeFormat('es-PY', { timeZone: ZONA_NEGOCIO, day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' });
const FECHA_INSTANTE = new Intl.DateTimeFormat('es-PY', { timeZone: ZONA_NEGOCIO, day: '2-digit', month: '2-digit', year: 'numeric' });

export const formatearCantidad = (n: number | null | undefined) => (n === null || n === undefined || Number.isNaN(n) ? '—' : CANTIDAD.format(n));
export const formatearEntero = (n: number | null | undefined) => (n === null || n === undefined || Number.isNaN(n) ? '—' : ENTERO.format(n));
export const formatearPorcentaje = (n: number) => `${PORCENTAJE.format(n)} %`;
export const gs = (n: number | null | undefined) => (n === null || n === undefined || Number.isNaN(Number(n)) ? '—' : formatearGs(Number(n)));

const SOLO_FECHA = /^(\d{4})-(\d{2})-(\d{2})$/;
const CON_HORA = /^\d{4}-\d{2}-\d{2}[T ]\d{2}:\d{2}/;

/** «AAAA-MM-DD» → «DD/MM/AAAA»; un instante ISO se muestra en la hora de Asunción. */
export function formatearFecha(valor: string | null | undefined): string {
  if (!valor) return '—';
  const m = SOLO_FECHA.exec(valor);
  if (m) return `${m[3]}/${m[2]}/${m[1]}`;
  const d = new Date(valor);
  return Number.isNaN(d.getTime()) ? valor : FECHA_INSTANTE.format(d);
}

export function formatearFechaHora(valor: string | null | undefined): string {
  if (!valor) return '—';
  if (SOLO_FECHA.test(valor)) return formatearFecha(valor);
  const d = new Date(valor);
  return Number.isNaN(d.getTime()) ? valor : FECHA_HORA.format(d);
}

export const esFechaTexto = (v: unknown): v is string => typeof v === 'string' && (SOLO_FECHA.test(v) || CON_HORA.test(v));

/** Hoy en la zona del negocio y primer día del mes, como AAAA-MM-DD. */
export const hoy = () => fechaLocal();
export const inicioDeMes = () => `${fechaLocal().slice(0, 8)}01`;
export function haceDias(dias: number): string {
  return fechaLocal(new Date(Date.now() - dias * 86_400_000));
}

// ------------------------------------------------------------------ claves genéricas → títulos legibles
const TITULOS: Record<string, string> = {
  id: 'N.º', ruc: 'RUC', iva: 'IVA', iva5: 'IVA 5 %', iva10: 'IVA 10 %', ivaTotal: 'IVA total', gravado5: 'Gravado 5 %', gravado10: 'Gravado 10 %',
  base5: 'Base 5 %', base10: 'Base 10 %', exento: 'Exento', montoExento: 'Exento', montoGravado5: 'Gravado 5 %', montoGravado10: 'Gravado 10 %',
  numeroFormateado: 'Número', numeroRecibo: 'Recibo', nroComprobante: 'Comprobante', numeroComprobante: 'Comprobante', ocurridoEn: 'Fecha y hora',
  entidadId: 'Registro', usuarioId: 'Usuario (id)', clienteId: 'Cliente (id)', ventaId: 'Venta (id)', productoId: 'Producto (id)', ip: 'IP',
  debeCambiarClave: 'Debe cambiar la clave', serieHistorica: 'Serie', stockMinimo: 'Stock mínimo', precioVentaMinimo: 'Precio mínimo',
  diasAtraso: 'Días de atraso', esperadoEnCaja: 'Esperado en caja', esperadoSistemaAnterior: 'Esperado (criterio anterior)', filasOrigen: 'Filas origen',
  filasDestino: 'Filas destino', filasReconciliadas: 'Reconciliadas', entidadOrigen: 'Origen', entidadDestino: 'Destino', cantidadVentas: 'Ventas',
  hasta30: 'Hasta 30 días', de31a60: '31 a 60 días', de61a90: '61 a 90 días', mas90: 'Más de 90 días', saldosAFavor: 'Saldos a favor',
  totalValorizado: 'Total valorizado', negativos: 'Con stock negativo', masAntigua: 'Más antigua', cuotasVencidas: 'Cuotas vencidas',
  ventasPendientes: 'Ventas pendientes', etiqueta: 'Detalle', egresosPorTipo: 'Egresos por tipo',
};

export function tituloDeClave(clave: string): string {
  if (TITULOS[clave]) return TITULOS[clave];
  const palabras = clave
    .replace(/_/g, ' ')
    .replace(/([a-záéíóúñ0-9])([A-ZÁÉÍÓÚÑ])/g, '$1 $2')
    .trim()
    .toLowerCase();
  return palabras.charAt(0).toUpperCase() + palabras.slice(1);
}

const MONETARIA = /(total|monto|importe|saldo|precio|costo|apertura|declarado|diferencia|efectivo|cobrad|pagad|gravad|exent|^iva|iva$|interes|moratorio|punitorio|deuda|venta(s)?(hoy|mes)?$|compras?$|cobros?$|egresos?$|valor|limite|credito|debito|acreditar|debitar|^hasta\d|^de\d+a\d+|^mas\d)/i;
const NO_MONETARIA = /(^id$|Id$|numero|cantidad|dias|porcentaje|tasa|filas|cuotas?$|stock|unidades|anio|mes$|dia$)/i;

/** Heurística para tablas genéricas: ¿la columna es un importe en guaraníes? */
export function esClaveMonetaria(clave: string): boolean {
  return MONETARIA.test(clave) && !NO_MONETARIA.test(clave);
}

/** Valor de una celda genérica, formateado según la clave y el tipo. */
export function formatearValor(clave: string, valor: unknown): string {
  if (valor === null || valor === undefined || valor === '') return '—';
  if (typeof valor === 'boolean') return valor ? 'Sí' : 'No';
  if (typeof valor === 'number') {
    if (esClaveMonetaria(clave)) return formatearGs(valor);
    if (/porcentaje|tasa/i.test(clave)) return formatearPorcentaje(valor);
    if (/(^id$|Id$|numero|anio)/i.test(clave)) return String(valor);
    return formatearCantidad(valor);
  }
  if (typeof valor === 'string') {
    if (esFechaTexto(valor)) return CON_HORA.test(valor) ? formatearFechaHora(valor) : formatearFecha(valor);
    if (/^-?\d+(\.\d+)?$/.test(valor) && esClaveMonetaria(clave)) return formatearGs(Number(valor));
    return valor;
  }
  if (Array.isArray(valor)) return valor.map((v) => (typeof v === 'object' ? JSON.stringify(v) : String(v))).join(', ');
  return JSON.stringify(valor);
}

export function esNumerico(clave: string, valor: unknown): boolean {
  return typeof valor === 'number' || (typeof valor === 'string' && /^-?\d+(\.\d+)?$/.test(valor) && esClaveMonetaria(clave));
}
