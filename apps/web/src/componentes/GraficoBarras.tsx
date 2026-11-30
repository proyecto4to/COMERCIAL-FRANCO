/**
 * Gráfico de barras SVG simple y accesible: role="img" con título y descripción, y la misma información en una
 * tabla desplegable para lectores de pantalla y para quien prefiera los números.
 */
import { useId } from 'react';
import { formatearFecha, formatearGs } from '../util/formato.ts';

const ABREVIADO = new Intl.NumberFormat('es-PY', { notation: 'compact', maximumFractionDigits: 1 });

export function GraficoBarras({ datos, titulo }: { datos: { fecha: string; total: number }[]; titulo: string }) {
  const id = useId();
  const ancho = 720, alto = 220, margenIzq = 52, margenInf = 26, margenSup = 10;
  const max = Math.max(1, ...datos.map((d) => d.total));
  const paso = datos.length ? (ancho - margenIzq) / datos.length : 0;
  const barra = Math.max(2, paso * 0.7);
  const y = (v: number) => alto - margenInf - (v / max) * (alto - margenInf - margenSup);
  const marcas = [0, 0.25, 0.5, 0.75, 1].map((f) => f * max);
  const mayor = datos.reduce((a, d) => (d.total > a.total ? d : a), datos[0] ?? { fecha: '', total: 0 });
  const total = datos.reduce((a, d) => a + d.total, 0);
  const cadaCuanto = Math.max(1, Math.ceil(datos.length / 10));

  if (!datos.length) return <p className="texto-secundario">Sin ventas en el período.</p>;

  return (
    <figure className="pila" style={{ margin: 0 }}>
      <svg className="grafico" viewBox={`0 0 ${ancho} ${alto}`} role="img" aria-labelledby={`${id}-t ${id}-d`}>
        <title id={`${id}-t`}>{titulo}</title>
        <desc id={`${id}-d`}>
          {`${datos.length} días, total ${formatearGs(total)}. Día de mayor venta: ${formatearFecha(mayor.fecha)} con ${formatearGs(mayor.total)}.`}
        </desc>
        {marcas.map((m) => (
          <g key={m}>
            <line className="rejilla" x1={margenIzq} x2={ancho} y1={y(m)} y2={y(m)} />
            <text x={margenIzq - 6} y={y(m) + 3} textAnchor="end">
              {ABREVIADO.format(m)}
            </text>
          </g>
        ))}
        <line className="eje" x1={margenIzq} x2={ancho} y1={alto - margenInf} y2={alto - margenInf} />
        {datos.map((d, i) => (
          <g key={d.fecha}>
            <rect className="barra" x={margenIzq + i * paso + (paso - barra) / 2} y={y(d.total)} width={barra} height={Math.max(0, alto - margenInf - y(d.total))} rx={2}>
              <title>{`${formatearFecha(d.fecha)}: ${formatearGs(d.total)}`}</title>
            </rect>
            {i % cadaCuanto === 0 && (
              <text x={margenIzq + i * paso + paso / 2} y={alto - 8} textAnchor="middle">
                {d.fecha.slice(8, 10)}/{d.fecha.slice(5, 7)}
              </text>
            )}
          </g>
        ))}
      </svg>
      <details className="desplegable">
        <summary>Ver los datos del gráfico</summary>
        <table className="tabla tabla-compacta">
          <caption className="sr">{titulo}</caption>
          <thead>
            <tr>
              <th scope="col">Fecha</th>
              <th scope="col" className="num">
                Total
              </th>
            </tr>
          </thead>
          <tbody>
            {datos.map((d) => (
              <tr key={d.fecha}>
                <td>{formatearFecha(d.fecha)}</td>
                <td className="num">{formatearGs(d.total)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </details>
    </figure>
  );
}
