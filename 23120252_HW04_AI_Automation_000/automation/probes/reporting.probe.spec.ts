import { test, expect } from '@playwright/test';
test('report infrastructure probe: admin page responds', async ({ page }) => {
  await page.goto('http://127.0.0.1:5174/');
  await expect(page.getByRole('heading', { name: 'Admin Login' })).toBeVisible();
});
