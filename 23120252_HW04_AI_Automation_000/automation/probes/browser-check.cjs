// Exploratory probe only; it is not an HW04 test case or execution report.
const { chromium, firefox, webkit } = require('@playwright/test');

(async () => {
  for (const [name, engine] of Object.entries({ chromium, firefox, webkit })) {
    let browser;
    try {
      browser = await engine.launch({ headless: true });
      const page = await browser.newPage();
      await page.goto('http://127.0.0.1:5173/forgot-password');
      await page.getByRole('button', { name: 'Lấy mã OTP' }).waitFor();
      console.log(JSON.stringify({ browser: name, version: browser.version(), forgotHeading: await page.getByRole('heading', { name: 'Quên Mật Khẩu' }).count(), otpButton: await page.getByRole('button', { name: 'Lấy mã OTP' }).count(), emailInputsByLabel: await page.getByLabel('Nhập Email của bạn').count() }));
      await page.goto('http://127.0.0.1:5173/checkout');
      await page.getByPlaceholder('Nhập mã giảm giá...').waitFor();
      console.log(JSON.stringify({ browser: name, checkoutHeading: await page.getByRole('heading', { name: 'Xác Nhận Đơn Hàng' }).count(), couponInput: await page.getByPlaceholder('Nhập mã giảm giá...').count(), applyButton: await page.getByRole('button', { name: 'Áp dụng' }).count() }));
      await page.goto('http://127.0.0.1:5174/');
      await page.getByPlaceholder('Email').waitFor();
      console.log(JSON.stringify({ browser: name, adminLogin: await page.getByRole('heading', { name: 'Admin Login' }).count(), adminEmail: await page.getByPlaceholder('Email').count(), adminPassword: await page.getByPlaceholder('Password').count() }));
    } catch (error) {
      console.error(`${name}: ${error.message}`);
      process.exitCode = 1;
    } finally {
      if (browser) await browser.close();
    }
  }
})();
