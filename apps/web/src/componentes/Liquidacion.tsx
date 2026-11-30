/** Liquidación de IVA en vivo (IVA incluido, regla del sistema anterior) a partir de las líneas del editor. */
import { liquidarIva, type LiquidacionIva } from '@franco/dominio';
import { gs } from '../util/formato.ts';
import { importeDe, type LineaEditable } from './EditorLineas.tsx';

export function liquidarLineas(lineas: LineaEditable[]): LiquidacionIva {
  return liquidarIva(lineas.map((l) => ({ importe: importeDe(l) ?? 0, tasa: l.tasa })));
}

export function PanelLiquidacion({ liq, titulo = 'Liquidación del IVA' }: { liq: LiquidacionIva; titulo?: string }) {
  return (
    <section aria-label={titulo}>
      <dl className="liquidacion">
        <dt>Gravado 10 %</dt>
        <dd>{gs(liq.gravado10)}</dd>
        <dt>IVA 10 % (incluido)</dt>
        <dd>{gs(liq.iva10)}</dd>
        <dt>Gravado 5 %</dt>
        <dd>{gs(liq.gravado5)}</dd>
        <dt>IVA 5 % (incluido)</dt>
        <dd>{gs(liq.iva5)}</dd>
        <dt>Exento</dt>
        <dd>{gs(liq.exento)}</dd>
        <dt className="total">Total IVA</dt>
        <dd className="total">{gs(liq.ivaTotal)}</dd>
      </dl>
    </section>
  );
}
