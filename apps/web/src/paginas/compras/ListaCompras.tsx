/** Compras del período con saldo; las pendientes tienen la acción «Pagar». */
import { Coins, Download, Plus } from 'lucide-react';
import { comoFilas, totalDe } from '../../api/cliente.ts';
import { useConsulta } from '../../api/consultas.ts';
import { ErrorCarga, InsigniaCondicion, InsigniaEstado } from '../../componentes/estados.tsx';
import { FiltroFechas } from '../../componentes/FiltroFechas.tsx';
import { Boton, BotonEnlace, CabeceraPagina, Campo, Paginacion, Selector, Tabla } from '../../ds/index.ts';
import { Enlace, useParametrosBusqueda } from '../../enrutador.tsx';
import { useSesion } from '../../sesion.tsx';
import { descargarCsv } from '../../util/csv.ts';
import { formatearFecha, gs, haceDias, hoy } from '../../util/formato.ts';
import { rutaPagar, type CompraFila } from './tipos.ts';

const POR_PAGINA = 50;

export default function ListaCompras() {
  const { tiene } = useSesion();
  const [busqueda, fijar] = useParametrosBusqueda();
  const desde = busqueda.get('desde') ?? haceDias(89);
  const hasta = busqueda.get('hasta') ?? hoy();
  const estado = busqueda.get('estado') ?? '';
  const pagina = Number(busqueda.get('pagina') ?? 1) || 1;
  const c = useConsulta<unknown>('compras', { query: { desde, hasta, estado, pagina, porPagina: POR_PAGINA }, conservarAnterior: true });
  const filas = comoFilas<CompraFila>(c.data);

  return (
    <div className="pagina">
      <CabeceraPagina
        titulo="Compras"
        descripcion="Facturas de proveedores. Las compras a crédito pendientes se pagan desde la caja."
        acciones={
          <>
            <Boton icono={<Download size={16} aria-hidden="true" />} disabled={!filas.length} onClick={() => descargarCsv(`compras-${desde}-a-${hasta}`, filas)}>
              CSV
            </Boton>
            {tiene('compras.registrar') && (
              <BotonEnlace a="/compras/nueva" variante="primario" icono={<Plus size={16} aria-hidden="true" />}>
                Nueva compra
              </BotonEnlace>
            )}
          </>
        }
      />
      <section className="tarjeta" aria-label="Filtros">
        <div className="filtros">
          <FiltroFechas desde={desde} hasta={hasta} alCambiar={(r) => fijar({ ...r, pagina: null })} />
          <Campo etiqueta="Estado">
            {(p) => (
              <Selector {...p} value={estado} onChange={(e) => fijar({ estado: e.target.value, pagina: null })}>
                <option value="">Todos</option>
                <option value="pendiente">Pendiente de pago</option>
                <option value="pagada">Pagada</option>
                <option value="anulada">Anulada</option>
              </Selector>
            )}
          </Campo>
        </div>
      </section>
      {c.isError && <ErrorCarga error={c.error} reintentar={() => void c.refetch()} />}
      <section className="tarjeta" aria-label="Resultados">
        <Tabla<CompraFila>
          titulo="Compras del período"
          filas={c.data === undefined ? undefined : filas}
          cargando={c.isFetching}
          claveFila={(f) => f.id}
          vacio="No hay compras en el período."
          columnas={[
            { clave: 'numero', titulo: 'Factura', celda: (f) => <Enlace a={`/compras/${f.id}`} className="enlace-fila mono">{String(f.numero ?? f.id)}</Enlace> },
            { clave: 'fecha', titulo: 'Fecha', celda: (f) => formatearFecha(f.fecha) },
            { clave: 'proveedor', titulo: 'Proveedor', celda: (f) => f.proveedor ?? '—' },
            { clave: 'condicion', titulo: 'Condición', ocultarMovil: true, celda: (f) => (f.condicion ? <InsigniaCondicion condicion={f.condicion} /> : '—') },
            { clave: 'estado', titulo: 'Estado', celda: (f) => <InsigniaEstado estado={f.estado} /> },
            { clave: 'total', titulo: 'Total', num: true, celda: (f) => gs(f.total) },
            { clave: 'saldo', titulo: 'Saldo', num: true, celda: (f) => (f.saldo ? <span className="texto-alerta">{gs(f.saldo)}</span> : gs(f.saldo ?? 0)) },
            {
              clave: 'acciones',
              titulo: <span className="sr">Acciones</span>,
              celda: (f) =>
                f.estado === 'pendiente' && tiene('compras.registrar') ? (
                  <BotonEnlace a={rutaPagar(f)} tamano="compacto" icono={<Coins size={14} aria-hidden="true" />} aria-label={`Pagar la factura ${f.numero ?? f.id}`}>
                    Pagar
                  </BotonEnlace>
                ) : null,
            },
          ]}
        />
        <Paginacion pagina={pagina} porPagina={POR_PAGINA} total={totalDe(c.data)} alCambiar={(n) => fijar({ pagina: n })} />
      </section>
    </div>
  );
}
