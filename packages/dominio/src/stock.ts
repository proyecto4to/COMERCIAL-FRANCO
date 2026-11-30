/**
 * Libro de stock: cada operación genera movimientos firmados; el saldo es la suma.
 * El sistema anterior permitía stock negativo (66 productos negativos en el respaldo): se mantiene como aviso.
 */
export type TipoMovimiento = 'venta' | 'anulacion_venta' | 'compra' | 'anulacion_compra' | 'ajuste_positivo' | 'ajuste_negativo' | 'nota_credito' | 'devolucion';

const SIGNO: Record<TipoMovimiento, 1 | -1> = {
  venta: -1, anulacion_venta: 1, compra: 1, anulacion_compra: -1, ajuste_positivo: 1, ajuste_negativo: -1, nota_credito: 1, devolucion: 1,
};

export interface Movimiento { productoId: number; tipo: TipoMovimiento; cantidad: number }

/** Movimientos (con signo) para un documento; agrupa líneas repetidas del mismo producto. */
export function movimientosDe(tipo: TipoMovimiento, lineas: { productoId: number; cantidad: number }[]): Movimiento[] {
  const porProducto = new Map<number, number>();
  for (const l of lineas) {
    if (!(l.cantidad > 0)) throw new RangeError('Las cantidades de stock deben ser positivas; el signo lo da la operación');
    porProducto.set(l.productoId, (porProducto.get(l.productoId) ?? 0) + l.cantidad);
  }
  // Orden por producto: todas las transacciones bloquean las filas de productos en el mismo orden y no se
  // producen bloqueos mutuos entre documentos que tocan los mismos productos (revisión, hallazgo 9).
  return [...porProducto].sort((a, b) => a[0] - b[0]).map(([productoId, cantidad]) => ({ productoId, tipo, cantidad: SIGNO[tipo] * Math.round(cantidad * 1000) / 1000 }));
}

export function signo(tipo: TipoMovimiento): 1 | -1 {
  return SIGNO[tipo];
}

/** Productos que quedarían con stock negativo tras aplicar los movimientos (aviso, no bloqueo). */
export function avisosStockNegativo(saldos: Map<number, number>, movimientos: Movimiento[]): number[] {
  const nuevos = new Map(saldos);
  for (const m of movimientos) nuevos.set(m.productoId, (nuevos.get(m.productoId) ?? 0) + m.cantidad);
  return movimientos.filter((m) => m.cantidad < 0 && (nuevos.get(m.productoId) ?? 0) < 0).map((m) => m.productoId);
}
