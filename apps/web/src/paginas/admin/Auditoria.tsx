/** Auditoría de solo inserción: quién hizo qué y cuándo (incluye los borrados del sistema anterior). */
import { comoFilas, totalDe } from '../../api/cliente.ts';
import { useConsulta } from '../../api/consultas.ts';
import { ErrorCarga } from '../../componentes/estados.tsx';
import { FiltroFechas } from '../../componentes/FiltroFechas.tsx';
import { Boton, CabeceraPagina, Campo, Entrada, Paginacion, TablaGenerica } from '../../ds/index.ts';
import { useParametrosBusqueda } from '../../enrutador.tsx';
import { haceDias, hoy } from '../../util/formato.ts';
import { useState } from 'react';

const POR_PAGINA = 50;

export default function Auditoria() {
  const [busqueda, fijar] = useParametrosBusqueda();
  const desde = busqueda.get('desde') ?? haceDias(6);
  const hasta = busqueda.get('hasta') ?? hoy();
  const pagina = Number(busqueda.get('pagina') ?? 1) || 1;
  const [entidad, setEntidad] = useState(busqueda.get('entidad') ?? '');
  const [usuarioId, setUsuarioId] = useState(busqueda.get('usuarioId') ?? '');
  const c = useConsulta<unknown>('auditoria', {
    query: { desde, hasta, entidad: busqueda.get('entidad') ?? '', usuarioId: busqueda.get('usuarioId') ?? '', pagina, porPagina: POR_PAGINA },
    conservarAnterior: true,
  });
  return (
    <div className="pagina">
      <CabeceraPagina titulo="Auditoría" descripcion="Registro de solo inserción: ningún usuario puede modificarlo ni borrarlo." />
      <section className="tarjeta" aria-label="Filtros">
        <form
          className="filtros"
          onSubmit={(e) => {
            e.preventDefault();
            fijar({ entidad, usuarioId, pagina: null });
          }}
        >
          <FiltroFechas desde={desde} hasta={hasta} alCambiar={(r) => fijar({ ...r, pagina: null })} />
          <Campo etiqueta="Entidad">{(p) => <Entrada {...p} value={entidad} maxLength={60} placeholder="ventas, clientes…" onChange={(e) => setEntidad(e.target.value)} />}</Campo>
          <Campo etiqueta="Usuario (id)">{(p) => <Entrada {...p} className="num" inputMode="numeric" value={usuarioId} onChange={(e) => setUsuarioId(e.target.value.replace(/\D/g, ''))} />}</Campo>
          <Boton type="submit">Filtrar</Boton>
        </form>
      </section>
      {c.isError && <ErrorCarga error={c.error} reintentar={() => void c.refetch()} />}
      <section className="tarjeta" aria-label="Eventos">
        <TablaGenerica filas={c.data === undefined ? undefined : comoFilas(c.data)} cargando={c.isFetching} titulo="Eventos de auditoría" vacio="No hay eventos con esos filtros." compacta />
        <Paginacion pagina={pagina} porPagina={POR_PAGINA} total={totalDe(c.data)} alCambiar={(n) => fijar({ pagina: n })} />
      </section>
    </div>
  );
}
