// Local exploratory probe, not an HW04 test case; credentials come from env.
const { chromium } = require('@playwright/test');

(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  try {
    await page.goto('http://127.0.0.1:5173/forgot-password');
    await page.locator('form input').first().fill(process.env.HW04_TEST_EMAIL);
    await page.getByRole('button', { name: 'Lấy mã OTP' }).click();
    await page.getByRole('button', { name: 'Đặt lại mật khẩu' }).waitFor();
    const otpText = await page.locator('form').innerText();
    console.log(JSON.stringify({ feature: 'FR03', otpDisplayDigits: (otpText.match(/Mã OTP của bạn là:\s*(\d+)/) || [])[1]?.length, resetInputs: await page.locator('form input').count(), confirmationFields: await page.getByLabel(/xác nhận/i).count(), resetButton: await page.getByRole('button', { name: 'Đặt lại mật khẩu' }).count() }));
    await page.goto('http://127.0.0.1:5174/');
    await page.getByPlaceholder('Email').fill(process.env.HW04_ADMIN_EMAIL);
    await page.getByPlaceholder('Password').fill(process.env.HW04_ADMIN_PASSWORD);
    await page.locator('form button').click();
    await page.getByText('Danh mục', { exact: true }).click();
    await page.getByRole('heading', { name: 'Quản lý Danh mục' }).waitFor();
    console.log(JSON.stringify({ feature: 'FR14', adminCategoryHeading: await page.getByRole('heading', { name: 'Quản lý Danh mục' }).count(), categoryInput: await page.getByPlaceholder('Tên danh mục mới').count(), addButton: await page.getByRole('button', { name: 'Thêm mới' }).count(), deleteButtons: await page.getByRole('button', { name: 'Xóa', exact: true }).count() }));
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error.message); process.exitCode = 1; });
