/** Detalle de una venta: líneas, IVA, cuotas, anulación con motivo e impresión del comprobante. */
import { zAnulacion, type VentaDetalle } from '@franco/contratos';
import { describirNumeroHistorico } from '@franco/dominio';
import { ArrowLeft, Ban, Printer } from 'lucide-react';
import { useState } from 'react';
import { useConsulta, useMutacion } from '../../api/consultas.ts';
import { Comprobante, type DatosImpresion } from '../../componentes/Comprobante.tsx';
import { ErrorCarga, InsigniaCondicion, InsigniaEstado, InsigniaSerie } from '../../componentes/estados.tsx';
import { AreaTexto, Aviso, Boton, BotonEnlace, CabeceraPagina, Campo, Dialogo, Esqueleto, Tabla, Tarjeta, useAvisos } from '../../ds/index.ts';
import { Enlace } from '../../enrutador.tsx';
import type { PropsPagina } from '../../rutas.tsx';
import { useSesion } from '../../sesion.tsx';
import { formatearCantidad, formatearFecha, formatearFechaHora, gs } from '../../util/formato.ts';
import { erroresDeServidor, validar } from '../../util/formularios.ts';

type Venta = VentaDetalle & DatosImpresion;

export default function DetalleVenta({ params }: PropsPagina) {
  const { tiene } = useSesion();
  const { avisar } = useAvisos();
  const consulta = useConsulta<Venta>('venta', { params: { id: params.id } });
  const anular = useMutacion<unknown, { motivo: string }>('ventaAnular', { invalidar: ['venta', 'ventas', 'tablero', 'productos', 'turno', 'clienteCuenta', 'deudores'] });
  const [dialogo, setDialogo] = useState(false);
  const [motivo, setMotivo] = useState('');
  const [error, setError] = useState<string | undefined>();
  const v = consulta.data;

  const confirmarAnulacion = () => {
    const r = validar(zAnulacion, { motivo });
    if (!r.ok) {
      setError(r.errores.motivo ?? Object.values(r.errores)[0]);
      return;
    }
    anular.mutate(
      { cuerpo: r.datos, params: { id: params.id } },
      {
        onSuccess: () => {
          setDialogo(false);
          setMotivo('');
          avisar({ tono: 'exito', titulo: 'Venta anulada', texto: 'El stock de sus productos se repuso.' });
        },
        onError: (e) => setError(erroresDeServidor(e.detalles).motivo ?? e.message),
      },
    );
  };

  if (consulta.isError) return <ErrorCarga error={consulta.error} reintentar={() => void consulta.refetch()} titulo="No se pudo abrir la venta" />;
  if (!v) return <Esqueleto lineas={8} />;

  const historico = v.serieHistorica && v.serieHistorica !== 'normal';
  const titulo = historico ? `Venta ${describirNumeroHistorico(v.numero)}` : `Venta ${v.numeroFormateado}`;

  return (
    <div className="pagina">
      <CabeceraPagina
        titulo={titulo}
        miga={
          <Enlace a="/ventas" className="miga no-imprimir">
            <ArrowLeft size={14} aria-hidden="true" /> Ventas
          </Enlace>
        }
        descripcion={
          <span className="fila">
            <InsigniaEstado estado={v.estado} />
            <InsigniaCondicion condicion={v.condicion} />
            <InsigniaSerie serie={v.serieHistorica} numero={v.numero} />
            <span>{formatearFechaHora(v.fecha)}</span>
          </span>
        }
        acciones={
          <>
            <Boton icono={<Printer size={16} aria-hidden="true" />} onClick={() => window.print()}>
              Imprimir comprobante
            </Boton>
            {tiene('ventas.anular') && v.estado !== 'anulada' && (
              <Boton variante="peligro" icono={<Ban size={16} aria-hidden="true" />} onClick={() => { setError(undefined); setDialogo(true); }}>
                Anular
              </Boton>
            )}
          </>
        }
      />
      {v.estado === 'anulada' && (
        <Aviso tono="peligro" titulo="Venta anulada">
          {v.motivoAnulacion ? `Motivo: ${v.motivoAnulacion}` : 'Sin motivo registrado (anulación del sistema anterior).'}
        </Aviso>
      )}
      <div className="dos-columnas">
        <div className="pila">
          <Tarjeta titulo="Productos" id="t-items" sinRelleno>
            <Tabla
              titulo="Productos de la venta"
              claveFila={(it) => it.id}
              filas={v.items}
              ordenable={false}
              vacio="Esta venta no tiene líneas (caso heredado del sistema anterior)."
              columnas={[
                { clave: 'descripcion', titulo: 'Producto' },
                { clave: 'cantidad', titulo: 'Cantidad', num: true, celda: (it) => formatearCantidad(it.cantidad) },
                { clave: 'precioUnitario', titulo: 'Precio unitario', num: true, celda: (it) => gs(it.precioUnitario) },
                { clave: 'tasa', titulo: 'IVA', num: true, celda: (it) => (it.tasa === 0 ? 'Exenta' : `${it.tasa} %`) },
                { clave: 'importe', titulo: 'Importe', num: true, celda: (it) => gs(it.importe) },
              ]}
              pie={
                <tr>
                  <td colSpan={4}>Total</td>
                  <td className="num">{gs(v.total)}</td>
                </tr>
              }
            />
          </Tarjeta>
          {v.cuotas.length > 0 && (
            <Tarjeta titulo="Cuotas" id="t-cuotas" sinRelleno>
              <Tabla
                titulo="Cuotas de la venta"
                claveFila={(c) => c.id}
                filas={v.cuotas}
                ordenable={false}
                columnas={[
                  { clave: 'numero', titulo: 'Cuota' },
                  { clave: 'vencimiento', titulo: 'Vence', celda: (c) => formatearFecha(c.vencimiento) },
                  { clave: 'monto', titulo: 'Monto', num: true, celda: (c) => gs(c.monto) },
                  { clave: 'saldo', titulo: 'Saldo', num: true, celda: (c) => gs(c.saldo) },
                  { clave: 'estado', titulo: 'Estado', celda: (c) => <InsigniaEstado estado={c.estado} /> },
                ]}
              />
            </Tarjeta>
          )}
        </div>
        <div className="pila">
          <Tarjeta titulo="Datos" id="t-datos">
            <dl className="datos">
              <dt>Cliente</dt>
              <dd>{tiene('clientes.ver') ? <Enlace a={`/clientes/${v.clienteId}`}>{v.cliente}</Enlace> : v.cliente}</dd>
              <dt>RUC / CI</dt>
              <dd>{v.ruc ?? '—'}</dd>
              <dt>Vendedor</dt>
              <dd>{v.vendedor ?? '—'}</dd>
              <dt>Observaciones</dt>
              <dd>{v.observaciones ?? '—'}</dd>
            </dl>
          </Tarjeta>
          <Tarjeta titulo="Liquidación del IVA" id="t-iva">
            <dl className="liquidacion">
              <dt>Gravado 10 %</dt>
              <dd>{gs(v.iva.gravado10)}</dd>
              <dt>IVA 10 %</dt>
              <dd>{gs(v.iva.iva10)}</dd>
              <dt>Gravado 5 %</dt>
              <dd>{gs(v.iva.gravado5)}</dd>
              <dt>IVA 5 %</dt>
              <dd>{gs(v.iva.iva5)}</dd>
              <dt>Exento</dt>
              <dd>{gs(v.iva.exento)}</dd>
              <dt className="total">Total IVA</dt>
              <dd className="total">{gs(v.iva.ivaTotal)}</dd>
            </dl>
          </Tarjeta>
          {tiene('cobranzas.cobrar') && v.estado === 'pendiente' && (
            <BotonEnlace a={`/cobranzas/nuevo?cliente=${v.clienteId}`} variante="primario">
              Registrar cobro de esta cuenta
            </BotonEnlace>
          )}
        </div>
      </div>
      <div className="zona-impresion">
        <Comprobante venta={v} extra={{ empresa: v.empresa, timbrado: v.timbrado }} />
      </div>
      <Dialogo
        abierto={dialogo}
        alCerrar={() => setDialogo(false)}
        titulo="Anular la venta"
        descripcion="La anulación repone el stock y deja constancia en la auditoría. No se puede deshacer."
        pie={
          <>
            <Boton onClick={() => setDialogo(false)}>Volver</Boton>
            <Boton variante="peligro" cargando={anular.isPending} onClick={confirmarAnulacion}>
              Anular definitivamente
            </Boton>
          </>
        }
      >
        <Campo etiqueta="Motivo de la anulación" obligatorio error={error} ayuda="Entre 3 y 150 caracteres.">
          {(p) => <AreaTexto {...p} autoFocus maxLength={150} rows={3} value={motivo} onChange={(e) => setMotivo(e.target.value)} />}
        </Campo>
      </Dialogo>
    </div>
  );
}
