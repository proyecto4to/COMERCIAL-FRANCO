/**
 * Informes: ventas agrupadas, libro IVA ventas, cuentas por cobrar (antigüedad), stock valorizado y caja.
 * Cada uno con filtros, exportación CSV (separador «;», UTF-8 con BOM) e impresión solo del informe.
 */
import type { Pagina } from '@franco/contratos';
import { useCatalogos, useConsulta } from '../api/consultas.ts';
import { ErrorCarga } from '../componentes/estados.tsx';
import { FiltroFechas } from '../componentes/FiltroFechas.tsx';
import { ResultadoGenerico } from '../componentes/ResultadoGenerico.tsx';
import { CabeceraPagina, Campo, Casilla, EntradaFecha, PanelPestana, Pestanas, Selector } from '../ds/index.ts';
import { useParametrosBusqueda } from '../enrutador.tsx';
import type { ClaveRuta } from '../api/cliente.ts';
import { formatearFecha, haceDias, hoy, inicioDeMes } from '../util/formato.ts';

const INFORMES = [
  { id: 'ventas', etiqueta: 'Ventas' },
  { id: 'iva', etiqueta: 'Libro IVA ventas' },
  { id: 'cuentas', etiqueta: 'Cuentas por cobrar' },
  { id: 'stock', etiqueta: 'Stock valorizado' },
  { id: 'caja', etiqueta: 'Caja' },
] as const;
type IdInforme = (typeof INFORMES)[number]['id'];

const AGRUPAR = [
  { v: 'dia', t: 'Por día' },
  { v: 'mes', t: 'Por mes' },
  { v: 'producto', t: 'Por producto' },
  { v: 'rubro', t: 'Por rubro' },
  { v: 'vendedor', t: 'Por vendedor' },
  { v: 'cliente', t: 'Por cliente' },
];

function Informe({ ruta, query, titulo, nombreArchivo, excluirColumnas, excluirIndicadores }: { ruta: ClaveRuta; query: Record<string, string | undefined>; titulo: string; nombreArchivo: string; excluirColumnas?: string[]; excluirIndicadores?: string[] }) {
  const c = useConsulta<unknown | Pagina<Record<string, unknown>>>(ruta, { query, conservarAnterior: true });
  if (c.isError) return <ErrorCarga error={c.error} reintentar={() => void c.refetch()} />;
  return (
    <div className="zona-impresion pila">
      <h2>{titulo}</h2>
      <ResultadoGenerico datos={c.data} cargando={c.isFetching} titulo={titulo} nombreArchivo={nombreArchivo} excluirColumnas={excluirColumnas} excluirIndicadores={excluirIndicadores} />
    </div>
  );
}

export default function Informes() {
  const cat = useCatalogos();
  const [busqueda, fijar] = useParametrosBusqueda();
  const activo = (INFORMES.find((i) => i.id === busqueda.get('informe'))?.id ?? 'ventas') as IdInforme;
  const desde = busqueda.get('desde') ?? inicioDeMes();
  const hasta = busqueda.get('hasta') ?? hoy();
  const agrupar = busqueda.get('agrupar') ?? 'dia';
  const corte = busqueda.get('corte') ?? hoy();
  const rubroId = busqueda.get('rubro') ?? '';
  const bajoMinimo = busqueda.get('bajo') === '1';
  const periodo = `del ${formatearFecha(desde)} al ${formatearFecha(hasta)}`;
  const rango = desde > hasta ? null : { desde, hasta };

  return (
    <div className="pagina">
      <CabeceraPagina titulo="Informes" descripcion="Importes en guaraníes con IVA incluido. Las ventas anuladas valen 0, como en el sistema anterior." />
      <Pestanas idBase="informes" etiqueta="Informes" activa={activo} alCambiar={(id) => fijar({ informe: id })} pestanas={INFORMES.map((i) => ({ id: i.id, etiqueta: i.etiqueta }))} />

      <PanelPestana idBase="informes" id="ventas" activa={activo}>
        <div className="pila">
          <section className="tarjeta no-imprimir" aria-label="Filtros del informe de ventas">
            <div className="filtros">
              <FiltroFechas desde={desde} hasta={hasta} alCambiar={(r) => fijar(r)} />
              <Campo etiqueta="Agrupar">
                {(p) => (
                  <Selector {...p} value={agrupar} onChange={(e) => fijar({ agrupar: e.target.value })}>
                    {AGRUPAR.map((a) => (
                      <option key={a.v} value={a.v}>
                        {a.t}
                      </option>
                    ))}
                  </Selector>
                )}
              </Campo>
            </div>
          </section>
          {rango && <Informe ruta="informeVentas" query={{ ...rango, agrupar }} titulo={`Ventas ${AGRUPAR.find((a) => a.v === agrupar)?.t.toLowerCase()} ${periodo}`} nombreArchivo={`ventas-${agrupar}-${desde}-a-${hasta}`} excluirColumnas={['clave']} excluirIndicadores={['agrupar']} />}
        </div>
      </PanelPestana>

      <PanelPestana idBase="informes" id="iva" activa={activo}>
        <div className="pila">
          <section className="tarjeta no-imprimir" aria-label="Filtros del libro IVA">
            <div className="filtros">
              <FiltroFechas desde={desde} hasta={hasta} alCambiar={(r) => fijar(r)} />
            </div>
          </section>
          {rango && <Informe ruta="informeIva" query={rango} titulo={`Libro IVA ventas ${periodo}`} nombreArchivo={`libro-iva-ventas-${desde}-a-${hasta}`} />}
        </div>
      </PanelPestana>

      <PanelPestana idBase="informes" id="cuentas" activa={activo}>
        <div className="pila">
          <section className="tarjeta no-imprimir" aria-label="Filtros de cuentas por cobrar">
            <div className="filtros">
              <Campo etiqueta="Saldos al">{(p) => <EntradaFecha {...p} value={corte} max={hoy()} onChange={(e) => fijar({ corte: e.target.value })} />}</Campo>
            </div>
          </section>
          <Informe ruta="informeCuentas" query={{ hasta: corte }} titulo={`Cuentas por cobrar al ${formatearFecha(corte)} (antigüedad de la deuda)`} nombreArchivo={`cuentas-por-cobrar-${corte}`} excluirIndicadores={['fecha']} />
        </div>
      </PanelPestana>

      <PanelPestana idBase="informes" id="stock" activa={activo}>
        <div className="pila">
          <section className="tarjeta no-imprimir" aria-label="Filtros del stock">
            <div className="filtros">
              <Campo etiqueta="Rubro">
                {(p) => (
                  <Selector {...p} value={rubroId} onChange={(e) => fijar({ rubro: e.target.value })}>
                    <option value="">Todos</option>
                    {cat.data?.rubros.map((r) => (
                      <option key={r.id} value={r.id}>
                        {r.nombre}
                      </option>
                    ))}
                  </Selector>
                )}
              </Campo>
              <Casilla etiqueta="Solo bajo el mínimo" checked={bajoMinimo} onChange={(e) => fijar({ bajo: e.target.checked ? '1' : null })} />
            </div>
          </section>
          <Informe ruta="informeStock" query={{ rubroId: rubroId || undefined, soloBajoMinimo: bajoMinimo ? 'true' : undefined }} titulo={`Stock valorizado al costo (${formatearFecha(hoy())})`} nombreArchivo={`stock-${hoy()}`} />
        </div>
      </PanelPestana>

      <PanelPestana idBase="informes" id="caja" activa={activo}>
        <div className="pila">
          <section className="tarjeta no-imprimir" aria-label="Filtros de caja">
            <div className="filtros">
              <FiltroFechas desde={busqueda.get('desde') ?? haceDias(6)} hasta={hasta} alCambiar={(r) => fijar(r)} />
            </div>
          </section>
          {rango && <Informe ruta="informeCaja" query={{ desde: busqueda.get('desde') ?? haceDias(6), hasta }} titulo={`Caja: turnos y egresos ${periodo}`} nombreArchivo={`caja-${desde}-a-${hasta}`} excluirColumnas={['resumen', 'conteo']} />}
        </div>
      </PanelPestana>
    </div>
  );
}
