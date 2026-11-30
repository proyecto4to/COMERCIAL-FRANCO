/** Clientes con saldo pendiente, ventas abiertas y cuotas vencidas. */
import type { Pagina } from '@franco/contratos';
import { Download, Receipt, Wallet } from 'lucide-react';
import { useState } from 'react';
import { comoFilas, totalDe } from '../../api/cliente.ts';
import { useConsulta } from '../../api/consultas.ts';
import { ErrorCarga } from '../../componentes/estados.tsx';
import { Boton, BotonEnlace, CabeceraPagina, Campo, Entrada, Insignia, Paginacion, Tabla } from '../../ds/index.ts';
import { Enlace, useParametrosBusqueda } from '../../enrutador.tsx';
import { useSesion } from '../../sesion.tsx';
import { descargarCsv } from '../../util/csv.ts';
import { formatearFecha, gs } from '../../util/formato.ts';

interface Deudor { id: number; nombre: string; ruc: string | null; telefono: string | null; saldo: number; ventasPendientes: number; masAntigua: string | null; cuotasVencidas: number }

const POR_PAGINA = 50;

export default function Deudores() {
  const { tiene } = useSesion();
  const [busqueda, fijar] = useParametrosBusqueda();
  const pagina = Number(busqueda.get('pagina') ?? 1) || 1;
  const [q, setQ] = useState(busqueda.get('q') ?? '');
  const c = useConsulta<Pagina<Deudor>>('deudores', { query: { q: busqueda.get('q') ?? '', pagina, porPagina: POR_PAGINA }, conservarAnterior: true });
  const filas = comoFilas<Deudor>(c.data);
  return (
    <div className="pagina">
      <CabeceraPagina
        titulo="Cobranzas"
        descripcion="Clientes con saldo pendiente. Las cuotas vencidas generan 3 % moratorio y 0,2 % diario punitorio."
        acciones={
          <>
            <BotonEnlace a="/cobranzas/recibos" icono={<Receipt size={16} aria-hidden="true" />}>
              Recibos emitidos
            </BotonEnlace>
            <Boton icono={<Download size={16} aria-hidden="true" />} disabled={!filas.length} onClick={() => descargarCsv('deudores', filas as unknown as Record<string, unknown>[])}>
              CSV
            </Boton>
            {tiene('cobranzas.cobrar') && (
              <BotonEnlace a="/cobranzas/nuevo" variante="primario" icono={<Wallet size={16} aria-hidden="true" />}>
                Registrar cobro
              </BotonEnlace>
            )}
          </>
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
          <Campo etiqueta="Buscar deudor" className="campo-busqueda">
            {(p) => <Entrada {...p} type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Nombre o RUC" />}
          </Campo>
          <Boton type="submit">Buscar</Boton>
        </form>
      </section>
      {c.isError && <ErrorCarga error={c.error} reintentar={() => void c.refetch()} />}
      <section className="tarjeta" aria-label="Deudores">
        <Tabla<Deudor>
          titulo="Clientes con saldo pendiente"
          filas={c.data === undefined ? undefined : filas}
          cargando={c.isFetching}
          claveFila={(d) => d.id}
          vacio="No hay clientes con saldo pendiente."
          resaltar={(d) => (d.cuotasVencidas > 0 ? 'alerta' : undefined)}
          columnas={[
            { clave: 'nombre', titulo: 'Cliente', celda: (d) => <Enlace a={`/clientes/${d.id}?vista=cuenta`} className="enlace-fila">{d.nombre}</Enlace> },
            { clave: 'ruc', titulo: 'RUC / CI', ocultarMovil: true, celda: (d) => <span className="mono">{d.ruc ?? '—'}</span> },
            { clave: 'telefono', titulo: 'Teléfono', ocultarMovil: true, celda: (d) => d.telefono ?? '—' },
            { clave: 'ventasPendientes', titulo: 'Ventas', num: true },
            { clave: 'masAntigua', titulo: 'Más antigua', celda: (d) => formatearFecha(d.masAntigua) },
            { clave: 'cuotasVencidas', titulo: 'Vencidas', num: true, celda: (d) => (d.cuotasVencidas > 0 ? <Insignia tono="peligro">{d.cuotasVencidas}</Insignia> : '0') },
            { clave: 'saldo', titulo: 'Saldo', num: true, celda: (d) => <strong>{gs(d.saldo)}</strong> },
            {
              clave: 'acciones',
              titulo: <span className="sr">Acciones</span>,
              celda: (d) =>
                tiene('cobranzas.cobrar') ? (
                  <BotonEnlace a={`/cobranzas/nuevo?cliente=${d.id}`} tamano="compacto" aria-label={`Cobrar a ${d.nombre}`}>
                    Cobrar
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
