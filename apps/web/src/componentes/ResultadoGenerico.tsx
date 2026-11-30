/**
 * Muestra respuestas sin tipo fijo (informes, migración, etc.): un arreglo → tabla; un objeto con { filas } → tabla
 * más indicadores; un objeto con varias listas → una tabla por lista; valores sueltos → indicadores.
 */
import { Download, Printer } from 'lucide-react';
import { comoFilas } from '../api/cliente.ts';
import { Boton, Kpi, TablaGenerica } from '../ds/index.ts';
import { descargarCsv } from '../util/csv.ts';
import { formatearValor, tituloDeClave } from '../util/formato.ts';

type Fila = Record<string, unknown>;

/** Datos sueltos de un objeto como lista de definiciones (para detalles sin tipo fijo). */
export function DatosGenericos({ objeto, excluir = [] }: { objeto: Record<string, unknown>; excluir?: string[] }) {
  const pares = Object.entries(objeto).filter(([k, v]) => !excluir.includes(k) && (v === null || ['string', 'number', 'boolean'].includes(typeof v)));
  return (
    <dl className="datos">
      {pares.map(([k, v]) => (
        <div key={k} style={{ display: 'contents' }}>
          <dt>{tituloDeClave(k)}</dt>
          <dd>{formatearValor(k, v)}</dd>
        </div>
      ))}
    </dl>
  );
}

function esListaDeObjetos(v: unknown): v is Fila[] {
  return Array.isArray(v) && v.every((x) => x && typeof x === 'object' && !Array.isArray(x));
}

export function ResultadoGenerico({ datos, titulo, nombreArchivo, totales = true, cargando, excluirColumnas = [], excluirIndicadores = [] }: {
  datos: unknown; titulo: string; nombreArchivo?: string; totales?: boolean; cargando?: boolean; excluirColumnas?: string[]; excluirIndicadores?: string[];
}) {
  if (cargando && datos === undefined) return <TablaGenerica filas={undefined} titulo={titulo} cargando />;
  if (datos === undefined || datos === null) return null;

  const filasPrincipales = comoFilas<Fila>(datos);
  const secciones: { clave: string; filas: Fila[] }[] = [];
  const escalares: [string, unknown][] = [];
  if (Array.isArray(datos)) {
    secciones.push({ clave: titulo, filas: datos as Fila[] });
  } else if (typeof datos === 'object') {
    for (const [k, v] of Object.entries(datos as Fila)) {
      if (esListaDeObjetos(v)) secciones.push({ clave: k, filas: v });
      else if (v === null || ['string', 'number', 'boolean'].includes(typeof v)) {
        if (!['pagina', 'porPagina', ...excluirIndicadores].includes(k)) escalares.push([k, v]);
      } else if (v && typeof v === 'object' && !Array.isArray(v)) {
        for (const [k2, v2] of Object.entries(v as Fila)) if (v2 === null || ['string', 'number', 'boolean'].includes(typeof v2)) escalares.push([`${k}.${k2}`, v2]);
      }
    }
  }
  if (!secciones.length && filasPrincipales.length) secciones.push({ clave: titulo, filas: filasPrincipales });

  return (
    <div className="pila">
      {escalares.length > 0 && (
        <div className="kpis">
          {escalares.map(([k, v]) => (
            <Kpi key={k} etiqueta={tituloDeClave(k.split('.').pop() ?? k)} valor={formatearValor(k.split('.').pop() ?? k, v)} />
          ))}
        </div>
      )}
      {secciones.map((s) => (
        <section key={s.clave} className="tarjeta" aria-label={secciones.length > 1 ? tituloDeClave(s.clave) : titulo}>
          <div className="tarjeta-cabecera no-imprimir">
            <h3>{secciones.length > 1 ? tituloDeClave(s.clave) : `${s.filas.length.toLocaleString('es-PY')} filas`}</h3>
            <div className="grupo-botones">
              <Boton tamano="compacto" icono={<Download size={15} aria-hidden="true" />} disabled={!s.filas.length} onClick={() => descargarCsv(`${nombreArchivo ?? 'informe'}${secciones.length > 1 ? `-${s.clave}` : ''}`, s.filas)}>
                CSV
              </Boton>
              <Boton tamano="compacto" icono={<Printer size={15} aria-hidden="true" />} onClick={() => window.print()}>
                Imprimir
              </Boton>
            </div>
          </div>
          <div className="tarjeta-cuerpo sin-relleno">
            <TablaGenerica filas={s.filas} titulo={secciones.length > 1 ? tituloDeClave(s.clave) : titulo} totales={totales} excluir={excluirColumnas} />
          </div>
        </section>
      ))}
      {!secciones.length && !escalares.length && <p className="texto-secundario">La respuesta no tiene datos para mostrar.</p>}
    </div>
  );
}
