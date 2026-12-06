// Exploratory runtime check on isolated test data; not a submission test.
const { chromium } = require('@playwright/test');
const { randomUUID } = require('node:crypto');
(async () => {
  if (process.env.HW04_ISOLATED_RUNTIME !== 'yes') throw new Error('Isolated runtime acknowledgement required');
  const browser = await chromium.launch();
  const page = await browser.newPage();
  const api = 'http://localhost:3000/api/categories';
  const name = 'HW04-duplicate-probe-' + randomUUID();
  try {
    await page.goto('http://127.0.0.1:5174/');
    await page.getByPlaceholder('Email').fill(process.env.HW04_ADMIN_EMAIL);
    await page.getByPlaceholder('Password').fill(process.env.HW04_ADMIN_PASSWORD);
    await page.locator('form button').click();
    await page.getByText('Danh mục', { exact: true }).click();
    await page.getByRole('heading', { name: 'Quản lý Danh mục' }).waitFor();
    let dialogs = [];
    page.on('dialog', async dialog => { dialogs.push(dialog.type()); await dialog.dismiss(); });
    for (let i = 0; i < 2; i++) {
      await page.getByPlaceholder('Tên danh mục mới').fill(name);
      const response = page.waitForResponse(r => r.url() === api && r.request().method() === 'POST');
      await page.getByRole('button', { name: 'Thêm mới' }).click();
      await response;
      await page.getByRole('row').filter({ has: page.getByRole('cell', { name, exact: true }) }).nth(i).waitFor();
    }
    const duplicateRows = await page.getByRole('row').filter({ has: page.getByRole('cell', { name, exact: true }) }).count();
    const row = page.getByRole('row').filter({ has: page.getByRole('cell', { name, exact: true }) }).first();
    const deleted = page.waitForResponse(r => r.url().startsWith(api + '/') && r.request().method() === 'DELETE', { timeout: 3000 }).catch(() => null);
    await row.getByRole('button', { name: 'Xóa', exact: true }).click();
    const response = await deleted;
    console.log(JSON.stringify({ duplicateRows, deleteRequest: !!response, deleteStatus: response?.status(), dialogs }));
  } finally {
    const token = await page.evaluate(() => localStorage.getItem('adminToken'));
    const all = await (await page.request.get(api)).json();
    for (const row of all.filter(row => row.name === name)) {
      const response = await page.request.delete(`${api}/${row.id}`, { headers: { Authorization: `Bearer ${token}` } });
      if (!response.ok()) throw new Error(`Cleanup failed: ${row.id}`);
    }
    await browser.close();
  }
})().catch(error => { console.error(error.message); process.exitCode = 1; });
