/** Columnas de la tabla de ventas (lista, tablero y cuenta del cliente). */
import type { VentaResumen } from '@franco/contratos';
import type { Columna } from '../ds/index.ts';
import { Enlace } from '../enrutador.tsx';
import { formatearFechaHora, gs } from '../util/formato.ts';
import { InsigniaCondicion, InsigniaEstado, InsigniaSerie } from './estados.tsx';

export const columnasVentas: Columna<VentaResumen>[] = [
  {
    clave: 'numero',
    titulo: 'Número',
    valorOrden: (v) => v.numero,
    celda: (v) => (
      <span className="fila" style={{ gap: '6px' }}>
        <Enlace a={`/ventas/${v.id}`} className="enlace-fila mono">
          {v.numeroFormateado || String(v.numero)}
        </Enlace>
        <InsigniaSerie serie={v.serieHistorica} numero={v.numero} />
      </span>
    ),
  },
  { clave: 'fecha', titulo: 'Fecha', celda: (v) => formatearFechaHora(v.fecha) },
  { clave: 'cliente', titulo: 'Cliente' },
  { clave: 'condicion', titulo: 'Condición', celda: (v) => <InsigniaCondicion condicion={v.condicion} />, ocultarMovil: true },
  { clave: 'estado', titulo: 'Estado', celda: (v) => <InsigniaEstado estado={v.estado} /> },
  { clave: 'total', titulo: 'Total', num: true, celda: (v) => gs(v.total) },
];
