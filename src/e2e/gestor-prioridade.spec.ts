import { test, expect } from '@playwright/test';
const API = 'http://localhost:3000';

test('fluxo básico: criar premium com parado -> processar -> classificado CRITICA', async ({ page }) => {
  await page.goto('http://localhost:5173');
  // preencher form
  await page.fill('input[placeholder="Título"]', 'Ticket teste 1');
  await page.fill('textarea[placeholder="Descrição"]', 'Sistema parado na filial');
  await page.selectOption('select', 'PREMIUM');
  await page.click('button:has-text("Criar")');

  // verifica na fila pendente
  await expect(page.locator('h2:has-text("Fila Pendente")')).toBeVisible();
  await expect(page.locator('li', { hasText: 'Ticket teste 1' })).toBeVisible();

  // processar fila
  await page.click('button:has-text("Processar Fila Pendente")');

  // agora deve aparecer na lista classificada com CRITICA
  await expect(page.locator('h2:has-text("Fila Classificada")')).toBeVisible();
  await expect(page.locator('li', { hasText: 'Ticket teste 1' })).toContainText('CRITICA');
});

///npx playwright test - -  Execute com Playwright após subir a stack