/** Pestañas con el patrón ARIA tablist: foco itinerante, flechas, Inicio y Fin. */
import { useRef, type KeyboardEvent, type ReactNode } from 'react';

export interface Pestana { id: string; etiqueta: ReactNode; icono?: ReactNode }

export function Pestanas({ pestanas, activa, alCambiar, etiqueta, idBase }: { pestanas: Pestana[]; activa: string; alCambiar: (id: string) => void; etiqueta: string; idBase: string }) {
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const mover = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    let j: number | null = null;
    if (e.key === 'ArrowRight') j = (i + 1) % pestanas.length;
    else if (e.key === 'ArrowLeft') j = (i - 1 + pestanas.length) % pestanas.length;
    else if (e.key === 'Home') j = 0;
    else if (e.key === 'End') j = pestanas.length - 1;
    if (j === null) return;
    e.preventDefault();
    refs.current[j]?.focus();
    alCambiar(pestanas[j].id);
  };
  return (
    <div className="pestanas no-imprimir" role="tablist" aria-label={etiqueta}>
      {pestanas.map((p, i) => (
        <button
          key={p.id}
          ref={(el) => {
            refs.current[i] = el;
          }}
          type="button"
          role="tab"
          id={`${idBase}-pestana-${p.id}`}
          className="pestana"
          aria-selected={p.id === activa}
          aria-controls={`${idBase}-panel-${p.id}`}
          tabIndex={p.id === activa ? 0 : -1}
          onClick={() => alCambiar(p.id)}
          onKeyDown={(e) => mover(e, i)}
        >
          {p.icono}
          {p.etiqueta}
        </button>
      ))}
    </div>
  );
}

export function PanelPestana({ id, idBase, activa, children }: { id: string; idBase: string; activa: string; children: ReactNode }) {
  if (id !== activa) return null;
  return (
    <div role="tabpanel" id={`${idBase}-panel-${id}`} aria-labelledby={`${idBase}-pestana-${id}`} tabIndex={0} className="panel-pestana">
      {children}
    </div>
  );
}
