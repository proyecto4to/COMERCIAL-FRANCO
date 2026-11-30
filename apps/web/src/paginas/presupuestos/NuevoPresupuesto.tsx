/** Nuevo presupuesto: cliente, vendedor y líneas con precio (incluye vista previa en cuotas). */
import { zPresupuesto, type ClienteResumen, type PresupuestoEntrada } from '@franco/contratos';
import { generarPlan, sumarMeses } from '@franco/dominio';
import { Save } from 'lucide-react';
import { useMemo, useState, type FormEvent } from 'react';
import { useCatalogos, useMutacion } from '../../api/consultas.ts';
import { buscarClientes } from '../../componentes/busquedas.ts';
import { EditorLineas, lineasParaEnviar, type LineaEditable } from '../../componentes/EditorLineas.tsx';
import { liquidarLineas, PanelLiquidacion } from '../../componentes/Liquidacion.tsx';
import { AreaTexto, Boton, BuscadorCombo, CabeceraPagina, Campo, Entrada, ResumenErrores, Selector, Tarjeta, useAvisos } from '../../ds/index.ts';
import { navegar } from '../../enrutador.tsx';
import { gs, hoy } from '../../util/formato.ts';
import { erroresDeServidor, validar, type Errores } from '../../util/formularios.ts';

export default function NuevoPresupuesto() {
  const { avisar } = useAvisos();
  const cat = useCatalogos();
  const [cliente, setCliente] = useState<ClienteResumen | null>(null);
  const [vendedorId, setVendedorId] = useState('');
  const [lineas, setLineas] = useState<LineaEditable[]>([]);
  const [observaciones, setObservaciones] = useState('');
  const [cuotas, setCuotas] = useState('6');
  const [errores, setErrores] = useState<Errores>({});
  const crear = useMutacion<{ id?: number; numero?: number }, PresupuestoEntrada>('presupuestoCrear', { invalidar: ['presupuestos'] });
  const liq = useMemo(() => liquidarLineas(lineas), [lineas]);
  const plan = useMemo(() => {
    try {
      return liq.total > 0 ? generarPlan({ total: liq.total, cantidad: Number(cuotas), primerVencimiento: sumarMeses(hoy(), 1) }) : null;
    } catch {
      return null;
    }
  }, [liq.total, cuotas]);
  const vendedores = cat.data?.vendedores.filter((v) => v.activo) ?? [];

  const guardar = (e: FormEvent) => {
    e.preventDefault();
    const v = validar(zPresupuesto, {
      clienteId: cliente?.id,
      vendedorId: vendedorId === '' ? (vendedores.some((x) => x.id === 0) ? 0 : undefined) : Number(vendedorId),
      items: lineasParaEnviar(lineas),
      observaciones: observaciones.trim() || undefined,
    });
    const errs: Errores = v.ok ? {} : { ...v.errores };
    if (!cliente) errs.clienteId = 'Elija el cliente';
    if (!lineas.length) errs.items = 'Agregue al menos un producto';
    setErrores(errs);
    if (!v.ok || Object.keys(errs).length) return;
    crear.mutate(
      { cuerpo: v.datos },
      {
        onSuccess: (r) => {
          avisar({ tono: 'exito', titulo: 'Presupuesto guardado', texto: r?.numero ? `N.º ${r.numero}` : undefined });
          navegar(r?.id ? `/presupuestos/${r.id}` : '/presupuestos');
        },
        onError: (err) => {
          const s = erroresDeServidor(err.detalles);
          setErrores(Object.keys(s).length ? s : { _: err.message });
        },
      },
    );
  };

  return (
    <div className="pagina">
      <CabeceraPagina titulo="Nuevo presupuesto" descripcion="No mueve stock ni caja: es una cotización que luego puede convertirse en venta." />
      <form className="pdv" onSubmit={guardar} noValidate aria-label="Presupuesto">
        <Tarjeta titulo="Productos" id="t-lineas-pres">
          <EditorLineas lineas={lineas} alCambiar={setLineas} modo="presupuesto" errores={errores} />
        </Tarjeta>
        <div className="pdv-panel">
          <div className="total-grande">
            <span id="total-pres">Total del presupuesto</span>
            <output aria-labelledby="total-pres" aria-live="off">
              {gs(liq.total)}
            </output>
          </div>
          <ResumenErrores errores={errores._ ? { _: errores._ } : {}} />
          <Tarjeta titulo="Cliente" id="t-cliente-pres">
            <div className="pila">
              <BuscadorCombo<ClienteResumen>
                etiqueta="Cliente"
                obligatorio
                claveCache="clientes-presupuesto"
                buscar={(q, s) => buscarClientes(q, s)}
                aOpcion={(c) => ({ id: c.id, texto: c.nombre, detalle: c.ruc ?? '' })}
                alSeleccionar={setCliente}
                valorInicial={cliente?.nombre ?? ''}
                error={errores.clienteId}
              />
              <Campo etiqueta="Vendedor" obligatorio error={errores.vendedorId}>
                {(p) => (
                  <Selector {...p} value={vendedorId} onChange={(e) => setVendedorId(e.target.value)}>
                    <option value="">Elija…</option>
                    {vendedores.map((v) => (
                      <option key={v.id} value={v.id}>
                        {v.nombre}
                      </option>
                    ))}
                  </Selector>
                )}
              </Campo>
              <Campo etiqueta="Observaciones" error={errores.observaciones}>
                {(p) => <AreaTexto {...p} maxLength={150} rows={2} value={observaciones} onChange={(e) => setObservaciones(e.target.value)} />}
              </Campo>
            </div>
          </Tarjeta>
          <Tarjeta titulo="Referencia en cuotas" id="t-cuotas-pres">
            <div className="pila">
              <Campo etiqueta="Cantidad de cuotas (solo para informar al cliente)">
                {(p) => <Entrada {...p} type="number" min={1} max={60} value={cuotas} onChange={(e) => setCuotas(e.target.value)} />}
              </Campo>
              {plan && (
                <p>
                  {plan.length} cuotas de <strong>{gs(plan[0].monto)}</strong>
                  {plan[plan.length - 1].monto !== plan[0].monto ? ` (la última de ${gs(plan[plan.length - 1].monto)})` : ''}, sin intereses de financiación.
                </p>
              )}
            </div>
          </Tarjeta>
          <Tarjeta titulo="IVA incluido" id="t-iva-pres">
            <PanelLiquidacion liq={liq} />
          </Tarjeta>
          <Boton type="submit" variante="primario" tamano="grande" cargando={crear.isPending} icono={<Save size={18} aria-hidden="true" />}>
            Guardar presupuesto
          </Boton>
        </div>
      </form>
    </div>
  );
}
