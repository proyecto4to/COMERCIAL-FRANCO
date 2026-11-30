/**
 * Comprobante imprimible con el formato habitual de factura paraguaya (columnas Exentas / 5 % / 10 % y liquidación
 * del IVA). Solo se ve al imprimir. Empresa y timbrado se muestran si la API los incluye en el detalle de la venta.
 */
import type { VentaDetalle } from '@franco/contratos';
import { describirNumeroHistorico } from '@franco/dominio';
import { formatearCantidad, formatearFecha, formatearFechaHora, gs } from '../util/formato.ts';

export interface DatosImpresion {
  empresa?: { razonSocial?: string | null; ruc?: string | null; direccion?: string | null; telefono?: string | null } | null;
  timbrado?: { numero?: string | null; vigenteDesde?: string | null; vigenteHasta?: string | null } | null;
}

const ENTERO = new Intl.NumberFormat('es-PY', { maximumFractionDigits: 0 });

export function Comprobante({ venta, extra }: { venta: VentaDetalle; extra?: DatosImpresion }) {
  const empresa = extra?.empresa;
  const timbrado = extra?.timbrado;
  const historico = venta.serieHistorica && venta.serieHistorica !== 'normal';
  return (
    <article className="comprobante" aria-hidden="true">
      <div className="encabezado">
        <div>
          <div style={{ fontSize: '14px', fontWeight: 800 }}>{empresa?.razonSocial ?? 'Comercial Franco'}</div>
          {empresa?.ruc && <div>RUC: {empresa.ruc}</div>}
          {empresa?.direccion && <div>{empresa.direccion}</div>}
          {empresa?.telefono && <div>Tel.: {empresa.telefono}</div>}
        </div>
        <div>
          <div>Timbrado N.º {timbrado?.numero ?? '—'}</div>
          {timbrado?.vigenteHasta && (
            <div>
              Vigencia: {formatearFecha(timbrado.vigenteDesde ?? null)} al {formatearFecha(timbrado.vigenteHasta)}
            </div>
          )}
          <div className="titulo-doc">FACTURA</div>
          <div className="numero-doc">{historico ? describirNumeroHistorico(venta.numero) : venta.numeroFormateado}</div>
        </div>
      </div>
      <div className="datos-cliente">
        <div>Fecha de emisión: {formatearFechaHora(venta.fecha)}</div>
        <div>Condición de venta: {venta.condicion === 'credito' ? 'Crédito' : 'Contado'}</div>
        <div>Nombre o razón social: {venta.cliente}</div>
        <div>RUC / CI: {venta.ruc ?? '—'}</div>
      </div>
      <table>
        <thead>
          <tr>
            <th>Cant.</th>
            <th style={{ textAlign: 'left' }}>Descripción</th>
            <th>Precio unit.</th>
            <th>Exentas</th>
            <th>5 %</th>
            <th>10 %</th>
          </tr>
        </thead>
        <tbody>
          {venta.items.map((it) => (
            <tr key={it.id}>
              <td style={{ textAlign: 'right' }}>{formatearCantidad(it.cantidad)}</td>
              <td>{it.descripcion}</td>
              <td style={{ textAlign: 'right' }}>{ENTERO.format(it.precioUnitario)}</td>
              <td style={{ textAlign: 'right' }}>{it.tasa === 0 ? ENTERO.format(it.importe) : ''}</td>
              <td style={{ textAlign: 'right' }}>{it.tasa === 5 ? ENTERO.format(it.importe) : ''}</td>
              <td style={{ textAlign: 'right' }}>{it.tasa === 10 ? ENTERO.format(it.importe) : ''}</td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr>
            <td colSpan={3}>Subtotales</td>
            <td style={{ textAlign: 'right' }}>{ENTERO.format(venta.iva.exento)}</td>
            <td style={{ textAlign: 'right' }}>{ENTERO.format(venta.iva.gravado5)}</td>
            <td style={{ textAlign: 'right' }}>{ENTERO.format(venta.iva.gravado10)}</td>
          </tr>
          <tr>
            <td colSpan={5}>
              <strong>Total a pagar</strong>
            </td>
            <td style={{ textAlign: 'right' }}>
              <strong>{gs(venta.total)}</strong>
            </td>
          </tr>
          <tr>
            <td colSpan={6}>
              Liquidación del IVA: (5 %) {ENTERO.format(venta.iva.iva5)} · (10 %) {ENTERO.format(venta.iva.iva10)} · Total IVA: {ENTERO.format(venta.iva.ivaTotal)}
            </td>
          </tr>
        </tfoot>
      </table>
      {venta.estado === 'anulada' && <p style={{ fontWeight: 800, fontSize: '16px', textAlign: 'center', marginTop: '8px' }}>ANULADA</p>}
      <p className="copia">Original: cliente · Duplicado: archivo tributario</p>
    </article>
  );
}
