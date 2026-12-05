# FR09 Batch 1 — AI self-review, PENDING HUMAN REVIEW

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
