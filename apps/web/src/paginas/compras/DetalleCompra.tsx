/** Detalle de una compra: datos de la factura, líneas, acceso al pago si está pendiente y anulación (devuelve el stock). */
import { ArrowLeft, Ban, Coins, Printer } from 'lucide-react';
import { useState } from 'react';
import { comoFilas } from '../../api/cliente.ts';
import { useConsulta, useMutacion } from '../../api/consultas.ts';
import { ErrorCarga, InsigniaEstado } from '../../componentes/estados.tsx';
import { DatosGenericos } from '../../componentes/ResultadoGenerico.tsx';
import { Boton, BotonEnlace, CabeceraPagina, Campo, Dialogo, Entrada, Esqueleto, ResumenErrores, TablaGenerica, Tarjeta, useAvisos } from '../../ds/index.ts';
import { Enlace } from '../../enrutador.tsx';
import type { PropsPagina } from '../../rutas.tsx';
import { useSesion } from '../../sesion.tsx';
import { rutaPagar, type CompraFila } from './tipos.ts';

export default function DetalleCompra({ params }: PropsPagina) {
  const { tiene } = useSesion();
  const { avisar } = useAvisos();
  const c = useConsulta<CompraFila & { items?: unknown }>('compra', { params: { id: params.id } });
  const [anulando, setAnulando] = useState(false);
  const [motivo, setMotivo] = useState('');
  const [error, setError] = useState('');
  const anular = useMutacion<{ avisos?: string[] }, { motivo: string }>('compraAnular', { invalidar: ['compra', 'compras', 'productos', 'producto'] });
  if (c.isError) return <ErrorCarga error={c.error} reintentar={() => void c.refetch()} titulo="No se pudo abrir la compra" />;
  if (!c.data) return <Esqueleto lineas={8} />;
  const compra = c.data;
  const items = comoFilas(compra.items);

  const confirmar = () => {
    if (motivo.trim().length < 3) {
      setError('Indique el motivo (al menos 3 caracteres).');
      return;
    }
    anular.mutate(
      { cuerpo: { motivo: motivo.trim() }, params: { id: params.id } },
      {
        onSuccess: (r) => {
          avisar({ tono: 'exito', titulo: 'Compra anulada', texto: 'El stock de sus productos se devolvió.' });
          for (const a of r?.avisos ?? []) avisar({ tono: 'alerta', titulo: 'Aviso', texto: a });
          setAnulando(false);
        },
        onError: (e: { message: string }) => setError(e.message),
      },
    );
  };

  return (
    <div className="pagina zona-impresion">
      <CabeceraPagina
        titulo={`Compra · factura ${compra.numero ?? compra.id}`}
        miga={
          <Enlace a="/compras" className="miga no-imprimir">
            <ArrowLeft size={14} aria-hidden="true" /> Compras
          </Enlace>
        }
        descripcion={<InsigniaEstado estado={compra.estado} />}
        acciones={
          <>
            <Boton icono={<Printer size={16} aria-hidden="true" />} onClick={() => window.print()}>
              Imprimir
            </Boton>
            {compra.estado === 'pendiente' && tiene('compras.registrar') && (
              <BotonEnlace a={rutaPagar(compra)} variante="primario" icono={<Coins size={16} aria-hidden="true" />}>
                Pagar
              </BotonEnlace>
            )}
            {compra.estado !== 'anulada' && tiene('ventas.anular') && (
              <Boton variante="peligro" icono={<Ban size={16} aria-hidden="true" />} onClick={() => { setMotivo(''); setError(''); setAnulando(true); }}>
                Anular
              </Boton>
            )}
          </>
        }
      />
      <div className="dos-columnas">
        <Tarjeta titulo="Productos" id="t-items-compra" sinRelleno>
          <TablaGenerica filas={items} titulo="Líneas de la compra" totales excluir={['compraId']} vacio="Esta compra no tiene líneas (caso heredado del sistema anterior)." />
        </Tarjeta>
        <Tarjeta titulo="Datos de la factura" id="t-datos-compra">
          <DatosGenericos objeto={compra} excluir={['items']} />
        </Tarjeta>
      </div>
      <Dialogo
        abierto={anulando}
        alCerrar={() => setAnulando(false)}
        titulo="¿Anular la compra?"
        descripcion="Se devuelve el stock de sus productos y queda registrada en la auditoría. No se puede anular una compra con pagos aplicados."
        pie={
          <>
            <Boton onClick={() => setAnulando(false)}>Volver</Boton>
            <Boton variante="peligro" cargando={anular.isPending} onClick={confirmar}>
              Anular compra
            </Boton>
          </>
        }
      >
        <ResumenErrores errores={error ? { _: error } : {}} />
        <Campo etiqueta="Motivo de la anulación" obligatorio>
          {(p) => <Entrada {...p} maxLength={150} value={motivo} onChange={(e) => setMotivo(e.target.value)} />}
        </Campo>
      </Dialogo>
    </div>
  );
}
