/** Detalle de presupuesto e impresión; conversión a venta (condición, punto de expedición y cuotas). */
import { zConversionPresupuesto } from '@franco/contratos';
import { sumarDias } from '@franco/dominio';
import { ArrowLeft, Printer, ShoppingCart } from 'lucide-react';
import { useState } from 'react';
import { comoFilas } from '../../api/cliente.ts';
import { useCatalogos, useConsulta, useMutacion } from '../../api/consultas.ts';
import { ErrorCarga } from '../../componentes/estados.tsx';
import { DatosGenericos } from '../../componentes/ResultadoGenerico.tsx';
import { Aviso, Boton, CabeceraPagina, Campo, Dialogo, Entrada, EntradaFecha, Esqueleto, ResumenErrores, Selector, TablaGenerica, Tarjeta, useAvisos } from '../../ds/index.ts';
import { Enlace, navegar } from '../../enrutador.tsx';
import type { PropsPagina } from '../../rutas.tsx';
import { useSesion } from '../../sesion.tsx';
import { hoy } from '../../util/formato.ts';
import { erroresDeServidor, validar, type Errores } from '../../util/formularios.ts';

export default function DetallePresupuesto({ params }: PropsPagina) {
  const { tiene } = useSesion();
  const { avisar } = useAvisos();
  const cat = useCatalogos();
  const c = useConsulta<Record<string, unknown> & { items?: unknown }>('presupuesto', { params: { id: params.id } });
  const [dialogo, setDialogo] = useState(false);
  const [condicionId, setCondicionId] = useState('');
  const [puntoId, setPuntoId] = useState('');
  const [cuotas, setCuotas] = useState('3');
  const [primer, setPrimer] = useState(sumarDias(hoy(), 30));
  const [errores, setErrores] = useState<Errores>({});
  const convertir = useMutacion<{ id?: number; numeroFormateado?: string }, unknown>('presupuestoConvertir', { invalidar: ['presupuestos', 'presupuesto', 'ventas', 'tablero', 'productos'] });
  const puntos = cat.data?.puntosExpedicion.filter((p) => p.activo) ?? [];
  const condicion = cat.data?.condicionesVenta.find((x) => String(x.id) === condicionId);

  const abrir = () => {
    setErrores({});
    setCondicionId(String(cat.data?.condicionesVenta.find((x) => x.tipo === 'contado')?.id ?? ''));
    setPuntoId(puntos[0] ? String(puntos[0].id) : '');
    setDialogo(true);
  };

  const ejecutar = () => {
    const v = validar(zConversionPresupuesto, {
      condicionVentaId: condicionId ? Number(condicionId) : undefined,
      puntoExpedicionId: puntoId ? Number(puntoId) : undefined,
      cuotas: condicion?.tipo === 'credito' ? { cantidad: Number(cuotas), primerVencimiento: primer } : undefined,
    });
    if (!v.ok) {
      setErrores(v.errores);
      return;
    }
    convertir.mutate(
      { cuerpo: v.datos, params: { id: params.id } },
      {
        onSuccess: (r) => {
          setDialogo(false);
          avisar({ tono: 'exito', titulo: 'Presupuesto convertido en venta', texto: r?.numeroFormateado });
          if (r?.id) navegar(`/ventas/${r.id}`);
        },
        onError: (e) => {
          const s = erroresDeServidor(e.detalles);
          setErrores(Object.keys(s).length ? s : { _: e.message });
        },
      },
    );
  };

  if (c.isError) return <ErrorCarga error={c.error} reintentar={() => void c.refetch()} titulo="No se pudo abrir el presupuesto" />;
  if (!c.data) return <Esqueleto lineas={8} />;
  const p = c.data;
  const yaConvertido = Boolean(p.ventaId);

  return (
    <div className="pagina zona-impresion">
      <CabeceraPagina
        titulo={`Presupuesto N.º ${String(p.numero ?? p.id)}`}
        miga={
          <Enlace a="/presupuestos" className="miga no-imprimir">
            <ArrowLeft size={14} aria-hidden="true" /> Presupuestos
          </Enlace>
        }
        acciones={
          <>
            <Boton icono={<Printer size={16} aria-hidden="true" />} onClick={() => window.print()}>
              Imprimir
            </Boton>
            {tiene('ventas.crear') && !yaConvertido && (
              <Boton variante="primario" icono={<ShoppingCart size={16} aria-hidden="true" />} onClick={abrir}>
                Convertir en venta
              </Boton>
            )}
          </>
        }
      />
      {yaConvertido && (
        <Aviso tono="info" titulo="Ya se convirtió en venta">
          <Enlace a={`/ventas/${String(p.ventaId)}`}>Ver la venta N.º {String(p.ventaId)}</Enlace>
        </Aviso>
      )}
      <div className="dos-columnas">
        <Tarjeta titulo="Productos" id="t-items-pres" sinRelleno>
          <TablaGenerica filas={comoFilas(p.items)} titulo="Líneas del presupuesto" totales excluir={['presupuestoId']} />
        </Tarjeta>
        <Tarjeta titulo="Datos" id="t-datos-pres">
          <DatosGenericos objeto={p} excluir={['items']} />
        </Tarjeta>
      </div>
      <Dialogo
        abierto={dialogo}
        alCerrar={() => setDialogo(false)}
        titulo="Convertir en venta"
        descripcion="Se emite el comprobante con los precios del presupuesto y se descuenta el stock."
        pie={
          <>
            <Boton onClick={() => setDialogo(false)}>Volver</Boton>
            <Boton variante="primario" cargando={convertir.isPending} disabled={!puntos.length} onClick={ejecutar}>
              Emitir venta
            </Boton>
          </>
        }
      >
        <ResumenErrores errores={errores} />
        {!puntos.length && <Aviso tono="alerta">No hay un punto de expedición activo: configure la facturación antes de emitir.</Aviso>}
        <Campo etiqueta="Condición de venta" obligatorio error={errores.condicionVentaId}>
          {(pp) => (
            <Selector {...pp} value={condicionId} onChange={(e) => setCondicionId(e.target.value)}>
              {cat.data?.condicionesVenta.map((x) => (
                <option key={x.id} value={x.id}>
                  {x.nombre.trim()}
                </option>
              ))}
            </Selector>
          )}
        </Campo>
        <Campo etiqueta="Punto de expedición" obligatorio error={errores.puntoExpedicionId}>
          {(pp) => (
            <Selector {...pp} value={puntoId} onChange={(e) => setPuntoId(e.target.value)}>
              {puntos.map((x) => (
                <option key={x.id} value={x.id}>
                  {x.establecimiento}-{x.punto} · {x.descripcion}
                </option>
              ))}
            </Selector>
          )}
        </Campo>
        {condicion?.tipo === 'credito' && (
          <div className="rejilla">
            <Campo etiqueta="Cuotas" obligatorio error={errores['cuotas.cantidad']}>
              {(pp) => <Entrada {...pp} type="number" min={1} max={60} value={cuotas} onChange={(e) => setCuotas(e.target.value)} />}
            </Campo>
            <Campo etiqueta="Primer vencimiento" obligatorio error={errores['cuotas.primerVencimiento']}>
              {(pp) => <EntradaFecha {...pp} value={primer} min={hoy()} onChange={(e) => setPrimer(e.target.value)} />}
            </Campo>
          </div>
        )}
      </Dialogo>
    </div>
  );
}
