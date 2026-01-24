import { test, expect } from '@playwright/test';

test('Consultar Pedido aprovado', async ({ page }) => {
  await page.goto('http://localhost:5173/');
  await expect(page.getByTestId('hero-section').getByRole('heading')).toContainText('Velô Sprint');
  await page.getByRole('link', { name: 'Consultar Pedido' }).click();
  await expect(page.getByRole('heading')).toContainText('Consultar Pedido');
  await page.getByTestId('search-order-id').click();
  await page.getByTestId('search-order-id').fill('VLO-8BX164');
  await page.getByTestId('search-order-button').click();
  // await expect(page.getByTestId('order-result-id')).toContainText('VLO-8BX164');
  await expect(page.getByTestId('order-result-VLO-8BX164')).toContainText('VLO-8BX164');
  // await expect(page.getByTestId('order-result-status')).toContainText('APROVADO');
  await expect(page.getByTestId('order-result-VLO-8BX164')).toContainText('APROVADO');
});