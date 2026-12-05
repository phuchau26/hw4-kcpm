# FR09 Batch 1 — AI self-review, PENDING HUMAN REVIEW

## Final batch extension — AI self-review

Checkpoint 3 `59951c7` contains the FR14 script, JSON, Playwright configuration and defect drafts. Checkpoint 4 `4d4f3ea` contains the FR09 Batch 1 script, dataset, drafts and the shared runner (including earlier FR14 reporting infrastructure). No logs or raw reports were included. This is a chronological update; the checkpoint section below describes the earlier state at I019.

The twelve cases below use the external JSON dataset; their main action and assertions operate through the web UI. ELIGIBLE is an AI technical assessment, not a passing result or student approval. Each is **PENDING HUMAN REVIEW**. For cases needing custom coupons, the test first creates an identified temporary product via API and verifies that exact ID and marker in the designated isolated SQLite DB before writing any coupon fixtures. It inserts unique coupons and, for 024 only, an identified usage row; it deletes only its own usage/coupon IDs and checks snapshots. No order or payment is made. Data is isolated to the authenticated test user; the new coupon itself is separate from seeds.

| ID / source | Requirement and objective | External data / assertion | Fixture / eligibility |
|---|---|---|---|
| B-TC-001 / HW02 | B-R11/12/14 percent nominal | 400000 SAVE10; discount 40000, final 360000 | seed coupon, temporary product; ELIGIBLE |
| B-TC-002 / HW02 | B-R11/13/14 fixed nominal | 600000 BIGBUY; discount 50000, final 550000 | seed coupon, temporary product; ELIGIBLE |
| B-TC-003 / HW02 | B-R02 missing code | NOTEXIST; error, no discount, total unchanged | temporary product; ELIGIBLE |
| B-TC-004 / HW02 | B-R02 inactive | inactive unique coupon; error, no discount | isolated coupon and product; ELIGIBLE |
| B-TC-009 / HW02 | B-R04 expired | EXPIRED; semantic expiry error, no discount | seed coupon, product; ELIGIBLE |
| B-TC-013 / HW02 | B-R06 below minimum | 299999 SAVE10; minimum-related error and unchanged total | seed coupon, product; ELIGIBLE |
| B-TC-014 / HW02 | B-R05/12/14 on minimum | 300000 SAVE10; 30000 discount, 270000 final | seed coupon, product; ELIGIBLE |
| B-TC-015 / HW02 | B-R05 above minimum | 300001 SAVE10; accepted only, rounding not asserted | seed coupon, product; ELIGIBLE for partial oracle |
| B-TC-023 / HW02 | B-R09 remaining use | distinct CP10-equivalent coupon, 0/1 usage; accepted | isolated coupon, product; ELIGIBLE |
| B-TC-024 / HW02 | B-R10 usage at limit | CP10-equivalent coupon, 1/1 usage; usage-related error | isolated coupon, usage row, product; ELIGIBLE |
| B-TC-030 / HW02 | B-R12/14 1% | 400000, temporary 1% coupon; 4000 discount, 396000 final | isolated coupon, product; ELIGIBLE |
| B-TC-031 / HW02 | B-R13/14 fixed 1 | 600000, temporary 1 VND coupon; 1 discount, 599999 final | isolated coupon, product; ELIGIBLE |

All cases verify the loaded unique product identity through its detail URL and heading, cart row, quantity and actual checkout subtotal before coupon action. The cart DOM does not expose product ID directly; unique name and the opened detail ID provide the link. Add-to-cart now retries a second click only if the UI did not acknowledge the first; the SUT source ignores the first click. The final cart row and quantity must still match. Negative cases confirm no displayed discount or final coupon state; 009/013/024 additionally check semantic cause rather than exact sentence. Numeric text, visibility, value, row count and state assertions are used. The test detects backend/SQLite identity through a temporary product marker, but an operator must still ensure the backend is the intended isolated server before initiating any write.

AI correction: the initial implementation used two unconditional add clicks and only generic error visibility. The revised implementation checks observed add acknowledgement and validates reason semantics for cases whose original objective names expiry, minimum, or usage. It does not impose a fixed error sentence. The initial exploratory Chromium run of the six new cases produced 5 PASS and B-TC-030 FAIL (discount 0, final 400000 vs 4000/396000), consistent with the existing percent defect. The 015 and 023 assertions intentionally verify acceptance and not the unrelated percentage arithmetic.

### Full-suite execution and evidence

Chromium, Firefox and WebKit each executed 12 tests sequentially: 9 PASS, 3 FAIL, 0 SKIP. B-TC-001 and B-TC-030 fail on percent discount and final total; B-TC-014 fails at the minimum boundary. All other IDs in the matrix pass. Across browsers: 36 executions, 27 PASS, 9 FAIL, 0 SKIP. The 12 are technically eligible candidates including the explicitly partial oracle of 015; student approval is pending.

Actual full-run report copies, retaining the raw reports next to them:

- `reports/html/public/full/B-FR09/chromium/2026-12-05T05-28-22-875Z-LOYUZz-redacted/index.html`
- `reports/html/public/full/B-FR09/firefox/2026-12-05T05-29-05-246Z-TG6m0a-redacted/index.html`
- `reports/html/public/full/B-FR09/webkit/2026-12-05T05-29-53-007Z-tJ4KED-redacted/index.html`

`automation/redact-report.py` copies the raw report and replaces the project-root prefix only in strings in the embedded JSON archive; it does not alter raw evidence. The path occurred in failure stack messages. A structural comparison verified the decoded report data differs only by those substitutions and all external attachments are byte-identical. Each copy opened in Chromium, rendered twelve case rows, and displayed 23120252, ISO UTC timestamp, feature and corresponding browser with no observed page errors. Each has three failure screenshots and three Markdown error contexts; all nine screenshots were visually inspected as a contact sheet. Limited scanning of HTML, embedded ZIP text and Markdown found no checked seed credentials, JWT-shaped strings or tested local path patterns. This is not proof that every possible secret or cookie is absent; public release remains a student-reviewed candidate.

SQLite snapshots of product, coupon, usage and order rows and integrity were captured around browser runs; per-case tests also compare product and coupon/usage/order snapshots after cleanup. Initial/final counts 5/4/0/0, no FR09 fixtures; integrity `ok`. Snapshots do not establish a full-database comparison. Browser contexts dispose of in-memory carts; no checkout order was submitted. Node's built-in SQLite module is experimental in the installed Node version. Existing logging and reports remain local and were not committed.

### Checkpoint 5 preparation

Proposed message `test(fr09): complete coupon automation and cross-browser coverage`. Candidate tracked changes: `automation/tests/B-FR09.spec.ts`, `test-data/B-FR09_batch1.json`, `supporting/FR09_automation_review.md`, both `bugs/FR09-*-draft.md`; untracked `automation/redact-report.py`. AI audit/log and report copies require separate privacy review; intermediate pilot reports are not final evidence. Review the staged diff only after student confirmation; no fifth commit or push in this session. FR03 has not been implemented; technically ready to begin after review of the FR09 eligibility matrix, fixture safety and report candidates.

## Basis and oracles

SUT README FR-09 C1–C5 requires an active, unexpired coupon, cart total >= minimum, authenticated user and unused allowance. Its formula is percent = total × value / 100, fixed = value and final = total − discount. HW02 `HW02_B_test_basis.md` supplies original IDs and expectations. Rounding and a maximum discount are not specified, so these six fixtures use integral amounts and do not invent a cap. The HW02 aliases CP10/CF50/CEXP are instantiated with seeded SAVE10/BIGBUY/EXPIRED after checking their actual configurations. All are technically eligible candidates, subject to the limitations below and student review; PASS is not eligibility.

| ID | Rule / objective | Fixture: subtotal, coupon | Assertion of expected UI behavior |
|---|---|---|---|
| B-TC-001 | FR-09; B-R11/12/14, percent | 400000, SAVE10 | accepted; discount 40000 and final 360000 |
| B-TC-002 | FR-09; B-R11/13/14, fixed | 600000, BIGBUY | accepted; discount 50000 and final 550000 |
| B-TC-003 | FR-09 C1; B-R02, missing | 400000, NOTEXIST | error, no discount, total 400000 |
| B-TC-009 | FR-09 C2; B-R04, expired | 400000, EXPIRED | error, no discount, total 400000 |
| B-TC-013 | FR-09 C3; B-R06, below | 299999, SAVE10 | error, no discount, total 299999 |
| B-TC-014 | FR-09 C3/formula; B-R05/12/14, on | 300000, SAVE10 | accepted; discount 30000, final 270000 |

Quantity one in all cases; each starts in a fresh browser context with the seeded test user and a unique temporary product created via the isolated setup API. Precondition: no coupon usage for this user/coupon, coupon configuration as above, isolated runtime only, one worker and no concurrent writers. API setup never applies a coupon. The UI logs in, loads the product, clicks Add twice (the first click is ignored by the SUT), verifies cart row and quantity, navigates to checkout and checks the subtotal input before applying the coupon in the UI. Cart has no quantity adjustment control in the inspected component; the detail input sets quantity before add. Checkout shows no separate remove-coupon control in the inspected flow. The test does not submit an order; browser context disposal clears its in-memory cart and no coupon usage is recorded by apply alone.

The product create returns a new ID; cleanup checks both ID and unique generated name before deleting and compares the complete API product snapshot with the pre-test snapshot. A missing response ID or mismatch yields a cleanup error and requires manual inspection, not deletion by name. The isolated backend resets its own database on startup; do not restart it without checking the target. `HW04_ISOLATED_RUNTIME=yes` is an operator assertion, not an automatic proof of the server's database path. Never point this suite at an unknown server. The cart subtotal remains client-editable in this SUT; this batch does not test that separate trust-boundary defect. Negative cases assert rejection and unchanged total; they do not prove the error reason is the sole reason for rejection. Verify coupon usage preconditions separately if runtime data changes.

## AI self-review and correction

The first Chromium exploratory run exposed an automation defect: `page.locator('div').filter({has: couponInput}).last()` selected the input/button inner div, excluding result/error siblings. It caused false failures although the results were visible. The corrected locator is `page.getByPlaceholder('Nhập mã giảm giá...').locator('..').locator('..')`, the observed coupon section; the corrected full runs use this version. Exploratory run was stopped and the in-flight fixture was cleaned by its own finally block; old partial evidence is not a final result. A second refinement changes the two amount checks from `expect(...)` to `expect.soft(...)`, so a wrong discount does not prevent checking final total. Both still fail the test on mismatch. No expected value was changed to match the SUT.

The login password is a text input in the SUT. The test uses browser-side React input setters so credential values do not become Playwright fill-step titles; public mode disables trace/video, not an unconditional privacy guarantee. HTML, embedded data, error contexts and screenshots still require review. Local raw artifacts must remain private.

## Execution, cleanup and privacy

Final same-version runs, sequential with one worker: each browser PASS B-TC-002/003/009/013, FAIL B-TC-001/014, zero skipped; 12 PASS / 6 FAIL / 0 skip over 18 executions. B-TC-001 showed -3600000 discount and 4000000 final instead of 40000 and 360000; B-TC-014 rejected equality. Both monetary assertions executed for B-TC-001. The other tests reached their intended UI assertions. `npx tsc --noEmit` passed and discovery listed exactly six IDs per browser; no only/skip was found.

Actual HTML reports, each banner containing Student ID 23120252, ISO UTC timestamp, B-FR09 and browser:

- `reports/html/public/pilot/B-FR09/chromium/2026-12-05T05-18-22-676Z-nK1fj8/index.html`
- `reports/html/public/pilot/B-FR09/firefox/2026-12-05T05-18-46-982Z-gWeaXP/index.html`
- `reports/html/public/pilot/B-FR09/webkit/2026-12-05T05-19-16-629Z-WxpKVP/index.html`

The product list contained the five seeds before the final runs; each test compares before/after API product snapshots. After all runs read-only isolated SQLite reported users 2, products 5, categories 3, coupons 4, coupon_usage 0, orders 0, zero FR09 fixture names and integrity `ok`. A complete independent before/after snapshot of every database table was not captured; do not overstate this verification. The test cart is browser memory and no order submission occurs. Screenshots in the Chromium failures were visually inspected; other screenshots remain for human review.

Scan of each HTML, decoded embedded ZIP text and error contexts found zero occurrences of checked seed credential strings and JWT-shaped strings. Each embedded report ZIP contained three matches for sensitive local path patterns; report profile `public` is therefore **not cleared for publication**. Screenshots in the other browsers and unrecognized secrets have not been comprehensively reviewed. Preserve originals locally; sanitize and reverify copies before publication. Intermediate reports do not count as the required final nine reports.

## Git checkpoint 4 preparation

HEAD was `6ae9db99fee5e2391acad99d2d848103672c8643` on master, index empty. Checkpoint 3 remains uncommitted pending explicit confirmation; the runtime DB is ignored at the root. Candidates for checkpoint 4 after resolving checkpoint 3 and privacy: `automation/tests/B-FR09.spec.ts`, `test-data/B-FR09_batch1.json`, `supporting/FR09_automation_review.md`, `bugs/FR09-minimum-boundary-draft.md`, `bugs/FR09-percentage-calculation-draft.md`, and the FR09 changes in `automation/run-report.cjs`. The runner also contains earlier unstaged FR14 work: do not stage the entire mixed file as FR09 alone without reviewing/splitting it. AI logs/audit and reports are mixed or contain paths and require separate privacy review before any staging. Proposed commit `test(fr09): add data-driven coupon validation and boundary tests`. No files staged or commits made.

## Review questions

1. Confirm the student accepts these six original HW02 IDs and the seed-to-alias mapping, and assess eligibility independently.
2. Verify test-user coupon usage is zero, the isolated endpoint is correct, and no concurrent writer is present before rerunning.
3. Examine the two bug drafts, actual report screenshots, and source/requirement links; check whether negative cases should also assert semantic error reasons.
4. Review all candidate public reports and logs for credentials, paths or personal information before publication. Reports are intermediate, not the nine final reports.
5. Review the first-click cart behavior and the fact B-TC-001 failure prevents any conclusion that SUT correctly enforces authentication or trusted totals.

Next candidate cases, subject to feasible fixtures and review: B-TC-004 inactive; B-TC-015 upper threshold (acceptance only, rounding unspecified); B-TC-022 unauthenticated checkout; B-TC-023/024 usage below/at limit; B-TC-030 one-percent calculation. Usage cases require safely isolated coupon/user fixtures and state restoration.


## Checkpoint 8 reserve and oracle review — 2026-12-05, PENDING HUMAN REVIEW

HW02 B-TC-015 explicitly expects threshold acceptance at 300,001 VND and intentionally does not assert integer rounding of discount/final total. Its existing UI test covers that acceptance but remains a **partial-oracle** case. The SRS supplies the mathematical percentage formula but no integer VND rounding rule. No rounding policy or exact amount was invented. B-TC-036 is a distinct HW02 reserve: checkout must have one descriptive h1 (FR-21) and a breadcrumb (FR-23). A unique product and fresh UI cart reach checkout, and the test asserts both DOM properties separately without applying a coupon or ordering. Chromium, Firefox and WebKit all FAIL both checks; SUT source has an h2 and no breadcrumb. The breadcrumb locator matches a named navigation landmark, so human DOM review remains appropriate. New draft: `bugs/FR09-checkout-structure-draft.md`. This supplies 12 full-oracle candidate cases plus the separate B-TC-015 partial case.

Current 13-case full runs, sequential: each browser 9 PASS/4 FAIL, zero skipped. FAIL IDs are B-TC-001, B-TC-014, B-TC-030 and B-TC-036. Latest redacted reports:

- `reports/html/public/full/B-FR09/chromium/2026-12-05T06-32-09-690Z-tMbow5-redacted/index.html`
- `reports/html/public/full/B-FR09/firefox/2026-12-05T06-33-03-034Z-JMWO3Z-redacted/index.html`
- `reports/html/public/full/B-FR09/webkit/2026-12-05T06-34-01-763Z-EB9m1l-redacted/index.html`

Each report opened in Chromium, showed B-TC-036 and correct student ID/time/feature/browser; embedded JSON has 13 unique IDs and the stated counts. Four screenshots per browser were visually reviewed via contact sheets; they show disposable product identifiers and checkout values, not observed credential text. A limited scan of HTML/ZIP/context found zero checked seed credentials, JWT shapes, bearer values, generated-password shapes and local machine paths. Before/after each run, users/products/coupons/coupon_usage/orders hashes matched and integrity was `ok`; other tables were not checked. Reports are candidates pending student privacy review. The issue has not been posted.
