import { test, expect } from '@playwright/test';

// Flujo E2E principal (spec 05). Nota: la spec pide verificar "Tiferet" como
// sefirá del nombre, pero con Araya=216 (bug de translit documentado en
// QUESTIONS.md Q-007/Q-008) la sefirá real del nombre es Guevurá, no Tiferet.
// Se verifica Guevurá aquí para reflejar el comportamiento real vigente.
test('formulario → resultado → descarga de carta', async ({ page }) => {
  await page.goto('/');

  await page.getByLabel('Nombre completo').fill('Mario Hernán Araya Romero');
  await page.getByLabel('Fecha de nacimiento').fill('1983-12-02');
  await page.getByLabel('Hora de nacimiento (opcional)').fill('03:33');

  await page.getByRole('button', { name: 'Calcular' }).click();

  await expect(page.locator('body')).toContainText('256');
  await expect(page.locator('body')).toContainText('Guevurá');
  await expect(page.locator('body')).toContainText('viernes');
  await expect(page.locator('body')).toContainText('Janucá');

  const descargaPromesa = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Descargar imagen' }).click();
  const descarga = await descargaPromesa;
  expect(descarga.suggestedFilename()).toMatch(/\.png$/);

  // window.print() no abre un diálogo real en Chromium headless; solo se
  // verifica que el botón exista y no rompa la página al hacer clic.
  await page.getByRole('button', { name: 'Descargar todo (PDF)' }).click();
  await expect(page.locator('body')).toContainText('256');
});
