/** Insignias de estado (texto + color) y bloques de error con reintento. */
import { RefreshCw } from 'lucide-react';
import { describirNumeroHistorico } from '@franco/dominio';
import { mensajeDeError } from '../api/cliente.ts';
import { Aviso, Boton, Insignia, type Tono } from '../ds/index.ts';

const VENTA: Record<string, { tono: Tono; texto: string }> = {
  cobrada: { tono: 'exito', texto: 'Cobrada' },
  pendiente: { tono: 'alerta', texto: 'Pendiente' },
  anulada: { tono: 'peligro', texto: 'Anulada' },
  borrador: { tono: 'neutro', texto: 'Borrador' },
  pagada: { tono: 'exito', texto: 'Pagada' },
  abierto: { tono: 'info', texto: 'Abierto' },
  cerrado: { tono: 'neutro', texto: 'Cerrado' },
  activo: { tono: 'exito', texto: 'Activo' },
  inactivo: { tono: 'neutro', texto: 'Inactivo' },
};

export function InsigniaEstado({ estado }: { estado: string | null | undefined }) {
  if (!estado) return <span>—</span>;
  const e = VENTA[estado] ?? { tono: 'neutro' as Tono, texto: estado.charAt(0).toUpperCase() + estado.slice(1) };
  return <Insignia tono={e.tono}>{e.texto}</Insignia>;
}

export function InsigniaCondicion({ condicion }: { condicion: 'contado' | 'credito' | string }) {
  return <Insignia tono={condicion === 'credito' ? 'info' : 'neutro'}>{condicion === 'credito' ? 'Crédito' : 'Contado'}</Insignia>;
}

/** Serie de numeración histórica del sistema anterior (se muestra tal cual, sin «corregir»). */
export function InsigniaSerie({ serie, numero }: { serie: 'negativa' | 'millon' | 'normal' | null | undefined; numero: number }) {
  if (!serie || serie === 'normal') return null;
  return (
    <Insignia tono="neutro" titulo={describirNumeroHistorico(numero)}>
      {serie === 'negativa' ? 'Serie negativa' : 'Serie 10.000.000+'}
    </Insignia>
  );
}

export function ErrorCarga({ error, reintentar, titulo = 'No se pudieron cargar los datos' }: { error: unknown; reintentar?: () => void; titulo?: string }) {
  return (
    <Aviso
      tono="peligro"
      titulo={titulo}
      rol="alert"
      accion={
        reintentar && (
          <Boton tamano="compacto" icono={<RefreshCw size={14} aria-hidden="true" />} onClick={reintentar}>
            Reintentar
          </Boton>
        )
      }
    >
      {mensajeDeError(error)}
    </Aviso>
  );
}
