/** Formas de las filas de compras y pagos (la API no las tipa en el contrato; se leen con tolerancia). */
export interface CompraFila {
  id: number;
  numero?: number;
  fecha?: string;
  proveedorId?: number;
  proveedor?: string;
  condicion?: 'contado' | 'credito' | string;
  estado?: 'pagada' | 'pendiente' | 'anulada' | string;
  total?: number;
  saldo?: number;
  [k: string]: unknown;
}

export const rutaPagar = (c: CompraFila) => `/pagos-proveedor?proveedor=${c.proveedorId ?? ''}&compra=${c.id}`;
