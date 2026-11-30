/**
 * Pruebas de punta a punta (navegador real) con accesibilidad (axe).
 * Levanta la API + la web compilada contra la base AISLADA franco_prueba (nunca la base migrada).
 *   npm run web:build && npm run e2e
 */
import { defineConfig } from '@playwright/test';
import { join } from 'node:path';

const raiz = join(import.meta.dirname, '..', '..');
const PUERTO = 8181;

export default defineConfig({
  testDir: '.',
  testMatch: /.*\.e2e\.ts$/,
  fullyParallel: false,
  workers: 1,
  retries: 0,
  timeout: 60_000,
  reporter: [['list'], ['html', { outputFolder: join(raiz, 'playwright-report'), open: 'never' }]],
  outputDir: join(raiz, 'test-results'),
  globalSetup: join(import.meta.dirname, 'preparar.ts'),
  use: {
    baseURL: `http://127.0.0.1:${PUERTO}`,
    channel: 'chrome',
    locale: 'es-PY',
    timezoneId: 'America/Asuncion',
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    viewport: { width: 1366, height: 768 },
  },
  webServer: {
    command: 'node --env-file=.env apps/api/src/servidor.ts',
    cwd: raiz,
    // Las variables del entorno tienen prioridad sobre .env: se fuerza la base de pruebas.
    env: { PGDATABASE: 'franco_prueba', PORT: String(PUERTO), HOST: '127.0.0.1', REGISTRO: '0' },
    url: `http://127.0.0.1:${PUERTO}/api/salud`,
    reuseExistingServer: false,
    timeout: 90_000,
  },
});
