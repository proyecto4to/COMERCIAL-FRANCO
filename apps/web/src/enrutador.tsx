/** Enrutador mínimo sobre la History API (sin dependencias). */
import { useCallback, useSyncExternalStore, type AnchorHTMLAttributes, type MouseEvent, type ReactNode } from 'react';

const suscriptores = new Set<() => void>();
const avisar = () => suscriptores.forEach((f) => f());
if (typeof window !== 'undefined') window.addEventListener('popstate', avisar);

function suscribir(f: () => void) {
  suscriptores.add(f);
  return () => suscriptores.delete(f);
}

export function navegar(a: string, opciones: { reemplazar?: boolean } = {}) {
  const actual = location.pathname + location.search;
  if (a === actual) return;
  if (opciones.reemplazar) history.replaceState(null, '', a);
  else history.pushState(null, '', a);
  avisar();
}

/** Ruta actual (pathname + search), reactiva. */
export function useUbicacion(): { ruta: string; busqueda: URLSearchParams; completa: string } {
  const completa = useSyncExternalStore(suscribir, () => location.pathname + location.search, () => '/');
  const i = completa.indexOf('?');
  return { ruta: i < 0 ? completa : completa.slice(0, i), busqueda: new URLSearchParams(i < 0 ? '' : completa.slice(i)), completa };
}

/** Parámetros de búsqueda como estado: leer y escribir (reemplaza la entrada del historial). */
export function useParametrosBusqueda(): [URLSearchParams, (cambios: Record<string, string | number | null | undefined>) => void] {
  const { ruta, busqueda } = useUbicacion();
  const fijar = useCallback(
    (cambios: Record<string, string | number | null | undefined>) => {
      const p = new URLSearchParams(location.search);
      for (const [k, v] of Object.entries(cambios)) {
        if (v === null || v === undefined || v === '') p.delete(k);
        else p.set(k, String(v));
      }
      const s = p.toString();
      navegar(`${ruta}${s ? `?${s}` : ''}`, { reemplazar: true });
    },
    [ruta],
  );
  return [busqueda, fijar];
}

/** Compara un patrón («/ventas/:id») con la ruta; devuelve los parámetros o null. */
export function coincidir(patron: string, ruta: string): Record<string, string> | null {
  const a = patron.split('/').filter(Boolean);
  const b = ruta.split('/').filter(Boolean);
  if (a.length !== b.length) return null;
  const params: Record<string, string> = {};
  for (let i = 0; i < a.length; i++) {
    if (a[i].startsWith(':')) params[a[i].slice(1)] = decodeURIComponent(b[i]);
    else if (a[i] !== b[i]) return null;
  }
  return params;
}

type PropsEnlace = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> & { a: string; children: ReactNode };

/** Enlace accesible: es un <a href> real (abre en otra pestaña con Ctrl/clic medio) y navega sin recargar. */
export function Enlace({ a, onClick, children, ...resto }: PropsEnlace) {
  const alHacerClic = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || resto.target === '_blank') return;
    e.preventDefault();
    navegar(a);
  };
  return (
    <a href={a} onClick={alHacerClic} {...resto}>
      {children}
    </a>
  );
}
