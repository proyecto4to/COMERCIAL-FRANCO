/**
 * Nueva venta (punto de venta). Atajos: F2 buscar producto · F9 confirmar · Esc cancelar.
 * Totales e IVA se calculan en vivo con las reglas del dominio; el servidor vuelve a validar todo.
 */
import { zVenta, type ClienteResumen, type VentaEntrada } from '@franco/contratos';
import { generarPlan, sumarDias, validarVenta } from '@franco/dominio';
import { CircleCheck, X } from 'lucide-react';
import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import { useCatalogos, useMutacion } from '../../api/consultas.ts';
import { buscarClientes } from '../../componentes/busquedas.ts';
import { EditorLineas, importeDe, lineasParaEnviar, type LineaEditable } from '../../componentes/EditorLineas.tsx';
import { ErrorCarga } from '../../componentes/estados.tsx';
import { liquidarLineas, PanelLiquidacion } from '../../componentes/Liquidacion.tsx';
import {
  AreaTexto, Aviso, Boton, BotonEnlace, BuscadorCombo, CabeceraPagina, Campo, Cargando, Dialogo, Entrada, EntradaFecha, ResumenErrores, Selector, Tarjeta, useAvisos,
} from '../../ds/index.ts';
import { navegar } from '../../enrutador.tsx';
import { useSesion } from '../../sesion.tsx';
import { formatearFecha, gs, hoy } from '../../util/formato.ts';
import { erroresDeServidor, validar, type Errores } from '../../util/formularios.ts';

interface RespuestaVenta { id: number; numero?: number; numeroFormateado?: string; total?: number; avisos?: string[] }

export default function NuevaVenta() {
  const { tiene } = useSesion();
  const { avisar } = useAvisos();
  const cat = useCatalogos();
  const [lineas, setLineas] = useState<LineaEditable[]>([]);
  const [cliente, setCliente] = useState<ClienteResumen | null>(null);
  const [condicionId, setCondicionId] = useState<number | ''>('');
  const [vendedorId, setVendedorId] = useState<number | ''>('');
  const [puntoId, setPuntoId] = useState<number | ''>('');
  const [cuotas, setCuotas] = useState('3');
  const [primerVencimiento, setPrimerVencimiento] = useState('');
  const [observaciones, setObservaciones] = useState('');
  const [errores, setErrores] = useState<Errores>({});
  const [descartar, setDescartar] = useState(false);
  const refBuscador = useRef<HTMLInputElement>(null);
  const crear = useMutacion<RespuestaVenta, VentaEntrada>('ventaCrear', { invalidar: ['ventas', 'tablero', 'productos', 'turno', 'clienteCuenta', 'deudores'] });

  const puntosActivos = useMemo(() => cat.data?.puntosExpedicion.filter((p) => p.activo) ?? [], [cat.data]);
  const condicion = cat.data?.condicionesVenta.find((c) => c.id === condicionId);
  const esCredito = condicion?.tipo === 'credito';

  // Valores por defecto al cargar los catálogos: contado y el primer punto de expedición activo.
  useEffect(() => {
    if (!cat.data) return;
    if (condicionId === '') setCondicionId(cat.data.condicionesVenta.find((c) => c.tipo === 'contado')?.id ?? cat.data.condicionesVenta[0]?.id ?? '');
    if (puntoId === '' && puntosActivos[0]) setPuntoId(puntosActivos[0].id);
  }, [cat.data, condicionId, puntoId, puntosActivos]);

  useEffect(() => {
    if (esCredito && !primerVencimiento) setPrimerVencimiento(sumarDias(hoy(), condicion?.dias ?? 30));
  }, [esCredito, condicion?.dias, primerVencimiento]);

  const liq = useMemo(() => liquidarLineas(lineas), [lineas]);
  const total = liq.total;
  const lineasIncompletas = lineas.some((l) => importeDe(l) === null);
  const problemas = useMemo(
    () => validarVenta(lineas.map((l) => ({ productoId: l.productoId, cantidad: Number(l.cantidadTexto.replace(',', '.')) || 0, precioUnitario: l.precioUnitario ?? 0, precioMinimo: l.precioMinimo, tasa: l.tasa })), { puedeAutorizarPrecio: tiene('productos.precios') }),
    [lineas, tiene],
  );
  const bajoMinimoSinPermiso = problemas.some((p) => p.codigo === 'precio_minimo');

  const plan = useMemo(() => {
    if (!esCredito || total <= 0 || !primerVencimiento) return null;
    try {
      return generarPlan({ total, cantidad: Number(cuotas), primerVencimiento });
    } catch {
      return null;
    }
  }, [esCredito, total, cuotas, primerVencimiento]);

  const confirmar = () => {
    if (crear.isPending) return;
    const datos = {
      clienteId: cliente?.id,
      condicionVentaId: condicionId === '' ? undefined : condicionId,
      vendedorId: vendedorId === '' ? undefined : vendedorId,
      puntoExpedicionId: puntoId === '' ? undefined : puntoId,
      items: lineasParaEnviar(lineas),
      cuotas: esCredito ? { cantidad: Number(cuotas), primerVencimiento } : undefined,
      observaciones: observaciones.trim() || undefined,
    };
    const v = validar(zVenta, datos);
    const errs: Errores = v.ok ? {} : { ...v.errores };
    if (!cliente) errs.clienteId = 'Elija el cliente';
    if (puntoId === '') errs.puntoExpedicionId = 'No hay un punto de expedición activo';
    if (!lineas.length) errs.items = 'Agregue al menos un producto';
    if (bajoMinimoSinPermiso) errs._ = 'Hay precios por debajo del mínimo: requieren autorización de un usuario con permiso de precios.';
    setErrores(errs);
    if (!v.ok || Object.keys(errs).length) {
      avisar({ tono: 'alerta', titulo: 'Revise la venta', texto: Object.values(errs)[0] });
      return;
    }
    crear.mutate(
      { cuerpo: v.datos },
      {
        onSuccess: (r) => {
          avisar({ tono: 'exito', titulo: 'Venta registrada', texto: r?.numeroFormateado ? `Comprobante ${r.numeroFormateado}${r.total !== undefined ? ` · ${gs(r.total)}` : ''}` : undefined });
          // Avisos del servidor que no impiden la venta (p. ej. stock que queda negativo).
          for (const a of r?.avisos ?? []) avisar({ tono: 'alerta', titulo: 'Aviso', texto: a });
          if (r?.id) navegar(`/ventas/${r.id}`);
          else {
            setLineas([]);
            setCliente(null);
          }
        },
        onError: (e) => {
          const deServidor = erroresDeServidor(e.detalles);
          setErrores(Object.keys(deServidor).length ? deServidor : { _: e.message });
          avisar({ tono: 'peligro', titulo: 'No se registró la venta', texto: e.message });
        },
      },
    );
  };

  const cancelar = () => {
    if (lineas.length) setDescartar(true);
    else navegar(tiene('ventas.ver') ? '/ventas' : '/');
  };

  // Atajos de teclado globales de la pantalla.
  const refAcciones = useRef({ confirmar, cancelar });
  refAcciones.current = { confirmar, cancelar };
  useEffect(() => {
    const alTeclado = (e: KeyboardEvent) => {
      if (document.querySelector('dialog[open]')) return;
      if (e.key === 'F2') {
        e.preventDefault();
        refBuscador.current?.focus();
      } else if (e.key === 'F9') {
        e.preventDefault();
        refAcciones.current.confirmar();
      } else if (e.key === 'Escape') {
        refAcciones.current.cancelar();
      }
    };
    window.addEventListener('keydown', alTeclado);
    return () => window.removeEventListener('keydown', alTeclado);
  }, []);

  const enviar = (e: FormEvent) => {
    e.preventDefault();
    confirmar();
  };

  if (cat.isPending) return <Cargando texto="Preparando el punto de venta…" />;
  if (cat.isError) return <ErrorCarga error={cat.error} reintentar={() => void cat.refetch()} />;

  return (
    <div className="pagina">
      <CabeceraPagina
        titulo="Nueva venta"
        descripcion="Escanee o busque productos; el total y el IVA se calculan en vivo."
        acciones={
          <p className="atajos" aria-label="Atajos de teclado">
            <span>
              <kbd>F2</kbd> buscar producto
            </span>
            <span>
              <kbd>F9</kbd> confirmar
            </span>
            <span>
              <kbd>Esc</kbd> cancelar
            </span>
          </p>
        }
      />
      {!puntosActivos.length && (
        <Aviso tono="alerta" titulo="No hay un punto de expedición activo" accion={tiene('admin.empresa') && <BotonEnlace a="/admin/empresa" tamano="compacto">Configurar facturación</BotonEnlace>}>
          Para emitir comprobantes, un administrador debe cargar el timbrado vigente y el próximo número de factura, y activar el punto de expedición.
        </Aviso>
      )}
      <form className="pdv" onSubmit={enviar} noValidate aria-label="Venta">
        <div className="pila">
          <Tarjeta titulo="Productos" id="t-productos">
            <EditorLineas lineas={lineas} alCambiar={setLineas} modo="venta" refBuscador={refBuscador} errores={errores} />
          </Tarjeta>
        </div>
        <div className="pdv-panel">
          <div className="total-grande">
            <span id="etiqueta-total">Total a cobrar</span>
            <output aria-labelledby="etiqueta-total" aria-live="off">
              {gs(total)}
            </output>
            <span>
              {lineas.length} {lineas.length === 1 ? 'línea' : 'líneas'}
              {lineasIncompletas ? ' · hay líneas incompletas' : ''}
            </span>
          </div>
          <ResumenErrores errores={errores._ ? { _: errores._ } : {}} />
          <Tarjeta titulo="Cliente y condiciones" id="t-cliente" nivel={2}>
            <div className="pila">
              <BuscadorCombo<ClienteResumen>
                etiqueta="Cliente"
                obligatorio
                claveCache="clientes-venta"
                buscar={(q, s) => buscarClientes(q, s)}
                aOpcion={(c) => ({ id: c.id, texto: c.nombre, detalle: `${c.ruc ?? 'sin RUC'}${c.saldo ? ` · debe ${gs(c.saldo)}` : ''}` })}
                alSeleccionar={setCliente}
                valorInicial={cliente?.nombre ?? ''}
                error={errores.clienteId}
                placeholder="Nombre, RUC o CI"
                ayuda={
                  tiene('clientes.editar') ? (
                    <a href="/clientes/nuevo" target="_blank" rel="noopener">
                      Alta de cliente (se abre en otra pestaña)
                    </a>
                  ) : undefined
                }
              />
              {cliente && (
                <dl className="datos texto-pequeno">
                  <dt>RUC / CI</dt>
                  <dd>{cliente.ruc ?? '—'}</dd>
                  <dt>Saldo pendiente</dt>
                  <dd>{gs(cliente.saldo)}</dd>
                </dl>
              )}
              {cliente?.suspendido && (
                <Aviso tono="alerta" titulo="Cliente suspendido">
                  Verifique antes de venderle a crédito.
                </Aviso>
              )}
              <Campo etiqueta="Condición de venta" obligatorio error={errores.condicionVentaId}>
                {(p) => (
                  <Selector {...p} value={condicionId} onChange={(e) => setCondicionId(e.target.value ? Number(e.target.value) : '')}>
                    {cat.data.condicionesVenta.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.nombre.trim()} ({c.tipo === 'credito' ? 'crédito' : 'contado'})
                      </option>
                    ))}
                  </Selector>
                )}
              </Campo>
              {esCredito && (
                <fieldset className="grupo-opciones">
                  <legend>Plan de cuotas</legend>
                  <div className="rejilla" style={{ ['--rejilla-min' as string]: '8rem' }}>
                    <Campo etiqueta="Cuotas" obligatorio error={errores['cuotas.cantidad']}>
                      {(p) => <Entrada {...p} type="number" min={1} max={60} inputMode="numeric" value={cuotas} onChange={(e) => setCuotas(e.target.value)} />}
                    </Campo>
                    <Campo etiqueta="Primer vencimiento" obligatorio error={errores['cuotas.primerVencimiento']}>
                      {(p) => <EntradaFecha {...p} value={primerVencimiento} min={hoy()} onChange={(e) => setPrimerVencimiento(e.target.value)} />}
                    </Campo>
                  </div>
                  {plan && (
                    <table className="tabla tabla-compacta" style={{ marginTop: 'var(--esp-2)' }}>
                      <caption className="sr">Vista previa del plan de cuotas</caption>
                      <thead>
                        <tr>
                          <th scope="col">Cuota</th>
                          <th scope="col">Vence</th>
                          <th scope="col" className="num">
                            Monto
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {plan.slice(0, 12).map((c) => (
                          <tr key={c.numero}>
                            <td>{c.numero}</td>
                            <td>{formatearFecha(c.vencimiento)}</td>
                            <td className="num">{gs(c.monto)}</td>
                          </tr>
                        ))}
                        {plan.length > 12 && (
                          <tr>
                            <td colSpan={3} className="texto-secundario">
                              … y {plan.length - 12} cuotas más.
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  )}
                  <p className="campo-ayuda">Intereses por atraso: 3 % moratorio y 0,2 % diario punitorio sobre el monto de la cuota.</p>
                </fieldset>
              )}
              <div className="rejilla" style={{ ['--rejilla-min' as string]: '10rem' }}>
                <Campo etiqueta="Vendedor" error={errores.vendedorId}>
                  {(p) => (
                    <Selector {...p} value={vendedorId} onChange={(e) => setVendedorId(e.target.value === '' ? '' : Number(e.target.value))}>
                      <option value="">Sin vendedor</option>
                      {cat.data.vendedores
                        .filter((v) => v.activo)
                        .map((v) => (
                          <option key={v.id} value={v.id}>
                            {v.nombre}
                          </option>
                        ))}
                    </Selector>
                  )}
                </Campo>
                <Campo etiqueta="Punto de expedición" obligatorio error={errores.puntoExpedicionId}>
                  {(p) => (
                    <Selector {...p} value={puntoId} disabled={!puntosActivos.length} onChange={(e) => setPuntoId(e.target.value ? Number(e.target.value) : '')}>
                      {!puntosActivos.length && <option value="">Ninguno activo</option>}
                      {puntosActivos.map((pt) => (
                        <option key={pt.id} value={pt.id}>
                          {pt.establecimiento}-{pt.punto} · {pt.descripcion}
                        </option>
                      ))}
                    </Selector>
                  )}
                </Campo>
              </div>
              <Campo etiqueta="Observaciones" error={errores.observaciones}>
                {(p) => <AreaTexto {...p} maxLength={150} rows={2} value={observaciones} onChange={(e) => setObservaciones(e.target.value)} />}
              </Campo>
            </div>
          </Tarjeta>
          <Tarjeta titulo="IVA incluido" id="t-iva" nivel={2}>
            <PanelLiquidacion liq={liq} />
          </Tarjeta>
          <div className="grupo-botones">
            <Boton type="submit" variante="primario" tamano="grande" cargando={crear.isPending} icono={<CircleCheck size={18} aria-hidden="true" />} aria-label={`Confirmar F9: venta por ${gs(total)}`}>
              Confirmar <kbd>F9</kbd>
            </Boton>
            <Boton tamano="grande" icono={<X size={18} aria-hidden="true" />} onClick={cancelar}>
              Cancelar <kbd>Esc</kbd>
            </Boton>
          </div>
        </div>
      </form>
      <Dialogo
        abierto={descartar}
        alCerrar={() => setDescartar(false)}
        titulo="¿Descartar esta venta?"
        descripcion="Se perderán los productos cargados. La venta todavía no se registró."
        pie={
          <>
            <Boton onClick={() => setDescartar(false)} autoFocus>
              Seguir con la venta
            </Boton>
            <Boton
              variante="peligro"
              onClick={() => {
                setDescartar(false);
                setLineas([]);
                setCliente(null);
                setErrores({});
                refBuscador.current?.focus();
              }}
            >
              Descartar
            </Boton>
          </>
        }
      >
        <p>
          {lineas.length} {lineas.length === 1 ? 'línea' : 'líneas'} por {gs(total)}.
        </p>
      </Dialogo>
    </div>
  );
}
