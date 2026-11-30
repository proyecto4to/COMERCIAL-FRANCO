/** Nueva compra: proveedor, factura, condición y líneas a costo; opcionalmente actualiza el precio de compra. */
import { zCompra, type CompraEntrada } from '@franco/contratos';
import { Save } from 'lucide-react';
import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { useCatalogos, useMutacion } from '../../api/consultas.ts';
import { buscarProveedores, type ProveedorResumen } from '../../componentes/busquedas.ts';
import { EditorLineas, lineasParaEnviar, type LineaEditable } from '../../componentes/EditorLineas.tsx';
import { liquidarLineas, PanelLiquidacion } from '../../componentes/Liquidacion.tsx';
import { AreaTexto, Boton, BuscadorCombo, CabeceraPagina, Campo, Casilla, Entrada, EntradaFecha, Radio, ResumenErrores, Selector, Tarjeta, useAvisos } from '../../ds/index.ts';
import { navegar } from '../../enrutador.tsx';
import { gs, hoy } from '../../util/formato.ts';
import { erroresDeServidor, validar, type Errores } from '../../util/formularios.ts';

export default function NuevaCompra() {
  const { avisar } = useAvisos();
  const cat = useCatalogos();
  const [proveedor, setProveedor] = useState<ProveedorResumen | null>(null);
  const [numero, setNumero] = useState('');
  const [fecha, setFecha] = useState(hoy());
  const [condicion, setCondicion] = useState<'contado' | 'credito'>('contado');
  const [condicionVentaId, setCondicionVentaId] = useState('');
  const [lineas, setLineas] = useState<LineaEditable[]>([]);
  const [actualizar, setActualizar] = useState(true);
  const [observaciones, setObservaciones] = useState('');
  const [errores, setErrores] = useState<Errores>({});
  const crear = useMutacion<{ id?: number }, CompraEntrada>('compraCrear', { invalidar: ['compras', 'productos', 'producto'] });
  const condiciones = useMemo(() => cat.data?.condicionesVenta.filter((c) => c.tipo === condicion) ?? [], [cat.data, condicion]);

  useEffect(() => {
    if (!condiciones.some((c) => String(c.id) === condicionVentaId)) setCondicionVentaId(condiciones[0] ? String(condiciones[0].id) : '');
  }, [condiciones, condicionVentaId]);

  const liq = useMemo(() => liquidarLineas(lineas), [lineas]);

  const guardar = (e: FormEvent) => {
    e.preventDefault();
    const v = validar(zCompra, {
      proveedorId: proveedor?.id,
      numero: numero ? Number(numero.replace(/\D/g, '')) : undefined,
      fecha,
      condicion,
      condicionVentaId: condicionVentaId ? Number(condicionVentaId) : undefined,
      items: lineasParaEnviar(lineas),
      actualizarPrecioCompra: actualizar,
      observaciones: observaciones.trim() || undefined,
    });
    const errs: Errores = v.ok ? {} : { ...v.errores };
    if (!proveedor) errs.proveedorId = 'Elija el proveedor';
    if (!lineas.length) errs.items = 'Agregue al menos un producto';
    setErrores(errs);
    if (!v.ok || Object.keys(errs).length) return;
    crear.mutate(
      { cuerpo: v.datos },
      {
        onSuccess: (r) => {
          avisar({ tono: 'exito', titulo: 'Compra registrada', texto: `Factura ${v.datos.numero} · ${gs(liq.total)}` });
          navegar(r?.id ? `/compras/${r.id}` : '/compras');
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
      <CabeceraPagina titulo="Nueva compra" descripcion="Cargue la factura del proveedor. El stock entra al confirmar." />
      <form className="pdv" onSubmit={guardar} noValidate aria-label="Compra">
        <Tarjeta titulo="Productos" id="t-lineas-compra">
          <EditorLineas lineas={lineas} alCambiar={setLineas} modo="compra" maxLineas={200} errores={errores} />
        </Tarjeta>
        <div className="pdv-panel">
          <div className="total-grande">
            <span id="total-compra">Total de la factura</span>
            <output aria-labelledby="total-compra" aria-live="off">
              {gs(liq.total)}
            </output>
          </div>
          <ResumenErrores errores={errores._ ? { _: errores._ } : {}} />
          <Tarjeta titulo="Factura del proveedor" id="t-factura">
            <div className="pila">
              <BuscadorCombo<ProveedorResumen>
                etiqueta="Proveedor"
                obligatorio
                claveCache="proveedores-compra"
                buscar={(q, s) => buscarProveedores(q, s)}
                aOpcion={(p) => ({ id: p.id, texto: p.nombre, detalle: p.ruc ?? '' })}
                alSeleccionar={setProveedor}
                valorInicial={proveedor?.nombre ?? ''}
                error={errores.proveedorId}
              />
              <div className="rejilla" style={{ ['--rejilla-min' as string]: '9rem' }}>
                <Campo etiqueta="N.º de factura" obligatorio error={errores.numero}>
                  {(p) => <Entrada {...p} className="num" inputMode="numeric" value={numero} onChange={(e) => setNumero(e.target.value.replace(/[^\d]/g, ''))} />}
                </Campo>
                <Campo etiqueta="Fecha" obligatorio error={errores.fecha}>
                  {(p) => <EntradaFecha {...p} value={fecha} max={hoy()} onChange={(e) => setFecha(e.target.value)} />}
                </Campo>
              </div>
              <fieldset className="grupo-opciones">
                <legend>Condición</legend>
                <div className="opciones-en-linea">
                  <Radio name="condicion" etiqueta="Contado" checked={condicion === 'contado'} onChange={() => setCondicion('contado')} />
                  <Radio name="condicion" etiqueta="Crédito" checked={condicion === 'credito'} onChange={() => setCondicion('credito')} />
                </div>
              </fieldset>
              <Campo etiqueta="Condición de pago" obligatorio error={errores.condicionVentaId}>
                {(p) => (
                  <Selector {...p} value={condicionVentaId} onChange={(e) => setCondicionVentaId(e.target.value)}>
                    {!condiciones.length && <option value="">No hay condiciones de este tipo</option>}
                    {condiciones.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.nombre.trim()}
                      </option>
                    ))}
                  </Selector>
                )}
              </Campo>
              <Casilla etiqueta="Actualizar el costo de los productos con estos precios" checked={actualizar} onChange={(e) => setActualizar(e.target.checked)} />
              <Campo etiqueta="Observaciones" error={errores.observaciones}>
                {(p) => <AreaTexto {...p} maxLength={150} rows={2} value={observaciones} onChange={(e) => setObservaciones(e.target.value)} />}
              </Campo>
            </div>
          </Tarjeta>
          <Tarjeta titulo="IVA de la compra" id="t-iva-compra">
            <PanelLiquidacion liq={liq} />
          </Tarjeta>
          <Boton type="submit" variante="primario" tamano="grande" cargando={crear.isPending} icono={<Save size={18} aria-hidden="true" />}>
            Registrar compra
          </Boton>
        </div>
      </form>
    </div>
  );
}
