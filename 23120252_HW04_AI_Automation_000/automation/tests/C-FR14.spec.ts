import { test, expect, type Page } from '@playwright/test';
import { randomUUID } from 'node:crypto';
import { readFileSync, realpathSync } from 'node:fs';
import path from 'node:path';

type Category = { id: number; name: string | null };
const data = JSON.parse(readFileSync(path.resolve('test-data/C-FR14_pilot.json'), 'utf8')) as Record<string, { namePrefix?: string; name?: string; headingPattern?: string; fixture?: string; payload?: string; requiredMarker?: string; expectedAdminVisible?: boolean; addColor?: string; deleteColor?: string; sequence?: string; invalidToken?: string }>;
const api = 'http://localhost:3000/api/categories';

async function login(page: Page) {
  if (process.env.HW04_ISOLATED_RUNTIME !== 'yes' || !process.env.HW04_ADMIN_EMAIL || !process.env.HW04_ADMIN_PASSWORD)
    throw new Error('Set HW04_ISOLATED_RUNTIME=yes and isolated admin credentials before running.');
  await page.goto('http://127.0.0.1:5174/');
  await page.getByPlaceholder('Email').waitFor();
  await page.getByPlaceholder('Password').waitFor();
  // Native setters update React without embedding credential values in Playwright fill-step titles.
  await page.evaluate(({ email, password }) => {
    for (const [placeholder, value] of [['Email', email], ['Password', password]]) {
      const input = document.querySelector(`input[placeholder="${placeholder}"]`) as HTMLInputElement | null;
      if (!input) throw new Error('Login input not found');
      Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!.call(input, value);
      input.dispatchEvent(new Event('input', { bubbles: true }));
    }
  }, { email: process.env.HW04_ADMIN_EMAIL, password: process.env.HW04_ADMIN_PASSWORD });
  await page.locator('form').getByRole('button').click();
  await page.getByText('Danh mục', { exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Quản lý Danh mục' })).toBeVisible();
}

async function snapshot(page: Page): Promise<Category[]> {
  const res = await page.request.get(api);
  expect(res.ok()).toBeTruthy();
  return await res.json() as Category[];
}

async function removeCreated(page: Page, ids: number[]) {
  const token = await page.evaluate(() => localStorage.getItem('adminToken'));
  if (!token) throw new Error('Cannot safely clean test rows without the isolated admin token.');
  for (const id of ids) {
    const response = await page.request.delete(`${api}/${id}`, { headers: { Authorization: `Bearer ${token}` } });
    expect(response.ok(), `Cleanup failed for isolated category ${id}`).toBeTruthy();
  }
}

async function createdId(response: import('@playwright/test').Response | null, before: Category[]): Promise<number[]> {
  if (!response || !response.ok()) return [];
  const body = await response.json() as { id?: unknown };
  if (!Number.isInteger(body.id) || before.some(item => item.id === body.id))
    throw new Error('Unsafe cleanup: successful POST did not return a new identifiable category ID.');
  return [body.id as number];
}

async function assertSafeCleanup(page: Page, before: Category[], created: number[], uncertainPost: boolean) {
  await removeCreated(page, created);
  const after = await snapshot(page);
  if (uncertainPost || (created.length === 0 && JSON.stringify(after) !== JSON.stringify(before))) {
    throw new Error('CLEANUP UNCERTAIN: POST may have changed the isolated database without a trustworthy response ID. Stop the suite; compare /api/categories with the pre-test snapshot and inspect the isolated SQLite database manually. Do not delete rows by name or reset the original database.');
  }
  expect(after, 'Cleanup should restore the pre-test category snapshot').toEqual(before);
}

for (const id of ['C-TC-005', 'C-TC-015', 'C-TC-014']) {
  test(`${id} - category persists with exact name`, async ({ page }) => {
    await login(page);
    const before = await snapshot(page);
    // HW02 C-TC-014 calls for the exact special-character example; cleanup uses ID, not uniqueness.
    const name = id === 'C-TC-014' ? data[id].namePrefix! : `${data[id].namePrefix} ${randomUUID()}`;
    let created: number[] = [];
    let postSent = false;
    let responseReceived = false;
    page.on('request', request => { if (request.method() === 'POST' && request.url() === api) postSent = true; });
    try {
      await page.getByPlaceholder('Tên danh mục mới').fill(name);
      const post = page.waitForResponse(r => r.url() === api && r.request().method() === 'POST');
      await page.getByRole('button', { name: 'Thêm mới' }).click();
      const response = await post;
      responseReceived = true;
      created = await createdId(response, before);
      const createdRow = page.getByRole('row').filter({ has: page.getByRole('cell', { name: `#${created[0]}`, exact: true }) });
      await expect(createdRow.getByRole('cell', { name, exact: true })).toBeVisible();
      await expect.poll(async () => (await snapshot(page)).length).toBe(before.length + 1);
      const after = await snapshot(page);
      expect(after.filter(item => item.name === name && created.includes(item.id))).toHaveLength(1);
      for (const old of before) expect(after).toContainEqual(old);
      await page.reload();
      await page.getByText('Danh mục', { exact: true }).click();
      const reloadedRow = page.getByRole('row').filter({ has: page.getByRole('cell', { name: `#${created[0]}`, exact: true }) });
      await expect(reloadedRow.getByRole('cell', { name, exact: true })).toBeVisible();
    } finally {
      // Delete only the new ID returned by this test's POST, never by name.
      await assertSafeCleanup(page, before, created, postSent && !responseReceived);
    }
  });
}

test('C-TC-009 - empty category is rejected in the page', async ({ page }) => {
  await login(page);
  const before = await snapshot(page);
  let postSent = false;
  let created: number[] = [];
  let responseReceived = false;
  page.on('request', request => { if (request.method() === 'POST' && request.url() === api) postSent = true; });
  page.on('dialog', dialog => dialog.dismiss());
  try {
    await page.getByPlaceholder('Tên danh mục mới').fill(data['C-TC-009'].name!);
    const response = page.waitForResponse(r => r.request().method() === 'POST' && r.url() === api, { timeout: 1500 }).catch(() => null);
    await page.getByRole('button', { name: 'Thêm mới' }).click();
    const observed = await response; // bounded observation: correct validation sends no POST.
    responseReceived = !!observed;
    created = await createdId(observed, before);
    const after = await snapshot(page);
    console.log(JSON.stringify({ case: 'C-TC-009', postSent, backendStatus: observed?.status() ?? null, beforeCount: before.length, afterCount: after.length, newIds: created }));
    expect.soft(postSent, 'HW02 C-TC-009: empty name must not be submitted').toBe(false);
    expect.soft(after, 'FR-14: persisted category list must remain unchanged').toEqual(before);
    // The SUT exposes no semantic error region in the inspected DOM. Restrict candidates
    // to form-local, explicitly error/alert-marked elements, not arbitrary form text.
    const error = page.locator('form [role="alert"], form [aria-live="polite"], form [aria-live="assertive"], form [data-error], form .error, form .text-red-600').filter({ hasText: /\S/ }).first();
    await expect.soft(error, 'FR-22: a nonempty semantic error region must be visible; no exact message is specified').toBeVisible({ timeout: 3000 });
    if (await error.isVisible()) expect.soft(await error.evaluate(el => !!(el.compareDocumentPosition(el.closest('form')!.querySelector('button')!) & Node.DOCUMENT_POSITION_FOLLOWING)), 'FR-22: error must precede submit').toBe(true);
    // Re-render from server and wait for each returned ID before testing the old list.
    // This separates completed network persistence from React's eventual rendering.
    await page.reload();
    await page.getByText('Danh mục', { exact: true }).click();
    for (const item of after) await expect(page.getByRole('cell', { name: `#${item.id}`, exact: true })).toBeVisible();
    const renderedIds = await page.locator('tbody tr td:first-child').allTextContents();
    expect.soft(renderedIds, 'FR-14: rendered category IDs must remain unchanged').toEqual(before.map(item => `#${item.id}`));
  } finally {
    await assertSafeCleanup(page, before, created, postSent && !responseReceived);
  }
});

test('C-TC-001 - category listing matches current fixture', async ({ page }) => {
  await login(page);
  const fixture = await snapshot(page);
  expect(fixture.length, 'Case requires a non-empty category fixture').toBeGreaterThan(0);
  for (const item of fixture) {
    const row = page.getByRole('row').filter({ has: page.getByRole('cell', { name: `#${item.id}`, exact: true }) });
    await expect(row).toHaveCount(1);
    await expect(row.getByRole('cell', { name: item.name ?? '', exact: true })).toBeVisible();
  }
  await expect(page.locator('tbody tr')).toHaveCount(fixture.length);
});

test('C-TC-003 - category listing matches SQLite snapshot', async ({ page }) => {
  await login(page);
  const dbPath = process.env.HW04_ISOLATED_SQLITE;
  const allowed = [path.resolve('..', 'hw04-local-runtime', 'eshop-sut', 'backend', 'database.sqlite'), path.resolve('..', 'hw04-local-runtime', 'fr14-close', 'eshop-sut', 'backend', 'database.sqlite')];
  if (!dbPath || !allowed.some(p => path.resolve(dbPath).toLowerCase() === p.toLowerCase() && realpathSync(dbPath).toLowerCase() === p.toLowerCase()))
    throw new Error('HW04_ISOLATED_SQLITE must identify the known isolated runtime database.');
  const { DatabaseSync } = await import('node:sqlite');
  const db = new DatabaseSync(dbPath, { readOnly: true });
  let fixture: Category[];
  try { fixture = db.prepare('SELECT id, name FROM categories ORDER BY id').all() as Category[]; }
  finally { db.close(); }
  for (const item of fixture) {
    const row = page.getByRole('row').filter({ has: page.getByRole('cell', { name: `#${item.id}`, exact: true }) });
    await expect(row).toHaveCount(1);
    await expect(row.getByRole('cell', { name: item.name ?? '', exact: true })).toBeVisible();
  }
  await expect(page.locator('tbody tr')).toHaveCount(fixture.length);
});

test('C-TC-044 - category page has a descriptive h1', async ({ page }) => {
  await login(page);
  await expect(page.locator('h1')).toHaveCount(1);
  await expect(page.locator('h1')).toHaveText(new RegExp(data['C-TC-044'].headingPattern!, 'i'));
});

for (const id of ['C-TC-004', 'C-TC-016']) {
  test(`${id} - category markup remains inert text`, async ({ page }) => {
    await login(page);
    const before = await snapshot(page);
    const name = `${data[id].payload} ${randomUUID()}`;
    let created: number[] = [];
    let uncertainPost = false;
    try {
      if (id === 'C-TC-004') {
        const token = await page.evaluate(() => localStorage.getItem('adminToken'));
        if (!token) throw new Error('Missing isolated admin token for fixture setup');
        uncertainPost = true;
        const result = await page.request.post(api, { headers: { Authorization: `Bearer ${token}` }, data: { name } });
        if (!result.ok()) throw new Error('Markup fixture creation failed');
        const body = await result.json() as { id?: unknown };
        if (!Number.isInteger(body.id) || before.some(x => x.id === body.id)) throw new Error('Unsafe fixture ID');
        created = [body.id as number];
        uncertainPost = false;
      } else {
        await page.getByPlaceholder('Tên danh mục mới').fill(name);
        const post = page.waitForResponse(r => r.url() === api && r.request().method() === 'POST');
        uncertainPost = true;
        await page.getByRole('button', { name: 'Thêm mới' }).click();
        const response = await post;
        created = await createdId(response, before);
        uncertainPost = false;
        expect(created).toHaveLength(1);
      }
      await page.reload();
      await page.getByText('Danh mục', { exact: true }).click();
      const row = page.getByRole('row').filter({ has: page.getByRole('cell', { name: `#${created[0]}`, exact: true }) });
      await expect(row.getByRole('cell', { name, exact: true })).toBeVisible();
      await expect(row.locator('img')).toHaveCount(0);
      expect(await page.evaluate(() => Reflect.get(window, '__hw04MarkupExecuted'))).toBeUndefined();
      const after = await snapshot(page);
      expect(after).toHaveLength(before.length + 1);
      for (const old of before) expect(after).toContainEqual(old);
      expect(after.filter(x => x.id === created[0] && x.name === name)).toHaveLength(1);
    } finally {
      await assertSafeCleanup(page, before, created, uncertainPost);
    }
  });
}

test('C-TC-041 - ordinary user cannot enter admin UI', async ({ page }) => {
  if (process.env.HW04_ISOLATED_RUNTIME !== 'yes' || !process.env.HW04_USER_EMAIL || !process.env.HW04_USER_PASSWORD)
    throw new Error('Isolated ordinary-user credentials required');
  await page.goto('http://127.0.0.1:5174/');
  await page.getByPlaceholder('Email').waitFor();
  await page.getByPlaceholder('Password').waitFor();
  await page.evaluate(({ email, password }) => {
    for (const [placeholder, value] of [['Email', email], ['Password', password]]) {
      const input = document.querySelector(`input[placeholder="${placeholder}"]`) as HTMLInputElement | null;
      if (!input) throw new Error('Login input not found');
      Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!.call(input, value);
      input.dispatchEvent(new Event('input', { bubbles: true }));
    }
  }, { email: process.env.HW04_USER_EMAIL, password: process.env.HW04_USER_PASSWORD });
  page.on('dialog', dialog => dialog.dismiss());
  const loginResponse = page.waitForResponse(r => r.url() === 'http://localhost:3000/api/login' && r.request().method() === 'POST');
  await page.locator('form').getByRole('button').click();
  await loginResponse;
  await page.waitForLoadState('networkidle');
  await expect(page.getByRole('heading', { name: 'Admin Login' })).toBeVisible();
  expect(await page.getByText('Danh mục', { exact: true }).isVisible()).toBe(data['C-TC-041'].expectedAdminVisible);
  expect(await page.evaluate(() => localStorage.getItem('adminToken'))).toBeNull();
});

test('C-TC-043 - required marker and inline error placement', async ({ page }) => {
  await login(page);
  const before = await snapshot(page);
  let sent = false, received = false;
  let created: number[] = [];
  page.on('request', r => { if (r.method() === 'POST' && r.url() === api) sent = true; });
  page.on('dialog', d => d.dismiss());
  try {
    const input = page.getByPlaceholder('Tên danh mục mới');
    const form = page.locator('form').filter({ has: input });
    const label = form.locator('label').filter({ hasText: data['C-TC-043'].requiredMarker! });
    await expect.soft(label, 'Required field needs a label and marker').toBeVisible({ timeout: 3000 });
    await input.fill(data['C-TC-043'].name!);
    const post = page.waitForResponse(r => r.url() === api && r.request().method() === 'POST', { timeout: 1500 }).catch(() => null);
    await form.getByRole('button', { name: 'Thêm mới' }).click();
    const response = await post;
    received = !!response;
    created = await createdId(response, before);
    const error = form.locator('[role="alert"], [aria-live="polite"], [aria-live="assertive"], [data-error], .error, .text-red-600').filter({ hasText: /\S/ }).first();
    await expect.soft(error, 'Inline validation feedback should be visible').toBeVisible({ timeout: 3000 });
    if (await error.isVisible()) expect.soft(await error.evaluate(el => !!(el.compareDocumentPosition(el.closest('form')!.querySelector('button')!) & Node.DOCUMENT_POSITION_FOLLOWING))).toBe(true);
  } finally { await assertSafeCleanup(page, before, created, sent && !received); }
});

test('C-TC-046 - positive and destructive actions use blue and red', async ({ page }) => {
  await login(page);
  expect(data['C-TC-046'].addColor).toBe('blue');
  expect(data['C-TC-046'].deleteColor).toBe('red');
  const color = async (selector: import('@playwright/test').Locator) => selector.evaluate(el => getComputedStyle(el).backgroundColor);
  const parse = (value: string) => value.match(/\d+/g)!.slice(0, 3).map(Number);
  const add = parse(await color(page.getByRole('button', { name: 'Thêm mới' })));
  const del = parse(await color(page.getByRole('button', { name: 'Xóa', exact: true }).first()));
  expect(add[2], 'Add button blue component').toBeGreaterThan(add[0]);
  expect(del[0], 'Delete button red component').toBeGreaterThan(del[2]);
});

test('C-TC-047 - keyboard tab order reaches category controls', async ({ page }) => {
  await login(page);
  expect(data['C-TC-047'].sequence).toBe('input-add-delete');
  const input = page.getByPlaceholder('Tên danh mục mới');
  const add = page.getByRole('button', { name: 'Thêm mới' });
  const deletes = page.getByRole('button', { name: 'Xóa', exact: true });
  await expect(deletes.first()).toBeVisible();
  await page.evaluate(() => (document.activeElement as HTMLElement | null)?.blur());
  await page.keyboard.press('Tab');
  await expect(input).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(add).toBeFocused();
  for (let i = 0; i < await deletes.count(); i++) {
    await page.keyboard.press('Tab');
    await expect(deletes.nth(i)).toBeFocused();
  }
});

test('C-HW04-001 - NEW HW04 - one-character category can be created in UI', async ({ page }) => {
  await login(page);
  const before = await snapshot(page);
  const name = data['C-HW04-001'].name!;
  let created: number[] = [], sent = false, received = false;
  page.on('request', r => { if (r.url() === api && r.method() === 'POST') sent = true; });
  try {
    await page.getByPlaceholder('Tên danh mục mới').fill(name);
    const post = page.waitForResponse(r => r.url() === api && r.request().method() === 'POST');
    await page.getByRole('button', { name: 'Thêm mới' }).click();
    const response = await post;
    received = true;
    created = await createdId(response, before);
    expect(created).toHaveLength(1);
    const row = page.getByRole('row').filter({ has: page.getByRole('cell', { name: `#${created[0]}`, exact: true }) });
    await expect(row.getByRole('cell', { name, exact: true })).toBeVisible();
    const after = await snapshot(page);
    expect(after).toHaveLength(before.length + 1);
    for (const item of before) expect(after).toContainEqual(item);
  } finally { await assertSafeCleanup(page, before, created, sent && !received); }
});

test('C-HW04-002 - NEW HW04 - deleting an unreferenced category affects only target', async ({ page }) => {
  await login(page);
  const before = await snapshot(page);
  const name = `${data['C-HW04-002'].namePrefix} ${randomUUID()}`;
  let created: number[] = [], uncertain = true;
  try {
    const token = await page.evaluate(() => localStorage.getItem('adminToken'));
    if (!token) throw new Error('Missing isolated admin token');
    const result = await page.request.post(api, { headers: { Authorization: `Bearer ${token}` }, data: { name } });
    if (!result.ok()) throw new Error('Fixture creation failed');
    const body = await result.json() as { id?: unknown };
    if (!Number.isInteger(body.id) || before.some(x => x.id === body.id)) throw new Error('Unsafe fixture ID');
    created = [body.id as number];
    uncertain = false;
    await page.reload();
    await page.getByText('Danh mục', { exact: true }).click();
    const row = page.getByRole('row').filter({ has: page.getByRole('cell', { name: `#${created[0]}`, exact: true }) });
    await expect(row.getByRole('cell', { name, exact: true })).toBeVisible();
    page.on('dialog', dialog => dialog.accept());
    const deletion = page.waitForResponse(r => r.url() === `${api}/${created[0]}` && r.request().method() === 'DELETE');
    await row.getByRole('button', { name: 'Xóa', exact: true }).click();
    await deletion;
    await expect(row).toHaveCount(0);
    await expect.poll(async () => await snapshot(page)).toEqual(before);
    created = [];
  } finally { await assertSafeCleanup(page, before, created, uncertain); }
});

test('C-HW04-003 - NEW HW04 - invalid session cannot retain category access', async ({ page }) => {
  if (process.env.HW04_ISOLATED_RUNTIME !== 'yes') throw new Error('Isolated runtime required');
  await page.addInitScript(() => {
    Reflect.set(window, '__hw04AdminMenuExposed', false);
    const check = () => {
      if ([...document.querySelectorAll('li')].some(el => el.textContent?.trim() === 'Danh mục' && el.getClientRects().length > 0 && getComputedStyle(el).visibility !== 'hidden'))
        Reflect.set(window, '__hw04AdminMenuExposed', true);
    };
    new MutationObserver(check).observe(document, { childList: true, subtree: true });
  });
  await page.goto('http://127.0.0.1:5174/');
  await page.evaluate(token => localStorage.setItem('adminToken', token), data['C-HW04-003'].invalidToken!);
  await page.reload();
  await expect(page.getByRole('heading', { name: 'Admin Login' })).toBeVisible();
  await expect(page.getByText('Danh mục', { exact: true })).toHaveCount(0);
  await expect.poll(async () => await page.evaluate(() => localStorage.getItem('adminToken'))).toBeNull();
  expect(await page.evaluate(() => Reflect.get(window, '__hw04AdminMenuExposed')), 'Invalid session must not expose the admin category menu during startup').toBe(false);
});
