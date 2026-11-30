/** Contexto de la sesión: usuario actual y verificación de permisos para menú, rutas y acciones. */
import type { Permiso, UsuarioSesion } from '@franco/contratos';
import { useQueryClient } from '@tanstack/react-query';
import { createContext, use, useMemo, type ReactNode } from 'react';
import { llamar } from './api/cliente.ts';
import { CLAVE_SESION } from './api/consultas.ts';
import { navegar } from './enrutador.tsx';

interface ValorSesion {
  usuario: UsuarioSesion;
  tiene: (permiso: Permiso) => boolean;
  tieneAlguno: (permisos: Permiso[]) => boolean;
  salir: () => Promise<void>;
}

const ContextoSesion = createContext<ValorSesion | null>(null);

export function ProveedorSesion({ usuario, children }: { usuario: UsuarioSesion; children: ReactNode }) {
  const qc = useQueryClient();
  const valor = useMemo<ValorSesion>(() => {
    const permisos = new Set(usuario.permisos);
    return {
      usuario,
      tiene: (p) => permisos.has(p),
      tieneAlguno: (ps) => ps.some((p) => permisos.has(p)),
      salir: async () => {
        try {
          await llamar('salir', { cuerpo: {} });
        } finally {
          qc.clear();
          qc.setQueryData(CLAVE_SESION, null);
          navegar('/', { reemplazar: true });
        }
      },
    };
  }, [usuario, qc]);
  return <ContextoSesion value={valor}>{children}</ContextoSesion>;
}

export function useSesion(): ValorSesion {
  const v = use(ContextoSesion);
  if (!v) throw new Error('useSesion fuera de ProveedorSesion');
  return v;
}
