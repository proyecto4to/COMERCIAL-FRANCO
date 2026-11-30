/**
 * Pruebas de punta a punta en el navegador (Chrome del sistema) con revisión de accesibilidad (axe, WCAG 2.2 AA).
 * Flujo real de un día de caja sobre la base aislada de pruebas: primer ingreso, apertura de turno,
 * venta con lector de código de barras y atajo F9, comprobante, cierre de caja con conteo y permisos del menú.
 */
import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import { CLAVES } from '../../apps/api/test/preparar.ts';

async function ingresar(page: Page, usuario: string, clave: string) {
  await page.goto('/');
  await page.getByLabel('Usuario').fill(usuario);
  await page.getByRole('textbox', { name: 'Clave', exact: true }).fill(clave);
  await page.getByRole('button', { name: 'Ingresar' }).click();
}

/** Falla si axe encuentra violaciones graves o críticas de WCAG 2.x A/AA. */
async function accesible(page: Page, contexto: string) {
  const r = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
  const graves = r.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical');
  expect(graves.map((v) => `${v.id}: ${v.help} (${v.nodes.length} elementos: ${v.nodes.slice(0, 2).map((n) => n.target.join(' ')).join(' | ')})`), `Accesibilidad en ${contexto}`).toEqual([]);
}

test.describe.serial('un día de caja', () => {
  test('la pantalla de ingreso es accesible y rechaza credenciales incorrectas', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('heading', { name: 'Ingresar' })).toBeVisible();
    await accesible(page, 'ingreso');
    await page.getByLabel('Usuario').fill('cajero');
    await page.getByRole('textbox', { name: 'Clave', exact: true }).fill('clave-equivocada');
    await page.getByRole('button', { name: 'Ingresar' }).click();
    await expect(page.getByText(/Usuario o clave incorrectos/).first()).toBeVisible();
  });

  test('el primer ingreso obliga a cambiar la clave temporal', async ({ page }) => {
    await ingresar(page, 'nuevo', CLAVES.nuevo);
    await expect(page.getByRole('heading', { name: 'Cree su clave nueva' })).toBeVisible();
    await accesible(page, 'cambio de clave');
    await page.getByRole('textbox', { name: 'Clave actual', exact: true }).fill(CLAVES.nuevo);
    await page.getByRole('textbox', { name: 'Clave nueva', exact: true }).fill('una frase de prueba larga');
    await page.getByRole('textbox', { name: 'Repita la clave nueva', exact: true }).fill('una frase de prueba larga');
    await page.getByRole('button', { name: 'Guardar la clave nueva' }).click();
    await expect(page.getByRole('heading', { name: 'Cree su clave nueva' })).toBeHidden();
    await expect(page.getByRole('link', { name: 'Tablero' })).toBeVisible();
  });

  test('el cajero abre turno, vende con lector de barras y F9, y cierra la caja sin diferencia', async ({ page }) => {
    await ingresar(page, 'cajero', CLAVES.cajero);
    await expect(page.getByRole('link', { name: 'Tablero' })).toBeVisible();
    // El menú respeta los permisos del rol: un cajero no administra usuarios.
    await expect(page.getByRole('link', { name: 'Usuarios' })).toHaveCount(0);

    await page.goto('/caja');
    await page.getByLabel('Monto de apertura').fill('100000');
    await page.getByRole('button', { name: 'Abrir turno' }).click();
    await expect(page.getByText('Esperado en caja').first()).toBeVisible();
    await accesible(page, 'caja con turno abierto');

    await page.goto('/ventas/nueva');
    const cliente = page.getByRole('combobox', { name: 'Cliente' });
    await cliente.fill('Cliente de prueba');
    await page.getByRole('option', { name: /Cliente de prueba/ }).first().click();
    const buscador = page.getByRole('combobox', { name: 'Agregar producto (código de barras o descripción)' });
    await buscador.fill('7840000000011');
    await buscador.press('Enter');
    await expect(page.getByText('Producto diez por ciento').first()).toBeVisible();
    await accesible(page, 'punto de venta con una línea');
    await page.keyboard.press('F9');
    await expect(page).toHaveURL(/\/ventas\/\d+$/);
    await expect(page.getByText('001-001-0000001').first()).toBeVisible();
    await accesible(page, 'detalle de la venta');

    await page.goto('/caja');
    await page.getByRole('textbox', { name: 'Gs 100.000 (billete)', exact: true }).fill('1');
    await page.getByRole('textbox', { name: 'Gs 10.000 (billete)', exact: true }).fill('1');
    await page.getByRole('textbox', { name: 'Gs 5.000 (billete)', exact: true }).fill('1');
    await page.getByRole('button', { name: 'Cerrar turno' }).first().click();
    const dialogo = page.getByRole('dialog', { name: '¿Cerrar el turno?' });
    await expect(dialogo).toBeVisible();
    await accesible(page, 'diálogo de cierre');
    await dialogo.getByRole('button', { name: 'Cerrar turno' }).click();
    await expect(page.getByRole('button', { name: 'Abrir turno' })).toBeVisible();
  });

  test('las pantallas principales del administrador son accesibles', async ({ page }) => {
    await ingresar(page, 'admin', CLAVES.admin);
    await expect(page.getByRole('link', { name: 'Tablero' })).toBeVisible();
    for (const ruta of ['/', '/ventas', '/clientes', '/productos', '/cobranzas', '/compras', '/informes', '/admin/usuarios', '/admin/empresa', '/admin/auditoria', '/admin/catalogos', '/caja/turnos']) {
      await page.goto(ruta);
      await page.waitForLoadState('networkidle');
      await accesible(page, ruta);
    }
  });

  test('el administrador agrega una marca desde Catálogos', async ({ page }) => {
    await ingresar(page, 'admin', CLAVES.admin);
    await expect(page.getByRole('link', { name: 'Tablero' })).toBeVisible();
    await page.goto('/admin/catalogos');
    await page.getByRole('button', { name: 'Agregar' }).click();
    const dialogo = page.getByRole('dialog');
    await dialogo.getByRole('textbox', { name: 'Nombre', exact: true }).fill('Marca de prueba E2E');
    await accesible(page, 'diálogo de catálogo');
    await dialogo.getByRole('button', { name: 'Guardar' }).click();
    await expect(page.getByRole('cell', { name: 'Marca de prueba E2E', exact: true })).toBeVisible();
  });
});
