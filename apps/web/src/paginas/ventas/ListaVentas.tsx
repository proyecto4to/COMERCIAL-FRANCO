/** Lista de ventas con filtros por fecha, estado y búsqueda (número o cliente). */
import type { Pagina, VentaResumen } from '@franco/contratos';
import { Download, Plus } from 'lucide-react';
import { useState } from 'react';
import { comoFilas, totalDe } from '../../api/cliente.ts';
import { useConsulta } from '../../api/consultas.ts';
import { ErrorCarga } from '../../componentes/estados.tsx';
import { FiltroFechas } from '../../componentes/FiltroFechas.tsx';
import { Boton, BotonEnlace, CabeceraPagina, Campo, Entrada, Paginacion, Selector, Tabla } from '../../ds/index.ts';
import { useParametrosBusqueda } from '../../enrutador.tsx';
import { useSesion } from '../../sesion.tsx';
import { descargarCsv } from '../../util/csv.ts';
import { haceDias, hoy } from '../../util/formato.ts';
import { columnasVentas } from '../../componentes/columnasVentas.tsx';

const POR_PAGINA = 50;

export default function ListaVentas() {
  const { tiene } = useSesion();
  const [busqueda, fijar] = useParametrosBusqueda();
  const desde = busqueda.get('desde') ?? haceDias(29);
  const hasta = busqueda.get('hasta') ?? hoy();
  const estado = busqueda.get('estado') ?? '';
  const pagina = Number(busqueda.get('pagina') ?? 1) || 1;
  const [q, setQ] = useState(busqueda.get('q') ?? '');

  const consulta = useConsulta<Pagina<VentaResumen>>('ventas', {
    query: { desde, hasta, estado, q: busqueda.get('q') ?? '', pagina, porPagina: POR_PAGINA },
    conservarAnterior: true,
  });
  const filas = comoFilas<VentaResumen>(consulta.data);

  return (
    <div className="pagina">
      <CabeceraPagina
        titulo="Ventas"
        descripcion="Comprobantes emitidos. Los números históricos del sistema anterior se muestran tal cual, con su serie."
        acciones={
          <>
            <Boton icono={<Download size={16} aria-hidden="true" />} disabled={!filas.length} onClick={() => descargarCsv(`ventas-${desde}-a-${hasta}`, filas as unknown as Record<string, unknown>[])}>
              CSV
            </Boton>
            {tiene('ventas.crear') && (
              <BotonEnlace a="/ventas/nueva" variante="primario" icono={<Plus size={16} aria-hidden="true" />}>
                Nueva venta
              </BotonEnlace>
            )}
          </>
        }
      />
      <section className="tarjeta" aria-label="Filtros">
        <form
          className="filtros"
          role="search"
          onSubmit={(e) => {
            e.preventDefault();
            fijar({ q, pagina: null });
          }}
        >
          <FiltroFechas desde={desde} hasta={hasta} alCambiar={(r) => fijar({ ...r, pagina: null })} />
          <Campo etiqueta="Estado">
            {(p) => (
              <Selector {...p} value={estado} onChange={(e) => fijar({ estado: e.target.value, pagina: null })}>
                <option value="">Todos</option>
                <option value="cobrada">Cobrada</option>
                <option value="pendiente">Pendiente</option>
                <option value="anulada">Anulada</option>
              </Selector>
            )}
          </Campo>
          <Campo etiqueta="Buscar (número o cliente)" className="campo-busqueda">
            {(p) => <Entrada {...p} type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Ej.: 334311 o Pérez" />}
          </Campo>
          <Boton type="submit">Buscar</Boton>
        </form>
      </section>
      {consulta.isError && <ErrorCarga error={consulta.error} reintentar={() => void consulta.refetch()} />}
      <section className="tarjeta" aria-label="Resultados">
        <Tabla columnas={columnasVentas} filas={consulta.data ? filas : undefined} cargando={consulta.isFetching} claveFila={(v) => v.id} titulo="Ventas del período" vacio="No hay ventas con esos filtros." />
        <Paginacion pagina={pagina} porPagina={POR_PAGINA} total={totalDe(consulta.data)} alCambiar={(n) => fijar({ pagina: n })} />
      </section>
    </div>
  );
}
