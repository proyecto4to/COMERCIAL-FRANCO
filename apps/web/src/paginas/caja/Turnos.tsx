/** Historial de turnos de caja de todos los usuarios (supervisión) y cierre administrativo de turnos abiertos. */
import { formatearGs } from '@franco/dominio';
import { Lock } from 'lucide-react';
import { useState } from 'react';
import { comoFilas, totalDe } from '../../api/cliente.ts';
import { useConsulta, useMutacion } from '../../api/consultas.ts';
import { ErrorCarga } from '../../componentes/estados.tsx';
import { FiltroFechas } from '../../componentes/FiltroFechas.tsx';
import { Boton, CabeceraPagina, Campo, Dialogo, Entrada, Paginacion, ResumenErrores, Tabla, TablaGenerica, useAvisos } from '../../ds/index.ts';
import { useParametrosBusqueda } from '../../enrutador.tsx';
import { useSesion } from '../../sesion.tsx';
import { haceDias, hoy } from '../../util/formato.ts';
import { SubnavCaja } from './SubnavCaja.tsx';

const POR_PAGINA = 50;

interface TurnoAbierto { id: number; numero: number; apertura: string; usuario: string; esperadoEnCaja?: number }

export default function Turnos() {
  const { tiene } = useSesion();
  const { avisar } = useAvisos();
  const [busqueda, fijar] = useParametrosBusqueda();
  const desde = busqueda.get('desde') ?? haceDias(29);
  const hasta = busqueda.get('hasta') ?? hoy();
  const pagina = Number(busqueda.get('pagina') ?? 1) || 1;
  const c = useConsulta<unknown>('turnos', { query: { desde, hasta, pagina, porPagina: POR_PAGINA }, conservarAnterior: true });
  // Los turnos abiertos se listan sin filtro de fechas: incluye los que quedaron abiertos en el sistema anterior.
  const supervisa = tiene('caja.supervisar');
  const abiertos = useConsulta<unknown>('turnos', { query: { estado: 'abierto', porPagina: 100 }, habilitada: supervisa });
  const [cerrando, setCerrando] = useState<TurnoAbierto | null>(null);
  const [motivo, setMotivo] = useState('');
  const [error, setError] = useState('');
  const cerrar = useMutacion<unknown, { motivo: string }>('turnoCerrarAdministrativo', { invalidar: ['turnos', 'turno'] });

  const confirmar = () => {
    if (!cerrando) return;
    if (motivo.trim().length < 3) {
      setError('Indique el motivo (al menos 3 caracteres).');
      return;
    }
    cerrar.mutate(
      { cuerpo: { motivo: motivo.trim() }, params: { id: cerrando.id } },
      {
        onSuccess: () => {
          avisar({ tono: 'exito', titulo: `Turno ${cerrando.numero} cerrado`, texto: 'Quedó registrado en la auditoría.' });
          setCerrando(null);
        },
        onError: (e: { message: string }) => setError(e.message),
      },
    );
  };

  return (
    <div className="pagina">
      <CabeceraPagina titulo="Historial de turnos" descripcion="Aperturas, cierres y diferencias de todos los cajeros." />
      <SubnavCaja />
      {supervisa && (
        <section className="tarjeta" aria-label="Turnos abiertos">
          <Tabla<TurnoAbierto>
            titulo="Turnos abiertos"
            filas={abiertos.data === undefined ? undefined : comoFilas<TurnoAbierto>(abiertos.data)}
            cargando={abiertos.isFetching}
            claveFila={(t) => t.id}
            vacio="No hay turnos abiertos."
            columnas={[
              { clave: 'numero', titulo: 'Turno' },
              { clave: 'usuario', titulo: 'Usuario' },
              { clave: 'apertura', titulo: 'Apertura', celda: (t) => String(t.apertura ?? '').replace('T', ' ').slice(0, 16) },
              { clave: 'esperadoEnCaja', titulo: 'Esperado en caja', celda: (t) => <span className="num">{formatearGs(Number(t.esperadoEnCaja ?? 0))}</span> },
              {
                clave: 'acciones',
                titulo: <span className="sr">Acciones</span>,
                celda: (t) => (
                  <Boton tamano="compacto" variante="peligro" icono={<Lock size={14} aria-hidden="true" />} aria-label={`Cerrar el turno ${t.numero} de ${t.usuario}`}
                    onClick={() => { setMotivo(''); setError(''); setCerrando(t); }}>
                    Cerrar
                  </Boton>
                ),
              },
            ]}
          />
        </section>
      )}
      <section className="tarjeta" aria-label="Filtros">
        <div className="filtros">
          <FiltroFechas desde={desde} hasta={hasta} alCambiar={(r) => fijar({ ...r, pagina: null })} />
        </div>
      </section>
      {c.isError && <ErrorCarga error={c.error} reintentar={() => void c.refetch()} />}
      <section className="tarjeta" aria-label="Turnos">
        <TablaGenerica filas={c.data === undefined ? undefined : comoFilas(c.data)} cargando={c.isFetching} titulo="Turnos del período" excluir={['resumen', 'conteo']} vacio="No hay turnos en el período." />
        <Paginacion pagina={pagina} porPagina={POR_PAGINA} total={totalDe(c.data)} alCambiar={(n) => fijar({ pagina: n })} />
      </section>
      <Dialogo
        abierto={cerrando !== null}
        alCerrar={() => setCerrando(null)}
        titulo="Cierre administrativo del turno"
        descripcion="Se cierra sin conteo de efectivo y queda registrado en la auditoría con su usuario y el motivo."
        pie={
          <>
            <Boton onClick={() => setCerrando(null)}>Volver</Boton>
            <Boton variante="peligro" cargando={cerrar.isPending} onClick={confirmar}>
              Cerrar turno
            </Boton>
          </>
        }
      >
        <ResumenErrores errores={error ? { _: error } : {}} />
        <Campo etiqueta="Motivo" obligatorio>
          {(p) => <Entrada {...p} maxLength={150} value={motivo} onChange={(e) => setMotivo(e.target.value)} />}
        </Campo>
      </Dialogo>
    </div>
  );
}
