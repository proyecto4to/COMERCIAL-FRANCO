/** Rango de fechas con atajos (hoy, este mes, últimos 30 días). */
import { Boton, Campo, EntradaFecha } from '../ds/index.ts';
import { haceDias, hoy, inicioDeMes } from '../util/formato.ts';

export function FiltroFechas({ desde, hasta, alCambiar }: { desde: string; hasta: string; alCambiar: (r: { desde: string; hasta: string }) => void }) {
  const invertido = desde && hasta && desde > hasta;
  return (
    <>
      <Campo etiqueta="Desde" error={invertido ? 'El rango está invertido' : undefined}>
        {(p) => <EntradaFecha {...p} value={desde} max={hasta || undefined} onChange={(e) => alCambiar({ desde: e.target.value, hasta })} />}
      </Campo>
      <Campo etiqueta="Hasta">{(p) => <EntradaFecha {...p} value={hasta} min={desde || undefined} onChange={(e) => alCambiar({ desde, hasta: e.target.value })} />}</Campo>
      <div className="grupo-botones" role="group" aria-label="Períodos rápidos">
        <Boton tamano="compacto" variante="fantasma" onClick={() => alCambiar({ desde: hoy(), hasta: hoy() })}>
          Hoy
        </Boton>
        <Boton tamano="compacto" variante="fantasma" onClick={() => alCambiar({ desde: inicioDeMes(), hasta: hoy() })}>
          Este mes
        </Boton>
        <Boton tamano="compacto" variante="fantasma" onClick={() => alCambiar({ desde: haceDias(29), hasta: hoy() })}>
          30 días
        </Boton>
      </div>
    </>
  );
}
