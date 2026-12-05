# FR03 Batch 1 — AI self-review, PENDING HUMAN REVIEW

## Final-batch reassessment (AI, pending human review)

Checkpoint 6 `47070b03525493d09bf608194f0da067af81bf21` contains the Batch 1 test script, external data, runner and draft reports. It does not include raw evidence or audit originals. Commit is not human approval.

### Reassessment of the previous 21 failures

| Case | Preconditions/action and failed assertion | Assessment and remaining uncertainty |
|---|---|---|
| 001 | Isolated user requested OTP, reached step 2; length 4 vs expected 6 | SUT format discrepancy; supplementary because a single observation cannot establish randomness. |
| 002 | Empty input, native required validation; no token; in-page error locator absent | SUT/HW02 presentation discrepancy supported by source; locator may miss an alternative error element. |
| 003 | Malformed input submitted, step 1 retained; type was text, not email | SUT HTML-validation discrepancy; validity assertion after the failing type assertion did not execute in the old run. |
| 004 | Unique unregistered email, server alert and no step transition; in-page error locator absent | SUT/HW02 presentation discrepancy; arbitrary locator coverage requires review. |
| 034 | Both screens reached; expected step indicators not found; header login link works | Likely SUT indicator discrepancy; locator matches a common text form, not every possible indicator. An earlier locator incorrectly required a specially named return link; corrected in Batch 1. |
| 035 | Both screens reached; email type, markers and two password fields checked | SUT structural discrepancies, including missing confirmation; soft assertions capture independent failures. |
| 036 | Both steps exercised with empty required fields; matching in-page errors absent | SUT/HW02 presentation discrepancy; locator coverage remains limited. |

The original `PROC-RESET`/`PROC-RESET-NEG` requires OTP, new password **and confirmation**. A-TC-005–010 and the other full reset/password-boundary cases cannot be executed as their original procedures while the required field is absent. They are not counted as implemented or eligible; the absence is separately checked by 035. A-TC-014 also lacks an expiry duration/fixture. A-TC-015 and 033 specify HTTP/storage as principal checks and are not pure UI cases. These are not converted into false PASS cases by removing steps.

### Added cases and eligibility

All new tests use the same isolated unique account, UI actions and ID/marker cleanup. Data and source/requirement references live in `test-data/A-FR03_batch1.json`. Human review remains pending for every row. A FAIL can still be technically eligible.

| ID/source | Independent objective and assertion | Eligibility / limitation |
|---|---|---|
| A-TC-037 / HW02 | FR-21 heading, Vietnamese language and positive button color in both steps | CONDITIONAL: color channel heuristic is not a normative definition of blue and one heading check does not exhaustively validate all language. |
| A-TC-038 / HW02 | FR-21 keyboard Tab order across both steps, all visible controls and visual order | CONDITIONAL: Chromium/Firefox pass, WebKit skips links under its current keyboard defaults. Determine browser configuration before attributing failure to SUT. |
| A-HW04-001 / NEW | FR-01/03: a policy-compliant generated password must not be labelled weak; six-digit OTP fixture; UI action | ELIGIBLE candidate for the narrow independent client-policy objective; does not claim full reset/confirmation or login. |
| A-HW04-002 / NEW | FR-03: missing OTP is rejected by required input, no reset and old password unchanged | ELIGIBLE candidate for independent OTP presence, distinct from format and error placement. |
| A-HW04-003 / NEW | FR-03: missing new password is rejected by required input, no reset and old password unchanged | ELIGIBLE candidate for independent password presence, distinct from confirmation and layout. |
| A-HW04-004 / NEW | FR-01/03: a password missing a required special character must not change the password | CONDITIONAL: observed acceptance is informative; a future rejection might be due to missing confirmation rather than policy. |

Total implemented 13; tentative eligible 9 (002/003/004/034/035/036 and HW04-001/002/003), supplementary/conditional 4 (001/037/038/HW04-004). This is below 12; do not count partial or duplicate objectives just to reach a quota. The absent confirmation control, OTP-generation mismatch, browser keyboard behavior and incomplete oracles prevent the original reset cases from meeting their full preconditions. Candidate numbers are AI judgments, not human verdicts.

Automation correction: first attempt at A-TC-038 blurred the focused element but left the browser's sequential focus starting point mid-page; it yielded a false failure. Explicitly focusing the body before keyboard navigation corrected the starting point; Chromium then passed. The original 21 Batch 1 executions did not contain A-TC-038 and are not retroactively changed. The first A-HW04-004 version incorrectly treated any network request as a defect; it now asserts whether the invalid password actually changed the account, because a backend may reject an invalid request legitimately. This case stays conditional because the missing confirmation field confounds a passing result.

In the final suite A-TC-038 passed Chromium and Firefox but failed on WebKit, where Tab moved among form controls and skipped links. This may be the browser's keyboard-navigation configuration; it is not classified as a confirmed SUT defect. The test's visual ordering also uses a pixel tolerance and requires student review.

### Final three-browser execution

Chromium: 13 executed, 3 PASS, 10 FAIL, 0 SKIP. Firefox: 13 executed, 3 PASS, 10 FAIL, 0 SKIP. WebKit: 13 executed, 2 PASS, 11 FAIL, 0 SKIP. Total 39 executions, 8 PASS, 31 FAIL, 0 SKIP. A-HW04-002 and 003 pass in all browsers; A-TC-038 passes Chromium/Firefox and fails WebKit with the browser-focus uncertainty above. All other IDs fail in each browser, including supplementary cases. The unchanged Batch 1 failures are classified individually above; A-TC-037 has partial coverage and A-HW04-004's acceptance is observed but a passing result would not isolate the cause. No expected failure annotation was used.

Real full-run report candidates (intermediate pilot reports remain untouched):

- `reports/html/public/full/A-FR03/chromium/2026-12-05T06-07-35-844Z-zkijnV-redacted/index.html`
- `reports/html/public/full/A-FR03/firefox/2026-12-05T06-08-54-786Z-TojoCY-redacted/index.html`
- `reports/html/public/full/A-FR03/webkit/2026-12-05T06-10-26-259Z-BVuQB2-redacted/index.html`

Each redacted copy opened and displayed 13 IDs, student ID 23120252, ISO UTC timestamp, feature and browser. Structural comparisons with the raw reports verified only project-root substitutions in embedded JSON and byte-identical attachments. Chromium contains 7 distinct screenshot files, Firefox 6, WebKit 7 (duplicate attachments deduplicated); all 20 distinct screenshots were visually inspected as contact sheets. Input controls and OTP displays are masked before capture. OTP length is asserted numerically; native alert contents are not visible after dismissal. Scan of HTML, embedded archive and Markdown contexts found zero matches for checked seed credentials, generated-password shapes, displayed-OTP/textbox patterns, JWT, bearer/cookie header and local-path patterns. This limited scan cannot prove privacy; student review is required before publication. Trace and video remain off. Given fewer than 12 eligible candidates and pending privacy/human review, these are report candidates, not the final submission set.

For each browser, complete users table hashes before/after matched; two seed users remained, zero temporary FR03 accounts remained and integrity_check was `ok`. OTP/reset token state is stored in the temporary user row and removed with it; browser session state is disposed of with the fresh context. The account is deleted by returned ID and unique marker, with explicit cleanup failure if identity is uncertain. This does not establish whole-database equality. Node's built-in SQLite module is experimental in this runtime.

Controlled screenshots are attached at relevant UI states, with all input controls and the OTP display masked; the OTP length is preserved as assertion data rather than displayed secret. Automatic screenshots, videos and traces remain off for FR03. The screenshot is a real browser capture, with masking, not a reconstructed interface.

### Draft defect classification

| Draft | AI assessment | Evidence and uncertainty |
|---|---|---|
| `FR03-otp-length-draft.md` | Confirmed UI format discrepancy | A-TC-001 actual numeric length 4 versus required 6; randomness remains unverified. |
| `FR03-email-format-draft.md` | Confirmed UI type discrepancy | A-TC-003/035 and DOM show text input, not HTML email validation. |
| `FR03-confirm-field-draft.md` | Confirmed missing UI control | A-TC-035 reports only one password input on step 2; not proof of a confirmation bypass. |
| `FR03-error-placement-draft.md` | Potential discrepancy pending locator review | A-TC-002/004/036 and source show native validation/alert rather than a matching inline error; a nonstandard error region could evade the locator. |
| `FR03-step-navigation-draft.md` | Potential indicator discrepancy | A-TC-034 and DOM/source show no matching textual indicator; other indicator forms need review. Header login navigation exists. |
| `FR03-password-policy-draft.md` | Confirmed narrow client-policy discrepancy, negative case conditional | A-HW04-001 observes a compliant password classified weak. A-HW04-004 demonstrates a missing-special value changed a disposable account; its PASS would be confounded by absent confirmation. |
| `FR03-heading-draft.md` | Confirmed h1 discrepancy | A-TC-037, DOM and masked screenshot show an h2 with no h1; language coverage remains incomplete. |
| `FR03-positive-color-draft.md` | Potential color discrepancy | A-TC-037 masked screenshot and computed style show green reset button; heuristic needs human color review. |

No issue was created. Each report screenshot is a controlled capture with all form inputs and demo OTP masked; actual numeric length comes from assertion evidence. Native alerts cannot be captured in the page screenshot after dismissal, so the password-policy draft relies on assertions and runtime state, not a photograph of the alert.

### Cross-feature readiness before final verification

| Feature | Implemented | AI candidate eligible | Supplementary/conditional | Browsers and full reports | Remaining blockers |
|---|---:|---:|---:|---|---|
| FR14 | 16 | 12 | 4 | Chromium/Firefox/WebKit, three full reports | Two NEW HW04 candidates and all evidence require student review; report privacy. |
| FR09 | 12 | 12 | 0 excluded; B-TC-015 partial oracle | Chromium/Firefox/WebKit, three full reports | Rounding unresolved for B-TC-015; report privacy and human eligibility review. |
| FR03 | 13 | 9 | 4 | Three full-suite report candidates | Missing confirm input blocks original reset procedures; partial OTP randomness; WebKit focus, locator and privacy review. |

The sum is 33 AI candidate cases including the FR09 partial oracle, not 36 verified fully eligible cases. External data and multiple assertion patterns exist for each feature, but nine report files alone do not establish nine publication-safe final reports. AI artifacts remain pending student review. No full cross-feature regression was performed in this session.

### Checkpoint 7 candidates

Proposed message: `test(fr03): complete password reset automation and cross-browser coverage`. Modified tracked candidates: `automation/tests/A-FR03.spec.ts`, `test-data/A-FR03_batch1.json`, `supporting/FR03_automation_review.md`, and the six previously tracked `bugs/FR03-*-draft.md`. New untracked candidates: `bugs/FR03-heading-draft.md` and `bugs/FR03-positive-color-draft.md`. Review exact diffs and privacy before staging. Audit originals, earlier unrelated changes and raw reports remain separate; candidate report copies need explicit privacy review and are ignored by the project `.gitignore`. No stage, commit 7 or push was performed. The proposed message is retained as requested but the suite remains partial; the reviewer should consider whether it overstates the scope before authorizing a commit.

SRS README FR-03 specifies a six-digit OTP shown in the demo, two steps with a step indicator and return-to-login control, and OTP/new-password/confirmation fields. FR-01 supplies the password policy. HW02 `supporting/HW02_A_test_basis.md` supplies the original IDs, procedures and additional UI expectations. The following cases are UI tests; FAIL is separate from eligibility and neither implies human approval.

| ID | Objective / requirement | Data / UI assertions | Technical eligibility |
|---|---|---|---|
| A-TC-001 | FR-03 / A-R01: registered user requests OTP | unique isolated account; UI progresses to reset; derive display format and length, expect six digits | CONDITIONAL / PARTIAL: randomness not established by a single run |
| A-TC-002 | A-R02/A-R12: empty email | empty; remain step 1, no token, in-page error above submit | ELIGIBLE for listed checks; native validation bubble is not an in-page error |
| A-TC-003 | A-R02/A-R11: malformed email | HW02 malformed input; no progression/token, HTML email type and invalid state | ELIGIBLE |
| A-TC-004 | A-R02/A-R12: unregistered address | unique `.invalid` address; remain step 1, no fixture token, in-page error above submit | ELIGIBLE for listed checks |
| A-TC-034 | FR-03/A-R03: step indicator and return to login | inspect both steps, check link and its navigation if present | ELIGIBLE; absent link prevents exercising destination |
| A-TC-035 | FR-03/A-R10/A-R11: field semantics | email type and markers, two password fields and markers at step 2 | ELIGIBLE for the specified structural checks |
| A-TC-036 | A-R12: placement at both steps | submit empty required fields at step 1 and step 2; check in-page error above each submit | ELIGIBLE for these validation triggers; error locator recognizes semantic alert/live regions and observed red error classes |

Test account: a unique marker and reserved `.invalid` address, generated password held in process memory, registered through local isolated API only. Response ID and marker must match the exact designated SQLite row; deletion uses ID, name and email. The entire users table is compared before/after each case; SQLite snapshot hashes and integrity are checked around browser runs. If registration response is lost or identity differs, cleanup fails loudly for manual inspection; no seed user is deliberately modified. The operator must confirm localhost targets the intended isolated runtime; the environment flag/path is not an independent proof before registration. The backend must not be restarted against the original DB.

The demo displays the OTP; `stepTwo` derives only numeric status and length inside the browser and replaces the display with `[REDACTED]` before assertions. No actual OTP is added to the dataset, test step title, audit or log. FR03 overrides automatic screenshots, video and trace off even in local profile; HTML failure contexts still require inspection. The seven automated cases do not submit a reset, test incorrect OTP or change a password. Reset-flow cases requiring the missing confirm field remain blocked for their complete original procedure; do not count them as implemented merely because the field is absent. OTP randomness and expiry are not verified.

Separately, a transient Chromium exploration used a fresh isolated account and actual UI OTP/reset/login, without saving secrets or creating an automated HW02 case. A generated FR-01-compliant password was rejected by the UI and the old stored password remained unchanged; a value meeting the SUT's different whitespace-based condition was then accepted, the OTP cleared and login with that new value succeeded. The account was deleted and the complete users snapshot matched its starting state. This is a reproducible UI observation, not formal proof of the complete original A-TC-017 procedure, which requires the missing confirm input. See `bugs/FR03-password-policy-draft.md` for limits; no screenshot or HTML report exists for this separate exploration.

AI refinement: the first structural check only looked for any required marker and only verified that a return link was visible. The revised version checks all present field labels and, if a return link exists, clicks it and verifies `/login`. A later review found the persistent header's `Đăng nhập` link also returns to login; the locator now accepts that control rather than falsely requiring the exact “quay lại” text. The initial exploratory reports are retained separately; final execution uses the refined version. A-TC-036 was added because A-TC-001 cannot fully establish randomness. No expected result was weakened.

## Execution and privacy

Final same-version runs: Chromium, Firefox and WebKit each executed A-TC-001/002/003/004/034/035/036 with 0 PASS, 7 FAIL, 0 SKIP. Total 21 executions, 0 PASS, 21 FAIL, 0 SKIP. These are UI requirement discrepancies; locator coverage of possible error regions and indicator designs still requires student review. A-TC-001 shows a numeric four-digit demo OTP where six are required, with the actual code redacted. In-page error placement, input type, missing indicator, markers and missing confirmation failures are described by the corresponding draft reports; the header login link was found and navigation was tested. No expected failures or skipped tests are used.

Real intermediate HTML report copies:

- `reports/html/public/pilot/A-FR03/chromium/2026-12-05T05-54-45-375Z-1tEB09-redacted/index.html`
- `reports/html/public/pilot/A-FR03/firefox/2026-12-05T05-55-46-480Z-p5lR5y-redacted/index.html`
- `reports/html/public/pilot/A-FR03/webkit/2026-12-05T05-56-53-831Z-odqSc6-redacted/index.html`

Each report opened, displayed seven cases and showed student ID, ISO timestamp, feature and browser. Raw reports are kept locally. `automation/redact-report.py` creates copies and removes the project-root prefix from embedded JSON; a structural comparison verified that this was the only data change and attachments were byte-identical. In each copy, scans of HTML, decoded archive and seven Markdown contexts found no known seed credentials, displayed OTP pattern, JWT, bearer/cookie header or local-path pattern; no screenshot, trace or video was generated. These limited scans cannot certify privacy. Review generated accounts, all error contexts and potential unrecognized secrets before publication. Evidence consists of actual Playwright assertions and error contexts, not screenshots; no OTP/password needs to be revealed to review the length failure.

Before/after each browser the complete users snapshot had two original rows, zero FR03 temporary accounts and the same SHA-256 digest; SQLite integrity `ok`. Tests delete only their own account ID with matching marker/email. A separate UI reset exploration restored the same snapshot. Other tables were not checked and no claim of full-database equality is made. The isolated backend and SQLite were not restarted; the original SUT database was not reset.

## Checkpoint 6

Checkpoint 5 `a19ff95a3b9cae06a9f1826e6cc17a198a4c725e` contains the FR09 script and associated reviewed nonsecret files. Proposed checkpoint 6 message: `test(fr03): add forgot password and OTP automation tests`. Candidate paths: `automation/tests/A-FR03.spec.ts`, `test-data/A-FR03_batch1.json`, `automation/run-report.cjs`, `supporting/FR03_automation_review.md`, and `bugs/FR03-*-draft.md`; inspect exact files and privacy before staging. Audit originals and raw reports remain local pending separate review. No checkpoint 6 commit or remote push was made.

Explicit candidate files within `bugs/`: `FR03-otp-length-draft.md`, `FR03-email-format-draft.md`, `FR03-confirm-field-draft.md`, `FR03-error-placement-draft.md`, `FR03-step-navigation-draft.md`, and `FR03-password-policy-draft.md`. A limited scan of these source/data/review files found no checked seed credential strings, JWT patterns or local-machine paths. This does not replace student privacy review or authorize the sixth commit.

Review questions: Are the recovered HW02 in-page error and required-marker oracles accepted? Is the chosen semantic error-region locator sufficiently broad for the assignment? Does the numeric-status/length-only OTP assertion cover the intended aspect of A-TC-001, given it cannot establish randomness? Review the privacy candidates and the distinct defects below. Confirm eligibility and decide how to test reset procedures requiring the missing confirmation field; do not infer a backend exploit from a UI omission. Suggested next candidates after resolving the blocker: A-TC-005–010, only if the full original preconditions and UI objective can be met.


## Checkpoint 8 coverage attempt — 2026-12-05, PENDING HUMAN REVIEW

Checkpoint 7 was committed locally as `282b43b0184be01d5952d2bcef0547231e1b13f7` with the FR03 script, dataset, review and eight drafts. No push or student artifact approval was inferred. The original A-HW04-004 objective (unchanged account after missing-special input) could pass because the confirmation field is missing; it was strengthened to require an observed pre-submit password-policy rejection and no reset request. NEW A-HW04-005/006/007 target the missing uppercase, lowercase and digit FR-01 classes independently. JSON records the partition and a fresh generated value is held only in memory. The browser runs confirmed 005–007 PASS and 004 FAIL in all three engines. However the alert classifier recognizes the SUT's `Mật khẩu quá yếu` wording, which is not prescribed by SRS, and the UI still lacks confirmation. Treat all four as **supplementary** until a complete, requirement-grounded oracle can be demonstrated. This avoids manufacturing three eligible cases. The other nine eligible candidates were not redesigned.

A-TC-001 remains partial because one issuance cannot prove randomness. A-TC-037 remains partial because color/language assertions are not exhaustive; exact RGB is not specified. A-TC-038 remains supplementary: Firefox/Chromium include links in Tab order, WebKit's current browser configuration skips links; the test starts at body focus and does not change SUT DOM. No SUT keyboard defect is concluded. A-HW04-004 remains supplementary for the missing confirmation dependency and the alert oracle. Full original reset cases needing confirmation were not implemented under altered procedures.

Full runs on the current 16-case script: Chromium 6 PASS/10 FAIL, Firefox 6/10, WebKit 5/11; zero skipped, 48 executions. No expected failure marks. Latest redacted report copies:

- `reports/html/public/full/A-FR03/chromium/2026-12-05T06-27-56-381Z-CiayeD-redacted/index.html`
- `reports/html/public/full/A-FR03/firefox/2026-12-05T06-29-17-941Z-oPaGB1-redacted/index.html`
- `reports/html/public/full/A-FR03/webkit/2026-12-05T06-30-53-432Z-MkpE52-redacted/index.html`

Each report was opened in Chromium, its latest ID was visible, metadata matched ID/time/feature/browser, and the embedded ZIP had 16 unique IDs and the stated counts. Three report copies have 7/6/6 distinct PNG attachments, visually reviewed via contact sheets; OTP and input contents are masked. A limited scan found zero matches for checked seed credentials, local machine paths, JWT, bearer values and generated-password shape in HTML/embedded JSON/context. This does not prove publication safety. The raw reports remain local. Before/after each browser run, hashes of users/products/coupons/coupon_usage/orders matched and SQLite integrity was `ok`; other tables were not checked.

Technical eligibility remains **9**, not 12. This is a concrete coverage blocker caused by the absent confirmation control and by the insufficient independent oracles of the supplementary alternatives. `supporting/final_automation_coverage.md` gives the case-level matrix. Human review must decide whether to supply a separate conformant SUT or accept fewer fully eligible FR03 cases; no AI verdict was auto-approved.
