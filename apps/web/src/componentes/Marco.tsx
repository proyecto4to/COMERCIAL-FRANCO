/** Marco de la aplicación: enlace para saltar al contenido, menú lateral según permisos, cabecera y contenido. */
import { KeyRound, LogOut, Menu, Monitor, Moon, Sun } from 'lucide-react';
import { useEffect, useState, type ReactNode } from 'react';
import { Boton } from '../ds/index.ts';
import { aplicarTema, leerTema, siguienteTema, type PreferenciaTema } from '../ds/tema.ts';
import { Enlace, useUbicacion } from '../enrutador.tsx';
import { itemActivo, MENU } from '../rutas.tsx';
import { useSesion } from '../sesion.tsx';

const ICONO_TEMA = { sistema: Monitor, claro: Sun, oscuro: Moon } as const;
const NOMBRE_TEMA = { sistema: 'Tema del sistema', claro: 'Tema claro', oscuro: 'Tema oscuro' } as const;

export function Marco({ children }: { children: ReactNode }) {
  const { usuario, tiene, salir } = useSesion();
  const { ruta } = useUbicacion();
  const [menuAbierto, setMenuAbierto] = useState(false);
  const [tema, setTema] = useState<PreferenciaTema>(leerTema);
  const [saliendo, setSaliendo] = useState(false);

  useEffect(() => setMenuAbierto(false), [ruta]);
  useEffect(() => {
    if (!menuAbierto) return;
    const alTeclado = (e: KeyboardEvent) => e.key === 'Escape' && setMenuAbierto(false);
    window.addEventListener('keydown', alTeclado);
    return () => window.removeEventListener('keydown', alTeclado);
  }, [menuAbierto]);

  const grupos = MENU.map((g) => ({ ...g, items: g.items.filter((it) => !it.permiso || tiene(it.permiso)) })).filter((g) => g.items.length);
  const activo = itemActivo(ruta, grupos.flatMap((g) => g.items));
  const IconoTema = ICONO_TEMA[tema];

  return (
    <>
      <a className="saltar" href="#contenido">
        Saltar al contenido
      </a>
      <div className="marco">
        <aside className="lateral no-imprimir" id="menu-lateral" data-abierta={menuAbierto} aria-label="Menú">
          <Enlace a="/" className="marca">
            <span className="marca-simbolo" aria-hidden="true">
              F
            </span>
            <span className="marca-texto">
              <strong>Franco Gestión</strong>
              <span>Comercial Franco</span>
            </span>
          </Enlace>
          <nav className="nav" aria-label="Principal">
            {grupos.map((g) => (
              <div className="nav-grupo" key={g.grupo}>
                <h2>{g.grupo}</h2>
                <ul>
                  {g.items.map((it) => {
                    const Icono = it.icono;
                    return (
                      <li key={it.a}>
                        <Enlace a={it.a} aria-current={activo === it.a ? 'page' : undefined}>
                          <Icono size={18} aria-hidden="true" />
                          {it.etiqueta}
                        </Enlace>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </nav>
          <div className="lateral-pie">Sesión: {usuario.usuario}</div>
        </aside>
        <div className="fondo-menu no-imprimir" data-abierto={menuAbierto} onClick={() => setMenuAbierto(false)} aria-hidden="true" />
        <div className="area">
          <header className="cabecera no-imprimir">
            <Boton
              className="boton-menu"
              variante="fantasma"
              soloIcono
              aria-label="Abrir el menú"
              aria-expanded={menuAbierto}
              aria-controls="menu-lateral"
              icono={<Menu size={20} aria-hidden="true" />}
              onClick={() => setMenuAbierto((v) => !v)}
            />
            <span className="cabecera-espacio" />
            <span className="cabecera-usuario ocultar-movil">
              <span>
                <strong>{usuario.nombre}</strong> · {usuario.roles.join(', ') || 'sin rol'}
              </span>
            </span>
            <Boton
              variante="fantasma"
              soloIcono
              aria-label={`${NOMBRE_TEMA[tema]}. Cambiar tema`}
              title={NOMBRE_TEMA[tema]}
              icono={<IconoTema size={18} aria-hidden="true" />}
              onClick={() => {
                const t = siguienteTema(tema);
                aplicarTema(t);
                setTema(t);
              }}
            />
            <Enlace a="/cuenta/clave" className="boton" data-variante="fantasma" data-tamano="normal" aria-label="Cambiar mi clave" title="Cambiar mi clave">
              <KeyRound size={18} aria-hidden="true" />
            </Enlace>
            <Boton
              variante="secundario"
              tamano="compacto"
              icono={<LogOut size={16} aria-hidden="true" />}
              cargando={saliendo}
              onClick={async () => {
                setSaliendo(true);
                await salir();
              }}
            >
              Salir
            </Boton>
          </header>
          <main id="contenido" tabIndex={-1}>
            {children}
          </main>
        </div>
      </div>
    </>
  );
}
