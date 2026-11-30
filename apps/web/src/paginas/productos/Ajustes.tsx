/** Ajustes de stock: alta (entrada o salida, con motivo y líneas) e historial del período. */
import { zAjuste, type AjusteEntrada } from '@franco/contratos';
import { Save } from 'lucide-react';
import { useRef, useState, type FormEvent } from 'react';
import { comoFilas } from '../../api/cliente.ts';
import { useCatalogos, useConsulta, useMutacion } from '../../api/consultas.ts';
import { EditorLineas, lineasParaEnviar, type LineaEditable } from '../../componentes/EditorLineas.tsx';
import { ErrorCarga } from '../../componentes/estados.tsx';
import { FiltroFechas } from '../../componentes/FiltroFechas.tsx';
import { AreaTexto, Boton, CabeceraPagina, Campo, PanelPestana, Pestanas, Radio, ResumenErrores, Selector, TablaGenerica, Tarjeta, useAvisos } from '../../ds/index.ts';
import { useParametrosBusqueda } from '../../enrutador.tsx';
import { haceDias, hoy } from '../../util/formato.ts';
import { erroresDeServidor, validar, type Errores } from '../../util/formularios.ts';

function NuevoAjuste() {
  const { avisar } = useAvisos();
  const cat = useCatalogos();
  const [signo, setSigno] = useState<1 | -1>(1);
  const [motivoId, setMotivoId] = useState('');
  const [descripcion, setDescripcion] = useState('');
  const [lineas, setLineas] = useState<LineaEditable[]>([]);
  const [errores, setErrores] = useState<Errores>({});
  const refBuscador = useRef<HTMLInputElement>(null);
  const crear = useMutacion<{ id?: number; numero?: number }, AjusteEntrada>('ajusteCrear', { invalidar: ['ajustes', 'productos', 'producto', 'productoMovimientos'] });
  const motivos = cat.data?.motivosAjuste.filter((m) => m.signo === signo) ?? [];

  const guardar = (e: FormEvent) => {
    e.preventDefault();
    const v = validar(zAjuste, { signo, motivoId: motivoId ? Number(motivoId) : undefined, descripcion, items: lineasParaEnviar(lineas, false) });
    if (!v.ok) {
      setErrores(lineas.length ? v.errores : { ...v.errores, items: 'Agregue al menos un producto' });
      return;
    }
    setErrores({});
    crear.mutate(
      { cuerpo: v.datos },
      {
        onSuccess: (r) => {
          avisar({ tono: 'exito', titulo: signo === 1 ? 'Entrada de stock registrada' : 'Salida de stock registrada', texto: r?.numero ? `Ajuste N.º ${r.numero}` : undefined });
          setLineas([]);
          setDescripcion('');
          refBuscador.current?.focus();
        },
        onError: (err) => {
          const s = erroresDeServidor(err.detalles);
          setErrores(Object.keys(s).length ? s : { _: err.message });
        },
      },
    );
  };

  return (
    <form className="pila" onSubmit={guardar} noValidate>
      <ResumenErrores errores={errores._ ? { _: errores._ } : {}} />
      <Tarjeta titulo="Tipo y motivo" id="t-tipo" nivel={2}>
        <div className="rejilla rejilla-2">
          <fieldset className="grupo-opciones">
            <legend>Tipo de ajuste</legend>
            <div className="opciones-en-linea">
              <Radio name="signo" etiqueta="Entrada (suma stock)" checked={signo === 1} onChange={() => { setSigno(1); setMotivoId(''); }} />
              <Radio name="signo" etiqueta="Salida (resta stock)" checked={signo === -1} onChange={() => { setSigno(-1); setMotivoId(''); }} />
            </div>
          </fieldset>
          <Campo etiqueta="Motivo" error={errores.motivoId}>
            {(p) => (
              <Selector {...p} value={motivoId} onChange={(e) => setMotivoId(e.target.value)}>
                <option value="">Sin motivo de catálogo</option>
                {motivos.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.nombre}
                  </option>
                ))}
              </Selector>
            )}
          </Campo>
          <Campo etiqueta="Descripción" obligatorio error={errores.descripcion} className="ocupa-todo" ayuda="Explique el motivo: rotura, vencimiento, inventario, regalo…">
            {(p) => <AreaTexto {...p} maxLength={150} rows={2} value={descripcion} onChange={(e) => setDescripcion(e.target.value)} />}
          </Campo>
        </div>
      </Tarjeta>
      <Tarjeta titulo="Productos" id="t-lineas-ajuste" nivel={2}>
        <EditorLineas lineas={lineas} alCambiar={setLineas} modo="ajuste" refBuscador={refBuscador} maxLineas={200} errores={errores} />
      </Tarjeta>
      <div>
        <Boton type="submit" variante="primario" cargando={crear.isPending} icono={<Save size={16} aria-hidden="true" />}>
          Registrar ajuste
        </Boton>
      </div>
    </form>
  );
}

function Historial() {
  const [busqueda, fijar] = useParametrosBusqueda();
  const desde = busqueda.get('desde') ?? haceDias(29);
  const hasta = busqueda.get('hasta') ?? hoy();
  const c = useConsulta<unknown>('ajustes', { query: { desde, hasta, porPagina: 200 } });
  return (
    <div className="pila">
      <section className="tarjeta" aria-label="Filtros">
        <div className="filtros">
          <FiltroFechas desde={desde} hasta={hasta} alCambiar={(r) => fijar(r)} />
        </div>
      </section>
      {c.isError && <ErrorCarga error={c.error} reintentar={() => void c.refetch()} />}
      <section className="tarjeta" aria-label="Ajustes del período">
        <TablaGenerica filas={c.data === undefined ? undefined : comoFilas(c.data)} cargando={c.isPending} titulo="Ajustes de stock del período" vacio="No hay ajustes en el período." />
      </section>
    </div>
  );
}

export default function Ajustes() {
  const [busqueda, fijar] = useParametrosBusqueda();
  const vista = busqueda.get('vista') === 'historial' ? 'historial' : 'nuevo';
  return (
    <div className="pagina">
      <CabeceraPagina titulo="Ajustes de stock" descripcion="Cada ajuste deja un movimiento en el libro de stock del producto." />
      <Pestanas
        idBase="ajustes"
        etiqueta="Ajustes de stock"
        activa={vista}
        alCambiar={(id) => fijar({ vista: id === 'historial' ? 'historial' : null })}
        pestanas={[
          { id: 'nuevo', etiqueta: 'Nuevo ajuste' },
          { id: 'historial', etiqueta: 'Historial' },
        ]}
      />
      <PanelPestana idBase="ajustes" id="nuevo" activa={vista}>
        <NuevoAjuste />
      </PanelPestana>
      <PanelPestana idBase="ajustes" id="historial" activa={vista}>
        <Historial />
      </PanelPestana>
    </div>
  );
}
