import { test, expect } from '@playwright/test';
import { readFileSync, realpathSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';
import { randomUUID } from 'node:crypto';
import path from 'node:path';

type Case = { id: string; requirement: string; productPrice: number; quantity: number; coupon: string; applicable: boolean; discount?: number; total?: number; acceptOnly?: boolean; scenario?: 'checkout_structure'; fixture?: 'inactive' | 'usage0' | 'usage1' | 'percent1' | 'fixed1' };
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
  const expectedDb = path.resolve('../hw04-local-runtime/fr14-close/eshop-sut/backend/database.sqlite');
  if (!process.env.HW04_ISOLATED_SQLITE || realpathSync(process.env.HW04_ISOLATED_SQLITE) !== realpathSync(expectedDb))
    throw new Error('Refusing to use an unknown SQLite database.');
  const db = new DatabaseSync(expectedDb);
  const snapshot = () => JSON.stringify(['coupons', 'coupon_usage', 'orders'].map(table => db.prepare(`SELECT * FROM ${table} ORDER BY id`).all()));
  const beforeDb = snapshot();
  const before = await products();
  const name = `HW04-FR09-${randomUUID()}`;
  let id: number | undefined;
  let attempted = false;
  let fixtureId: number | undefined;
  let usageId: number | undefined;
  let fixtureCode = '';
  try {
    attempted = true;
    const created = await fetch(api, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name, price: c.productPrice, description: 'Isolated automation fixture', imageUrl: '', category_id: 1 }) });
    if (!created.ok) throw new Error('Product fixture creation failed; inspect cleanup status.');
    const body = await created.json() as { id?: number };
    if (!Number.isInteger(body.id) || before.some(p => p.id === body.id)) throw new Error('Fixture ID missing or not new.');
    id = body.id;
    // Establish that the running API writes to the specific isolated DB before any direct fixture write.
    const dbProduct = db.prepare('SELECT id, name FROM products WHERE id = ?').get(id!);
    if (!dbProduct || dbProduct.name !== name) throw new Error('API/isolated SQLite identity mismatch; no coupon fixture created.');
    if (c.fixture) {
      fixtureCode = `HW04${randomUUID().replaceAll('-', '').toUpperCase()}`;
      const isFixed = c.fixture === 'fixed1';
      const value = c.fixture === 'percent1' || isFixed ? 1 : 10;
      const minimum = c.fixture.startsWith('usage') || c.fixture === 'inactive' ? 300000 : 0;
      const result = db.prepare('INSERT INTO coupons (code,type,discount_value,min_order_amount,expired_at,is_active,max_uses_per_user) VALUES (?,?,?,?,?,?,?)').run(fixtureCode, isFixed ? 'fixed' : 'percent', value, minimum, '2099-12-31', c.fixture === 'inactive' ? 0 : 1, 1);
      fixtureId = Number(result.lastInsertRowid);
      if (c.fixture === 'usage1') {
        const user = db.prepare('SELECT id FROM users WHERE email = ?').get(process.env.HW04_USER_EMAIL!);
        if (!user) throw new Error('Isolated user missing for usage fixture.');
        const usage = db.prepare('INSERT INTO coupon_usage (coupon_id,user_id) VALUES (?,?)').run(fixtureId, Number(user.id));
        usageId = Number(usage.lastInsertRowid);
      }
    }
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
    await page.getByRole('button', { name: 'Thêm vào giỏ hàng' }).click();
    // Only retry when the observed UI still has not acknowledged adding the item.
    if (!await page.getByRole('button', { name: 'Đã thêm' }).isVisible())
      await page.getByRole('button', { name: 'Thêm vào giỏ hàng' }).click();
    await expect(page.getByRole('button', { name: 'Đã thêm' })).toBeVisible();
    await page.getByRole('link', { name: 'Giỏ hàng' }).click();
    const row = page.getByRole('row').filter({ hasText: name });
    await expect(row).toHaveCount(1);
    await expect(row.locator('td').nth(2)).toHaveText(String(c.quantity));
    await page.getByRole('button', { name: 'Tiến hành thanh toán' }).click();
    await expect(page.getByRole('heading', { name: 'Xác Nhận Đơn Hàng' })).toBeVisible();
    await expect(page.locator('input[type=number]')).toHaveValue(String(c.productPrice * c.quantity));
    if (c.scenario === 'checkout_structure') {
      await expect.soft(page.locator('h1'), 'FR-21 requires one descriptive checkout h1').toHaveCount(1);
      if (await page.locator('h1').count() === 1)
        await expect.soft(page.locator('h1')).toContainText(/thanh toán|đơn hàng/i);
      await expect.soft(page.getByRole('navigation', { name: /breadcrumb|đường dẫn/i }), 'FR-23 requires a checkout breadcrumb').toBeVisible();
      return;
    }
    const section = page.getByPlaceholder('Nhập mã giảm giá...').locator('..').locator('..');
    await page.getByPlaceholder('Nhập mã giảm giá...').fill(c.fixture ? fixtureCode : c.coupon);
    await page.getByRole('button', { name: 'Áp dụng' }).click();
    if (c.applicable) {
      await expect(section.getByText('Tiết kiệm:')).toBeVisible();
      if (!c.acceptOnly) {
        await expect.soft(section.getByText('Tiết kiệm:').locator('strong')).toHaveText(`${c.discount!.toLocaleString('en-US')} ₫`);
        await expect.soft(section.getByText('Thành tiền:').locator('strong')).toHaveText(`${c.total!.toLocaleString('en-US')} ₫`);
      }
    } else {
      await expect(section.locator('p.text-red-600')).toBeVisible();
      if (c.id === 'B-TC-009') await expect(section.locator('p.text-red-600')).toContainText(/hết hạn/i);
      if (c.id === 'B-TC-013') await expect(section.locator('p.text-red-600')).toContainText(/tối thiểu/i);
      if (c.id === 'B-TC-024') await expect(section.locator('p.text-red-600')).toContainText(/giới hạn/i);
      await expect(section.getByText('Tiết kiệm:')).toHaveCount(0);
      await expect(section.getByText('Thành tiền:')).toHaveCount(0);
      await expect(page.getByText('Tổng thanh toán:')).toContainText(`${c.total!.toLocaleString('en-US')} ₫`);
    }
  } finally {
    if (usageId !== undefined) {
      const deleted = db.prepare('DELETE FROM coupon_usage WHERE id = ? AND coupon_id = ?').run(usageId, fixtureId!);
      if (Number(deleted.changes) !== 1) throw new Error('CLEANUP FAILED: usage fixture identity changed.');
    }
    if (fixtureId !== undefined) {
      const deleted = db.prepare('DELETE FROM coupons WHERE id = ? AND code = ?').run(fixtureId, fixtureCode);
      if (Number(deleted.changes) !== 1) throw new Error('CLEANUP FAILED: coupon fixture identity changed.');
    }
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
    if (snapshot() !== beforeDb) throw new Error('CLEANUP UNCERTAIN: coupon, usage or order snapshot changed; inspect isolated DB manually.');
    db.close();
  }
});
