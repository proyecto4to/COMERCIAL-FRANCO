/** Navegación entre las pantallas de caja (enlaces, no pestañas: cada una es una ruta). */
import { Enlace, useUbicacion } from '../../enrutador.tsx';
import { useSesion } from '../../sesion.tsx';

export function SubnavCaja() {
  const { tiene } = useSesion();
  const { ruta } = useUbicacion();
  const items = [
    { a: '/caja', etiqueta: 'Turno actual' },
    { a: '/caja/egresos', etiqueta: 'Egresos' },
    ...(tiene('caja.supervisar') ? [{ a: '/caja/turnos', etiqueta: 'Historial de turnos' }] : []),
  ];
  return (
    <nav aria-label="Secciones de caja" className="pestanas no-imprimir">
      {items.map((it) => (
        <Enlace key={it.a} a={it.a} className="pestana" aria-current={ruta === it.a ? 'page' : undefined}>
          {it.etiqueta}
        </Enlace>
      ))}
    </nav>
  );
}
