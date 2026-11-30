/**
 * Diálogo modal sobre el elemento nativo <dialog>: showModal() vuelve inerte el resto de la página (el foco queda
 * dentro), Esc lo cierra y al cerrarse el foco vuelve al control que lo abrió.
 */
import { X } from 'lucide-react';
import { useEffect, useId, useRef, type ReactNode } from 'react';
import { Boton } from './basicos.tsx';

interface PropsDialogo {
  abierto: boolean;
  alCerrar: () => void;
  titulo: string;
  descripcion?: ReactNode;
  children: ReactNode;
  pie?: ReactNode;
  ancho?: 'normal' | 'amplio';
}

export function Dialogo({ abierto, alCerrar, titulo, descripcion, children, pie, ancho = 'normal' }: PropsDialogo) {
  const ref = useRef<HTMLDialogElement>(null);
  const previo = useRef<Element | null>(null);
  const idTitulo = useId();
  const idDescripcion = useId();

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (abierto && !d.open) {
      previo.current = document.activeElement;
      d.showModal();
    } else if (!abierto && d.open) {
      d.close();
    }
  }, [abierto]);

  useEffect(() => {
    const d = ref.current;
    return () => {
      if (d?.open) d.close();
    };
  }, []);

  return (
    <dialog
      ref={ref}
      className="dialogo"
      data-ancho={ancho}
      aria-labelledby={idTitulo}
      aria-describedby={descripcion ? idDescripcion : undefined}
      onCancel={(e) => {
        e.preventDefault();
        alCerrar();
      }}
      onClose={() => {
        const p = previo.current as HTMLElement | null;
        if (p && document.contains(p) && typeof p.focus === 'function') p.focus();
        if (abierto) alCerrar();
      }}
    >
      {abierto && (
        <>
          <div className="dialogo-cabecera">
            <h2 id={idTitulo}>{titulo}</h2>
            <Boton variante="fantasma" soloIcono tamano="compacto" aria-label="Cerrar" icono={<X size={18} aria-hidden="true" />} onClick={alCerrar} />
          </div>
          <div className="dialogo-cuerpo">
            {descripcion && (
              <p id={idDescripcion} className="texto-secundario">
                {descripcion}
              </p>
            )}
            {children}
          </div>
          {pie && <div className="dialogo-pie">{pie}</div>}
        </>
      )}
    </dialog>
  );
}
