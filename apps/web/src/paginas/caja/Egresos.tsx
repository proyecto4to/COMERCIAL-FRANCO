/** Egresos de caja: alta (exento, gravado 5 % y 10 %, con IVA calculado) y lista del período. */
import { zEgreso, type EgresoEntrada } from '@franco/contratos';
import { liquidarIva } from '@franco/dominio';
import { Save } from 'lucide-react';
import { useMemo, useState, type FormEvent } from 'react';
import { comoFilas } from '../../api/cliente.ts';
import { useCatalogos, useConsulta, useMutacion } from '../../api/consultas.ts';
import { ErrorCarga } from '../../componentes/estados.tsx';
import { FiltroFechas } from '../../componentes/FiltroFechas.tsx';
import { PanelLiquidacion } from '../../componentes/Liquidacion.tsx';
import { AreaTexto, Boton, CabeceraPagina, Campo, Entrada, EntradaGuaranies, ResumenErrores, Selector, TablaGenerica, Tarjeta, useAvisos } from '../../ds/index.ts';
import { useParametrosBusqueda } from '../../enrutador.tsx';
import { gs, haceDias, hoy } from '../../util/formato.ts';
import { erroresDeServidor, validar, type Errores } from '../../util/formularios.ts';
import { SubnavCaja } from './SubnavCaja.tsx';

function NuevoEgreso() {
  const { avisar } = useAvisos();
  const cat = useCatalogos();
  const [beneficiarioId, setBeneficiarioId] = useState('');
  const [tipoId, setTipoId] = useState('');
  const [exento, setExento] = useState<number | null>(null);
  const [g5, setG5] = useState<number | null>(null);
  const [g10, setG10] = useState<number | null>(null);
  const [comprobante, setComprobante] = useState('');
  const [observaciones, setObservaciones] = useState('');
  const [errores, setErrores] = useState<Errores>({});
  const crear = useMutacion<unknown, EgresoEntrada>('egresoCrear', { invalidar: ['egresos', 'turno', 'tablero'] });
  const grupos = useMemo(() => {
    const m = new Map<string, { id: number; nombre: string }[]>();
    for (const t of cat.data?.tiposEgreso ?? []) {
      const g = t.grupo ?? 'Sin grupo';
      m.set(g, [...(m.get(g) ?? []), t]);
    }
    return [...m];
  }, [cat.data]);
  const liq = liquidarIva([{ importe: g10 ?? 0, tasa: 10 }, { importe: g5 ?? 0, tasa: 5 }, { importe: exento ?? 0, tasa: 0 }]);

  const guardar = (e: FormEvent) => {
    e.preventDefault();
    const v = validar(zEgreso, {
      beneficiarioId: beneficiarioId ? Number(beneficiarioId) : undefined,
      tipoEgresoId: tipoId ? Number(tipoId) : undefined,
      montoExento: exento ?? 0,
      montoGravado5: g5 ?? 0,
      montoGravado10: g10 ?? 0,
      numeroComprobante: comprobante ? Number(comprobante) : undefined,
      observaciones: observaciones.trim() || undefined,
    });
    if (!v.ok) {
      setErrores(v.errores);
      return;
    }
    setErrores({});
    crear.mutate(
      { cuerpo: v.datos },
      {
        onSuccess: () => {
          avisar({ tono: 'exito', titulo: 'Egreso registrado', texto: gs(liq.total) });
          setExento(null);
          setG5(null);
          setG10(null);
          setComprobante('');
          setObservaciones('');
        },
        onError: (err) => {
          const s = erroresDeServidor(err.detalles);
          setErrores(Object.keys(s).length ? s : { _: err.message });
        },
      },
    );
  };

  return (
    <form className="dos-columnas" onSubmit={guardar} noValidate aria-label="Nuevo egreso">
      <Tarjeta titulo="Nuevo egreso" id="t-egreso">
        <div className="pila">
          <ResumenErrores errores={errores} />
          <div className="rejilla rejilla-2">
            <Campo etiqueta="Beneficiario" obligatorio error={errores.beneficiarioId}>
              {(p) => (
                <Selector {...p} value={beneficiarioId} onChange={(e) => setBeneficiarioId(e.target.value)}>
                  <option value="">Elija…</option>
                  {cat.data?.beneficiarios.map((b) => (
                    <option key={b.id} value={b.id}>
                      {b.nombre}
                    </option>
                  ))}
                </Selector>
              )}
            </Campo>
            <Campo etiqueta="Tipo de egreso" obligatorio error={errores.tipoEgresoId}>
              {(p) => (
                <Selector {...p} value={tipoId} onChange={(e) => setTipoId(e.target.value)}>
                  <option value="">Elija…</option>
                  {grupos.map(([g, tipos]) => (
                    <optgroup key={g} label={g}>
                      {tipos.map((t) => (
                        <option key={t.id} value={t.id}>
                          {t.nombre}
                        </option>
                      ))}
                    </optgroup>
                  ))}
                </Selector>
              )}
            </Campo>
            <Campo etiqueta="Importe gravado 10 %" error={errores.montoGravado10}>
              {(p) => <EntradaGuaranies {...p} valor={g10} alCambiar={setG10} />}
            </Campo>
            <Campo etiqueta="Importe gravado 5 %" error={errores.montoGravado5}>
              {(p) => <EntradaGuaranies {...p} valor={g5} alCambiar={setG5} />}
            </Campo>
            <Campo etiqueta="Importe exento" error={errores.montoExento}>
              {(p) => <EntradaGuaranies {...p} valor={exento} alCambiar={setExento} />}
            </Campo>
            <Campo etiqueta="N.º de comprobante" error={errores.numeroComprobante}>
              {(p) => <Entrada {...p} className="num" inputMode="numeric" value={comprobante} onChange={(e) => setComprobante(e.target.value.replace(/\D/g, ''))} />}
            </Campo>
            <Campo etiqueta="Observaciones" error={errores.observaciones} className="ocupa-todo">
              {(p) => <AreaTexto {...p} maxLength={255} rows={2} value={observaciones} onChange={(e) => setObservaciones(e.target.value)} />}
            </Campo>
          </div>
          <div>
            <Boton type="submit" variante="primario" cargando={crear.isPending} icono={<Save size={16} aria-hidden="true" />}>
              Registrar egreso por {gs(liq.total)}
            </Boton>
          </div>
        </div>
      </Tarjeta>
      <Tarjeta titulo="IVA del comprobante" id="t-iva-egreso">
        <PanelLiquidacion liq={liq} />
        <p className="campo-ayuda" style={{ marginTop: 'var(--esp-2)' }}>
          Los importes se cargan con IVA incluido, como figuran en el comprobante.
        </p>
      </Tarjeta>
    </form>
  );
}

export default function Egresos() {
  const [busqueda, fijar] = useParametrosBusqueda();
  const desde = busqueda.get('desde') ?? haceDias(29);
  const hasta = busqueda.get('hasta') ?? hoy();
  const c = useConsulta<unknown>('egresos', { query: { desde, hasta, porPagina: 200 } });
  return (
    <div className="pagina">
      <CabeceraPagina titulo="Egresos de caja" descripcion="Gastos pagados con el efectivo del turno abierto." />
      <SubnavCaja />
      <NuevoEgreso />
      <section className="tarjeta" aria-label="Filtros">
        <div className="filtros">
          <FiltroFechas desde={desde} hasta={hasta} alCambiar={(r) => fijar(r)} />
        </div>
      </section>
      {c.isError && <ErrorCarga error={c.error} reintentar={() => void c.refetch()} />}
      <section className="tarjeta" aria-label="Egresos del período">
        <TablaGenerica filas={c.data === undefined ? undefined : comoFilas(c.data)} cargando={c.isPending} titulo="Egresos del período" totales vacio="No hay egresos en el período." />
      </section>
    </div>
  );
}
