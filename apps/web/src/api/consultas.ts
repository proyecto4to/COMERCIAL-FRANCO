/** Ganchos de TanStack Query sobre el mapa de rutas del contrato. */
import type { Catalogos, UsuarioSesion } from '@franco/contratos';
import { keepPreviousData, useMutation, useQuery, useQueryClient, type UseQueryOptions } from '@tanstack/react-query';
import { ErrorDeApi, llamar, type ClaveRuta, type OpcionesLlamada } from './cliente.ts';

type Parametros = OpcionesLlamada['params'];
type Query = OpcionesLlamada['query'];

export function claveConsulta(clave: ClaveRuta, params?: Parametros, query?: Query) {
  return [clave, params ?? {}, query ?? {}] as const;
}

export function useConsulta<T>(clave: ClaveRuta, opciones: { params?: Parametros; query?: Query; habilitada?: boolean; refrescarCada?: number; conservarAnterior?: boolean } & Partial<Pick<UseQueryOptions<T>, 'staleTime'>> = {}) {
  return useQuery<T>({
    queryKey: claveConsulta(clave, opciones.params, opciones.query),
    queryFn: ({ signal }) => llamar<T>(clave, { params: opciones.params, query: opciones.query, senal: signal }),
    enabled: opciones.habilitada ?? true,
    refetchInterval: opciones.refrescarCada,
    staleTime: opciones.staleTime,
    placeholderData: opciones.conservarAnterior ? keepPreviousData : undefined,
  });
}

/** Mutación sobre una ruta del contrato; al terminar invalida las consultas indicadas (por prefijo de ruta). */
export function useMutacion<TResp = unknown, TCuerpo = unknown>(clave: ClaveRuta, opciones: { invalidar?: ClaveRuta[] } = {}) {
  const qc = useQueryClient();
  return useMutation<TResp, ErrorDeApi, { cuerpo?: TCuerpo; params?: Parametros }>({
    mutationFn: ({ cuerpo, params }) => llamar<TResp>(clave, { cuerpo, params }),
    onSuccess: async () => {
      await Promise.all((opciones.invalidar ?? []).map((k) => qc.invalidateQueries({ queryKey: [k] })));
    },
  });
}

export function useCatalogos() {
  return useQuery<Catalogos>({
    queryKey: claveConsulta('catalogos'),
    queryFn: ({ signal }) => llamar<Catalogos>('catalogos', { senal: signal }),
    staleTime: 5 * 60_000,
  });
}

/** El servidor puede responder { usuario } o el usuario directamente: se aceptan ambas formas. */
export function extraerUsuario(r: unknown): UsuarioSesion | null {
  if (!r || typeof r !== 'object') return null;
  const u = 'usuario' in r && r.usuario && typeof r.usuario === 'object' ? r.usuario : r;
  return u && typeof u === 'object' && 'permisos' in u ? (u as UsuarioSesion) : null;
}

export const CLAVE_SESION = ['sesion'] as const;

export function useSesionActual() {
  return useQuery<UsuarioSesion | null>({
    queryKey: CLAVE_SESION,
    queryFn: async ({ signal }) => {
      try {
        return extraerUsuario(await llamar<unknown>('yo', { senal: signal }));
      } catch (e) {
        if (e instanceof ErrorDeApi && e.estado === 401) return null;
        throw e;
      }
    },
    staleTime: Infinity,
    retry: (intentos, e) => !(e instanceof ErrorDeApi && e.estado < 500) && intentos < 2,
  });
}
