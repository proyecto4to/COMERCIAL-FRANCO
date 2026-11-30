/** Recibos de cobro del período, con anulación (motivo obligatorio). */
import { zAnulacion } from '@franco/contratos';
import { Ban } from 'lucide-react';
import { useState } from 'react';
import { comoFilas, totalDe } from '../../api/cliente.ts';
import { useConsulta, useMutacion } from '../../api/consultas.ts';
import { ErrorCarga } from '../../componentes/estados.tsx';
import { FiltroFechas } from '../../componentes/FiltroFechas.tsx';
import { AreaTexto, Boton, CabeceraPagina, Campo, Dialogo, Paginacion, TablaGenerica, useAvisos } from '../../ds/index.ts';
import { useParametrosBusqueda } from '../../enrutador.tsx';
import { useSesion } from '../../sesion.tsx';
import { haceDias, hoy } from '../../util/formato.ts';
import { erroresDeServidor, validar } from '../../util/formularios.ts';

const POR_PAGINA = 50;

export default function Recibos() {
  const { tiene } = useSesion();
  const { avisar } = useAvisos();
  const [busqueda, fijar] = useParametrosBusqueda();
  const desde = busqueda.get('desde') ?? haceDias(29);
  const hasta = busqueda.get('hasta') ?? hoy();
  const pagina = Number(busqueda.get('pagina') ?? 1) || 1;
  const c = useConsulta<unknown>('cobros', { query: { desde, hasta, pagina, porPagina: POR_PAGINA }, conservarAnterior: true });
  const [anulando, setAnulando] = useState<Record<string, unknown> | null>(null);
  const [motivo, setMotivo] = useState('');
  const [error, setError] = useState<string>();
  const anular = useMutacion<unknown, { motivo: string }>('cobroAnular', { invalidar: ['cobros', 'deudores', 'clienteCuenta', 'ventas', 'venta', 'tablero', 'turno'] });

  const confirmar = () => {
    const v = validar(zAnulacion, { motivo });
    if (!v.ok || !anulando) {
      setError(v.ok ? undefined : v.errores.motivo);
      return;
    }
    anular.mutate(
      { cuerpo: v.datos, params: { id: String(anulando.id) } },
      {
        onSuccess: () => {
          avisar({ tono: 'exito', titulo: 'Recibo anulado', texto: 'Los saldos de las ventas y cuotas se restituyeron.' });
          setAnulando(null);
          setMotivo('');
        },
        onError: (e) => setError(erroresDeServidor(e.detalles).motivo ?? e.message),
      },
    );
  };

  return (
    <div className="pagina">
      <CabeceraPagina titulo="Recibos de cobro" descripcion="Cobros registrados en el período." />
      <section className="tarjeta" aria-label="Filtros">
        <div className="filtros">
          <FiltroFechas desde={desde} hasta={hasta} alCambiar={(r) => fijar({ ...r, pagina: null })} />
        </div>
      </section>
      {c.isError && <ErrorCarga error={c.error} reintentar={() => void c.refetch()} />}
      <section className="tarjeta" aria-label="Recibos">
        <TablaGenerica
          filas={c.data === undefined ? undefined : comoFilas(c.data)}
          cargando={c.isFetching}
          titulo="Recibos del período"
          totales
          vacio="No hay recibos en el período."
          acciones={(f) =>
            tiene('ventas.anular') && !f.anulado && f.estado !== 'anulado' ? (
              <Boton tamano="compacto" variante="fantasma" icono={<Ban size={14} aria-hidden="true" />} aria-label={`Anular el recibo ${String(f.numeroRecibo ?? f.id)}`} onClick={() => { setError(undefined); setAnulando(f); }}>
                Anular
              </Boton>
            ) : null
          }
        />
        <Paginacion pagina={pagina} porPagina={POR_PAGINA} total={totalDe(c.data)} alCambiar={(n) => fijar({ pagina: n })} />
      </section>
      <Dialogo
        abierto={anulando !== null}
        alCerrar={() => setAnulando(null)}
        titulo={`Anular el recibo ${String(anulando?.numeroRecibo ?? anulando?.id ?? '')}`}
        descripcion="La anulación devuelve el saldo a las ventas y cuotas imputadas y queda en la auditoría."
        pie={
          <>
            <Boton onClick={() => setAnulando(null)}>Volver</Boton>
            <Boton variante="peligro" cargando={anular.isPending} onClick={confirmar}>
              Anular recibo
            </Boton>
          </>
        }
      >
        <Campo etiqueta="Motivo" obligatorio error={error}>
          {(p) => <AreaTexto {...p} autoFocus maxLength={150} rows={3} value={motivo} onChange={(e) => setMotivo(e.target.value)} />}
        </Campo>
      </Dialogo>
    </div>
  );
}
