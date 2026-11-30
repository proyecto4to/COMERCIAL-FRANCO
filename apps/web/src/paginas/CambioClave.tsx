/** Cambio de clave: obligatorio en el primer ingreso (las cuentas migradas lo exigen) o voluntario desde la cabecera. */
import { zCambioClave } from '@franco/contratos';
import { useQueryClient } from '@tanstack/react-query';
import { KeyRound, LogOut } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { ErrorDeApi, llamar } from '../api/cliente.ts';
import { CLAVE_SESION } from '../api/consultas.ts';
import { Aviso, Boton, CabeceraPagina, Campo, Entrada, ResumenErrores, Tarjeta, useAvisos } from '../ds/index.ts';
import { navegar } from '../enrutador.tsx';
import type { PropsPagina } from '../rutas.tsx';
import { useSesion } from '../sesion.tsx';
import { erroresDeServidor, validar, type Errores } from '../util/formularios.ts';

function fuerza(clave: string): { texto: string; tono: 'peligro' | 'alerta' | 'exito' } {
  let puntos = 0;
  if (clave.length >= 10) puntos++;
  if (clave.length >= 14) puntos++;
  if (/[a-z]/.test(clave) && /[A-Z]/.test(clave)) puntos++;
  if (/\d/.test(clave)) puntos++;
  if (/[^A-Za-z0-9]/.test(clave)) puntos++;
  if (puntos <= 1) return { texto: 'débil', tono: 'peligro' };
  if (puntos <= 3) return { texto: 'aceptable', tono: 'alerta' };
  return { texto: 'fuerte', tono: 'exito' };
}

export default function CambioClave({ obligatorio = false }: PropsPagina & { obligatorio?: boolean }) {
  const qc = useQueryClient();
  const { avisar } = useAvisos();
  const { usuario, salir } = useSesion();
  const [actual, setActual] = useState('');
  const [nueva, setNueva] = useState('');
  const [repetida, setRepetida] = useState('');
  const [errores, setErrores] = useState<Errores>({});
  const [enviando, setEnviando] = useState(false);

  const enviar = async (e: FormEvent) => {
    e.preventDefault();
    const v = validar(zCambioClave, { actual, nueva });
    const errs: Errores = v.ok ? {} : { ...v.errores };
    if (nueva !== repetida) errs.repetida = 'Las dos claves nuevas no coinciden';
    if (nueva && nueva.toLowerCase().includes(usuario.usuario.toLowerCase())) errs.nueva = 'La clave no debe contener su nombre de usuario';
    setErrores(errs);
    if (!v.ok || Object.keys(errs).length) return;
    setEnviando(true);
    try {
      await llamar('cambiarClave', { cuerpo: v.datos });
      avisar({ tono: 'exito', titulo: 'Clave actualizada' });
      setActual('');
      setNueva('');
      setRepetida('');
      qc.setQueryData(CLAVE_SESION, { ...usuario, debeCambiarClave: false });
      await qc.invalidateQueries({ queryKey: CLAVE_SESION });
      if (!obligatorio) navegar('/');
    } catch (err) {
      if (err instanceof ErrorDeApi) {
        const deServidor = erroresDeServidor(err.detalles);
        setErrores(Object.keys(deServidor).length ? deServidor : { [err.estado === 401 || err.codigo.includes('clave') ? 'actual' : '_']: err.message });
      } else setErrores({ _: 'No se pudo cambiar la clave.' });
    } finally {
      setEnviando(false);
    }
  };

  const f = fuerza(nueva);
  const formulario = (
    <form className="pila" onSubmit={enviar} noValidate>
      <ResumenErrores errores={errores._ ? { _: errores._ } : {}} />
      <Campo etiqueta="Clave actual" error={errores.actual} obligatorio>
        {(p) => <Entrada {...p} type="password" autoComplete="current-password" value={actual} onChange={(e) => setActual(e.target.value)} autoFocus />}
      </Campo>
      <Campo etiqueta="Clave nueva" error={errores.nueva} obligatorio ayuda={nueva ? `Fortaleza: ${f.texto}. Mínimo 10 caracteres; mejor una frase larga.` : 'Mínimo 10 caracteres; mejor una frase larga que pueda recordar.'}>
        {(p) => <Entrada {...p} type="password" autoComplete="new-password" value={nueva} onChange={(e) => setNueva(e.target.value)} />}
      </Campo>
      <Campo etiqueta="Repita la clave nueva" error={errores.repetida} obligatorio>
        {(p) => <Entrada {...p} type="password" autoComplete="new-password" value={repetida} onChange={(e) => setRepetida(e.target.value)} />}
      </Campo>
      <div className="grupo-botones">
        <Boton type="submit" variante="primario" cargando={enviando} icono={<KeyRound size={16} aria-hidden="true" />}>
          Guardar la clave nueva
        </Boton>
        {obligatorio ? (
          <Boton icono={<LogOut size={16} aria-hidden="true" />} onClick={() => void salir()}>
            Salir
          </Boton>
        ) : (
          <Boton onClick={() => navegar('/')}>Cancelar</Boton>
        )}
      </div>
    </form>
  );

  if (obligatorio) {
    return (
      <main className="ingreso" id="contenido">
        <div className="tarjeta ingreso-caja">
          <div className="pila">
            <h1>Cree su clave nueva</h1>
            <Aviso tono="info">
              Hola, {usuario.nombre}. Por seguridad, antes de continuar debe reemplazar la clave que trae del sistema anterior (o la clave temporal que le dieron).
            </Aviso>
          </div>
          {formulario}
        </div>
      </main>
    );
  }
  return (
    <div className="pagina">
      <CabeceraPagina titulo="Cambiar mi clave" descripcion={`Usuario ${usuario.usuario}`} />
      <div style={{ maxWidth: '32rem' }}>
        <Tarjeta>{formulario}</Tarjeta>
      </div>
    </div>
  );
}
