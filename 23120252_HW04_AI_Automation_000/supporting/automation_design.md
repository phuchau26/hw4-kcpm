# Phase 3 design — PENDING HUMAN REVIEW

## Status and implementation boundary

Provisional design, not 36 implemented tests. `playwright.config.ts` contains Chromium, Firefox and WebKit projects, one worker, and failure screenshot/video/trace settings. It currently uses the list reporter, not the required nine independent HTML reports. The files under `automation/probes/` are exploratory probes, not submission test cases or browser-run evidence. No Page Object implementation or official suite exists yet.

Local versions observed: Node 24.11.0, npm 11.8.0, Playwright 1.65.2, Chromium 159.0.8154.6, Firefox 159.0 and WebKit 27.2. `npx tsc --noEmit` passed. `node automation/probes/browser-check.cjs` opened the three engines, after waiting for app rendering, and found each forgot heading/button, checkout heading/coupon field/apply button, and admin login heading/fields. `getByLabel('Nhập Email của bạn')` matched zero in all three. Chromium `flows.cjs` requested a demo OTP and saw four digits, two reset-form inputs and zero confirmation fields; it then logged in to admin and saw category heading, add input/button and three delete buttons. Only these specific observations are verified. No OTP or credentials are stored in logs or data files. The probe modified the isolated user's reset-token state; cleanup/reset strategy must account for this.

## Provisional case matrix and data

The JSON files `test-data/A-FR03_design.json`, `B-FR09_design.json`, and `C-FR14_design.json` contain 12 proposed original IDs each, source input shorthand, prerequisites and unaltered HW02 expectations. They are design references, not ready-to-run datasets: fixture aliases still need expansion, concrete expected messages only where specified, and schema review. Detailed original actions and rules remain at the linked basis line and surrounding procedure; do not infer missing steps or a business oracle from SUT output.

| Feature | Proposed original IDs | Qualification |
|---|---|---|
| A-FR03 | A-TC-001–004, 006–009, 034–037 | 12 proposed; 006–009 need reset step and original confirmation-related procedure, while SUT lacks confirmation. The full original cases are not yet established as automatable. |
| B-FR09 | B-TC-001–004, 009, 013–015, 022–024, 030 | 12 proposed, conditional on product/cart/coupon/usage fixtures and real browser flows; B-015 has only a partial rounding oracle. |
| C-FR14 | C-TC-001–005, 009, 014–016, 041, 043–044 | 12 proposed, conditional on independent fixtures, authentication and confirmation that the original primary operation is UI; C-014–016 procedure needs close review. |

These are candidate selections only; do not claim 12 feasible original cases per feature yet. For FR03, use original UI structural/step-one cases and, if needed, propose new SRS-derived IDs only after review; do not recast the absence of a confirmation control as full execution of a mismatch case. C-TC-038 is an API-only original and is excluded from UI counts.

## Locator and assertions

- FR03: verified heading `Quên Mật Khẩu` and button `Lấy mã OTP` in all browsers. Chromium found `Đặt lại mật khẩu` and two inputs after OTP request. `getByLabel` for email matched zero; scoped `form input` was used in the probe, and a stable accessible locator is still needed. Avoid storing displayed OTP in logs.
- FR09: all three engines found checkout heading, placeholder `Nhập mã giảm giá...` and button `Áp dụng` on an empty initial checkout. Login, cart, application and price-result locators have not yet been verified end-to-end.
- FR14: Chromium found heading `Quản lý Danh mục`, placeholder `Tên danh mục mới`, button `Thêm mới`, and three `Xóa` buttons. Scope deletion by unique row; create/delete behavior, dialog and cross-browser behavior are not yet verified.
- Assertion patterns: (1) role/element visibility or absence, including missing confirmation; (2) exact normalized message/text and independent coupon calculations from SRS; (3) value/count and post-action state, including unique category row and persisted state; (4) URL/navigation only when HW02 requires it. Each case must map its full expected result, not merely a click, and inaccessible controls may block the original scenario rather than make it pass.

## Fixture and isolation proposal

Use a new browser context per test, one worker and no concurrent mutation against shared SQLite/in-memory carts. Require explicit local runtime endpoints and accounts via environment variables, never commit credentials or storage states. Unique category names, isolated test users and coupons, known product/cart amounts, account-password restoration, cleanup in `finally`, and database snapshots for state verification require design and rehearsal. Do not restart backend during test runs: its initialization drops tables even in the runtime copy. Reset only the isolated environment after confirming no needed evidence/state is lost. Original repository and its database are out of scope.

Percent discount expected = original SRS total × percentage / 100; fixed discount = configured value. Specify separate known exact cases and do not assume rounding where HW02 says it is undefined. Probe output and existing server calculations are not expected values. Data JSON entries are placeholders for fixture references, not asserted runtime data.

## Reporting and roadmap

Reporting is not yet configured or verified. Proposed implementation: run each feature/project pair with a unique output directory containing feature/browser and real run timestamp; generate an HTML report for each and include `Run by: 23120252`, feature, browser and real ISO timestamp in visible report content. Verify actual report contents and non-overwrite behavior with a separate smoke execution before adopting this design. Never count probe output as one of the nine required runs.

Implement in reviewable batches: FR14 UI access/list, FR14 create/validation, FR14 state/security UI; FR09 navigation/fixture, FR09 positive/negative, FR09 boundary/usage; FR03 request/UI, FR03 reset/validation. These are eight prospective script-changing checkpoints, not actual commits; each must contain meaningful work and student approval before a commit. Reassess FR03 feasibility, fixture safety and per-case assertion mappings before implementation. Browser binaries reside outside the project; `node_modules/`, generated reports, traces, videos and credentials are ignored.
