import { test, expect, type Page } from '@playwright/test';
import { readFileSync, realpathSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';
import { randomUUID, randomBytes } from 'node:crypto';
import path from 'node:path';

type Case = { id: string; requirement: string; scenario: string; emailInput?: string; expectedOtpLength?: number };
const cases = JSON.parse(readFileSync(path.resolve('test-data/A-FR03_batch1.json'), 'utf8')) as Case[];
const base = 'http://127.0.0.1:5173';
// Failure artifacts must not capture an OTP, password, cookie or session token.
test.use({ screenshot: 'off', trace: 'off', video: 'off' });

async function stepTwo(page: Page, email: string): Promise<{ length: number; numeric: boolean }> {
  await page.locator('form input').first().fill(email);
  await page.getByRole('button', { name: 'Lấy mã OTP' }).click();
  await page.getByRole('button', { name: 'Đặt lại mật khẩu' }).waitFor();
  // Read only derived properties; redact the demo OTP before further assertions/error snapshots.
  return page.evaluate(() => {
    const message = document.querySelector('form .bg-green-100');
    const match = message?.textContent?.match(/^\s*Mã OTP của bạn là:\s*(\d+)\s*$/);
    const result = { length: match?.[1].length ?? 0, numeric: !!match };
    if (message) message.textContent = 'Mã OTP của bạn là: [REDACTED]';
    return result;
  });
}

for (const c of cases) test(`${c.id} - forgot password ${c.scenario}`, async ({ page }) => {
  const expectedDb = path.resolve('../hw04-local-runtime/fr14-close/eshop-sut/backend/database.sqlite');
  if (process.env.HW04_ISOLATED_RUNTIME !== 'yes' || !process.env.HW04_ISOLATED_SQLITE || realpathSync(process.env.HW04_ISOLATED_SQLITE) !== realpathSync(expectedDb))
    throw new Error('Refusing an unknown runtime/database.');
  const db = new DatabaseSync(expectedDb);
  const before = JSON.stringify(db.prepare('SELECT * FROM users ORDER BY id').all());
  const marker = `HW04-FR03-${randomUUID()}`;
  const email = `${marker}@example.invalid`;
  const password = randomBytes(24).toString('hex');
  let id: number | undefined;
  let attempted = false;
  try {
    attempted = true;
    // Native fetch is a setup operation and does not put generated credentials in Playwright steps.
    const response = await fetch('http://localhost:3000/api/register', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name: marker, email, password }) });
    if (!response.ok) throw new Error('Fixture registration failed.');
    const body = await response.json() as { id?: number };
    if (!Number.isInteger(body.id)) throw new Error('Fixture registration returned no ID; inspect isolated DB manually.');
    id = body.id;
    const row = db.prepare('SELECT id,name,email,reset_token FROM users WHERE id=?').get(id!);
    if (!row || row.name !== marker || row.email !== email || row.reset_token !== null) throw new Error('API/isolated DB fixture identity or initial state mismatch.');
    page.on('dialog', dialog => { void dialog.dismiss(); });
    await page.goto(`${base}/login`);
    await page.getByRole('link', { name: 'Quên mật khẩu?' }).click();
    await expect(page.getByRole('heading', { name: 'Quên Mật Khẩu' })).toBeVisible();
    const form = page.locator('form');
    const input = form.locator('input').first();
    const submit = page.getByRole('button', { name: 'Lấy mã OTP' });
    if (c.scenario === 'otp') {
      const otp = await stepTwo(page, email);
      expect(otp.numeric, 'Demo OTP must contain digits').toBe(true);
      expect(otp.length, 'FR-03 requires a six-digit OTP').toBe(c.expectedOtpLength);
    } else if (c.scenario === 'empty' || c.scenario === 'malformed' || c.scenario === 'unregistered') {
      const value = c.scenario === 'unregistered' ? `absent-${randomUUID()}@example.invalid` : c.emailInput!;
      await input.fill(value);
      await submit.click();
      await expect(submit).toBeVisible();
      await expect(page.getByRole('button', { name: 'Đặt lại mật khẩu' })).toHaveCount(0);
      const current = db.prepare('SELECT reset_token FROM users WHERE id=?').get(id!);
      expect(current?.reset_token, 'No token should be created for the fixture user').toBeNull();
      if (c.scenario === 'malformed') {
        await expect(input, 'Email must use native email validation').toHaveAttribute('type', 'email');
        expect(await input.evaluate((el: HTMLInputElement) => el.validity.valid)).toBe(false);
      } else {
        // HW02 requires an in-page error above the submit button, not just an alert or native bubble.
        const err = form.locator('[role=alert], p.text-red-600, .text-red-600');
        await expect(err).toBeVisible();
        expect(await err.evaluate((el, button) => !!(el.compareDocumentPosition(button as Node) & Node.DOCUMENT_POSITION_FOLLOWING), await submit.elementHandle())).toBe(true);
      }
    } else if (c.scenario === 'step_navigation') {
      await expect.soft(page.getByText(/bước\s*1\s*\/\s*2/i)).toBeVisible();
      await expect.soft(page.getByRole('link', { name: /^(quay lại )?đăng nhập$/i })).toBeVisible();
      await stepTwo(page, email);
      await expect.soft(page.getByText(/bước\s*2\s*\/\s*2/i)).toBeVisible();
      const back = page.getByRole('link', { name: /^(quay lại )?đăng nhập$/i });
      await expect.soft(back).toBeVisible();
      if (await back.count()) {
        await back.click();
        await expect(page).toHaveURL(/\/login$/);
      }
    } else if (c.scenario === 'required_fields') {
      await expect.soft(input).toHaveAttribute('type', 'email');
      expect.soft(await form.locator('label').evaluateAll(labels => labels.length > 0 && labels.every(label => label.textContent?.includes('*'))), 'Each required step-one field has a marker').toBe(true);
      await stepTwo(page, email);
      await expect.soft(form.locator('input[type=password]')).toHaveCount(2);
      expect.soft(await form.locator('label').evaluateAll(labels => labels.length >= 3 && labels.every(label => label.textContent?.includes('*'))), 'Each required step-two field has a marker').toBe(true);
    } else if (c.scenario === 'error_placement') {
      const err = form.locator('[role=alert], [aria-live], p.text-red-600, .text-red-600');
      await submit.click();
      await expect.soft(err, 'Step-one error must be in the page').toBeVisible();
      if (await err.count()) expect.soft(await err.first().evaluate((el, button) => !!(el.compareDocumentPosition(button as Node) & Node.DOCUMENT_POSITION_FOLLOWING), await submit.elementHandle())).toBe(true);
      await stepTwo(page, email);
      const reset = page.getByRole('button', { name: 'Đặt lại mật khẩu' });
      await reset.click();
      await expect.soft(err, 'Step-two error must be in the page').toBeVisible();
      if (await err.count()) expect.soft(await err.first().evaluate((el, button) => !!(el.compareDocumentPosition(button as Node) & Node.DOCUMENT_POSITION_FOLLOWING), await reset.elementHandle())).toBe(true);
    }
  } finally {
    if (id !== undefined) {
      const deleted = db.prepare('DELETE FROM users WHERE id=? AND name=? AND email=?').run(id, marker, email);
      if (Number(deleted.changes) !== 1) throw new Error('CLEANUP FAILED: fixture account identity changed; inspect isolated DB manually.');
    }
    const after = JSON.stringify(db.prepare('SELECT * FROM users ORDER BY id').all());
    db.close();
    if (after !== before) throw new Error(`CLEANUP UNCERTAIN: user snapshot differs${attempted && id === undefined ? ' after unconfirmed registration' : ''}; inspect isolated DB manually.`);
  }
});
