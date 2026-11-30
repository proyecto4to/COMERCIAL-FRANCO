/** Búsquedas para los combos de clientes, productos y proveedores. */
import type { ClienteResumen, Pagina, ProductoResumen } from '@franco/contratos';
import { comoFilas, llamar } from '../api/cliente.ts';

export interface ProveedorResumen { id: number; nombre: string; ruc?: string | null; telefono?: string | null }

export async function buscarProductos(q: string, senal?: AbortSignal, soloActivos = true): Promise<ProductoResumen[]> {
  const r = await llamar<Pagina<ProductoResumen>>('productos', { query: { q, porPagina: 15, activos: soloActivos ? 'true' : undefined }, senal });
  return comoFilas<ProductoResumen>(r);
}

/** Lectura del lector de códigos: primero coincidencia exacta del código; si hay un único resultado, ese. */
export async function productoPorCodigo(codigo: string, previos: ProductoResumen[] = []): Promise<ProductoResumen | null> {
  const exacto = (lista: ProductoResumen[]) => lista.find((p) => (p.codigoBarras ?? '').trim().toLowerCase() === codigo.toLowerCase());
  const enPrevios = exacto(previos);
  if (enPrevios) return enPrevios;
  const lista = await buscarProductos(codigo);
  return exacto(lista) ?? (lista.length === 1 ? lista[0] : null);
}

export async function buscarClientes(q: string, senal?: AbortSignal): Promise<ClienteResumen[]> {
  const r = await llamar<Pagina<ClienteResumen>>('clientes', { query: { q, porPagina: 15 }, senal });
  return comoFilas<ClienteResumen>(r);
}

export async function buscarProveedores(q: string, senal?: AbortSignal): Promise<ProveedorResumen[]> {
  const r = await llamar<unknown>('proveedores', { query: { q, porPagina: 15 }, senal });
  return comoFilas<ProveedorResumen>(r);
}
