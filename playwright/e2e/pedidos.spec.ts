import { test, expect } from '@playwright/test';

test('Consultar Pedido aprovado', async ({ page }) => {
  const orderId = 'VLO-8BX164';

  await page.goto('http://localhost:5173/');

  await expect(
    page.getByTestId('hero-section').getByRole('heading')
  ).toContainText('Velô Sprint');

  await page.getByRole('link', { name: 'Consultar Pedido' }).click();

  await expect(
    page.getByRole('heading')
  ).toContainText('Consultar Pedido');

  await page.getByTestId('search-order-id').fill(orderId);
  await page.getByTestId('search-order-button').click();

  await expect(page.getByText(orderId)).toBeVisible();
  await expect(page.getByText('APROVADO')).toBeVisible();
});