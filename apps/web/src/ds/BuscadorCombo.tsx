/**
 * Buscador con lista desplegable (patrón ARIA combobox 1.2 con lista).
 * Teclado: ↓/↑ recorren, Enter elige, Esc cierra (y si ya está cerrado, borra). Con lector de código de barras:
 * el lector escribe el código y envía Enter; si no hay opción marcada se llama a `alEnter` para buscar el código exacto.
 */
import { useQuery } from '@tanstack/react-query';
import { CircleX, Search } from 'lucide-react';
import { useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode, type Ref } from 'react';

export interface OpcionCombo { id: string | number; texto: string; detalle?: ReactNode }

interface Props<T> {
  etiqueta: string;
  ocultarEtiqueta?: boolean;
  claveCache: string;
  buscar: (q: string, senal: AbortSignal) => Promise<T[]>;
  aOpcion: (item: T) => OpcionCombo;
  alSeleccionar: (item: T) => void;
  alEnter?: (q: string, resultados: T[]) => Promise<T | null> | T | null;
  placeholder?: string;
  ayuda?: ReactNode;
  error?: string;
  obligatorio?: boolean;
  minimo?: number;
  limpiarAlSeleccionar?: boolean;
  valorInicial?: string;
  deshabilitado?: boolean;
  autoFocus?: boolean;
  refEntrada?: Ref<HTMLInputElement>;
}

export function BuscadorCombo<T>({
  etiqueta, ocultarEtiqueta, claveCache, buscar, aOpcion, alSeleccionar, alEnter, placeholder, ayuda, error, obligatorio,
  minimo = 1, limpiarAlSeleccionar, valorInicial = '', deshabilitado, autoFocus, refEntrada,
}: Props<T>) {
  const id = useId();
  const idLista = `${id}-lista`;
  const idAyuda = `${id}-ayuda`;
  const idError = `${id}-error`;
  const [texto, setTexto] = useState(valorInicial);
  const [q, setQ] = useState('');
  const [abierto, setAbierto] = useState(false);
  const [activa, setActiva] = useState(-1);
  const [buscandoCodigo, setBuscandoCodigo] = useState(false);
  const contenedor = useRef<HTMLDivElement>(null);

  useEffect(() => setTexto(valorInicial), [valorInicial]);

  useEffect(() => {
    const t = window.setTimeout(() => setQ(texto.trim()), 180);
    return () => window.clearTimeout(t);
  }, [texto]);

  const consulta = useQuery({
    queryKey: ['combo', claveCache, q],
    queryFn: ({ signal }) => buscar(q, signal),
    enabled: abierto && q.length >= minimo,
    staleTime: 30_000,
  });
  const resultados = consulta.data ?? [];
  const mostrarLista = abierto && q.length >= minimo;

  useEffect(() => setActiva(-1), [q]);

  const elegir = (item: T) => {
    alSeleccionar(item);
    setTexto(limpiarAlSeleccionar ? '' : aOpcion(item).texto);
    setAbierto(false);
    setActiva(-1);
  };

  const alPresionar = async (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (!abierto) setAbierto(true);
      else setActiva((a) => Math.min(a + 1, resultados.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiva((a) => Math.max(a - 1, 0));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (activa >= 0 && resultados[activa]) return elegir(resultados[activa]);
      const consultaActual = texto.trim();
      if (!consultaActual) return;
      if (alEnter) {
        setBuscandoCodigo(true);
        try {
          const r = await alEnter(consultaActual, resultados);
          if (r) return elegir(r);
          setAbierto(true);
        } finally {
          setBuscandoCodigo(false);
        }
      } else if (resultados.length === 1) {
        elegir(resultados[0]);
      }
    } else if (e.key === 'Escape') {
      if (abierto) {
        e.preventDefault();
        e.stopPropagation();
        setAbierto(false);
      } else if (texto) {
        e.preventDefault();
        e.stopPropagation();
        setTexto('');
      }
    } else if (e.key === 'Tab') {
      setAbierto(false);
    }
  };

  const descrito = [error ? idError : null, ayuda ? idAyuda : null].filter(Boolean).join(' ') || undefined;
  const idOpcion = (i: number) => `${id}-op-${i}`;
  const estado = !mostrarLista ? '' : consulta.isFetching || buscandoCodigo ? 'Buscando…' : consulta.isError ? 'No se pudo buscar.' : resultados.length ? `${resultados.length} resultados` : 'Sin coincidencias';

  return (
    <div className="campo" ref={contenedor}>
      <label htmlFor={id} className={ocultarEtiqueta ? 'sr' : undefined}>
        {etiqueta}
        {obligatorio && (
          <span className="campo-obligatorio" aria-hidden="true">
            *
          </span>
        )}
      </label>
      <div className="combo">
        <span className="entrada-con-prefijo">
          <span className="entrada-prefijo">
            <Search size={16} aria-hidden="true" />
          </span>
          <input
            ref={refEntrada}
            id={id}
            className="entrada"
            type="text"
            role="combobox"
            autoComplete="off"
            spellCheck={false}
            aria-autocomplete="list"
            aria-expanded={mostrarLista}
            aria-controls={idLista}
            aria-activedescendant={mostrarLista && activa >= 0 ? idOpcion(activa) : undefined}
            aria-describedby={descrito}
            aria-invalid={error ? true : undefined}
            aria-required={obligatorio || undefined}
            placeholder={placeholder}
            value={texto}
            disabled={deshabilitado}
            autoFocus={autoFocus}
            onChange={(e) => {
              setTexto(e.target.value);
              setAbierto(true);
            }}
            onFocus={() => texto.trim().length >= minimo && setAbierto(true)}
            onBlur={() => window.setTimeout(() => {
              if (!contenedor.current?.contains(document.activeElement)) setAbierto(false);
            }, 120)}
            onKeyDown={alPresionar}
          />
        </span>
        <ul id={idLista} role="listbox" aria-label={etiqueta} className="combo-lista" hidden={!mostrarLista}>
          {mostrarLista && !resultados.length && (
            <li role="presentation" className="combo-estado">
              {estado}
            </li>
          )}
          {mostrarLista &&
            resultados.map((r, i) => {
              const o = aOpcion(r);
              return (
                <li
                  key={o.id}
                  id={idOpcion(i)}
                  role="option"
                  aria-selected={i === activa}
                  className="combo-opcion"
                  onMouseDown={(e) => e.preventDefault()}
                  onMouseEnter={() => setActiva(i)}
                  onClick={() => elegir(r)}
                >
                  <span>{o.texto}</span>
                  {o.detalle && <span className="combo-opcion-detalle">{o.detalle}</span>}
                </li>
              );
            })}
        </ul>
      </div>
      <span className="sr" aria-live="polite">
        {estado}
      </span>
      {ayuda && (
        <span id={idAyuda} className="campo-ayuda">
          {ayuda}
        </span>
      )}
      {error && (
        <span id={idError} className="campo-error">
          <CircleX size={14} aria-hidden="true" />
          {error}
        </span>
      )}
    </div>
  );
}
