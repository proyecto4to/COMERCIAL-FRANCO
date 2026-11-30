/**
 * Cliente HTTP de la API. Toda llamada sale del mapa RUTAS del contrato (método + ruta), siempre en el mismo origen,
 * con la cookie de sesión y la cabecera X-Requested-With exigida por la protección anti-CSRF del servidor.
 */
import { RUTAS } from '@franco/contratos';

export type ClaveRuta = keyof typeof RUTAS;
type Metodo = 'GET' | 'POST' | 'PUT' | 'DELETE';
type Valor = string | number | boolean | null | undefined;

export class ErrorDeApi extends Error {
  readonly estado: number;
  readonly codigo: string;
  readonly detalles?: unknown;
  constructor(estado: number, codigo: string, mensaje: string, detalles?: unknown) {
    super(mensaje);
    this.name = 'ErrorDeApi';
    this.estado = estado;
    this.codigo = codigo;
    this.detalles = detalles;
  }
}

const MENSAJES: Record<number, string> = {
  400: 'Los datos enviados no son válidos.',
  401: 'La sesión no está iniciada o venció.',
  403: 'No tiene permiso para realizar esta acción.',
  404: 'No se encontró lo que buscaba.',
  409: 'La operación entra en conflicto con el estado actual de los datos.',
  413: 'Los datos enviados son demasiado grandes.',
  422: 'Los datos no cumplen las reglas del negocio.',
  429: 'Demasiados intentos. Espere un momento y vuelva a intentar.',
  500: 'Error interno del servidor. Si se repite, avise al administrador.',
  502: 'El servidor no responde.',
  503: 'El servicio no está disponible en este momento.',
};

export function rutaDe(clave: ClaveRuta, params?: Record<string, Valor>): { metodo: Metodo; url: string } {
  const [metodo, patron] = RUTAS[clave].split(' ') as [Metodo, string];
  const url = patron.replace(/:(\w+)/g, (_, nombre: string) => {
    const v = params?.[nombre];
    if (v === undefined || v === null || v === '') throw new Error(`Falta el parámetro «${nombre}» para ${clave}`);
    return encodeURIComponent(String(v));
  });
  return { metodo, url };
}

function consulta(query?: Record<string, Valor>): string {
  if (!query) return '';
  const p = new URLSearchParams();
  for (const [k, v] of Object.entries(query)) if (v !== undefined && v !== null && v !== '') p.set(k, String(v));
  const s = p.toString();
  return s ? `?${s}` : '';
}

export interface OpcionesLlamada {
  params?: Record<string, Valor>;
  query?: Record<string, Valor>;
  cuerpo?: unknown;
  senal?: AbortSignal;
}

export async function llamar<T>(clave: ClaveRuta, opciones: OpcionesLlamada = {}): Promise<T> {
  const { metodo, url } = rutaDe(clave, opciones.params);
  const cabeceras: Record<string, string> = { Accept: 'application/json', 'X-Requested-With': 'fetch' };
  if (opciones.cuerpo !== undefined) cabeceras['Content-Type'] = 'application/json';
  let respuesta: Response;
  try {
    respuesta = await fetch(url + consulta(opciones.query), {
      method: metodo,
      headers: cabeceras,
      credentials: 'same-origin',
      body: opciones.cuerpo !== undefined ? JSON.stringify(opciones.cuerpo) : undefined,
      signal: opciones.senal,
    });
  } catch (e) {
    if ((e as Error).name === 'AbortError') throw e;
    throw new ErrorDeApi(0, 'sin_conexion', 'No se pudo conectar con el servidor. Verifique la red o que el servicio esté encendido.');
  }
  if (respuesta.status === 204) return undefined as T;
  const esJson = respuesta.headers.get('content-type')?.includes('application/json');
  const cuerpo: unknown = esJson ? await respuesta.json().catch(() => null) : await respuesta.text().catch(() => null);
  if (!respuesta.ok) {
    const err = (cuerpo && typeof cuerpo === 'object' && 'error' in cuerpo ? (cuerpo as { error: { codigo?: string; mensaje?: string; detalles?: unknown } }).error : null);
    throw new ErrorDeApi(respuesta.status, err?.codigo ?? `http_${respuesta.status}`, err?.mensaje ?? MENSAJES[respuesta.status] ?? `Error ${respuesta.status}`, err?.detalles);
  }
  return cuerpo as T;
}

export function mensajeDeError(e: unknown): string {
  if (e instanceof Error) return e.message;
  return 'Ocurrió un error inesperado.';
}

export const esError = (e: unknown, estado: number) => e instanceof ErrorDeApi && e.estado === estado;

/** Normaliza respuestas que pueden venir como arreglo o como página { filas, total }. */
export function comoFilas<T = Record<string, unknown>>(r: unknown): T[] {
  if (Array.isArray(r)) return r as T[];
  if (r && typeof r === 'object') {
    for (const k of ['filas', 'items', 'datos', 'resultados']) {
      const v = (r as Record<string, unknown>)[k];
      if (Array.isArray(v)) return v as T[];
    }
  }
  return [];
}

export function totalDe(r: unknown): number {
  if (Array.isArray(r)) return r.length;
  if (r && typeof r === 'object' && typeof (r as { total?: unknown }).total === 'number') return (r as { total: number }).total;
  return comoFilas(r).length;
}
