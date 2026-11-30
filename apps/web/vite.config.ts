import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// La API (Fastify) sirve /api en el puerto 8080; en desarrollo Vite la expone por proxy en el mismo origen,
// así la cookie de sesión (SameSite=Strict) y la cabecera anti-CSRF funcionan igual que en producción.
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    strictPort: true,
    proxy: { '/api': { target: 'http://127.0.0.1:8080', changeOrigin: false } },
  },
  preview: { port: 4173, proxy: { '/api': { target: 'http://127.0.0.1:8080', changeOrigin: false } } },
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    target: 'es2022',
    sourcemap: false,
    chunkSizeWarningLimit: 600,
  },
});
