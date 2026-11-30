/** Lista y búsqueda de clientes con saldo pendiente y estado de suspensión. */
import type { ClienteResumen, Pagina } from '@franco/contratos';
import { Plus } from 'lucide-react';
import { useState } from 'react';
import { comoFilas, totalDe } from '../../api/cliente.ts';
import { useConsulta } from '../../api/consultas.ts';
import { ErrorCarga } from '../../componentes/estados.tsx';
import { Boton, BotonEnlace, CabeceraPagina, Campo, Entrada, Insignia, Paginacion, Tabla } from '../../ds/index.ts';
import { Enlace, useParametrosBusqueda } from '../../enrutador.tsx';
import { useSesion } from '../../sesion.tsx';
import { gs } from '../../util/formato.ts';

const POR_PAGINA = 50;

export default function ListaClientes() {
  const { tiene } = useSesion();
  const [busqueda, fijar] = useParametrosBusqueda();
  const pagina = Number(busqueda.get('pagina') ?? 1) || 1;
  const [q, setQ] = useState(busqueda.get('q') ?? '');
  const consulta = useConsulta<Pagina<ClienteResumen>>('clientes', { query: { q: busqueda.get('q') ?? '', pagina, porPagina: POR_PAGINA }, conservarAnterior: true });
  const filas = comoFilas<ClienteResumen>(consulta.data);

  return (
    <div className="pagina">
      <CabeceraPagina
        titulo="Clientes"
        descripcion="Busque por nombre, RUC o CI. El saldo es lo pendiente de cobro."
        acciones={
          tiene('clientes.editar') && (
            <BotonEnlace a="/clientes/nuevo" variante="primario" icono={<Plus size={16} aria-hidden="true" />}>
              Nuevo cliente
            </BotonEnlace>
          )
        }
      />
      <section className="tarjeta" aria-label="Búsqueda">
        <form
          className="filtros"
          role="search"
          onSubmit={(e) => {
            e.preventDefault();
            fijar({ q, pagina: null });
          }}
        >
          <Campo etiqueta="Buscar cliente" className="campo-busqueda">
            {(p) => <Entrada {...p} type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Nombre, RUC o CI" autoFocus />}
          </Campo>
          <Boton type="submit">Buscar</Boton>
        </form>
      </section>
      {consulta.isError && <ErrorCarga error={consulta.error} reintentar={() => void consulta.refetch()} />}
      <section className="tarjeta" aria-label="Resultados">
        <Tabla
          titulo="Clientes"
          filas={consulta.data ? filas : undefined}
          cargando={consulta.isFetching}
          claveFila={(c) => c.id}
          vacio="No hay clientes con esa búsqueda."
          columnas={[
            { clave: 'nombre', titulo: 'Nombre', celda: (c) => <Enlace a={`/clientes/${c.id}`} className="enlace-fila">{c.nombre}</Enlace> },
            { clave: 'ruc', titulo: 'RUC / CI', celda: (c) => <span className="mono">{c.ruc ?? '—'}</span> },
            { clave: 'telefono', titulo: 'Teléfono', ocultarMovil: true, celda: (c) => c.telefono ?? '—' },
            { clave: 'suspendido', titulo: 'Estado', celda: (c) => (c.suspendido ? <Insignia tono="alerta">Suspendido</Insignia> : <Insignia tono="exito">Habilitado</Insignia>) },
            { clave: 'saldo', titulo: 'Saldo', num: true, celda: (c) => <span className={c.saldo > 0 ? 'texto-alerta' : undefined}>{gs(c.saldo)}</span> },
          ]}
        />
        <Paginacion pagina={pagina} porPagina={POR_PAGINA} total={totalDe(consulta.data)} alCambiar={(n) => fijar({ pagina: n })} />
      </section>
    </div>
  );
}
