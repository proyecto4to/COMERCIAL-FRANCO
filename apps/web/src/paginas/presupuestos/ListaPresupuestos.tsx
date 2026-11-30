/** Presupuestos del período. */
import { Plus } from 'lucide-react';
import { comoFilas, totalDe } from '../../api/cliente.ts';
import { useConsulta } from '../../api/consultas.ts';
import { ErrorCarga } from '../../componentes/estados.tsx';
import { FiltroFechas } from '../../componentes/FiltroFechas.tsx';
import { BotonEnlace, CabeceraPagina, Paginacion, TablaGenerica } from '../../ds/index.ts';
import { useParametrosBusqueda } from '../../enrutador.tsx';
import { haceDias, hoy } from '../../util/formato.ts';

const POR_PAGINA = 50;

export default function ListaPresupuestos() {
  const [busqueda, fijar] = useParametrosBusqueda();
  const desde = busqueda.get('desde') ?? haceDias(89);
  const hasta = busqueda.get('hasta') ?? hoy();
  const pagina = Number(busqueda.get('pagina') ?? 1) || 1;
  const c = useConsulta<unknown>('presupuestos', { query: { desde, hasta, pagina, porPagina: POR_PAGINA }, conservarAnterior: true });
  return (
    <div className="pagina">
      <CabeceraPagina
        titulo="Presupuestos"
        descripcion="Cotizaciones a clientes; un presupuesto se convierte en venta con un clic."
        acciones={
          <BotonEnlace a="/presupuestos/nuevo" variante="primario" icono={<Plus size={16} aria-hidden="true" />}>
            Nuevo presupuesto
          </BotonEnlace>
        }
      />
      <section className="tarjeta" aria-label="Filtros">
        <div className="filtros">
          <FiltroFechas desde={desde} hasta={hasta} alCambiar={(r) => fijar({ ...r, pagina: null })} />
        </div>
      </section>
      {c.isError && <ErrorCarga error={c.error} reintentar={() => void c.refetch()} />}
      <section className="tarjeta" aria-label="Presupuestos">
        <TablaGenerica
          filas={c.data === undefined ? undefined : comoFilas(c.data)}
          cargando={c.isFetching}
          titulo="Presupuestos del período"
          enlace={(f) => `/presupuestos/${String(f.id)}`}
          vacio="No hay presupuestos en el período."
        />
        <Paginacion pagina={pagina} porPagina={POR_PAGINA} total={totalDe(c.data)} alCambiar={(n) => fijar({ pagina: n })} />
      </section>
    </div>
  );
}
