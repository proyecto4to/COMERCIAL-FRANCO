/** Usuarios y roles: alta con clave temporal, edición de roles, activación y restablecimiento de clave. */
import { zRestablecerClave, zUsuarioEdicion, zUsuarioNuevo } from '@franco/contratos';
import { KeyRound, Pencil, Plus, RefreshCw } from 'lucide-react';
import { useState } from 'react';
import { comoFilas } from '../../api/cliente.ts';
import { useConsulta, useMutacion } from '../../api/consultas.ts';
import { ErrorCarga } from '../../componentes/estados.tsx';
import { Aviso, Boton, CabeceraPagina, Campo, Casilla, Dialogo, Entrada, Insignia, ResumenErrores, Tabla, Tarjeta, useAvisos } from '../../ds/index.ts';
import { useSesion } from '../../sesion.tsx';
import { erroresDeServidor, generarClaveTemporal, validar, type Errores } from '../../util/formularios.ts';

interface Rol { id?: number; codigo: string; nombre?: string; descripcion?: string | null; permisos?: string[] }
interface UsuarioFila { id: number; usuario: string; nombre: string; roles?: (string | { codigo?: string; nombre?: string })[]; activo?: boolean; debeCambiarClave?: boolean; [k: string]: unknown }

type Modo = { tipo: 'nuevo' } | { tipo: 'editar'; u: UsuarioFila } | { tipo: 'clave'; u: UsuarioFila } | null;

const codigosDe = (u: UsuarioFila, roles: Rol[]) =>
  (u.roles ?? []).map((r) => (typeof r === 'string' ? r : r.codigo ?? r.nombre ?? '')).map((r) => roles.find((x) => x.codigo === r || x.nombre === r)?.codigo ?? r).filter(Boolean);

export default function Usuarios() {
  const { usuario: yo } = useSesion();
  const { avisar } = useAvisos();
  const usuarios = useConsulta<unknown>('usuarios');
  const rolesC = useConsulta<unknown>('roles', { staleTime: 5 * 60_000 });
  const roles = comoFilas<Rol>(rolesC.data);
  const [modo, setModo] = useState<Modo>(null);
  const [f, setF] = useState<{ usuario: string; nombre: string; roles: string[]; activo: boolean; clave: string }>({ usuario: '', nombre: '', roles: [], activo: true, clave: '' });
  const [errores, setErrores] = useState<Errores>({});
  const [claveMostrada, setClaveMostrada] = useState<{ usuario: string; clave: string } | null>(null);
  const invalidar = { invalidar: ['usuarios'] as ['usuarios'] };
  const crear = useMutacion('usuarioCrear', invalidar);
  const editar = useMutacion('usuarioEditar', invalidar);
  const restablecer = useMutacion('usuarioRestablecer', invalidar);

  const abrir = (m: Exclude<Modo, null>) => {
    setErrores({});
    if (m.tipo === 'nuevo') setF({ usuario: '', nombre: '', roles: [], activo: true, clave: generarClaveTemporal() });
    else setF({ usuario: m.u.usuario, nombre: m.u.nombre, roles: codigosDe(m.u, roles), activo: m.u.activo !== false, clave: generarClaveTemporal() });
    setModo(m);
  };

  const alFallar = (e: { detalles?: unknown; message: string }) => {
    const s = erroresDeServidor(e.detalles);
    setErrores(Object.keys(s).length ? s : { _: e.message });
  };

  const guardar = () => {
    if (!modo) return;
    if (modo.tipo === 'nuevo') {
      const v = validar(zUsuarioNuevo, { usuario: f.usuario, nombre: f.nombre, roles: f.roles, claveTemporal: f.clave });
      if (!v.ok) return setErrores(v.errores);
      crear.mutate({ cuerpo: v.datos }, {
        onSuccess: () => {
          setModo(null);
          setClaveMostrada({ usuario: v.datos.usuario, clave: v.datos.claveTemporal });
          avisar({ tono: 'exito', titulo: 'Usuario creado' });
        },
        onError: alFallar,
      });
    } else if (modo.tipo === 'editar') {
      const v = validar(zUsuarioEdicion, { nombre: f.nombre, roles: f.roles, activo: f.activo });
      if (!v.ok) return setErrores(v.errores);
      if (modo.u.id === yo.id && !f.activo) return setErrores({ _: 'No puede desactivar su propia cuenta.' });
      editar.mutate({ cuerpo: v.datos, params: { id: modo.u.id } }, { onSuccess: () => { setModo(null); avisar({ tono: 'exito', titulo: 'Usuario actualizado' }); }, onError: alFallar });
    } else {
      const v = validar(zRestablecerClave, { claveTemporal: f.clave });
      if (!v.ok) return setErrores({ clave: v.errores.claveTemporal ?? 'Clave inválida' });
      restablecer.mutate({ cuerpo: v.datos, params: { id: modo.u.id } }, {
        onSuccess: () => {
          setModo(null);
          setClaveMostrada({ usuario: modo.u.usuario, clave: v.datos.claveTemporal });
          avisar({ tono: 'exito', titulo: 'Clave restablecida' });
        },
        onError: alFallar,
      });
    }
  };

  const filas = comoFilas<UsuarioFila>(usuarios.data);
  const nombreRol = (c: string) => roles.find((r) => r.codigo === c)?.nombre ?? c;

  return (
    <div className="pagina">
      <CabeceraPagina
        titulo="Usuarios y roles"
        descripcion="Las cuentas migradas deben cambiar la clave en su primer ingreso. La cuenta del proveedor anterior queda inactiva hasta que el negocio decida."
        acciones={
          <Boton variante="primario" icono={<Plus size={16} aria-hidden="true" />} onClick={() => abrir({ tipo: 'nuevo' })}>
            Nuevo usuario
          </Boton>
        }
      />
      {claveMostrada && (
        <Aviso tono="alerta" titulo={`Clave temporal de ${claveMostrada.usuario}`} accion={<Boton tamano="compacto" onClick={() => setClaveMostrada(null)}>Ya la entregué</Boton>}>
          <span className="mono" style={{ fontSize: 'var(--texto-lg)' }}>{claveMostrada.clave}</span>
          <br />
          Entréguela en persona. Se muestra una sola vez y el usuario deberá cambiarla al ingresar.
        </Aviso>
      )}
      {usuarios.isError && <ErrorCarga error={usuarios.error} reintentar={() => void usuarios.refetch()} />}
      <Tarjeta titulo="Usuarios" id="t-usuarios" sinRelleno>
        <Tabla<UsuarioFila>
          titulo="Usuarios del sistema"
          filas={usuarios.data === undefined ? undefined : filas}
          cargando={usuarios.isPending}
          claveFila={(u) => u.id}
          columnas={[
            { clave: 'usuario', titulo: 'Usuario', celda: (u) => <span className="mono">{u.usuario}</span> },
            { clave: 'nombre', titulo: 'Nombre' },
            { clave: 'roles', titulo: 'Roles', celda: (u) => codigosDe(u, roles).map(nombreRol).join(', ') || '—' },
            {
              clave: 'activo',
              titulo: 'Estado',
              celda: (u) => (
                <span className="fila" style={{ gap: '4px' }}>
                  {u.activo === false ? <Insignia tono="neutro">Inactivo</Insignia> : <Insignia tono="exito">Activo</Insignia>}
                  {u.debeCambiarClave && <Insignia tono="alerta">Debe cambiar la clave</Insignia>}
                </span>
              ),
            },
            {
              clave: 'acciones',
              titulo: <span className="sr">Acciones</span>,
              celda: (u) => (
                <div className="grupo-botones">
                  <Boton tamano="compacto" variante="fantasma" icono={<Pencil size={14} aria-hidden="true" />} aria-label={`Editar ${u.usuario}`} onClick={() => abrir({ tipo: 'editar', u })}>
                    Editar
                  </Boton>
                  <Boton tamano="compacto" variante="fantasma" icono={<KeyRound size={14} aria-hidden="true" />} aria-label={`Restablecer la clave de ${u.usuario}`} onClick={() => abrir({ tipo: 'clave', u })}>
                    Clave
                  </Boton>
                </div>
              ),
            },
          ]}
        />
      </Tarjeta>
      <Tarjeta titulo="Roles y permisos" id="t-roles">
        {rolesC.isError ? (
          <ErrorCarga error={rolesC.error} />
        ) : (
          <dl className="datos">
            {roles.map((r) => (
              <div key={r.codigo} style={{ display: 'contents' }}>
                <dt>{r.nombre ?? r.codigo}</dt>
                <dd>
                  {r.descripcion ?? ''}
                  {r.permisos?.length ? <span className="texto-pequeno texto-secundario"> · {r.permisos.length} permisos: {r.permisos.join(', ')}</span> : null}
                </dd>
              </div>
            ))}
          </dl>
        )}
      </Tarjeta>
      <Dialogo
        abierto={modo !== null}
        alCerrar={() => setModo(null)}
        titulo={modo?.tipo === 'nuevo' ? 'Nuevo usuario' : modo?.tipo === 'editar' ? `Editar ${modo.u.usuario}` : modo ? `Restablecer la clave de ${modo.u.usuario}` : ''}
        pie={
          <>
            <Boton onClick={() => setModo(null)}>Cancelar</Boton>
            <Boton variante="primario" cargando={crear.isPending || editar.isPending || restablecer.isPending} onClick={guardar}>
              {modo?.tipo === 'clave' ? 'Restablecer' : 'Guardar'}
            </Boton>
          </>
        }
      >
        <ResumenErrores errores={errores._ ? { _: errores._ } : {}} />
        {modo?.tipo !== 'clave' && (
          <>
            {modo?.tipo === 'nuevo' && (
              <Campo etiqueta="Usuario (para ingresar)" obligatorio error={errores.usuario} ayuda="Minúsculas, números, punto o guion; de 3 a 40 caracteres.">
                {(p) => <Entrada {...p} autoCapitalize="none" spellCheck={false} value={f.usuario} onChange={(e) => setF((x) => ({ ...x, usuario: e.target.value.toLowerCase() }))} />}
              </Campo>
            )}
            <Campo etiqueta="Nombre" obligatorio error={errores.nombre}>
              {(p) => <Entrada {...p} maxLength={60} value={f.nombre} onChange={(e) => setF((x) => ({ ...x, nombre: e.target.value }))} />}
            </Campo>
            <fieldset className="grupo-opciones">
              <legend>Roles</legend>
              {errores.roles && <p className="campo-error">{errores.roles}</p>}
              <div className="pila" style={{ gap: 'var(--esp-1)' }}>
                {roles.map((r) => (
                  <Casilla
                    key={r.codigo}
                    etiqueta={<>{r.nombre ?? r.codigo}{r.descripcion ? <span className="texto-secundario"> · {r.descripcion}</span> : null}</>}
                    checked={f.roles.includes(r.codigo)}
                    onChange={(e) => setF((x) => ({ ...x, roles: e.target.checked ? [...x.roles, r.codigo] : x.roles.filter((c) => c !== r.codigo) }))}
                  />
                ))}
              </div>
            </fieldset>
            {modo?.tipo === 'editar' && <Casilla etiqueta="Cuenta activa" checked={f.activo} onChange={(e) => setF((x) => ({ ...x, activo: e.target.checked }))} />}
          </>
        )}
        {modo?.tipo !== 'editar' && (
          <Campo etiqueta="Clave temporal" obligatorio error={errores.clave ?? errores.claveTemporal} ayuda="Mínimo 10 caracteres. El usuario deberá cambiarla al ingresar.">
            {(p) => (
              <div className="fila" style={{ flexWrap: 'nowrap' }}>
                <Entrada {...p} className="mono" autoComplete="off" value={f.clave} onChange={(e) => setF((x) => ({ ...x, clave: e.target.value }))} />
                <Boton soloIcono aria-label="Generar otra clave" icono={<RefreshCw size={16} aria-hidden="true" />} onClick={() => setF((x) => ({ ...x, clave: generarClaveTemporal() }))} />
              </div>
            )}
          </Campo>
        )}
      </Dialogo>
    </div>
  );
}
