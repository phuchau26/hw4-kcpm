const { test, expect } = require('@playwright/test');
const cases = require('../data/cases.json');
for (const c of cases) test(`${c.id} - forgot password email input type`, async ({page}) => {
  await page.route('**/api/**', route => route.abort());
  await page.goto(c.url);
  await page.getByRole('link', {name: 'Quên mật khẩu?'}).click();
  await expect(page.getByRole('heading', {name: 'Quên Mật Khẩu'})).toBeVisible();
  const input = page.locator('form input').first();
  await expect(input).toBeVisible();
  await expect(input, 'HW02 expects native email input type').toHaveAttribute('type', c.expectedInputType);
});
