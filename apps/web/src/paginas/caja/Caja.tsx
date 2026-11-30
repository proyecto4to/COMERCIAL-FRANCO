/**
 * Turno de caja: apertura, resumen en vivo (criterio nuevo y del sistema anterior) y cierre con conteo por
 * denominaciones. Al cerrar se envían solo las denominaciones contadas.
 */
import { DENOMINACIONES, zAperturaTurno, zCierreTurno, type ResumenTurno, type Turno } from '@franco/contratos';
import { diferenciaCierre, totalConteo } from '@franco/dominio';
import { Banknote, Lock, Unlock } from 'lucide-react';
import { useState } from 'react';
import { useConsulta, useMutacion } from '../../api/consultas.ts';
import { ErrorCarga } from '../../componentes/estados.tsx';
import { AreaTexto, Aviso, Boton, CabeceraPagina, Campo, Dialogo, Entrada, EntradaGuaranies, Esqueleto, Insignia, Kpi, ResumenErrores, Tarjeta, useAvisos } from '../../ds/index.ts';
import { formatearFechaHora, gs } from '../../util/formato.ts';
import { erroresDeServidor, validar, type Errores } from '../../util/formularios.ts';
import { SubnavCaja } from './SubnavCaja.tsx';

type RespuestaTurno = { turno: Turno | null } | Turno | null;
const extraerTurno = (r: RespuestaTurno | undefined): Turno | null => (r && typeof r === 'object' && 'turno' in r ? r.turno : (r as Turno | null) ?? null);

interface ResultadoCierre { id?: number; resumen?: ResumenTurno; declarado?: number; diferencia?: number }

function Apertura() {
  const { avisar } = useAvisos();
  const [monto, setMonto] = useState<number | null>(null);
  const [error, setError] = useState<string>();
  const abrir = useMutacion<unknown, { montoApertura: number }>('turnoAbrir', { invalidar: ['turno', 'tablero', 'turnos'] });
  const enviar = () => {
    const v = validar(zAperturaTurno, { montoApertura: monto ?? undefined });
    if (!v.ok) {
      setError(v.errores.montoApertura ?? 'Indique el monto de apertura');
      return;
    }
    abrir.mutate({ cuerpo: v.datos }, { onSuccess: () => avisar({ tono: 'exito', titulo: 'Turno abierto' }), onError: (e) => setError(erroresDeServidor(e.detalles).montoApertura ?? e.message) });
  };
  return (
    <Tarjeta titulo="Abrir turno" id="t-abrir">
      <form
        className="pila"
        style={{ maxWidth: '24rem' }}
        onSubmit={(e) => {
          e.preventDefault();
          enviar();
        }}
        noValidate
      >
        <p className="texto-secundario">Cuente el efectivo con el que empieza (fondo de caja). Las ventas de contado y los cobros se suman a este turno.</p>
        <Campo etiqueta="Monto de apertura" obligatorio error={error}>
          {(p) => <EntradaGuaranies {...p} valor={monto} alCambiar={setMonto} autoFocus />}
        </Campo>
        <div>
          <Boton type="submit" variante="primario" cargando={abrir.isPending} icono={<Unlock size={16} aria-hidden="true" />}>
            Abrir turno
          </Boton>
        </div>
      </form>
    </Tarjeta>
  );
}

function Resumen({ r }: { r: ResumenTurno }) {
  return (
    <div className="pila">
      <div className="kpis">
        <Kpi etiqueta="Apertura" valor={gs(r.apertura)} />
        <Kpi etiqueta="Ventas de contado" valor={gs(r.ventasContado)} />
        <Kpi etiqueta="Cobros en efectivo" valor={gs(r.cobrosEfectivo)} />
        <Kpi etiqueta="Egresos" valor={gs(r.egresos)} />
        <Kpi etiqueta="Pagos a proveedores" valor={gs(r.pagosProveedorEfectivo)} />
        <Kpi etiqueta="Esperado en caja" valor={gs(r.esperadoEnCaja)} tono="primario" detalle="Apertura + ventas contado + cobros − egresos − pagos" />
      </div>
      <p className="texto-secundario texto-pequeno">
        Criterio del sistema anterior (ventas de contado − egresos, sin apertura ni cobros): <strong>{gs(r.esperadoSistemaAnterior)}</strong>.
      </p>
    </div>
  );
}

function Cierre({ turno }: { turno: Turno }) {
  const { avisar } = useAvisos();
  const [unidades, setUnidades] = useState<Record<string, string>>({});
  const [observaciones, setObservaciones] = useState('');
  const [errores, setErrores] = useState<Errores>({});
  const [confirmar, setConfirmar] = useState(false);
  const [resultado, setResultado] = useState<ResultadoCierre | null>(null);
  const cerrar = useMutacion<ResultadoCierre, unknown>('turnoCerrar', { invalidar: ['turno', 'tablero', 'turnos'] });

  // Solo las denominaciones contadas (el contrato acepta un registro parcial).
  const conteo = Object.fromEntries(
    Object.entries(unidades)
      .map(([k, v]) => [k, Number(v)] as const)
      .filter(([, n]) => Number.isInteger(n) && n > 0),
  );
  let declarado = 0;
  try {
    declarado = totalConteo(conteo as Record<number, number>);
  } catch {
    declarado = Number.NaN;
  }
  const diferencia = Number.isFinite(declarado) ? diferenciaCierre(turno.resumen.esperadoEnCaja, declarado) : Number.NaN;

  const revisar = () => {
    const v = validar(zCierreTurno, { conteo, observaciones: observaciones.trim() || undefined });
    setErrores(v.ok ? {} : v.errores);
    if (v.ok) setConfirmar(true);
  };
  const ejecutar = () => {
    const v = validar(zCierreTurno, { conteo, observaciones: observaciones.trim() || undefined });
    if (!v.ok) return;
    cerrar.mutate(
      { cuerpo: v.datos },
      {
        onSuccess: (r) => {
          setConfirmar(false);
          setResultado(r ?? { declarado, diferencia });
          avisar({ tono: 'exito', titulo: 'Turno cerrado' });
        },
        onError: (e) => {
          setConfirmar(false);
          const s = erroresDeServidor(e.detalles);
          setErrores(Object.keys(s).length ? s : { _: e.message });
        },
      },
    );
  };

  if (resultado) {
    const d = resultado.diferencia ?? diferencia;
    return (
      <Aviso tono={d === 0 ? 'exito' : 'alerta'} titulo="Turno cerrado" rol="status">
        Declarado {gs(resultado.declarado ?? declarado)} · {d === 0 ? 'sin diferencia' : d > 0 ? `sobrante de ${gs(d)}` : `faltante de ${gs(-d)}`}.
      </Aviso>
    );
  }

  return (
    <Tarjeta titulo="Cerrar turno: conteo del efectivo" id="t-cierre">
      <div className="pila">
        <ResumenErrores errores={errores} />
        <div className="conteo" role="group" aria-label="Unidades por denominación">
          {DENOMINACIONES.map((d) => {
            const n = Number(unidades[String(d)] ?? 0) || 0;
            return (
              <Campo key={d} etiqueta={`${gs(d)} ${d >= 2000 ? '(billete)' : '(moneda)'}`} ayuda={n ? `= ${gs(n * d)}` : undefined}>
                {(p) => (
                  <Entrada
                    {...p}
                    className="num"
                    inputMode="numeric"
                    placeholder="0"
                    value={unidades[String(d)] ?? ''}
                    onChange={(e) => setUnidades((u) => ({ ...u, [String(d)]: e.target.value.replace(/\D/g, '') }))}
                  />
                )}
              </Campo>
            );
          })}
        </div>
        <div className="kpis">
          <Kpi etiqueta="Total contado (declarado)" valor={Number.isFinite(declarado) ? gs(declarado) : '—'} />
          <Kpi etiqueta="Esperado en caja" valor={gs(turno.resumen.esperadoEnCaja)} />
          <Kpi
            etiqueta="Diferencia"
            valor={Number.isFinite(diferencia) ? gs(diferencia) : '—'}
            tono={diferencia === 0 ? 'exito' : 'alerta'}
            detalle={Number.isFinite(diferencia) ? (diferencia === 0 ? <Insignia tono="exito">Cuadra</Insignia> : diferencia > 0 ? <Insignia tono="alerta">Sobrante</Insignia> : <Insignia tono="peligro">Faltante</Insignia>) : undefined}
          />
        </div>
        <Campo etiqueta="Observaciones del cierre" error={errores.observaciones}>
          {(p) => <AreaTexto {...p} maxLength={150} rows={2} value={observaciones} onChange={(e) => setObservaciones(e.target.value)} />}
        </Campo>
        <div>
          <Boton variante="primario" icono={<Lock size={16} aria-hidden="true" />} onClick={revisar}>
            Cerrar turno
          </Boton>
        </div>
      </div>
      <Dialogo
        abierto={confirmar}
        alCerrar={() => setConfirmar(false)}
        titulo="¿Cerrar el turno?"
        descripcion="Después de cerrar no se pueden registrar más ventas de contado ni egresos en este turno."
        pie={
          <>
            <Boton onClick={() => setConfirmar(false)}>Volver</Boton>
            <Boton variante="primario" cargando={cerrar.isPending} onClick={ejecutar}>
              Cerrar turno
            </Boton>
          </>
        }
      >
        <dl className="liquidacion">
          <dt>Declarado</dt>
          <dd>{gs(declarado)}</dd>
          <dt>Esperado</dt>
          <dd>{gs(turno.resumen.esperadoEnCaja)}</dd>
          <dt className="total">Diferencia</dt>
          <dd className="total">{gs(diferencia)}</dd>
        </dl>
      </Dialogo>
    </Tarjeta>
  );
}

export default function Caja() {
  const c = useConsulta<RespuestaTurno>('turno', { refrescarCada: 30_000 });
  const turno = extraerTurno(c.data);
  return (
    <div className="pagina">
      <CabeceraPagina
        titulo="Caja"
        descripcion={turno ? `Turno N.º ${turno.numero} de ${turno.usuario}, abierto el ${formatearFechaHora(turno.apertura)}` : 'Sin turno abierto'}
        acciones={turno ? <Insignia tono="info">Turno abierto</Insignia> : <Insignia tono="neutro">Cerrada</Insignia>}
      />
      <SubnavCaja />
      {c.isError ? (
        <ErrorCarga error={c.error} reintentar={() => void c.refetch()} />
      ) : c.isPending ? (
        <Esqueleto lineas={6} />
      ) : turno ? (
        <>
          <Tarjeta titulo="Movimientos del turno" id="t-resumen" acciones={<span className="texto-pequeno texto-secundario"><Banknote size={14} aria-hidden="true" /> Se actualiza cada 30 s</span>}>
            <Resumen r={turno.resumen} />
          </Tarjeta>
          <Cierre key={turno.id} turno={turno} />
        </>
      ) : (
        <Apertura />
      )}
    </div>
  );
}
