import { test, expect, type Page } from '@playwright/test';
import { readFileSync, realpathSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';
import { randomUUID, randomBytes, randomInt } from 'node:crypto';
import path from 'node:path';

type Case = { id: string; requirement: string; scenario: string; emailInput?: string; expectedOtpLength?: number; passwordKind?: string };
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

for (const c of cases) test(`${c.id} - forgot password ${c.scenario}`, async ({ page }, testInfo) => {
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
    const alerts: string[] = [];
    page.on('dialog', dialog => { alerts.push(/quá yếu/i.test(dialog.message()) ? 'weak' : 'other'); void dialog.dismiss(); });
    await page.goto(`${base}/login`);
    await page.getByRole('link', { name: 'Quên mật khẩu?' }).click();
    await expect(page.getByRole('heading', { name: 'Quên Mật Khẩu' })).toBeVisible();
    const form = page.locator('form');
    const input = form.locator('input').first();
    const submit = page.getByRole('button', { name: 'Lấy mã OTP' });
    async function evidence(label: string) {
      // Capture only after demo OTP redaction; conceal all form controls and any account identifiers.
      await testInfo.attach(label, { body: await page.screenshot({ mask: [page.locator('input'), page.locator('form .bg-green-100')], animations: 'disabled' }), contentType: 'image/png' });
    }
    if (c.scenario === 'otp') {
      const otp = await stepTwo(page, email);
      await evidence('OTP display masked; length recorded in assertion');
      expect(otp.numeric, 'Demo OTP must contain digits').toBe(true);
      expect(otp.length, 'FR-03 requires a six-digit OTP').toBe(c.expectedOtpLength);
    } else if (c.scenario === 'empty' || c.scenario === 'malformed' || c.scenario === 'unregistered') {
      const value = c.scenario === 'unregistered' ? `absent-${randomUUID()}@example.invalid` : c.emailInput!;
      await input.fill(value);
      await submit.click();
      await evidence('Request validation, input masked');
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
      await evidence('Step one, input masked');
      await expect.soft(page.getByText(/bước\s*1\s*\/\s*2/i)).toBeVisible();
      await expect.soft(page.getByRole('link', { name: /^(quay lại )?đăng nhập$/i })).toBeVisible();
      await stepTwo(page, email);
      await evidence('Step two, OTP and inputs masked');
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
      await evidence('Reset form, sensitive fields masked');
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
      await evidence('Reset form error state, sensitive fields masked');
    } else if (c.scenario === 'heading_language_color') {
      const inspect = async (button: import('@playwright/test').Locator) => {
        await expect.soft(page.locator('h1')).toHaveCount(1);
        if (await page.locator('h1').count() === 1) await expect.soft(page.locator('h1')).toContainText(/quên|mật khẩu|đặt lại/i);
        await expect.soft(page.getByRole('heading', { name: 'Quên Mật Khẩu' })).toBeVisible();
        const blue = await button.evaluate(el => { const m = getComputedStyle(el).backgroundColor.match(/\d+/g)?.map(Number); return !!m && m[2] > m[0] && m[2] > m[1]; });
        expect.soft(blue, 'Positive action should be blue').toBe(true);
      };
      await inspect(submit);
      await stepTwo(page, email);
      await inspect(page.getByRole('button', { name: 'Đặt lại mật khẩu' }));
      await evidence('Heading and reset action, sensitive fields masked');
    } else if (c.scenario === 'tab_order') {
      const checkTabs = async () => {
        const target = page.locator('a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])').filter({ visible: true });
        const count = await target.count();
        await page.evaluate(() => { document.body.tabIndex = -1; document.body.focus(); });
        const actual: number[] = [];
        for (let i = 0; i < count; i++) {
          await page.keyboard.press('Tab');
          actual.push(await target.evaluateAll(els => els.findIndex(el => el === document.activeElement)));
        }
        expect.soft(actual, 'All visible controls must receive focus in DOM order').toEqual(Array.from({ length: count }, (_, i) => i));
        const positions = await target.evaluateAll(els => els.map(el => { const r=el.getBoundingClientRect(); return { x:r.x,y:r.y }; }));
        const visual = positions.every((p,i) => i === 0 || p.y >= positions[i-1].y - 4 || Math.abs(p.y - positions[i-1].y) < 30 && p.x >= positions[i-1].x);
        expect.soft(visual, 'Control order should follow top-to-bottom, left-to-right').toBe(true);
      };
      await checkTabs();
      await stepTwo(page, email);
      await checkTabs();
    } else if (c.scenario === 'valid_password_policy') {
      await stepTwo(page, email);
      const otp = String(randomInt(100000, 1000000));
      const compliant = `Aa1!${randomBytes(8).toString('hex')}`;
      db.prepare('UPDATE users SET reset_token=? WHERE id=?').run(otp, id!);
      await page.evaluate(({ otp, compliant }) => {
        const inputs = document.querySelectorAll<HTMLInputElement>('form input');
        for (const [i,value] of [otp,compliant].entries()) {
          Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!.call(inputs[i], value);
          inputs[i].dispatchEvent(new Event('input', { bubbles: true }));
        }
      }, { otp, compliant });
      let responseObserved = false;
      page.on('response', r => { if (r.url().endsWith('/api/reset-password')) responseObserved = true; });
      try {
        await page.getByRole('button', { name: 'Đặt lại mật khẩu' }).click();
        await expect.poll(() => alerts.length > 0 || responseObserved, { message: 'Wait for validation or reset response' }).toBe(true);
        await evidence('Password validation state, all inputs masked');
      } finally {
        await page.evaluate(() => { for (const el of document.querySelectorAll<HTMLInputElement>('form input')) el.value = ''; });
      }
      expect(alerts.includes('weak'), 'A specification-compliant password must not be classified as weak').toBe(false);
    } else if (c.scenario === 'required_otp' || c.scenario === 'required_password') {
      await stepTwo(page, email);
      const otp = c.scenario === 'required_otp' ? '' : String(randomInt(100000,1000000));
      const candidate = c.scenario === 'required_password' ? '' : `Aa1!${randomBytes(8).toString('hex')}`;
      if (otp) db.prepare('UPDATE users SET reset_token=? WHERE id=?').run(otp,id!);
      try {
        await page.evaluate(({ otp, candidate }) => {
          const inputs=document.querySelectorAll<HTMLInputElement>('form input');
          for (const [i,value] of [otp,candidate].entries()) {
            Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value')!.set!.call(inputs[i],value);
            inputs[i].dispatchEvent(new Event('input',{bubbles:true}));
          }
        }, { otp, candidate });
        let requests=0;
        page.on('request', request => { if (request.url().endsWith('/api/reset-password')) requests++; });
        const emptyField = form.locator('input').nth(c.scenario === 'required_otp' ? 0 : 1);
        await expect(emptyField).toHaveAttribute('required','');
        await page.getByRole('button', { name:'Đặt lại mật khẩu' }).click();
        expect(await emptyField.evaluate((el: HTMLInputElement) => el.validity.valueMissing), 'Empty field must be invalid').toBe(true);
        expect(requests, 'Invalid form must not submit a reset').toBe(0);
        expect(db.prepare('SELECT password FROM users WHERE id=?').get(id!)?.password === password, 'Original password remains unchanged').toBe(true);
        await evidence('Required input state, sensitive fields masked');
      } finally {
        await page.evaluate(() => { for (const el of document.querySelectorAll<HTMLInputElement>('form input')) el.value=''; });
      }
    } else if (c.scenario === 'invalid_password_policy') {
      await stepTwo(page, email);
      const otp=String(randomInt(100000,1000000));
      const suffix = randomBytes(8).toString('hex');
      const invalid = c.passwordKind === 'generated_missing_special' ? `Aa1 ${suffix}`
        : c.passwordKind === 'generated_missing_uppercase' ? `aa1!${suffix}`
        : c.passwordKind === 'generated_missing_lowercase' ? `AA1!${suffix.toUpperCase()}`
        : c.passwordKind === 'generated_missing_digit' ? `Aa!${Array.from(randomBytes(12), b => String.fromCharCode(97 + b % 26)).join('')}`
        : (() => { throw new Error('Unknown password partition'); })();
      db.prepare('UPDATE users SET reset_token=? WHERE id=?').run(otp,id!);
      try {
        await page.evaluate(({otp,invalid}) => {
          const inputs=document.querySelectorAll<HTMLInputElement>('form input');
          for (const [i,value] of [otp,invalid].entries()) {
            Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value')!.set!.call(inputs[i],value);
            inputs[i].dispatchEvent(new Event('input',{bubbles:true}));
          }
        }, {otp,invalid});
        let resetRequests=0;
        page.on('request',r => { if (r.url().endsWith('/api/reset-password')) resetRequests++; });
        await page.getByRole('button',{name:'Đặt lại mật khẩu'}).click();
        await expect.poll(() => alerts.length > 0 || resetRequests > 0, { message:'Wait for password validation or reset attempt' }).toBe(true);
        await evidence('Invalid password policy state, inputs masked');
        expect(alerts.includes('weak'), `FR-01 ${c.passwordKind} must trigger client policy rejection`).toBe(true);
        expect(resetRequests, 'A policy-invalid password must not submit a reset').toBe(0);
        expect(db.prepare('SELECT password FROM users WHERE id=?').get(id!)?.password === password, 'Invalid password must not change account password').toBe(true);
      } finally {
        await page.evaluate(() => { for (const el of document.querySelectorAll<HTMLInputElement>('form input')) el.value=''; });
      }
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
