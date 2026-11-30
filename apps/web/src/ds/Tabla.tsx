/** Tablas de datos: tipada con columnas declaradas, genérica para respuestas sin tipo y paginación. */
import { ArrowDown, ArrowUp, ArrowUpDown, ChevronLeft, ChevronRight } from 'lucide-react';
import { useMemo, useState, type ReactNode } from 'react';
import { Enlace } from '../enrutador.tsx';
import { esClaveMonetaria, esNumerico, formatearEntero, formatearGs, formatearValor, tituloDeClave } from '../util/formato.ts';
import { Boton } from './basicos.tsx';

export interface Columna<T> {
  clave: string;
  titulo: ReactNode;
  celda?: (fila: T) => ReactNode;
  valorOrden?: (fila: T) => string | number | null | undefined;
  num?: boolean;
  ancho?: string;
  ocultarMovil?: boolean;
}

interface PropsTabla<T> {
  columnas: Columna<T>[];
  filas: T[] | undefined;
  claveFila: (fila: T, i: number) => string | number;
  titulo: string;
  mostrarTitulo?: boolean;
  cargando?: boolean;
  vacio?: ReactNode;
  resaltar?: (fila: T) => 'peligro' | 'alerta' | undefined;
  pie?: ReactNode;
  compacta?: boolean;
  ordenable?: boolean;
}

type Orden = { clave: string; dir: 'asc' | 'desc' } | null;

export function Tabla<T>({ columnas, filas, claveFila, titulo, mostrarTitulo, cargando, vacio, resaltar, pie, compacta, ordenable = true }: PropsTabla<T>) {
  const [orden, setOrden] = useState<Orden>(null);
  const ordenadas = useMemo(() => {
    if (!filas || !orden) return filas;
    const col = columnas.find((c) => c.clave === orden.clave);
    const valor = (f: T) => (col?.valorOrden ? col.valorOrden(f) : (f as Record<string, unknown>)[orden.clave]);
    const factor = orden.dir === 'asc' ? 1 : -1;
    return [...filas].sort((a, b) => {
      const va = valor(a), vb = valor(b);
      if (va === vb) return 0;
      if (va === null || va === undefined) return 1;
      if (vb === null || vb === undefined) return -1;
      if (typeof va === 'number' && typeof vb === 'number') return (va - vb) * factor;
      return String(va).localeCompare(String(vb), 'es') * factor;
    });
  }, [filas, orden, columnas]);

  const alternar = (clave: string) =>
    setOrden((o) => (o?.clave !== clave ? { clave, dir: 'asc' } : o.dir === 'asc' ? { clave, dir: 'desc' } : null));

  return (
    <div className="tabla-contenedor">
      <table className={`tabla ${compacta ? 'tabla-compacta' : ''}`} aria-busy={cargando || undefined}>
        <caption className={mostrarTitulo ? undefined : 'sr'}>{titulo}</caption>
        <thead>
          <tr>
            {columnas.map((c) => {
              const activo = orden?.clave === c.clave;
              const aria = activo ? (orden!.dir === 'asc' ? 'ascending' : 'descending') : undefined;
              return (
                <th key={c.clave} scope="col" className={`${c.num ? 'num' : ''} ${c.ocultarMovil ? 'ocultar-movil' : ''}`} style={c.ancho ? { width: c.ancho } : undefined} aria-sort={aria}>
                  {ordenable && typeof c.titulo === 'string' ? (
                    <button type="button" className="boton-orden" onClick={() => alternar(c.clave)}>
                      {c.titulo}
                      {activo ? orden!.dir === 'asc' ? <ArrowUp size={13} aria-hidden="true" /> : <ArrowDown size={13} aria-hidden="true" /> : <ArrowUpDown size={13} aria-hidden="true" opacity={0.5} />}
                    </button>
                  ) : (
                    c.titulo
                  )}
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody>
          {cargando && !filas?.length
            ? Array.from({ length: 5 }, (_, i) => (
                <tr key={`esq-${i}`} aria-hidden="true">
                  {columnas.map((c) => (
                    <td key={c.clave} className={c.ocultarMovil ? 'ocultar-movil' : undefined}>
                      <span className="esqueleto" />
                    </td>
                  ))}
                </tr>
              ))
            : null}
          {!cargando && !ordenadas?.length ? (
            <tr>
              <td className="celda-vacia" colSpan={columnas.length}>
                {vacio ?? 'No hay datos para mostrar.'}
              </td>
            </tr>
          ) : null}
          {ordenadas?.map((f, i) => (
            <tr key={claveFila(f, i)} data-resaltado={resaltar?.(f)}>
              {columnas.map((c) => (
                <td key={c.clave} className={`${c.num ? 'num' : ''} ${c.ocultarMovil ? 'ocultar-movil' : ''}`}>
                  {c.celda ? c.celda(f) : formatearValor(c.clave, (f as Record<string, unknown>)[c.clave])}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
        {pie && <tfoot>{pie}</tfoot>}
      </table>
    </div>
  );
}

export function Paginacion({ pagina, porPagina, total, alCambiar }: { pagina: number; porPagina: number; total: number; alCambiar: (pagina: number) => void }) {
  const paginas = Math.max(1, Math.ceil(total / porPagina));
  const desde = total === 0 ? 0 : (pagina - 1) * porPagina + 1;
  const hasta = Math.min(total, pagina * porPagina);
  return (
    <nav className="paginacion" aria-label="Paginación">
      <span aria-live="polite">
        {total === 0 ? 'Sin resultados' : `Mostrando ${formatearEntero(desde)}–${formatearEntero(hasta)} de ${formatearEntero(total)}`}
      </span>
      <div className="grupo-botones">
        <Boton tamano="compacto" icono={<ChevronLeft size={16} aria-hidden="true" />} disabled={pagina <= 1} onClick={() => alCambiar(pagina - 1)}>
          Anterior
        </Boton>
        <span>
          Página {formatearEntero(pagina)} de {formatearEntero(paginas)}
        </span>
        <Boton tamano="compacto" disabled={pagina >= paginas} onClick={() => alCambiar(pagina + 1)}>
          Siguiente
          <ChevronRight size={16} aria-hidden="true" />
        </Boton>
      </div>
    </nav>
  );
}

type Fila = Record<string, unknown>;

interface PropsGenerica {
  filas: Fila[] | undefined;
  titulo: string;
  mostrarTitulo?: boolean;
  cargando?: boolean;
  columnas?: string[];
  excluir?: string[];
  enlace?: (fila: Fila) => string | undefined;
  acciones?: (fila: Fila) => ReactNode;
  totales?: boolean;
  vacio?: ReactNode;
  compacta?: boolean;
}

const OCULTAS_POR_DEFECTO = ['passwordHash', 'password_hash', 'clave', 'tokenHash'];

/** Tabla para respuestas sin tipo fijo: infiere columnas, formatea importes/fechas y totaliza importes si se pide. */
export function TablaGenerica({ filas, titulo, mostrarTitulo, cargando, columnas, excluir = [], enlace, acciones, totales, vacio, compacta }: PropsGenerica) {
  const claves = useMemo(() => {
    if (columnas) return columnas;
    const vistas = new Set<string>();
    for (const f of filas ?? []) for (const k of Object.keys(f)) vistas.add(k);
    return [...vistas].filter((k) => !excluir.includes(k) && !OCULTAS_POR_DEFECTO.includes(k));
  }, [filas, columnas, excluir]);

  const numericas = useMemo(() => new Set(claves.filter((k) => (filas ?? []).some((f) => f[k] !== null && f[k] !== undefined) && (filas ?? []).every((f) => f[k] === null || f[k] === undefined || esNumerico(k, f[k])))), [claves, filas]);

  const cols: Columna<Fila>[] = claves.map((k, i) => ({
    clave: k,
    titulo: tituloDeClave(k),
    num: numericas.has(k),
    valorOrden: (f) => {
      const v = f[k];
      return typeof v === 'number' ? v : typeof v === 'string' && numericas.has(k) ? Number(v) : v === null || v === undefined ? null : typeof v === 'object' ? JSON.stringify(v) : String(v);
    },
    celda: (f) => {
      const v = f[k];
      if (v && typeof v === 'object' && !Array.isArray(v)) {
        return (
          <details className="desplegable">
            <summary>Ver</summary>
            <pre className="json">{JSON.stringify(v, null, 2)}</pre>
          </details>
        );
      }
      const texto = formatearValor(k, v);
      const destino = i === 0 ? enlace?.(f) : undefined;
      return destino ? (
        <Enlace a={destino} className="enlace-fila">
          {texto}
        </Enlace>
      ) : (
        texto
      );
    },
  }));
  if (acciones) cols.push({ clave: '__acciones', titulo: <span className="sr">Acciones</span>, celda: (f) => <div className="grupo-botones">{acciones(f)}</div> });

  const pie =
    totales && filas?.length ? (
      <tr>
        {claves.map((k, i) => {
          const sumable = numericas.has(k) && esClaveMonetaria(k);
          const total = sumable ? (filas ?? []).reduce((a, f) => a + (Number(f[k]) || 0), 0) : null;
          return (
            <td key={k} className={numericas.has(k) ? 'num' : undefined}>
              {i === 0 ? 'Totales' : total !== null ? formatearGs(total) : ''}
            </td>
          );
        })}
        {acciones && <td />}
      </tr>
    ) : undefined;

  return <Tabla columnas={cols} filas={filas} claveFila={(f, i) => String(f.id ?? i)} titulo={titulo} mostrarTitulo={mostrarTitulo} cargando={cargando} pie={pie} vacio={vacio} compacta={compacta} />;
}
