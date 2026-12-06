# FR14 eligibility and reporting privacy — PENDING HUMAN REVIEW

## Evidence and classification

Each row uses UI automation, external JSON data and HW02 source `supporting/HW02_C_test_basis.md:919–966`. ELIGIBLE is an AI technical assessment, not a student verdict; CONDITIONAL identifies incomplete or heuristic coverage. PASS/FAIL is the actual result on each of the three browsers, not an eligibility judgment. All rows remain PENDING HUMAN REVIEW.

| ID | Original objective / requirement | UI, data, assertion and fixture | Result | Eligibility / limitations |
|---|---|---|---|---|
| 001 | List fixture ID/name; C-R11/12 | Admin UI rows/count vs API fixture, JSON fixture descriptor | PASS | ELIGIBLE; fixture derived from same backend, not independent DB; no concurrent writes |
| 003 | List vs database snapshot; C-R11/12 | UI ID/name/count vs read-only isolated SQLite, JSON fixture descriptor | PASS | ELIGIBLE; snapshot not atomic, path check lexical, Node SQLite dependency |
| 004 | Safe markup rendering; C-R04 | JSON inert markup, API setup, UI text/no img/sentinel, response-ID cleanup | PASS | ELIGIBLE; local fixture and no external writer required |
| 005 | Create nonempty; C-R06/09/10 | JSON prefix + UUID, UI submit, state/count/reload, ID cleanup | PASS | ELIGIBLE; UUID adaptation changes exact input, preserves nonempty class |
| 009 | Empty name rejected, no POST, state/error; C-R08/20/21 | JSON empty input, UI/network/state/semantic error assertions, ID cleanup | FAIL | ELIGIBLE for detecting incorrect state; error-region locator may miss valid alternative markup; HW02 no-POST adds to SRS |
| 014 | Special-character name; C-R06/08/09 | JSON original exact text, UI creation, ID-scoped round-trip and cleanup | PASS | ELIGIBLE; exact historical input restored, no UUID length change |
| 015 | Unicode name; C-R06/08/09 | JSON Unicode prefix + UUID, UI exact adapted round-trip and ID cleanup | PASS | ELIGIBLE as Unicode class; original exact string/length not reproduced |
| 016 | Safe markup on UI create; C-R04/06/10 | JSON inert markup, UI create, text/no img/sentinel, single state change and ID cleanup | PASS | ELIGIBLE; cleanup depends on response ID |
| 041 | User denied admin UI; C-R01 | Isolated user credentials via env, separate context, UI access/token checks | PASS | ELIGIBLE for UI; does not establish API authorization |
| 043 | Required marker and inline error; C-R20/21 | JSON empty input, UI label and semantic error placement; ID cleanup | FAIL | CONDITIONAL: semantic selector not exhaustive; no exact message oracle |
| 044 | One h1 describes category page; C-R18 | UI h1 count/keyword, JSON pattern | FAIL | CONDITIONAL: SPA page definition unresolved; keyword may cause false positive/negative |
| 046 | Add blue/delete red; C-R17 | UI computed RGB and JSON color labels | PASS | CONDITIONAL: `blue > red` / `red > blue` alone can misclassify purple or other colors; SRS gives no numeric shades. Observed enabled buttons rgb(37,99,235), rgb(239,68,68) |
| 047 | Tab through input/add/delete; C-R19 | UI keyboard Tab and focus assertions, JSON sequence | PASS | CONDITIONAL: explicitly focuses input first; does not verify Tab reaches it from page start or all other page controls |

Totals: 13 implemented, **9 technically eligible and 4 conditional** by this conservative assessment; 0 not eligible. It is not yet defensible to claim 12 ELIGIBLE without refining or resolving the four conditions. No human approval implied. C-TC-002 remains unimplemented because a safe empty category/product fixture was not established; C-TC-046/047 were reserve candidates, but do not erase their coverage limitations. Three assertion patterns are exercised: visibility/absence, exact text/value/count/state, and keyboard focus; RGB is an additional approximate check.

## Profiles and evidence

- Local debug: `node automation/run-report.cjs C-FR14 chromium full local` keeps failure screenshots, video and trace; raw data can contain authentication and must stay local.
- Submission candidate: `node automation/run-report.cjs C-FR14 chromium full public` turns trace/video off, keeps failure screenshots and creates genuine Playwright HTML with the run's ID/time/feature/browser banner. Replace chromium by firefox or webkit, running serially. This profile config is shared; FR03/FR09 do not yet have suites and the runner rejects them, so cross-feature execution is not validated. `public` means a candidate for privacy review, not automatic clearance.
- First public-profile full runs exposed seed credentials in Playwright HTML's embedded report JSON through instrumented `fill` steps. Original raw outputs are retained locally and are unsafe. Login input was changed to native DOM setters through `page.evaluate` after locator waits; an initial WebKit attempt before those waits failed for an automation race and is retained locally. The same script was then rerun in all three engines. No SUT source was changed.
- Latest reports: Chromium `reports/html/public/full/C-FR14/chromium/2026-12-04T12-43-22-448Z-nn0H6Z/index.html`; Firefox `reports/html/public/full/C-FR14/firefox/2026-12-04T12-43-51-724Z-W0BcKE/index.html`; WebKit `reports/html/public/full/C-FR14/webkit/2026-12-04T12-44-26-315Z-QAaylL/index.html`. Each 13 tests: 10 PASS, 3 FAIL (009,043,044), 0 skipped; total 39/30/9/0. Banners and actual timestamps were visibly checked. Each category DB snapshot after each browser matched the three original rows; before/after check was read-only. These are real full-suite execution reports, but final eligibility/submission remains under review.
- Each latest report directory has one HTML, three Markdown error contexts and three screenshots; no trace zip or video. HTML and its embedded base64 ZIP JSON were decoded/scanned for known seed passwords, JWT shape, API-key shape and common local path patterns: zero matches in the latest three. Markdown contexts likewise had zero matches for those patterns. All nine latest report screenshots were visually inspected: they show demo category data and no apparent credentials. This is a limited scan/visual review, not proof of absence of all secrets; do not publish without student inspection.
- `ai/prompt_log.md` contains local path patterns (26 matching lines before the latest interaction), which need student review/redacted public copy; raw log remains intact. Limited pattern scan of JSON, audit Markdown, bug drafts and working DOCX found no known secrets, not an exhaustive privacy audit. Old raw local reports/traces remain unchanged and can contain authorization/cookies; do not publish them. HTML includes code/diagnostic content beyond simple screenshots; each future run must be scanned independently. No generic guarantee can be made for FR03 OTP screens or FR09 data: submission-profile screenshot and report contents require feature-specific review.

## Defects and checkpoint

C-TC-009's empty persisted category is observed on all three browsers and contradicts FR-14's nonempty name rule; draft severity/priority is a proposal for student review. C-TC-043 missing matching label/error is constrained by locator coverage; C-TC-044 remains potential discrepancy. Evidence and report references are in the two bug drafts and `FR14_pilot_review.md`.

Checkpoint 3 is prepared, not staged: `playwright.config.ts`, `automation/run-report.cjs`, `automation/tests/C-FR14.spec.ts`, `test-data/C-FR14_pilot.json`, `supporting/FR14_eligibility_privacy.md`, `supporting/FR14_pilot_review.md`, two FR14 bug drafts, `ai/AI_Audit_Report.md`, working AI-02 DOCX, and `ai/prompt_log.md`. Review full diffs and local paths in logs before any commit. Latest report candidates are ignored by project Git rules; do not stage raw prior reports/traces or secrets. Preserve required final evidence by explicit, reviewed selection after student approval. Proposed message: `test(fr14): complete category suite and secure reporting profiles`.

## Closure assessment — 2026-12-05

This section supersedes the earlier 9/4 eligibility count. Technical eligibility is an AI assessment, separate from both test PASS/FAIL and student approval. All items remain PENDING HUMAN REVIEW.

| ID / source | Rule and objective | Data, UI/assertion and fixture | Execution (all 3) | Decision |
|---|---|---|---|---|
| C-TC-001 / HW02 | C-R11/12 listing | JSON descriptor, UI rows vs API fixture | PASS | ELIGIBLE; no concurrent writers |
| C-TC-003 / HW02 | C-R11/12 DB fidelity | JSON descriptor, UI vs read-only isolated SQLite | PASS | ELIGIBLE; snapshot non-atomic |
| C-TC-004 / HW02 | C-R04 safe text | JSON markup, API fixture, UI no img/script | PASS | ELIGIBLE; response-ID cleanup |
| C-TC-005 / HW02 | C-R06/09/10 create | JSON name, UI create/state/reload | PASS | ELIGIBLE; UUID changes exact sample |
| C-TC-009 / HW02 | C-R08/20/21 empty | JSON empty, UI/network/state | FAIL | ELIGIBLE for observed rejection/state defect; feedback locator limitation remains |
| C-TC-014 / HW02 | C-R06/08/09 special characters | JSON exact original string, UI and ID | PASS | ELIGIBLE; exact input retained |
| C-TC-015 / HW02 | C-R06/08/09 Unicode | JSON Unicode + UUID, UI state | PASS | ELIGIBLE for Unicode partition; literal input differs |
| C-TC-016 / HW02 | C-R04/06/10 safe UI create | JSON markup, UI render and single mutation | PASS | ELIGIBLE; no external payload |
| C-TC-041 / HW02 | C-R01 user denied admin | JSON expectation, separate user context | PASS | ELIGIBLE for UI, not API authorization |
| C-TC-043 / HW02 | C-R20/21 marker/error | JSON empty, UI assertions and cleanup | FAIL | EXCLUDE FROM REQUIRED COUNT; error selector cannot cover all valid structures |
| C-TC-044 / HW02 | C-R18 h1 describes page | JSON keyword, UI h1 | FAIL | EXCLUDE FROM REQUIRED COUNT; SPA page semantics/heuristic unresolved |
| C-TC-046 / HW02 | C-R17 blue/red buttons | JSON color names, computed RGB | PASS | EXCLUDE FROM REQUIRED COUNT; channel heuristic may misclassify purple, SRS gives no numeric shades |
| C-TC-047 / HW02 | C-R19 tab input/add/delete | JSON sequence, Tab from blurred focus to input, add, every delete | PASS | RESOLVED / ELIGIBLE for the original category-control sequence; not a whole-site tab audit |
| C-HW04-001 / NEW HW04 | FR-14 nonempty one-character UI creation | JSON `A`, response ID, UI/state and cleanup | PASS | ELIGIBLE candidate pending student review; distinct one-character boundary, UI version inspired by API-only HW02 C-TC-006 |
| C-HW04-002 / NEW HW04 | FR-14 delete unreferenced category via UI | JSON unique prefix, API fixture, UI deletion and state/ID cleanup | PASS | ELIGIBLE candidate pending student review; distinct delete operation, not API-only test |
| C-HW04-003 / NEW HW04 | FR-12 invalid session access | JSON dummy invalid token, browser reload and visible-menu observer | FAIL | SUPPLEMENTARY / EXCLUDE FROM REQUIRED COUNT pending review; transient DOM visibility signal is not proof of backend bypass |

Twelve technical candidates are the nine previously assessed eligible cases, C-TC-047, C-HW04-001 and C-HW04-002. C-TC-043/044/046/003-new remain supplementary. The two NEW HW04 cases do not impersonate HW02 IDs and need explicit student review before final selection. C-TC-002 is unimplemented: an empty category/product fixture was not established without risking the shared seed dataset. At least three assertion patterns are used: visibility/text, counts/state and keyboard focus. No test is expected-failure.

Original runtime services were offline. A separate disposable runtime under `hw04-local-runtime/fr14-close/eshop-sut` was copied without a database; its own backend seeded a fresh DB. Four key backend/frontend files had SHA-256 matches to the existing SUT clone. The previous runtime and original DB were not started/reset. The C-TC-003 guard accepts only two explicitly known runtime database paths and uses realpath checking; SQLite remains read-only.

### Three-browser execution and privacy

Latest same-version suite: 16 cases per browser, 12 PASS, 4 FAIL, 0 skip; total 48 executions, 36 PASS, 12 FAIL. Fail on each: C-TC-009, C-TC-043, C-TC-044 and C-HW04-003. The latter's observer detected a briefly visible admin category menu with a dummy invalid session before login reappeared; this is an UI access-control discrepancy, **not proof of successful API authorization or data exposure**. Its screenshot shows the later login screen; review the report and observer logic before a defect verdict.

- Chromium `reports/html/public/full/C-FR14/chromium/2026-12-05T05-02-33-968Z-LtPMBM/index.html`.
- Firefox `reports/html/public/full/C-FR14/firefox/2026-12-05T05-03-03-546Z-BaVxKO/index.html`.
- WebKit `reports/html/public/full/C-FR14/webkit/2026-12-05T05-03-39-371Z-8yXhja/index.html`.

All three reports were actually opened and banner visibility/ID/ISO timestamp/feature/browser verified. Each candidate report contains four screenshots, no video or standalone trace; all 12 screenshots were visually inspected and show the local demo UI without apparent credentials. HTML plus decoded embedded ZIP and Markdown error contexts were scanned for known seed passwords, JWT/API-key shapes and common local paths: zero matches in each latest report. This scan and visual inspection are not proof of safety for all secrets; student inspection before publication is required. Earlier raw reports remain local and may contain credentials/traces; do not publish. Redacted prompt log copy under `submission/public/` replaces local workspace/user path prefixes and known secret patterns while preserving original; it is a snapshot that requires completeness and privacy review before publication.

Read-only SQLite before/after each browser matched initial category IDs 1–3/names; final integrity check `ok`. Cleanup uses response IDs, with explicit manual intervention if response is lost. The three browsers were sequential and one worker per run; external writers would still invalidate snapshot assumptions.

### Checkpoint 3

No stage/commit/push. Proposed explicit project-relative paths: `automation/tests/C-FR14.spec.ts`, `automation/run-report.cjs`, `playwright.config.ts`, `test-data/C-FR14_pilot.json`, `supporting/FR14_eligibility_privacy.md`, `supporting/FR14_pilot_review.md`, `bugs/FR14-empty-category-draft.md`, `bugs/FR14-heading-draft.md`, `bugs/FR14-invalid-session-draft.md`, `ai/AI_Audit_Report.md`, `ai/AI-02_AI_Audit_Report_Working.docx`, `ai/prompt_log.md`. Review mixed history and privacy before staging; reports are ignored and must be deliberately selected after approval, never raw traces/runtime/backup. The generated public log is a separate review artifact, not a replacement for the original audit log. Proposed commit: `test(fr14): finalize category automation coverage and submission reports`.
