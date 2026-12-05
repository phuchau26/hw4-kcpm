import { test, expect } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { randomUUID } from 'node:crypto';
import path from 'node:path';

type Case = { id: string; requirement: string; productPrice: number; quantity: number; coupon: string; applicable: boolean; discount: number; total: number };
type Product = { id: number; name: string; price: number | string };
const cases = JSON.parse(readFileSync(path.resolve('test-data/B-FR09_batch1.json'), 'utf8')) as Case[];
const api = 'http://localhost:3000/api/products';
const base = 'http://127.0.0.1:5173';
async function products(): Promise<Product[]> {
  const response = await fetch(api);
  if (!response.ok) throw new Error('Could not read product snapshot');
  return await response.json() as Product[];
}

for (const c of cases) test(`${c.id} - coupon eligibility and checkout amounts`, async ({ page }) => {
  if (process.env.HW04_ISOLATED_RUNTIME !== 'yes' || !process.env.HW04_USER_EMAIL || !process.env.HW04_USER_PASSWORD)
    throw new Error('Set isolated runtime confirmation and isolated user credentials.');
  const before = await products();
  const name = `HW04-FR09-${randomUUID()}`;
  let id: number | undefined;
  let attempted = false;
  try {
    attempted = true;
    const created = await fetch(api, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name, price: c.productPrice, description: 'Isolated automation fixture', imageUrl: '', category_id: 1 }) });
    if (!created.ok) throw new Error('Product fixture creation failed; inspect cleanup status.');
    const body = await created.json() as { id?: number };
    if (!Number.isInteger(body.id) || before.some(p => p.id === body.id)) throw new Error('Fixture ID missing or not new.');
    id = body.id;
    await page.goto(`${base}/login`);
    await expect(page.locator('form input')).toHaveCount(2);
    await page.evaluate(({ email, password }) => {
      const fields = document.querySelectorAll<HTMLInputElement>('form input');
      for (const [i, value] of [email, password].entries()) {
        Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!.call(fields[i], value);
        fields[i].dispatchEvent(new Event('input', { bubbles: true }));
      }
    }, { email: process.env.HW04_USER_EMAIL!, password: process.env.HW04_USER_PASSWORD! });
    await page.getByRole('button', { name: 'Sign In' }).click();
    await expect(page.getByRole('button', { name: 'Thoát' })).toBeVisible();
    await page.goto(`${base}/product/${id}`);
    await expect(page.getByRole('heading', { name, exact: true })).toBeVisible();
    await page.locator('input[type=number]').fill(String(c.quantity));
    // The SUT ignores the first click; the second actually adds the item.
    await page.getByRole('button', { name: 'Thêm vào giỏ hàng' }).click();
    await page.getByRole('button', { name: 'Thêm vào giỏ hàng' }).click();
    await expect(page.getByRole('button', { name: 'Đã thêm' })).toBeVisible();
    await page.getByRole('link', { name: 'Giỏ hàng' }).click();
    const row = page.getByRole('row').filter({ hasText: name });
    await expect(row).toHaveCount(1);
    await expect(row.locator('td').nth(2)).toHaveText(String(c.quantity));
    await page.getByRole('button', { name: 'Tiến hành thanh toán' }).click();
    await expect(page.getByRole('heading', { name: 'Xác Nhận Đơn Hàng' })).toBeVisible();
    await expect(page.locator('input[type=number]')).toHaveValue(String(c.productPrice * c.quantity));
    const section = page.getByPlaceholder('Nhập mã giảm giá...').locator('..').locator('..');
    await page.getByPlaceholder('Nhập mã giảm giá...').fill(c.coupon);
    await page.getByRole('button', { name: 'Áp dụng' }).click();
    if (c.applicable) {
      await expect(section.getByText('Tiết kiệm:')).toBeVisible();
      await expect.soft(section.getByText('Tiết kiệm:').locator('strong')).toHaveText(`${c.discount.toLocaleString('en-US')} ₫`);
      await expect.soft(section.getByText('Thành tiền:').locator('strong')).toHaveText(`${c.total.toLocaleString('en-US')} ₫`);
    } else {
      await expect(section.locator('p.text-red-600')).toBeVisible();
      await expect(section.getByText('Tiết kiệm:')).toHaveCount(0);
      await expect(page.getByText('Tổng thanh toán:')).toContainText(`${c.total.toLocaleString('en-US')} ₫`);
    }
  } finally {
    if (id !== undefined) {
      const current = await products();
      const match = current.find(p => p.id === id);
      if (!match || match.name !== name) throw new Error(`CLEANUP FAILED: fixture ID ${id} no longer matches its unique marker; inspect isolated DB manually.`);
      const response = await fetch(`${api}/${id}`, { method: 'DELETE' });
      if (!response.ok) throw new Error(`CLEANUP FAILED: remove isolated fixture ID ${id} manually after inspecting it.`);
    }
    const after = await products();
    if (JSON.stringify(after) !== JSON.stringify(before))
      throw new Error(`CLEANUP UNCERTAIN: product snapshot changed${attempted && id === undefined ? ' after an unconfirmed create' : ''}; inspect isolated DB manually; do not delete unidentified rows.`);
  }
});
