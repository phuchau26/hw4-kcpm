import { test, expect, type Page } from '@playwright/test';
import { randomUUID } from 'node:crypto';
import { readFileSync } from 'node:fs';
import path from 'node:path';

type Category = { id: number; name: string | null };
const data = JSON.parse(readFileSync(path.resolve('test-data/C-FR14_pilot.json'), 'utf8')) as Record<string, { namePrefix?: string; name?: string; headingPattern?: string; fixture?: string }>;
const api = 'http://localhost:3000/api/categories';

async function login(page: Page) {
  if (process.env.HW04_ISOLATED_RUNTIME !== 'yes' || !process.env.HW04_ADMIN_EMAIL || !process.env.HW04_ADMIN_PASSWORD)
    throw new Error('Set HW04_ISOLATED_RUNTIME=yes and isolated admin credentials before running.');
  await page.goto('http://127.0.0.1:5174/');
  await page.getByPlaceholder('Email').fill(process.env.HW04_ADMIN_EMAIL);
  await page.getByPlaceholder('Password').fill(process.env.HW04_ADMIN_PASSWORD);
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
    const name = `${data[id].namePrefix} ${randomUUID()}`;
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
      await expect(page.getByRole('row').filter({ has: page.getByRole('cell', { name, exact: true }) })).toHaveCount(1);
      await expect.poll(async () => (await snapshot(page)).length).toBe(before.length + 1);
      const after = await snapshot(page);
      expect(after.filter(item => item.name === name && created.includes(item.id))).toHaveLength(1);
      for (const old of before) expect(after).toContainEqual(old);
      await page.reload();
      await page.getByText('Danh mục', { exact: true }).click();
      await expect(page.getByRole('cell', { name, exact: true })).toBeVisible();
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
  const allowedPath = path.resolve('..', 'hw04-local-runtime', 'eshop-sut', 'backend', 'database.sqlite');
  if (!dbPath || path.resolve(dbPath).toLowerCase() !== allowedPath.toLowerCase())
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
