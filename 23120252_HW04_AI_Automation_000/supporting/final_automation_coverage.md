# Final automation coverage matrix — AI assessment, PENDING HUMAN REVIEW

Baseline SUT `85af3ba875c88283615e22cb108f13e2fccaf0e9`. Execution results are genuine full-suite browser runs; technical eligibility is separate from PASS and has not been approved by the student. Latest reports were generated on 2026-12-05.

| Feature | Implemented IDs | Technically eligible candidates | Partial oracle | Supplementary/conditional | Executions | PASS | FAIL | SKIP |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| FR03 | 16 | 9 | 0 | 7 | 48 | 17 | 31 | 0 |
| FR09 | 13 | 12 | 1 (B-TC-015) | 0 other | 39 | 27 | 12 | 0 |
| FR14 | 16 | 12 | 0 | 4 | 48 | 36 | 12 | 0 |
| **Total** | **45** | **33** | **1** | **11** | **135** | **80** | **55** | **0** |

The 36 eligible target is **not met**. FR03 lacks three complete, independent UI oracles without a confirmation field; the new password-composition tests are supplementary because the SRS does not mandate the observed client alert wording and a complete reset precondition cannot be supplied. FR09 B-TC-015 explicitly asserts threshold acceptance only; its rounding remains unspecified. No case is counted twice.

## Latest report candidates

- A-FR03 chromium: `reports/html/public/full/A-FR03/chromium/2026-12-05T06-27-56-381Z-CiayeD-redacted/index.html`
- A-FR03 firefox: `reports/html/public/full/A-FR03/firefox/2026-12-05T06-29-17-941Z-oPaGB1-redacted/index.html`
- A-FR03 webkit: `reports/html/public/full/A-FR03/webkit/2026-12-05T06-30-53-432Z-MkpE52-redacted/index.html`
- B-FR09 chromium: `reports/html/public/full/B-FR09/chromium/2026-12-05T06-32-09-690Z-tMbow5-redacted/index.html`
- B-FR09 firefox: `reports/html/public/full/B-FR09/firefox/2026-12-05T06-33-03-034Z-JMWO3Z-redacted/index.html`
- B-FR09 webkit: `reports/html/public/full/B-FR09/webkit/2026-12-05T06-34-01-763Z-EB9m1l-redacted/index.html`
- C-FR14 chromium: `reports/html/public/full/C-FR14/chromium/2026-12-05T05-02-33-968Z-LtPMBM-redacted/index.html`
- C-FR14 firefox: `reports/html/public/full/C-FR14/firefox/2026-12-05T05-03-03-546Z-BaVxKO-redacted/index.html`
- C-FR14 webkit: `reports/html/public/full/C-FR14/webkit/2026-12-05T05-03-39-371Z-8yXhja-redacted/index.html`

Each redacted report includes student ID 23120252, an ISO timestamp, feature, browser, unique case IDs, results and retained attachment files. Redaction replaces project-root strings in embedded JSON; originals are retained locally. Automated secret/path scans and contact-sheet review have limits, so public release remains subject to student privacy review.

## Case-level traceability

Legend: `C/F/W` lists Chromium/Firefox/WebKit as PASS or FAIL; `E` = AI technically eligible candidate; `S` = supplementary; `PARTIAL` = partial oracle. Every row uses external JSON and a real web UI flow. Fixture shorthand: `U` disposable isolated user, `P` disposable product, `C` category fixture; setup/cleanup checks are described in the feature reviews. All rows are **PENDING HUMAN REVIEW**.

### A-FR03

| Case ID | Source | Requirement | Independent objective | JSON data | UI / assertions | Fixture | C/F/W | Eligibility |
|---|---|---|---|---|---|---|---|---|
| A-TC-001 | HW02 | FR-03; A-R01 | OTP request, six digits, demo display and randomness | otp | UI type/visibility/count/state | U; ID/marker cleanup | FAIL/FAIL/FAIL | S |
| A-TC-002 | HW02 | A-R02; A-R12 | Empty email rejection and error placement | empty | UI type/visibility/count/state | U; ID/marker cleanup | FAIL/FAIL/FAIL | E |
| A-TC-003 | HW02 | A-R02; A-R11 | Malformed email and native email validation | test-at-eshop | UI type/visibility/count/state | U; ID/marker cleanup | FAIL/FAIL/FAIL | E |
| A-TC-004 | HW02 | A-R02; A-R12 | Unknown email rejection and error placement | unregistered | UI type/visibility/count/state | U; ID/marker cleanup | FAIL/FAIL/FAIL | E |
| A-TC-034 | HW02 | FR-03; A-R03 | Step indicator and return to login | step_navigation | UI type/visibility/count/state | U; ID/marker cleanup | FAIL/FAIL/FAIL | E |
| A-TC-035 | HW02 | FR-03; A-R10; A-R11 | Email/password field types, required markers, confirmation | required_fields | UI type/visibility/count/state | U; ID/marker cleanup | FAIL/FAIL/FAIL | E |
| A-TC-036 | HW02 | A-R12 | Error placement on both steps | error_placement | UI type/visibility/count/state | U; ID/marker cleanup | FAIL/FAIL/FAIL | E |
| A-TC-037 | HW02 | FR-21; A-R13 | Vietnamese UI, one h1 and positive-action color | heading_language_color | UI type/visibility/count/state | U; ID/marker cleanup | FAIL/FAIL/FAIL | S |
| A-TC-038 | HW02 | FR-21; A-R14 | Keyboard Tab sequence on both steps | tab_order | UI type/visibility/count/state | U; ID/marker cleanup | PASS/PASS/FAIL | S |
| A-HW04-001 | NEW HW04 | FR-03; FR-01 | Compliant password client-policy classification | generated_valid | form state, alert/response, DB | U; ID/marker cleanup | FAIL/FAIL/FAIL | E |
| A-HW04-002 | NEW HW04 | FR-03 | Empty OTP required-field rejection | generated_valid | UI type/visibility/count/state | U; ID/marker cleanup | PASS/PASS/PASS | E |
| A-HW04-003 | NEW HW04 | FR-03 | Empty new-password required-field rejection | empty | UI type/visibility/count/state | U; ID/marker cleanup | PASS/PASS/PASS | E |
| A-HW04-004 | NEW HW04 | FR-03; FR-01 | Missing permitted special character rejection | generated_missing_special | form state, alert/response, DB | U; ID/marker cleanup | FAIL/FAIL/FAIL | S |
| A-HW04-005 | NEW HW04 | FR-03; FR-01 | Missing uppercase rejection | generated_missing_uppercase | form state, alert/response, DB | U; ID/marker cleanup | PASS/PASS/PASS | S |
| A-HW04-006 | NEW HW04 | FR-03; FR-01 | Missing lowercase rejection | generated_missing_lowercase | form state, alert/response, DB | U; ID/marker cleanup | PASS/PASS/PASS | S |
| A-HW04-007 | NEW HW04 | FR-03; FR-01 | Missing digit rejection | generated_missing_digit | form state, alert/response, DB | U; ID/marker cleanup | PASS/PASS/PASS | S |

### B-FR09

| Case ID | Source | Requirement | Independent objective | JSON data | UI / assertions | Fixture | C/F/W | Eligibility |
|---|---|---|---|---|---|---|---|---|
| B-TC-001 | HW02 | B-R11, B-R12, B-R14 | Nominal percent discount and total | 400000 VND; SAVE10 | UI discount/total/state | P + coupon if noted; ID cleanup | FAIL/FAIL/FAIL | E |
| B-TC-002 | HW02 | B-R11, B-R13, B-R14 | Nominal fixed discount and total | 600000 VND; BIGBUY | UI discount/total/state | P + coupon if noted; ID cleanup | PASS/PASS/PASS | E |
| B-TC-003 | HW02 | B-R02 | Nonexistent coupon rejection | 400000 VND; NOTEXIST | UI discount/total/state | P + coupon if noted; ID cleanup | PASS/PASS/PASS | E |
| B-TC-009 | HW02 | B-R04 | Expired coupon rejection | 400000 VND; EXPIRED | UI discount/total/state | P + coupon if noted; ID cleanup | PASS/PASS/PASS | E |
| B-TC-013 | HW02 | B-R06 | Subtotal below minimum | 299999 VND; SAVE10 | UI discount/total/state | P + coupon if noted; ID cleanup | PASS/PASS/PASS | E |
| B-TC-014 | HW02 | B-R05, B-R12, B-R14 | Subtotal exactly at minimum | 300000 VND; SAVE10 | UI discount/total/state | P + coupon if noted; ID cleanup | FAIL/FAIL/FAIL | E |
| B-TC-004 | HW02 | B-R02 | Inactive coupon rejection | 400000 VND; fixture | UI discount/total/state | P + coupon if noted; ID cleanup | PASS/PASS/PASS | E |
| B-TC-015 | HW02 | B-R05, B-GAP-R02 | Subtotal one VND above minimum | 300001 VND; SAVE10 | UI discount/total/state | P + coupon if noted; ID cleanup | PASS/PASS/PASS | PARTIAL |
| B-TC-023 | HW02 | B-R09 | Coupon usage below limit | 400000 VND; fixture | UI discount/total/state | P + coupon if noted; ID cleanup | PASS/PASS/PASS | E |
| B-TC-024 | HW02 | B-R10 | Coupon usage at limit | 400000 VND; fixture | UI discount/total/state | P + coupon if noted; ID cleanup | PASS/PASS/PASS | E |
| B-TC-030 | HW02 | B-R12, B-R14 | One-percent exact discount | 400000 VND; fixture | UI discount/total/state | P + coupon if noted; ID cleanup | FAIL/FAIL/FAIL | E |
| B-TC-031 | HW02 | B-R13, B-R14 | One-VND exact fixed discount | 600000 VND; fixture | UI discount/total/state | P + coupon if noted; ID cleanup | PASS/PASS/PASS | E |
| B-TC-036 | HW02 | FR-21; FR-23; B-R17 | Checkout h1 and breadcrumb | 400000 VND; NOTEXIST | UI h1 count + breadcrumb | P + coupon if noted; ID cleanup | FAIL/FAIL/FAIL | E |

### C-FR14

| Case ID | Source | Requirement | Independent objective | JSON data | UI / assertions | Fixture | C/F/W | Eligibility |
|---|---|---|---|---|---|---|---|---|
| C-TC-005 | HW02 | C-R06/09/10 | Create nonempty category and reload | namePrefix=Thiết bị đeo C-FR14 | UI DOM/text/count/state/focus | C/isolated user; ID cleanup or read-only | PASS/PASS/PASS | E |
| C-TC-009 | HW02 | C-R08/20/21 | Reject empty category | name= | UI DOM/text/count/state/focus | C/isolated user; ID cleanup or read-only | FAIL/FAIL/FAIL | E |
| C-TC-015 | HW02 | C-R06/08/09 | Create Unicode category | namePrefix=Điện thoại_日本語_🙂 | UI DOM/text/count/state/focus | C/isolated user; ID cleanup or read-only | PASS/PASS/PASS | E |
| C-TC-014 | HW02 | C-R06/08/09 | Create category with special characters | namePrefix=Phụ kiện & Cáp (USB- | UI DOM/text/count/state/focus | C/isolated user; ID cleanup or read-only | PASS/PASS/PASS | E |
| C-TC-001 | HW02 | C-R11/12 | Category list vs isolated API fixture | fixture=current isolated cat | UI DOM/text/count/state/focus | C/isolated user; ID cleanup or read-only | PASS/PASS/PASS | E |
| C-TC-003 | HW02 | C-R11/12 | Category list vs isolated SQLite snapshot | fixture=read-only isolated S | UI DOM/text/count/state/focus | C/isolated user; ID cleanup or read-only | PASS/PASS/PASS | E |
| C-TC-044 | HW02 | C-R18 | Category page descriptive h1 | headingPattern=danh mục | UI DOM/text/count/state/focus | C/isolated user; ID cleanup or read-only | FAIL/FAIL/FAIL | S |
| C-TC-004 | HW02 | C-R04 | Seeded markup rendered as inert text | payload=<img src=x onerror=w | UI DOM/text/count/state/focus | C/isolated user; ID cleanup or read-only | PASS/PASS/PASS | E |
| C-TC-016 | HW02 | C-R04/06/10 | UI markup creation remains inert | payload=<img src=x onerror=w | UI DOM/text/count/state/focus | C/isolated user; ID cleanup or read-only | PASS/PASS/PASS | E |
| C-TC-041 | HW02 | C-R01 | Ordinary user denied admin UI | expectedAdminVisible=False | UI DOM/text/count/state/focus | C/isolated user; ID cleanup or read-only | PASS/PASS/PASS | E |
| C-TC-043 | HW02 | C-R20/21 | Required marker and inline validation | name=, requiredMarker=* | UI DOM/text/count/state/focus | C/isolated user; ID cleanup or read-only | FAIL/FAIL/FAIL | S |
| C-TC-046 | HW02 | C-R17 | Positive/destructive action colors | addColor=blue, deleteColor=red | UI DOM/text/count/state/focus | C/isolated user; ID cleanup or read-only | PASS/PASS/PASS | S |
| C-TC-047 | HW02 | C-R19 | Category-control Tab order | sequence=input-add-delete | UI DOM/text/count/state/focus | C/isolated user; ID cleanup or read-only | PASS/PASS/PASS | E |
| C-HW04-001 | NEW HW04 | FR-14 | Create one-character category | name=A | UI DOM/text/count/state/focus | C/isolated user; ID cleanup or read-only | PASS/PASS/PASS | E |
| C-HW04-002 | NEW HW04 | FR-14 | Delete one unreferenced category | namePrefix=HW04-delete | UI DOM/text/count/state/focus | C/isolated user; ID cleanup or read-only | PASS/PASS/PASS | E |
| C-HW04-003 | NEW HW04 | FR-12 | Invalid session access observation | invalidToken=invalid-local-test-t | UI DOM/text/count/state/focus | C/isolated user; ID cleanup or read-only | FAIL/FAIL/FAIL | S |

## Limits and review gate

- FR03 A-TC-001 covers OTP presence/numeric length but cannot prove randomness. A-TC-037 covers selected heading/language/color observations without a complete oracle. A-TC-038 fails WebKit link focus under current browser settings; no SUT defect is inferred. A-HW04-004–007 check specific password classes but cannot claim full reset because confirmation is absent; alert wording is not specified by SRS.
- FR09 B-TC-015 remains acceptance-only. B-TC-036 checks h1/breadcrumb; DOM/source show absence, but the breadcrumb locator recognizes a named navigation landmark and needs human review.
- FR14 C-TC-043/044/046 and C-HW04-003 remain supplementary for locator, page meaning, color and transient access-observation limitations.
- All tests ran with one worker. Before/after hashes of users/products/coupons/coupon_usage/orders matched and SQLite integrity was `ok` for the six new FR03/FR09 runs. This is not a claim that every database table is unchanged. FR14 cleanup is documented in its prior review.
- None of the 45 cases has a student-approved AI Audit verdict. The nine report copies are candidates, not publication-approved evidence.

## Final technical verification preparation

- Three TypeScript Playwright suites and external JSON datasets are present. `npx tsc --noEmit` passed from the project root; Playwright discovery listed 45 unique IDs per browser (135 entries), no `test.only` or `test.skip` in the test scripts. Visibility/absence, exact values/counts/state, network/DB state and focus assertions provide at least three patterns per feature.
- Nine redacted full-suite HTML report candidates correspond to the latest version of each feature suite: 16 FR03, 13 FR09 and 16 FR14 IDs per browser. Each opens in Chromium and exposes the case IDs and run metadata. Six new suites were executed serially; FR14 script and shared runner remained unchanged, so its prior three full runs represent its current script.
- Defect drafts exist for the confirmed OTP-length, email-type, confirmation-field and password-policy discrepancies, FR09 percent/minimum and checkout structure, plus the FR14 category issue. Potential locator/color/indicator concerns remain labeled potential. Screenshots are real and remain attached to reports; raw originals are retained locally.
- The nine report copies were scanned for known seed credentials, JWT forms and local root paths; 19 FR03, 12 FR09 and 12 FR14 unique PNGs are present in the copies. FR03 and FR09 screenshots were viewed as contact sheets; FR14 originals were visually inspected in the prior review and redacted copies keep byte-identical attachments. Template source snippets mentioning `Authorization` in FR14 report contexts are not actual bearer values. No privacy check proves absence of all secrets; student review is required before publication.
- The project `.gitignore` excludes generated reports. Explicit, reviewed inclusion in the submission package is still needed; no report has been staged. AI log originals include historical workspace paths and need separate privacy review.
- Submission blockers: FR03 has only 9/12 full-oracle eligible candidates; all AI artifacts and NEW HW04 IDs await student review; report privacy and final evidence selection remain; LaTeX/PDF/report consistency, README, genuine video link, self-assessment and final package were not completed in this session. Do not mark Final Technical Verification complete.

## Proposed local Git checkpoint 8 — no stage or commit

Message: `test: close password reset and coupon coverage gaps` is the user-proposed text, but FR03 coverage is still partial; the student should choose a narrower message before approving the commit. Checkpoint content must include both changed test scripts. Review and stage only these candidates: `automation/tests/A-FR03.spec.ts`, `automation/tests/B-FR09.spec.ts`, `test-data/A-FR03_batch1.json`, `test-data/B-FR09_batch1.json`, `supporting/FR03_automation_review.md`, `supporting/FR09_automation_review.md`, `supporting/final_automation_coverage.md`, `bugs/FR03-password-policy-draft.md`, `bugs/FR09-checkout-structure-draft.md`. Audit/log files and generated reports remain local until separate privacy review. No `git add .`, commit 8 or push has occurred.
