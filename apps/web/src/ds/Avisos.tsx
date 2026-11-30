/**
 * Notificaciones flotantes (toasts). Región aria-live: las informativas se anuncian con cortesía y los errores como
 * alerta. Se cierran solas a los 6 s salvo que el puntero o el foco estén encima (se puede leer con calma).
 */
import { CircleAlert, CircleCheck, Info, TriangleAlert, X } from 'lucide-react';
import { createContext, use, useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';

type TonoAviso = 'info' | 'exito' | 'alerta' | 'peligro';
interface Notificacion { id: number; tono: TonoAviso; titulo: string; texto?: string }

const Contexto = createContext<{ avisar: (n: Omit<Notificacion, 'id' | 'tono'> & { tono?: TonoAviso }) => void } | null>(null);
const ICONOS = { info: Info, exito: CircleCheck, alerta: TriangleAlert, peligro: CircleAlert } as const;

function Toast({ n, alCerrar }: { n: Notificacion; alCerrar: () => void }) {
  const temporizador = useRef<number | undefined>(undefined);
  const iniciar = useCallback(() => {
    window.clearTimeout(temporizador.current);
    temporizador.current = window.setTimeout(alCerrar, n.tono === 'peligro' ? 10_000 : 6_000);
  }, [alCerrar, n.tono]);
  useEffect(() => {
    iniciar();
    return () => window.clearTimeout(temporizador.current);
  }, [iniciar]);
  const Icono = ICONOS[n.tono];
  return (
    <div
      className="toast"
      data-tono={n.tono}
      onMouseEnter={() => window.clearTimeout(temporizador.current)}
      onMouseLeave={iniciar}
      onFocus={() => window.clearTimeout(temporizador.current)}
      onBlur={iniciar}
    >
      <Icono size={18} aria-hidden="true" />
      <div className="toast-texto">
        <strong>{n.titulo}</strong>
        {n.texto && <span>{n.texto}</span>}
      </div>
      <button type="button" className="boton" data-variante="fantasma" data-tamano="compacto" data-solo-icono="true" aria-label="Cerrar notificación" onClick={alCerrar}>
        <X size={16} aria-hidden="true" />
      </button>
    </div>
  );
}

export function ProveedorAvisos({ children }: { children: ReactNode }) {
  const [lista, setLista] = useState<Notificacion[]>([]);
  const siguiente = useRef(1);
  const avisar = useCallback((n: Omit<Notificacion, 'id' | 'tono'> & { tono?: TonoAviso }) => {
    const id = siguiente.current++;
    setLista((l) => [...l.slice(-3), { id, tono: n.tono ?? 'info', titulo: n.titulo, texto: n.texto }]);
  }, []);
  const valor = useMemo(() => ({ avisar }), [avisar]);
  return (
    <Contexto value={valor}>
      {children}
      {/* Dos regiones vivas presentes desde el inicio: cortés para avisos y asertiva para errores. */}
      <div className="avisos-flotantes" role="region" aria-label="Notificaciones">
        <div aria-live="polite" aria-relevant="additions">
          {lista.filter((n) => n.tono !== 'peligro').map((n) => (
            <Toast key={n.id} n={n} alCerrar={() => setLista((l) => l.filter((x) => x.id !== n.id))} />
          ))}
        </div>
        <div aria-live="assertive" aria-relevant="additions">
          {lista.filter((n) => n.tono === 'peligro').map((n) => (
            <Toast key={n.id} n={n} alCerrar={() => setLista((l) => l.filter((x) => x.id !== n.id))} />
          ))}
        </div>
      </div>
    </Contexto>
  );
}

export function useAvisos() {
  const v = use(Contexto);
  if (!v) throw new Error('useAvisos fuera de ProveedorAvisos');
  return v;
}
