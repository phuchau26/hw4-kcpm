# Phase 2 SUT exploration — PENDING HUMAN REVIEW

Status: PARTIAL. Observations below are local API checks, not UI test results. The 127-case analysis and DOM exploration remain incomplete.

## Baseline and environment

- Original: `[REDACTED_WORKSPACE_PATH]/HW4/eshop-sut`, origin `https://github.com/ttbhanh/eshop-sut.git`, branch `main`, commit `85af3ba875c88283615e22cb108f13e2fccaf0e9`; tracked working tree clean at inspection.
- Node v24.11.0, npm 11.8.0; Express/SQLite backend, React/Vite user and admin UIs. The official `setup_guide.md` gives setup instructions; `README.md` is the SRS.
- `backend/database.js` resolves `database.sqlite` relative to itself and unconditionally calls `initDatabase()` on import; that function drops and reseeds tables. `server.js` imports it. No configuration for the database path was identified in that file.
- Original SQLite online backup: `[REDACTED_WORKSPACE_PATH]/HW4/hw04-local-runtime/original-backup.sqlite`. Both original and backup returned `ok` from `PRAGMA integrity_check`; backup contains 2 users, 5 products, 3 categories, 3 orders, 4 coupons and 0 coupon usage rows. Integrity check does not establish that the data is disposable. Backup can contain sensitive data and must stay local, outside submission/Git.
- Runtime copy: `[REDACTED_WORKSPACE_PATH]/HW4/hw04-local-runtime/eshop-sut`, copied excluding `.git`, `node_modules` and original SQLite database. Its independently seeded database may be reset whenever backend starts. Do not start the original backend against the original database.
- `npm ci --no-audit --no-fund` succeeded in each of `backend`, `frontend-web`, `frontend-admin` within the runtime copy. Backend emitted a deprecated `prebuild-install` warning. No manifests intentionally edited.
- Runtime HTTP checks: backend `http://localhost:3000/api/categories` 200; user `http://127.0.0.1:5173/` 200; admin `http://127.0.0.1:5174/` 200. Both seed user and admin login API returned tokens; values and credentials omitted. Database initialization and seed confirmed by backend startup and successful API calls. Browser host was unavailable; HTTP 200 is not evidence of rendered UI.
- Restart from the runtime-copy directories: `node server.js` in `backend`, then `npm run dev -- --host 127.0.0.1 --strictPort` in each frontend directory. Every backend restart resets the isolated SQLite data. Ensure ports 3000, 5173 and 5174 are free and the original DB is never targeted.

## FR03

SRS `README.md` FR-03 requires six-digit OTP, confirmation field and strong password. `backend/server.js` `/api/forgot-password` generates four digits, stores reset_token and returns it in response; `/api/reset-password` matches email/token and clears token. `frontend-web/src/pages/ForgotPassword.jsx` displays the OTP, has no confirmation field and applies a regex requiring whitespace. API runtime: requesting an OTP for the seeded test user produced length 4. No OTP value was recorded. Expiry, reuse, password and full UI navigation remain unverified at runtime. SRS has no exact expiry duration oracle. This is demo-display OTP, with no mail service in the inspected flow; UI automation would need isolated accounts and token-state cleanup.

## FR09

SRS FR-09 requires `total >= min_order_amount` and percent discount `total * discount_value / 100`. `backend/server.js` `/api/apply-coupon` uses `>` and `Math.floor(total_amount * (1 - coupon.discount_value))`. Runtime API with seeded SAVE10 and the test user: total 300000 returned 400; total 300001 returned discount -2700009 and final 3000010. These demonstrate API discrepancies, not a UI run. Independent expected values follow SRS, not response values. Cart/order and usage setup and cleanup require isolation. `frontend-web/src/pages/Checkout.jsx` contains the coupon UI; browser locator verification remains outstanding.

## FR14

SRS FR-12 requires admin authorization for category mutation. `backend/server.js` category POST/PUT/DELETE handlers use `authenticateToken` without a role check. Runtime API using the seed ordinary-user token created a uniquely named test category; it was deleted using the admin token. This confirms the API authorization discrepancy, not the UI behavior. `frontend-admin/src/App.jsx` implements category listing, creation and deletion; source shows placeholder `Tên danh mục mới`, button `Thêm mới`, and row button `Xóa`. These are locator candidates from source, not runtime-validated. Validation, duplicate handling and product-dependent deletion remain to be explored.

## Remaining work

Browser/DOM availability; full FR03/FR09/FR14 exploratory scenarios; all 127 case-level feasibility decisions and original oracles; assertion/setup/cleanup mapping; comparison with Phase 1; 12-per-feature readiness; isolation and parallelism review. Do not treat HTTP or API observations as browser executions.

## Additional browser exploration — 2026-12-04

Chrome and Edge executables are installed. The integrated browser host still reports unavailable, but the existing local Chrome window was accessible via Windows UI automation. On `http://127.0.0.1:5173/forgot-password`, the accessibility tree displayed heading `Quên Mật Khẩu`, an unnamed text field following `Nhập Email của bạn`, and button `Lấy mã OTP`. JSX has unassociated labels, so `getByLabel` is not established; button role/name is a runtime-observed candidate, while a stable email input locator remains to be validated. No OTP was requested in this session.

At `/checkout`, Chrome displayed `Xác Nhận Đơn Hàng`, an editable numeric control, coupon field with accessible name `Nhập mã giảm giá...`, disabled `Áp dụng` button with empty input, and `Xác Nhận Thanh Toán`, while navigation showed `Đăng nhập`. This confirms the page renders without an evident logged-in UI session, not that checkout or coupon submission succeeds. Candidate locators are placeholder `Nhập mã giảm giá...` and role/button `Áp dụng`; runtime observation applies only to this initial state.

At `http://127.0.0.1:5174/`, an existing Chrome profile displayed an admin dashboard and `Danh mục` list item; prior session state was not inspected, so authentication cannot be inferred. Attempted interaction did not navigate to the category panel. Category JSX candidates `Tên danh mục mới`, `Thêm mới`, and `Xóa` remain SOURCE-VERIFIED, RUNTIME-UNVERIFIED. No full DOM, role/name associations, cross-browser checks or end-to-end flow were verified. Installing Playwright later could provide DOM inspection and repeatable browser interactions, but does not itself resolve the integrated-host failure or missing SUT controls; no framework was installed.

The remaining-work paragraph above records the state before this follow-up. The case matrix and remaining limits are in `automation_feasibility.md` and `.csv`.
