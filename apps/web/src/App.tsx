/** Raíz: sesión → ingreso / cambio obligatorio de clave / aplicación con rutas protegidas por permiso. */
import { Component, lazy, Suspense, useEffect, useRef, type ErrorInfo, type ReactNode } from 'react';
import { CircleX, Lock } from 'lucide-react';
import { useSesionActual } from './api/consultas.ts';
import { Marco } from './componentes/Marco.tsx';
import { ErrorCarga } from './componentes/estados.tsx';
import { BotonEnlace, Cargando, EstadoVacio } from './ds/index.ts';
import { coincidir, useUbicacion } from './enrutador.tsx';
import Ingreso from './paginas/Ingreso.tsx';
import { RUTAS_APP } from './rutas.tsx';
import { ProveedorSesion, useSesion } from './sesion.tsx';

// Mismo módulo que la ruta /cuenta/clave (carga diferida en un único fragmento).
const CambioClave = lazy(() => import('./paginas/CambioClave.tsx'));

class LimiteDeError extends Component<{ children: ReactNode; clave: string }, { error: Error | null }> {
  state = { error: null as Error | null };
  static getDerivedStateFromError(error: Error) {
    return { error };
  }
  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Error de pantalla', error, info.componentStack);
  }
  componentDidUpdate(prev: { clave: string }) {
    if (prev.clave !== this.props.clave && this.state.error) this.setState({ error: null });
  }
  render() {
    if (this.state.error) {
      return (
        <EstadoVacio icono={<CircleX size={36} aria-hidden="true" />} titulo="Esta pantalla tuvo un problema" accion={<BotonEnlace a="/">Ir al tablero</BotonEnlace>}>
          {this.state.error.message}
        </EstadoVacio>
      );
    }
    return this.props.children;
  }
}

function Rutas() {
  const { ruta } = useUbicacion();
  const { tiene } = useSesion();
  const primeraVez = useRef(true);

  let encontrada: { def: (typeof RUTAS_APP)[number]; params: Record<string, string> } | null = null;
  for (const def of RUTAS_APP) {
    const params = coincidir(def.patron, ruta);
    if (params) {
      encontrada = { def, params };
      break;
    }
  }

  useEffect(() => {
    document.title = `${encontrada?.def.titulo ?? 'No encontrada'} · Franco Gestión`;
    if (primeraVez.current) {
      primeraVez.current = false;
      return;
    }
    // Al navegar: subir y llevar el foco al contenido para que el lector de pantalla anuncie la pantalla nueva.
    window.scrollTo({ top: 0 });
    const t = window.setTimeout(() => {
      const h1 = document.querySelector<HTMLElement>('main [data-titulo-pagina]');
      (h1 ?? document.getElementById('contenido'))?.focus({ preventScroll: true });
    }, 60);
    return () => window.clearTimeout(t);
  }, [ruta, encontrada?.def.titulo]);

  if (!encontrada) {
    return (
      <EstadoVacio titulo="No encontramos esa pantalla" accion={<BotonEnlace a="/">Ir al tablero</BotonEnlace>}>
        Revise la dirección o use el menú.
      </EstadoVacio>
    );
  }
  if (encontrada.def.permiso && !tiene(encontrada.def.permiso)) {
    return (
      <EstadoVacio icono={<Lock size={36} aria-hidden="true" />} titulo="No tiene permiso para esta pantalla" accion={<BotonEnlace a="/">Ir al tablero</BotonEnlace>}>
        Si necesita acceso, pídalo a un administrador (permiso «{encontrada.def.permiso}»).
      </EstadoVacio>
    );
  }
  const Pagina = encontrada.def.componente;
  return (
    <LimiteDeError clave={ruta}>
      <Suspense fallback={<Cargando texto="Abriendo la pantalla…" />}>
        <Pagina params={encontrada.params} />
      </Suspense>
    </LimiteDeError>
  );
}

export default function App() {
  const sesion = useSesionActual();
  if (sesion.isPending) {
    return (
      <div className="ingreso">
        <Cargando texto="Conectando…" />
      </div>
    );
  }
  if (sesion.isError) {
    return (
      <div className="ingreso">
        <div style={{ width: 'min(30rem, 100%)' }}>
          <ErrorCarga error={sesion.error} reintentar={() => void sesion.refetch()} titulo="No se pudo conectar con Franco Gestión" />
        </div>
      </div>
    );
  }
  const usuario = sesion.data;
  if (!usuario) return <Ingreso />;
  return (
    <ProveedorSesion usuario={usuario}>
      {usuario.debeCambiarClave ? (
        <Suspense fallback={<div className="ingreso"><Cargando /></div>}>
          <CambioClave params={{}} obligatorio />
        </Suspense>
      ) : (
        <Marco>
          <Rutas />
        </Marco>
      )}
    </ProveedorSesion>
  );
}
