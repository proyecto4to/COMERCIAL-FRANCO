/** Ingreso con usuario y clave. La sesión queda en una cookie HttpOnly del servidor. */
import { zIngreso } from '@franco/contratos';
import { useQueryClient } from '@tanstack/react-query';
import { LogIn } from 'lucide-react';
import { useRef, useState, type FormEvent } from 'react';
import { ErrorDeApi, llamar } from '../api/cliente.ts';
import { CLAVE_SESION, extraerUsuario } from '../api/consultas.ts';
import { Aviso, Boton, Campo, Entrada } from '../ds/index.ts';
import { validar, type Errores } from '../util/formularios.ts';

export default function Ingreso() {
  const qc = useQueryClient();
  const [usuario, setUsuario] = useState('');
  const [clave, setClave] = useState('');
  const [errores, setErrores] = useState<Errores>({});
  const [error, setError] = useState<string | null>(null);
  const [enviando, setEnviando] = useState(false);
  const refUsuario = useRef<HTMLInputElement>(null);

  const enviar = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    const v = validar(zIngreso, { usuario, clave });
    if (!v.ok) {
      setErrores(v.errores);
      return;
    }
    setErrores({});
    setEnviando(true);
    try {
      const r = await llamar<unknown>('ingresar', { cuerpo: v.datos });
      const u = extraerUsuario(r);
      if (u) qc.setQueryData(CLAVE_SESION, u);
      else await qc.invalidateQueries({ queryKey: CLAVE_SESION });
    } catch (err) {
      setClave('');
      if (err instanceof ErrorDeApi && err.estado === 401) setError('Usuario o clave incorrectos.');
      else if (err instanceof ErrorDeApi && err.estado === 429) setError('Demasiados intentos fallidos. Espere unos minutos antes de volver a intentar.');
      else if (err instanceof ErrorDeApi && err.estado === 423) setError(err.message || 'La cuenta está bloqueada temporalmente.');
      else setError(err instanceof Error ? err.message : 'No se pudo ingresar.');
      refUsuario.current?.focus();
    } finally {
      setEnviando(false);
    }
  };

  return (
    <main className="ingreso" id="contenido">
      <form className="tarjeta ingreso-caja" onSubmit={enviar} noValidate aria-labelledby="titulo-ingreso">
        <div className="marca">
          <span className="marca-simbolo" aria-hidden="true">
            F
          </span>
          <span className="marca-texto">
            <strong>Franco Gestión</strong>
            <span>Comercial Franco</span>
          </span>
        </div>
        <div className="pila">
          <h1 id="titulo-ingreso">Ingresar</h1>
          <p className="texto-secundario">Use su usuario y clave. Si es su primer ingreso, el sistema le pedirá una clave nueva.</p>
        </div>
        {error && (
          <Aviso tono="peligro" rol="alert">
            {error}
          </Aviso>
        )}
        <Campo etiqueta="Usuario" error={errores.usuario} obligatorio>
          {(p) => (
            <Entrada
              {...p}
              ref={refUsuario}
              autoComplete="username"
              autoCapitalize="none"
              spellCheck={false}
              autoFocus
              value={usuario}
              onChange={(e) => setUsuario(e.target.value)}
            />
          )}
        </Campo>
        <Campo etiqueta="Clave" error={errores.clave} obligatorio>
          {(p) => <Entrada {...p} type="password" autoComplete="current-password" value={clave} onChange={(e) => setClave(e.target.value)} />}
        </Campo>
        <Boton type="submit" variante="primario" tamano="grande" cargando={enviando} icono={<LogIn size={18} aria-hidden="true" />}>
          Ingresar
        </Boton>
      </form>
    </main>
  );
}
