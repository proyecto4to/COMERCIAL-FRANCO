/** Componentes básicos del design system de Franco Gestión (accesibles, sin dependencias de estilo externas). */
import { CircleAlert, CircleCheck, CircleX, Info, LoaderCircle, TriangleAlert } from 'lucide-react';
import {
  useId,
  useState,
  type ButtonHTMLAttributes,
  type InputHTMLAttributes,
  type ReactNode,
  type Ref,
  type SelectHTMLAttributes,
  type TextareaHTMLAttributes,
} from 'react';
import { Enlace } from '../enrutador.tsx';

export type Tono = 'info' | 'exito' | 'alerta' | 'peligro' | 'neutro' | 'primario';

// ------------------------------------------------------------------ botones
type Variante = 'primario' | 'secundario' | 'fantasma' | 'peligro';
type Tamano = 'normal' | 'compacto' | 'grande';

export type PropsBoton = ButtonHTMLAttributes<HTMLButtonElement> & {
  variante?: Variante;
  tamano?: Tamano;
  icono?: ReactNode;
  cargando?: boolean;
  soloIcono?: boolean;
  ref?: Ref<HTMLButtonElement>;
};

export function Boton({ variante = 'secundario', tamano = 'normal', icono, cargando, soloIcono, children, disabled, type = 'button', className, ...resto }: PropsBoton) {
  return (
    <button
      type={type}
      className={`boton ${className ?? ''}`}
      data-variante={variante}
      data-tamano={tamano}
      data-solo-icono={soloIcono ? 'true' : undefined}
      disabled={disabled || cargando}
      aria-busy={cargando || undefined}
      {...resto}
    >
      {cargando ? <LoaderCircle size={16} className="girando" aria-hidden="true" /> : icono}
      {children}
    </button>
  );
}

/** Navegación con aspecto de botón (sigue siendo un enlace para el lector de pantalla). */
export function BotonEnlace({ a, variante = 'secundario', tamano = 'normal', icono, children, ...resto }: { a: string; variante?: Variante; tamano?: Tamano; icono?: ReactNode; children: ReactNode; 'aria-label'?: string }) {
  return (
    <Enlace a={a} className="boton" data-variante={variante} data-tamano={tamano} {...resto}>
      {icono}
      {children}
    </Enlace>
  );
}

// ------------------------------------------------------------------ campos
export interface PropsControl {
  id: string;
  'aria-describedby'?: string;
  'aria-invalid'?: boolean;
  'aria-required'?: boolean;
}

interface PropsCampo {
  etiqueta: ReactNode;
  ayuda?: ReactNode;
  error?: string;
  obligatorio?: boolean;
  ocultarEtiqueta?: boolean;
  className?: string;
  children: (props: PropsControl) => ReactNode;
}

/** Etiqueta + control + ayuda + error, enlazados con for/id y aria-describedby. */
export function Campo({ etiqueta, ayuda, error, obligatorio, ocultarEtiqueta, className, children }: PropsCampo) {
  const id = useId();
  const idAyuda = ayuda ? `${id}-ayuda` : undefined;
  const idError = error ? `${id}-error` : undefined;
  const descrito = [idError, idAyuda].filter(Boolean).join(' ') || undefined;
  return (
    <div className={`campo ${className ?? ''}`}>
      <label htmlFor={id} className={ocultarEtiqueta ? 'sr' : undefined}>
        {etiqueta}
        {obligatorio && (
          <span className="campo-obligatorio" aria-hidden="true">
            *
          </span>
        )}
      </label>
      {children({ id, 'aria-describedby': descrito, 'aria-invalid': error ? true : undefined, 'aria-required': obligatorio || undefined })}
      {ayuda && (
        <span id={idAyuda} className="campo-ayuda">
          {ayuda}
        </span>
      )}
      {error && (
        <span id={idError} className="campo-error">
          <CircleX size={14} aria-hidden="true" />
          {error}
        </span>
      )}
    </div>
  );
}

export function Entrada({ className, ref, ...p }: InputHTMLAttributes<HTMLInputElement> & { ref?: Ref<HTMLInputElement> }) {
  return <input ref={ref} className={`entrada ${className ?? ''}`} {...p} />;
}

export function AreaTexto({ className, ...p }: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea className={`area-texto ${className ?? ''}`} {...p} />;
}

export function Selector({ className, children, ...p }: SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select className={`selector ${className ?? ''}`} {...p}>
      {children}
    </select>
  );
}

export function Casilla({ etiqueta, ...p }: InputHTMLAttributes<HTMLInputElement> & { etiqueta: ReactNode }) {
  return (
    <label className="casilla">
      <input type="checkbox" {...p} />
      <span>{etiqueta}</span>
    </label>
  );
}

export function Radio({ etiqueta, ...p }: InputHTMLAttributes<HTMLInputElement> & { etiqueta: ReactNode }) {
  return (
    <label className="casilla">
      <input type="radio" {...p} />
      <span>{etiqueta}</span>
    </label>
  );
}

const ENTERO = new Intl.NumberFormat('es-PY', { maximumFractionDigits: 0 });

type PropsGuaranies = Omit<InputHTMLAttributes<HTMLInputElement>, 'value' | 'onChange' | 'type'> & {
  valor: number | null | undefined;
  alCambiar: (valor: number | null) => void;
  ref?: Ref<HTMLInputElement>;
};

/** Importe en guaraníes: escribe dígitos y muestra separador de miles al salir del campo. */
export function EntradaGuaranies({ valor, alCambiar, className, onFocus, onBlur, ref, ...resto }: PropsGuaranies) {
  const [enfocada, setEnfocada] = useState(false);
  const [borrador, setBorrador] = useState('');
  const mostrado = enfocada ? borrador : valor === null || valor === undefined ? '' : ENTERO.format(valor);
  return (
    <span className="entrada-con-sufijo">
      <input
        ref={ref}
        type="text"
        inputMode="numeric"
        autoComplete="off"
        className={`entrada num ${className ?? ''}`}
        value={mostrado}
        onFocus={(e) => {
          setBorrador(valor === null || valor === undefined ? '' : String(valor));
          setEnfocada(true);
          onFocus?.(e);
        }}
        onBlur={(e) => {
          setEnfocada(false);
          onBlur?.(e);
        }}
        onChange={(e) => {
          const limpio = e.target.value.replace(/\D/g, '').replace(/^0+(?=\d)/, '');
          setBorrador(limpio);
          alCambiar(limpio === '' ? null : Number(limpio));
        }}
        {...resto}
      />
      <span className="entrada-sufijo" aria-hidden="true">
        Gs
      </span>
    </span>
  );
}

export function EntradaFecha({ className, ...p }: Omit<InputHTMLAttributes<HTMLInputElement>, 'type'>) {
  return <input type="date" className={`entrada ${className ?? ''}`} {...p} />;
}

export function ResumenErrores({ errores, titulo = 'Revise los datos marcados' }: { errores: Record<string, string>; titulo?: string }) {
  const lista = Object.entries(errores);
  if (!lista.length) return null;
  return (
    <div className="resumen-errores" role="alert" tabIndex={-1}>
      <strong>{titulo}</strong>
      <ul>
        {lista.map(([campo, msg]) => (
          <li key={campo}>{campo === '_' ? msg : `${msg}`}</li>
        ))}
      </ul>
    </div>
  );
}

// ------------------------------------------------------------------ contenedores y estados
export function Tarjeta({ titulo, acciones, children, sinRelleno, className, nivel = 2, id }: { titulo?: ReactNode; acciones?: ReactNode; children: ReactNode; sinRelleno?: boolean; className?: string; nivel?: 2 | 3; id?: string }) {
  const Titulo = nivel === 2 ? 'h2' : 'h3';
  return (
    <section className={`tarjeta ${className ?? ''}`} aria-labelledby={titulo && id ? `${id}-titulo` : undefined}>
      {(titulo || acciones) && (
        <div className="tarjeta-cabecera">
          {titulo && <Titulo id={id ? `${id}-titulo` : undefined}>{titulo}</Titulo>}
          {acciones && <div className="grupo-botones">{acciones}</div>}
        </div>
      )}
      <div className={`tarjeta-cuerpo ${sinRelleno ? 'sin-relleno' : ''}`}>{children}</div>
    </section>
  );
}

const ICONO_AVISO = { info: Info, exito: CircleCheck, alerta: TriangleAlert, peligro: CircleAlert } as const;

export function Aviso({ tono = 'info', titulo, children, accion, rol }: { tono?: 'info' | 'exito' | 'alerta' | 'peligro'; titulo?: ReactNode; children?: ReactNode; accion?: ReactNode; rol?: 'alert' | 'status' }) {
  const Icono = ICONO_AVISO[tono];
  return (
    <div className="aviso" data-tono={tono} role={rol}>
      <Icono size={18} aria-hidden="true" />
      <div>
        {titulo && <strong>{titulo}</strong>}
        {children && <div>{children}</div>}
        {accion && <div className="grupo-botones">{accion}</div>}
      </div>
    </div>
  );
}

export function Insignia({ tono = 'neutro', children, titulo }: { tono?: Tono; children: ReactNode; titulo?: string }) {
  return (
    <span className="insignia" data-tono={tono} title={titulo}>
      {children}
    </span>
  );
}

export function EstadoVacio({ icono, titulo, children, accion }: { icono?: ReactNode; titulo: string; children?: ReactNode; accion?: ReactNode }) {
  return (
    <div className="estado-vacio">
      {icono}
      <strong>{titulo}</strong>
      {children && <p>{children}</p>}
      {accion}
    </div>
  );
}

export function Esqueleto({ lineas = 3, ancho }: { lineas?: number; ancho?: string }) {
  return (
    <div className="pila" aria-hidden="true">
      {Array.from({ length: lineas }, (_, i) => (
        <span key={i} className="esqueleto" style={{ width: ancho ?? `${90 - ((i * 17) % 40)}%` }} />
      ))}
    </div>
  );
}

export function Cargando({ texto = 'Cargando…' }: { texto?: string }) {
  return (
    <div className="fila texto-secundario" role="status">
      <LoaderCircle size={18} className="girando" aria-hidden="true" />
      <span>{texto}</span>
    </div>
  );
}

export function Kpi({ etiqueta, valor, detalle, icono, tono }: { etiqueta: string; valor: ReactNode; detalle?: ReactNode; icono?: ReactNode; tono?: 'alerta' | 'peligro' | 'exito' | 'primario' }) {
  return (
    <div className="kpi" data-tono={tono}>
      <span className="kpi-etiqueta">
        {icono}
        {etiqueta}
      </span>
      <span className="kpi-valor">{valor}</span>
      {detalle && <span className="kpi-detalle">{detalle}</span>}
    </div>
  );
}

export function CabeceraPagina({ titulo, descripcion, acciones, miga }: { titulo: string; descripcion?: ReactNode; acciones?: ReactNode; miga?: ReactNode }) {
  return (
    <header className="pagina-cabecera">
      <div>
        {miga}
        <h1 tabIndex={-1} data-titulo-pagina="true">
          {titulo}
        </h1>
        {descripcion && <p>{descripcion}</p>}
      </div>
      {acciones && <div className="grupo-botones no-imprimir">{acciones}</div>}
    </header>
  );
}
