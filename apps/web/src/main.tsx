import { MutationCache, QueryCache, QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { z } from 'zod';
import espanol from 'zod/v4/locales/es.js';
import { ErrorDeApi } from './api/cliente.ts';
import { CLAVE_SESION } from './api/consultas.ts';
import App from './App.tsx';
import { ProveedorAvisos } from './ds/Avisos.tsx';
import { aplicarTema, leerTema } from './ds/tema.ts';
import './ds/tokens.css';
import './ds/componentes.css';
import './estilos/app.css';

// Mensajes de validación de Zod en español (los propios del contrato ya están en español). Se importa solo este
// idioma: z.locales arrastraría todos los idiomas al paquete inicial.
z.config(espanol());
aplicarTema(leerTema());

// Si una consulta o mutación recibe 401, la sesión venció: se vuelve a la pantalla de ingreso.
const alVencerSesion = (error: unknown, clave?: readonly unknown[]) => {
  if (error instanceof ErrorDeApi && error.estado === 401 && clave?.[0] !== CLAVE_SESION[0]) {
    clienteConsultas.setQueryData(CLAVE_SESION, null);
  }
};

const clienteConsultas: QueryClient = new QueryClient({
  queryCache: new QueryCache({ onError: (e, q) => alVencerSesion(e, q.queryKey) }),
  mutationCache: new MutationCache({ onError: (e) => alVencerSesion(e) }),
  defaultOptions: {
    queries: {
      staleTime: 30_000,
      refetchOnWindowFocus: false,
      retry: (intentos, e) => !(e instanceof ErrorDeApi && e.estado > 0 && e.estado < 500) && intentos < 2,
    },
  },
});

const raiz = document.getElementById('raiz');
if (!raiz) throw new Error('Falta el elemento #raiz');
createRoot(raiz).render(
  <StrictMode>
    <QueryClientProvider client={clienteConsultas}>
      <ProveedorAvisos>
        <App />
      </ProveedorAvisos>
    </QueryClientProvider>
  </StrictMode>,
);
