# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: B-FR09.spec.ts >> B-TC-036 - coupon eligibility and checkout amounts
- Location: automation\tests\B-FR09.spec.ts:18:24

# Error details

```
Error: FR-21 requires one descriptive checkout h1

expect(locator).toHaveCount(expected) failed

Locator:  locator('h1')
Expected: 1
Received: 0
Timeout:  5000ms

Call log:
  - FR-21 requires one descriptive checkout h1 locator('h1') with timeout 5000ms
  - waiting for locator('h1')
    14 × locator resolved to 0 elements
       - unexpected value "0"

```

```
Error: FR-23 requires a checkout breadcrumb

expect(locator).toBeVisible() failed

Locator: getByRole('navigation', { name: /breadcrumb|đường dẫn/i })
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - FR-23 requires a checkout breadcrumb getByRole('navigation', { name: /breadcrumb|đường dẫn/i }) with timeout 5000ms
  - waiting for getByRole('navigation', { name: /breadcrumb|đường dẫn/i })

```

```yaml
- banner:
  - link "EShop":
    - /url: /
  - navigation:
    - link "Giỏ hàng":
      - /url: /cart
    - link "Chào, Test User":
      - /url: /profile
    - button "Thoát"
- main:
  - heading "Xác Nhận Đơn Hàng" [level=2]
  - heading "Sản phẩm:" [level=3]
  - list:
    - listitem: HW04-FR09-1afff07a-72ec-446b-accc-74946873c71e x 1 — 400,000 ₫
  - text: "Tổng tiền thanh toán (VND):"
  - spinbutton: "400000"
  - text: Mã Giảm Giá
  - textbox "Nhập mã giảm giá..."
  - button "Áp dụng" [disabled]
  - text: "Tổng thanh toán: 400,000 ₫"
  - button "Xác Nhận Thanh Toán"
- contentinfo: © 2026 EShop SUT. Dành cho mục đích kiểm thử.
```

# Test source

```ts
  1   | import { test, expect } from '@playwright/test';
  2   | import { readFileSync, realpathSync } from 'node:fs';
  3   | import { DatabaseSync } from 'node:sqlite';
  4   | import { randomUUID } from 'node:crypto';
  5   | import path from 'node:path';
  6   | 
  7   | type Case = { id: string; requirement: string; productPrice: number; quantity: number; coupon: string; applicable: boolean; discount?: number; total?: number; acceptOnly?: boolean; scenario?: 'checkout_structure'; fixture?: 'inactive' | 'usage0' | 'usage1' | 'percent1' | 'fixed1' };
  8   | type Product = { id: number; name: string; price: number | string };
  9   | const cases = JSON.parse(readFileSync(path.resolve('test-data/B-FR09_batch1.json'), 'utf8')) as Case[];
  10  | const api = 'http://localhost:3000/api/products';
  11  | const base = 'http://127.0.0.1:5173';
  12  | async function products(): Promise<Product[]> {
  13  |   const response = await fetch(api);
  14  |   if (!response.ok) throw new Error('Could not read product snapshot');
  15  |   return await response.json() as Product[];
  16  | }
  17  | 
  18  | for (const c of cases) test(`${c.id} - coupon eligibility and checkout amounts`, async ({ page }) => {
  19  |   if (process.env.HW04_ISOLATED_RUNTIME !== 'yes' || !process.env.HW04_USER_EMAIL || !process.env.HW04_USER_PASSWORD)
  20  |     throw new Error('Set isolated runtime confirmation and isolated user credentials.');
  21  |   const expectedDb = path.resolve('../hw04-local-runtime/fr14-close/eshop-sut/backend/database.sqlite');
  22  |   if (!process.env.HW04_ISOLATED_SQLITE || realpathSync(process.env.HW04_ISOLATED_SQLITE) !== realpathSync(expectedDb))
  23  |     throw new Error('Refusing to use an unknown SQLite database.');
  24  |   const db = new DatabaseSync(expectedDb);
  25  |   const snapshot = () => JSON.stringify(['coupons', 'coupon_usage', 'orders'].map(table => db.prepare(`SELECT * FROM ${table} ORDER BY id`).all()));
  26  |   const beforeDb = snapshot();
  27  |   const before = await products();
  28  |   const name = `HW04-FR09-${randomUUID()}`;
  29  |   let id: number | undefined;
  30  |   let attempted = false;
  31  |   let fixtureId: number | undefined;
  32  |   let usageId: number | undefined;
  33  |   let fixtureCode = '';
  34  |   try {
  35  |     attempted = true;
  36  |     const created = await fetch(api, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name, price: c.productPrice, description: 'Isolated automation fixture', imageUrl: '', category_id: 1 }) });
  37  |     if (!created.ok) throw new Error('Product fixture creation failed; inspect cleanup status.');
  38  |     const body = await created.json() as { id?: number };
  39  |     if (!Number.isInteger(body.id) || before.some(p => p.id === body.id)) throw new Error('Fixture ID missing or not new.');
  40  |     id = body.id;
  41  |     // Establish that the running API writes to the specific isolated DB before any direct fixture write.
  42  |     const dbProduct = db.prepare('SELECT id, name FROM products WHERE id = ?').get(id!);
  43  |     if (!dbProduct || dbProduct.name !== name) throw new Error('API/isolated SQLite identity mismatch; no coupon fixture created.');
  44  |     if (c.fixture) {
  45  |       fixtureCode = `HW04${randomUUID().replaceAll('-', '').toUpperCase()}`;
  46  |       const isFixed = c.fixture === 'fixed1';
  47  |       const value = c.fixture === 'percent1' || isFixed ? 1 : 10;
  48  |       const minimum = c.fixture.startsWith('usage') || c.fixture === 'inactive' ? 300000 : 0;
  49  |       const result = db.prepare('INSERT INTO coupons (code,type,discount_value,min_order_amount,expired_at,is_active,max_uses_per_user) VALUES (?,?,?,?,?,?,?)').run(fixtureCode, isFixed ? 'fixed' : 'percent', value, minimum, '2099-12-31', c.fixture === 'inactive' ? 0 : 1, 1);
  50  |       fixtureId = Number(result.lastInsertRowid);
  51  |       if (c.fixture === 'usage1') {
  52  |         const user = db.prepare('SELECT id FROM users WHERE email = ?').get(process.env.HW04_USER_EMAIL!);
  53  |         if (!user) throw new Error('Isolated user missing for usage fixture.');
  54  |         const usage = db.prepare('INSERT INTO coupon_usage (coupon_id,user_id) VALUES (?,?)').run(fixtureId, Number(user.id));
  55  |         usageId = Number(usage.lastInsertRowid);
  56  |       }
  57  |     }
  58  |     await page.goto(`${base}/login`);
  59  |     await expect(page.locator('form input')).toHaveCount(2);
  60  |     await page.evaluate(({ email, password }) => {
  61  |       const fields = document.querySelectorAll<HTMLInputElement>('form input');
  62  |       for (const [i, value] of [email, password].entries()) {
  63  |         Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!.call(fields[i], value);
  64  |         fields[i].dispatchEvent(new Event('input', { bubbles: true }));
  65  |       }
  66  |     }, { email: process.env.HW04_USER_EMAIL!, password: process.env.HW04_USER_PASSWORD! });
  67  |     await page.getByRole('button', { name: 'Sign In' }).click();
  68  |     await expect(page.getByRole('button', { name: 'Thoát' })).toBeVisible();
  69  |     await page.goto(`${base}/product/${id}`);
  70  |     await expect(page.getByRole('heading', { name, exact: true })).toBeVisible();
  71  |     await page.locator('input[type=number]').fill(String(c.quantity));
  72  |     await page.getByRole('button', { name: 'Thêm vào giỏ hàng' }).click();
  73  |     // Only retry when the observed UI still has not acknowledged adding the item.
  74  |     if (!await page.getByRole('button', { name: 'Đã thêm' }).isVisible())
  75  |       await page.getByRole('button', { name: 'Thêm vào giỏ hàng' }).click();
  76  |     await expect(page.getByRole('button', { name: 'Đã thêm' })).toBeVisible();
  77  |     await page.getByRole('link', { name: 'Giỏ hàng' }).click();
  78  |     const row = page.getByRole('row').filter({ hasText: name });
  79  |     await expect(row).toHaveCount(1);
  80  |     await expect(row.locator('td').nth(2)).toHaveText(String(c.quantity));
  81  |     await page.getByRole('button', { name: 'Tiến hành thanh toán' }).click();
  82  |     await expect(page.getByRole('heading', { name: 'Xác Nhận Đơn Hàng' })).toBeVisible();
  83  |     await expect(page.locator('input[type=number]')).toHaveValue(String(c.productPrice * c.quantity));
  84  |     if (c.scenario === 'checkout_structure') {
  85  |       await expect.soft(page.locator('h1'), 'FR-21 requires one descriptive checkout h1').toHaveCount(1);
  86  |       if (await page.locator('h1').count() === 1)
  87  |         await expect.soft(page.locator('h1')).toContainText(/thanh toán|đơn hàng/i);
> 88  |       await expect.soft(page.getByRole('navigation', { name: /breadcrumb|đường dẫn/i }), 'FR-23 requires a checkout breadcrumb').toBeVisible();
      |                                                                                                                                  ^ Error: FR-23 requires a checkout breadcrumb
  89  |       return;
  90  |     }
  91  |     const section = page.getByPlaceholder('Nhập mã giảm giá...').locator('..').locator('..');
  92  |     await page.getByPlaceholder('Nhập mã giảm giá...').fill(c.fixture ? fixtureCode : c.coupon);
  93  |     await page.getByRole('button', { name: 'Áp dụng' }).click();
  94  |     if (c.applicable) {
  95  |       await expect(section.getByText('Tiết kiệm:')).toBeVisible();
  96  |       if (!c.acceptOnly) {
  97  |         await expect.soft(section.getByText('Tiết kiệm:').locator('strong')).toHaveText(`${c.discount!.toLocaleString('en-US')} ₫`);
  98  |         await expect.soft(section.getByText('Thành tiền:').locator('strong')).toHaveText(`${c.total!.toLocaleString('en-US')} ₫`);
  99  |       }
  100 |     } else {
  101 |       await expect(section.locator('p.text-red-600')).toBeVisible();
  102 |       if (c.id === 'B-TC-009') await expect(section.locator('p.text-red-600')).toContainText(/hết hạn/i);
  103 |       if (c.id === 'B-TC-013') await expect(section.locator('p.text-red-600')).toContainText(/tối thiểu/i);
  104 |       if (c.id === 'B-TC-024') await expect(section.locator('p.text-red-600')).toContainText(/giới hạn/i);
  105 |       await expect(section.getByText('Tiết kiệm:')).toHaveCount(0);
  106 |       await expect(section.getByText('Thành tiền:')).toHaveCount(0);
  107 |       await expect(page.getByText('Tổng thanh toán:')).toContainText(`${c.total!.toLocaleString('en-US')} ₫`);
  108 |     }
  109 |   } finally {
  110 |     if (usageId !== undefined) {
  111 |       const deleted = db.prepare('DELETE FROM coupon_usage WHERE id = ? AND coupon_id = ?').run(usageId, fixtureId!);
  112 |       if (Number(deleted.changes) !== 1) throw new Error('CLEANUP FAILED: usage fixture identity changed.');
  113 |     }
  114 |     if (fixtureId !== undefined) {
  115 |       const deleted = db.prepare('DELETE FROM coupons WHERE id = ? AND code = ?').run(fixtureId, fixtureCode);
  116 |       if (Number(deleted.changes) !== 1) throw new Error('CLEANUP FAILED: coupon fixture identity changed.');
  117 |     }
  118 |     if (id !== undefined) {
  119 |       const current = await products();
  120 |       const match = current.find(p => p.id === id);
  121 |       if (!match || match.name !== name) throw new Error(`CLEANUP FAILED: fixture ID ${id} no longer matches its unique marker; inspect isolated DB manually.`);
  122 |       const response = await fetch(`${api}/${id}`, { method: 'DELETE' });
  123 |       if (!response.ok) throw new Error(`CLEANUP FAILED: remove isolated fixture ID ${id} manually after inspecting it.`);
  124 |     }
  125 |     const after = await products();
  126 |     if (JSON.stringify(after) !== JSON.stringify(before))
  127 |       throw new Error(`CLEANUP UNCERTAIN: product snapshot changed${attempted && id === undefined ? ' after an unconfirmed create' : ''}; inspect isolated DB manually; do not delete unidentified rows.`);
  128 |     if (snapshot() !== beforeDb) throw new Error('CLEANUP UNCERTAIN: coupon, usage or order snapshot changed; inspect isolated DB manually.');
  129 |     db.close();
  130 |   }
  131 | });
  132 | 
```