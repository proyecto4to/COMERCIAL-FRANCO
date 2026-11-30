/** Validación de formularios con los esquemas Zod del contrato y traducción de errores del servidor a campos. */
import type { z } from 'zod';

export type Errores = Record<string, string>;

export type Resultado<T> = { ok: true; datos: T } | { ok: false; errores: Errores };

/** Valida con el esquema del contrato y devuelve errores por campo (ruta «a.b.0.c»), el primero de cada uno. */
export function validar<S extends z.ZodType>(esquema: S, datos: unknown): Resultado<z.output<S>> {
  const r = esquema.safeParse(datos);
  if (r.success) return { ok: true, datos: r.data };
  const errores: Errores = {};
  for (const issue of r.error.issues) {
    const clave = issue.path.map(String).join('.') || '_';
    if (!errores[clave]) errores[clave] = issue.message;
  }
  return { ok: false, errores };
}

/** Convierte cadenas vacías en undefined (campos opcionales del contrato) y recorta espacios. */
export function limpiar<T extends Record<string, unknown>>(obj: T): T {
  const salida: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(obj)) {
    if (typeof v === 'string') {
      const t = v.trim();
      salida[k] = t === '' ? undefined : t;
    } else salida[k] = v;
  }
  return salida as T;
}

/** «12» → 12, «» → undefined (para selects de id y números opcionales). */
export function numeroOpcional(v: string | number | null | undefined): number | undefined {
  if (v === null || v === undefined || v === '') return undefined;
  const n = typeof v === 'number' ? v : Number(String(v).replace(/\./g, '').replace(',', '.'));
  return Number.isFinite(n) ? n : undefined;
}

/** Cantidades escritas con coma o punto decimal («1,5» o «1.5»). */
export function leerCantidad(texto: string): number {
  const t = texto.trim().replace(/\s/g, '');
  if (!t) return Number.NaN;
  // Si hay coma, la coma es el separador decimal y los puntos son de miles.
  const normal = t.includes(',') ? t.replace(/\./g, '').replace(',', '.') : t;
  return Number(normal);
}

/**
 * Errores de campo que envía el servidor en `detalles`. Forma de la API: [{ campo, mensaje }] (campo «items.0.cantidad»).
 * También acepta issues de Zod ({ path, message }), fieldErrors o un mapa campo → mensaje.
 */
export function erroresDeServidor(detalles: unknown): Errores {
  const errores: Errores = {};
  if (!detalles || typeof detalles !== 'object') return errores;
  const lista = Array.isArray(detalles) ? detalles : Array.isArray((detalles as { issues?: unknown }).issues) ? (detalles as { issues: unknown[] }).issues : null;
  if (lista) {
    for (const it of lista) {
      if (!it || typeof it !== 'object') continue;
      const o = it as { campo?: unknown; mensaje?: unknown; path?: unknown; message?: unknown };
      const mensaje = o.mensaje ?? o.message;
      if (mensaje === undefined) continue;
      const ruta = typeof o.campo === 'string' ? o.campo || '_' : Array.isArray(o.path) ? o.path.map(String).join('.') || '_' : '_';
      if (!errores[ruta]) errores[ruta] = String(mensaje);
    }
    return errores;
  }
  const mapa = (detalles as { fieldErrors?: unknown }).fieldErrors ?? (detalles as { campos?: unknown }).campos ?? detalles;
  if (mapa && typeof mapa === 'object') {
    for (const [k, v] of Object.entries(mapa as Record<string, unknown>)) {
      if (typeof v === 'string') errores[k] = v;
      else if (Array.isArray(v) && v.length && typeof v[0] === 'string') errores[k] = v[0];
    }
  }
  return errores;
}

/** Clave temporal aleatoria legible (sin caracteres ambiguos) para altas y restablecimientos. */
export function generarClaveTemporal(largo = 14): string {
  const alfabeto = 'abcdefghjkmnpqrstuvwxyzABCDEFGHJKMNPQRSTUVWXYZ23456789';
  const valores = new Uint32Array(largo);
  crypto.getRandomValues(valores);
  return Array.from(valores, (v) => alfabeto[v % alfabeto.length]).join('');
}
