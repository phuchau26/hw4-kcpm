# FR14 pilot and candidate review — PENDING HUMAN REVIEW

## Runtime findings

Chromium login and category navigation verified using isolated seed admin. Category input placeholder `Tên danh mục mới`, button `Thêm mới`, row/cell and row-scoped button `Xóa` work. The exploratory probe created two uniquely named identical categories; both rows appeared. Clicking delete sent DELETE 200 with no native dialog; remaining probe data was removed. Duplicate prohibition is not specified in FR14, so this is observation, not a defect verdict. Source `frontend-admin/src/App.jsx` handlers call `fetchData` after create/delete and show an alert only on error; no success notification is implemented. C-TC-009 executed below confirmed empty-name POST. No complete delete-confirmation SRS oracle was established for FR14.

## Twelve candidates

All use isolated admin, fresh browser context and local runtime; source expected results and full procedures are in `HW02_C_test_basis.md` at lines 919–966. Setup/cleanup through API or SQLite is permitted only for test fixtures, with original UI action/assertion retained. `Danh mục`, category heading, input and add/delete controls were verified in Chromium; other locators and all Firefox/WebKit flows require verification. Unique suffixes adapt names to avoid collisions without changing input classes.

| ID / rule | Input and UI steps | Expected / assertions | Fixture, cleanup and limitation |
|---|---|---|---|
| C-TC-001 / C-R11–12 | Open category tab with known rows | UI ID/name list equals fixture | Snapshot isolated list; no mutation; wait for fetch |
| C-TC-002 / C-R13 | Open empty list | No fake rows, friendly empty illustration/message | Requires isolated empty category/product fixture and restore; not run |
| C-TC-003 / C-R11–12 | Open list | Each UI ID/name equals DB snapshot | Read-only DB snapshot; no mutation |
| C-TC-004 / C-R04 | Seed name containing markup, open list | Text rendered, no element/script execution | Insert unique payload and remove only that ID; safe environment |
| C-TC-005 / C-R06/09/10 | Enter unique `Thiết bị đeo C-FR14` + suffix; add | N→N+1, one new row; previous rows unchanged, visible after reload | Snapshot before, remove created ID; implemented |
| C-TC-009 / C-R08/20/21 | Leave name empty; submit | No request, inline error above submit, database unchanged | Snapshot before; cleanup new empty record; implemented, fails on POST |
| C-TC-014 / C-R06/08/09 | Enter `Phụ kiện & Cáp (USB-C)` with unique suffix; add | Accept and round-trip exact text | Delete created ID; UI adaptation of source create needs review |
| C-TC-015 / C-R06/08/09 | Enter `Điện thoại_日本語_🙂` with unique suffix; add | Accept, exact Unicode round-trip | Snapshot and remove ID; implemented |
| C-TC-016 / C-R04/06/10 | Enter safe markup text and open list | Escaped text, no script, only one new record | Unique payload, remove ID; source create path needs review |
| C-TC-041 / C-R01 | Login admin UI with ordinary test user | Denied; admin subsystem hidden | Isolated user credentials; no mutation; avoid account lock |
| C-TC-043 / C-R20/21 | Submit empty field | Required marker and inline error above submit | Snapshot and cleanup erroneous created row; may expose missing controls |
| C-TC-044 / C-R18 | Open category tab | Exactly one h1 describing category | DOM heading role; current source shows global `EShop Admin` h1 |

The 12 remain proposed: C-002, C-004 and C-014–016 require fixture/procedure review; no claim of 12 completed automation cases. IDs, input details, expectations and original requirements remain in HW02; avoid adopting UI actual behavior as oracle.

## Pilot implementation and results

`automation/tests/C-FR14.spec.ts` loads names from `test-data/C-FR14_pilot.json`, appends UUID for isolation, obtains admin credentials only through environment variables, uses a new Playwright context per case and API snapshots for setup/state verification. Cleanup selects only newly created matching IDs and uses the local admin token. C-TC-005 asserts new row, N+1, existing records and reload; C-TC-015 additionally exercises Unicode; C-TC-009 asserts no POST, unchanged state and inline error above action. Its bounded 1.5s network observation is needed to test absence of a request; it is not a UI sleep. Review risk: C-TC-009 cleanup identifies newly-created empty names by before/after difference, so no other concurrent actor may create empty categories; one worker does not prevent external actors. UUID changes exact historical name but preserves its non-empty/Unicode partition. No independent database file inspection was performed; API snapshots reflect backend state.

Chromium real run 2026-12-04T11:34:42.238Z: C-TC-005 PASS; C-TC-015 PASS; C-TC-009 FAIL because an empty POST was observed (expected no request). Failure screenshot, video and trace are in the sibling `-artifacts` directory of the report. The failing assertion stops before the unchanged-state and inline-error assertions; those aspects are not claimed verified. API after cleanup returned only three original categories. Preliminary cause is SUT validation: category form/handler lacks required-field validation; confirm by student review. No human verdict has been assigned.

## Reporting and reproducibility

Run `node automation/run-report.cjs C-FR14 chromium pilot` after supplying `HW04_ISOLATED_RUNTIME=yes`, `HW04_ADMIN_EMAIL` and `HW04_ADMIN_PASSWORD` as local environment variables; never commit those values. `node automation/run-report.cjs C-FR14 <chromium|firefox|webkit> probe` exercises only reporting. The runner creates a unique directory under ignored `reports/html/{pilot|probe}/C-FR14/<browser>/`, injects a visible banner into the genuine Playwright HTML and isolates artifacts per run. One probe per browser passed and its metadata banner was observed visible in a browser. These are not nine HW04 feature runs. Earlier simultaneous probe runs collided in shared test-results; runner now assigns unique artifact directories and the failed reports remain as evidence. Only C-FR14 pilot is implemented; other feature arguments intentionally reject pilot runs.

Student review: compare assertions to full HW02 procedure and SRS; inspect source and cleanup scope, environment isolation, screenshot/trace for C-TC-009, mutation concurrency, one-worker limitation, and report banner. Do not label AI commentary a human review. Suggested checkpoint once approved: `test(fr14): add category pilot and isolated HTML reports`; no commit has been made.

## AI self-review and refinement — 2026-12-04 (not human review)

### Oracle

SRS `eshop-sut/README.md:186–189` FR-14 says category name is mandatory and cannot be empty. FR-22 at 250–255 says errors are above submit; it does not prescribe exact wording or forbid a client sending a request which the backend rejects. HW02 basis `HW02_C_test_basis.md:96,132–133,927` adds C-R08/C-R21 and C-TC-009: reject empty, no state change, inline error above action, and **no request**. Therefore no-POST is retained as the original HW02 test oracle, distinguished from the narrower explicit SRS. No specific Vietnamese error text is specified. The test's `/bắt buộc|không được để trống/i` is a heuristic, not an authoritative text oracle, and can miss a valid differently worded message; review it before relying on that assertion.

### Code review: before and after

- C-TC-005/015 previously used `namePrefix + randomUUID`, compared old API rows and reloaded the UI; this supports the semantic name class, not exact input fidelity to the original unsuffixed strings. Their API snapshot is not an independent DB query. Placeholder and button selectors were runtime checked, but are not guaranteed stable; failure to obtain the response ID after a successful POST can leave a row, in which case manual inspection is required. Both tests now capture the actual POST response ID and refuse pre-existing IDs, delete only that ID, then compare the full post-cleanup snapshot with the pre-test snapshot. Assertions are still fail-fast for creation prerequisites.
- C-TC-009 previously used hard `expect(postSent).toBe(false)` before state, list and error checks; this caused the first failure to prevent collection of the remaining observations. Its old `after.filter(item => item.name === '' && !before...)` cleanup could delete another actor's newly created empty category. Now the response ID from this test's POST identifies the only deletion target, with a pre-existing-ID guard, and cleanup runs in `finally` with a snapshot equality assertion. Do not run against a shared or production environment. If a response is lost or malformed after server-side creation, cleanup cannot safely identify the row and may leave data; stop and inspect the isolated database. Setup, navigation and identification remain fail-fast; no assertion was marked expected-failure.
- Independent C-TC-009 checks now use `expect.soft` for request, API state, rendered row count and inline error. The 1.5-second response observation can miss a very late POST, and immediate `isVisible()` can miss delayed error rendering. In the second Firefox run, the unchanged-row-count assertion passed before the asynchronous list update, while the API already had four records: **a false-negative risk**, not proof the UI stayed unchanged. Future refinement should synchronize with relevant UI refresh and test non-request behavior without assuming a fixed message. Existing evidence suffices to observe the API-state discrepancy but does not prove all possible timing behaviors.
- The original failure screenshot shows three named rows and a new empty row. The original trace network records POST 200; the original video was found and duration inspected, but full playback was not successfully inspected. The earlier report remains unchanged.

### Re-execution and cleanup evidence

Three sequential browsers, one worker each, each ran C-TC-005 PASS, C-TC-015 PASS, C-TC-009 FAIL. C-TC-009: POST sent, HTTP 200, API count 3→4 in all three, with new IDs 21, 24, 27 respectively. Error locator found no matching visible message in all three. Chromium and WebKit also observed four rendered rows; Firefox's immediate row assertion passed and is inconclusive for the timing reason above. Before/after snapshots inside each cleanup completed without reported failure. After all runs, read-only SQLite integrity check was `ok` and direct query showed only baseline IDs 1, 2 and 3; this supports cleanup for this execution, not every possible failure mode.

- Chromium: `reports/html/pilot/C-FR14/chromium/2026-12-04T11-41-14-964Z-5btLnL/index.html`.
- Firefox: `reports/html/pilot/C-FR14/firefox/2026-12-04T11-41-22-833Z-tEWKf4/index.html`.
- WebKit: `reports/html/pilot/C-FR14/webkit/2026-12-04T11-41-29-868Z-zzmQgE/index.html`.

All three report banners were checked visible in a browser and contain student ID, run ISO timestamp, feature and browser. Failure screenshots, traces and videos are in their sibling `-artifacts` directories; these are pilot runs, not final feature runs. TypeScript `npx tsc --noEmit` passed.

### Defect evidence draft — awaiting student review

Requirement: FR-14 non-empty name, FR-22 error placement; original C-TC-009 adds no POST. In isolated admin UI, open Danh mục, leave name empty, click Thêm mới. Expected reject, unchanged list/storage, inline error above submit; HW02 additionally says no POST. Actual across three engines: POST 200, API count 3→4 and new empty-name row in persisted SQLite-backed API. Chromium/WebKit reported four rendered rows; Firefox immediate row observation is inconclusive. Matching inline text not detected; the heuristic cannot exclude a differently worded message. Screenshot/trace in each report's artifacts; the original screenshot independently shows empty row. No GitHub issue or student defect confirmation was made.

### Git checkpoint and review questions

Root `[REDACTED_WORKSPACE_PATH]/HW4`, branch `master`; numerous earlier tracked edits and untracked files predate this refinement. `node_modules/` and `reports/html/` are ignored by project `.gitignore`. The sibling `eshop-sut/` and `hw04-local-runtime/` (including the database backup) are untracked at the repository root and are **not** covered by the project `.gitignore`; never use `git add .` at HW4 root. Credentials must stay in local environment variables. Proposed narrow checkpoint paths, relative to project root: `package.json`, `package-lock.json`, `tsconfig.json`, `playwright.config.ts`, `automation/run-report.cjs`, `automation/tests/C-FR14.spec.ts`, `automation/probes/reporting.config.ts`, `automation/probes/reporting.probe.spec.ts`, `test-data/C-FR14_pilot.json`, `supporting/FR14_pilot_review.md`, `ai/AI_Audit_Report.md`, `ai/AI-02_AI_Audit_Report_Working.docx`, `ai/prompt_log.md`. Review dependencies and earlier mixed audit/log changes before staging; baseline reference documents are separately untracked and need an explicit submission decision. Reports are ignored and require a separate deliberate evidence policy. No staging or commit occurred. Suggested message: `test(fr14): add and refine data-driven category pilot tests`.

Student should explain why HW02 no-POST differs from SRS, why soft assertions still fail the test, why response ID is safer than name-based cleanup, how a missed response can leave a record, and why Firefox row timing plus the message regex can produce misleading results. Decide whether to approve the checkpoint and how to improve synchronization/validation-message oracle. ART009 remains PENDING HUMAN REVIEW.

## Checkpoint 1 refinement — AI self-review, pending student review

- **Validation before:** `getByText(/bắt buộc|không được để trống/i)` guessed wording not specified in FR-22. **After:** inspect nonempty form-local elements explicitly marked as `role=alert`, `aria-live`, `data-error`, `.error`, or `.text-red-600`; verify visibility and position before the submit control without prescribing exact words. Current category JSX (`frontend-admin/src/App.jsx:296–305`) exposes none of these. This is a heuristic semantic locator, not exhaustive: unmarked or externally placed valid feedback can be missed, and a form-local unrelated element bearing an error class could be mistaken for validation. The failure is reported as no matching region, not conclusive proof of all possible feedback absence.
- **UI sync before:** `toHaveCount(before.length)` could immediately pass before async refresh, seen in Firefox. **After:** take API snapshot, reload, revisit category tab, wait with Playwright assertions for every ID from that snapshot to render, then compare rendered IDs to original IDs. A successful API response alone is not treated as proof of rendering; if rows cannot render the test fails at synchronization instead of reporting a false pass. This checks the post-reload view, not the transient view immediately after submit.
- **Cleanup before:** returned response ID was deleted but a missing response did not provide a clear safety diagnosis. **After:** `assertSafeCleanup` removes only trusted new response IDs; if POST was sent but no response arrived, or state changed without a trusted ID, it raises `CLEANUP UNCERTAIN`, tells the operator to compare the isolated API/SQLite snapshot and inspect manually, and does not delete by name. It cannot guarantee cleanup of a late server mutation after a lost response. Do not restart/reset the original database.
- TypeScript check passed. Direct read-only SQLite snapshots before and after sequential runs were identical: IDs 1, 2, 3 with existing names; integrity check `ok`. Each test also compared its pre/post-cleanup API snapshots. No response-loss fault was injected, so the warning branch is code-reviewed but not experimentally verified.
- Latest pilot results on each of Chromium, Firefox and WebKit: C-TC-005 PASS, C-TC-015 PASS, C-TC-009 FAIL. All engines observed POST 200 and 3→4 API rows; after reload all four IDs rendered. Error-region candidate was not found. Three report banners were observed visible with student ID and timestamp. Full links and reproduction details are in `bugs/FR14-empty-category-draft.md`; all evidence is pending review.

### Git Checkpoint 1 (proposal only)

`git rev-parse --show-toplevel`: `[REDACTED_WORKSPACE_PATH]/HW4`; branch `master`; no `.gitignore` exists at Git root. Project `.gitignore` covers its own `node_modules`, reports, screenshots and common env files; it does **not** cover sibling `eshop-sut/` and `hw04-local-runtime/`, both untracked. Before broad staging, propose root patterns `/eshop-sut/`, `/hw04-local-runtime/`, `**/node_modules/`, `**/.env`, `**/.env.*`, `**/storage-state/`, `**/ms-playwright/`, `**/*.sqlite`, `**/*.sqlite-*`, `**/*.db`, `**/*.bak`, `**/*.tmp`, `**/test-results/`. Check existing tracked files and project requirements before applying patterns. The actual browser cache is outside Git. The project currently ignores `reports/html/*` and screenshots: these contain required evidence, so do not silently omit the final nine reports or required bug evidence. Review for secrets and deliberately publish selected final artifacts via an agreed non-ignored evidence destination or explicit `git add -f` paths after approval; pilot reports are not final nine runs.

Exact proposed stage paths relative to `23120252_HW04_AI_Automation_000/`: `package.json`, `package-lock.json`, `tsconfig.json`, `playwright.config.ts`, `automation/run-report.cjs`, `automation/tests/C-FR14.spec.ts`, `automation/probes/reporting.config.ts`, `automation/probes/reporting.probe.spec.ts`, `test-data/C-FR14_pilot.json`, `supporting/HW02_C_test_basis.md`, `supporting/FR14_pilot_review.md`, `bugs/FR14-empty-category-draft.md`, `ai/AI_Audit_Report.md`, `ai/AI-02_AI_Audit_Report_Working.docx`, `ai/prompt_log.md`. `automation/probes/browser-check.cjs`, `flows.cjs`, and `category-explore.cjs` are earlier exploratory probes excluded from this checkpoint; no secret-bearing file or runtime directory is included. Package/config and the pilot are untracked, so `git diff --stat` alone omits them. Existing audit/log files include prior unrelated session history: review their complete diff and exact untracked file contents before staging.

From the project directory, after student confirmation only:

```powershell
git add -- package.json package-lock.json tsconfig.json playwright.config.ts automation/run-report.cjs automation/tests/C-FR14.spec.ts automation/probes/reporting.config.ts automation/probes/reporting.probe.spec.ts test-data/C-FR14_pilot.json supporting/HW02_C_test_basis.md supporting/FR14_pilot_review.md bugs/FR14-empty-category-draft.md ai/AI_Audit_Report.md ai/AI-02_AI_Audit_Report_Working.docx ai/prompt_log.md
```

No files staged and no commit/push performed. Proposed message: `test(fr14): add and refine data-driven category pilot tests`.

Student should explain semantic-error locator limitations, why the UI assertion reloads and waits for IDs, how a lost response is reported without guessing ownership, what a no-POST HW02 oracle adds to FR-14, and how to preserve final reports while excluding sensitive runtime data. ART009, ART010 and ART011 await review.

## Batch 2 — pending human review

Checkpoint 1 was locally committed as `9ebb5d7953d3367cd8491ae4c400f9714a31f57a`; commit permission is not an artifact verdict. Four new original IDs, chosen from HW02 basis lines 919, 921, 932 and 962:

| Case | Design and evidence |
|---|---|
| C-TC-001 / C-R11–12 | Log in admin, open category tab, compare each row ID/name and count to current isolated API fixture. Non-empty fixture required. UI locators were exercised; API fixture is not independent persistence verification. |
| C-TC-003 / C-R11–12 | Same UI check against a read-only direct SQLite snapshot, with explicit `HW04_ISOLATED_SQLITE` constrained to the known runtime path. No mutation; test depends on Node's built-in `node:sqlite` availability (Node 24). |
| C-TC-014 / C-R06/08/09 | Fill JSON-sourced `Phụ kiện & Cáp (USB-C)` plus UUID, submit via UI; assert exact round-trip, one new row, retained old records and post-reload visibility. Response-ID cleanup and before/after snapshot reused from pilot. UUID is an adaptation preserving the intended character class, not the exact original name. |
| C-TC-044 / C-R18 | Open category tab, assert exactly one h1 and that its text contains `danh mục` case-insensitively. The keyword is a practical heuristic for 'describes category', not an exhaustive semantic oracle; human review is needed. |

Data resides in `test-data/C-FR14_pilot.json`; admin credentials are supplied via environment, never included in data. C-TC-003 uses a fresh SQLite read-only connection. Tests use independent browser contexts, one worker and sequential browser execution. C-TC-014's unique created ID is cleaned by the existing response-ID routine. The four cases were each run on Chromium: 001, 003, 014 passed; 044 failed. An initial AI-generated 044 assertion required an exact full heading, although HW02 specifies descriptive content rather than exact wording; it was changed to the documented category-term heuristic and all seven cases were rerun. C-TC-009's existing semantic error locator and response-loss cleanup limitations remain unchanged.

Final intermediate rerun: each of Chromium, Firefox and WebKit had **5 passed / 2 failed**. Pass: C-TC-001, 003, 005, 014, 015. Fail: C-TC-009 (empty category accepted) and C-TC-044 (h1 is `EShop Admin`, category heading is h2). The latter is a defect draft `bugs/FR14-heading-draft.md`; neither draft is a student-confirmed bug. C-TC-009's message-region detection remains heuristic and is not proof of every possible error presentation. Direct SQLite snapshots before and after the series were the same three original category IDs/names, integrity `ok`; individual cleanup checks also ran.

- Chromium: `reports/html/pilot/C-FR14/chromium/2026-12-04T12-01-26-897Z-luTQvt/index.html`.
- Firefox: `reports/html/pilot/C-FR14/firefox/2026-12-04T12-01-45-017Z-1YRdnP/index.html`.
- WebKit: `reports/html/pilot/C-FR14/webkit/2026-12-04T12-02-06-496Z-lVptAh/index.html`.

Each report banner was inspected visible with student ID, ISO run timestamp, feature and browser; each contains real results and failure attachments. These runs remain intermediate, not final nine runs. Review the SQLite path guard, fixture/oracle fidelity, use of a category keyword to approximate descriptive heading, UUID adaptation, failure traces, and cleanup on lost response. Proposed next checkpoint after student review: `test(fr14): add category listing and heading coverage`. No second commit made.

## Batch 2 AI self-review — 2026-12-04, pending human review

No test behavior or data was changed in this review; the prior seven-case reports remain applicable. The real Chromium DOM on the category tab contains exactly `h1: EShop Admin` and `h2: Quản lý Danh mục`, no other h1–h6 or `[role=heading]`. The previous screenshot shows both headings and category table. SRS FR-21 states one h1 describing each page; HW02 C-R18/C-TC-044 specifically says one h1 describing the category page. The h2 is a descriptive section heading, but not an h1; the SPA shell-vs-tab definition of page is unclear. The `headingPattern` keyword is not an authoritative semantic test: it could reject an appropriate synonym or accept unrelated text containing the keyword. Keep the current experimental assertion and failed results visible, but mark SRS interpretation and defect verdict unresolved until student/course review; see revised `bugs/FR14-heading-draft.md`.

`C-TC-001`: `login()` creates an isolated browser context through Playwright, logs in and navigates; then API snapshot provides current non-empty fixture. Each expected row is located by ID, name is checked and total row count compared. It tests more than page opening but API-as-oracle can share errors with UI and is not a predefined independent fixture; concurrent mutation between snapshot and rendering can yield an unreliable outcome. One worker does not stop external writers.

`C-TC-003`: `DatabaseSync(dbPath, {readOnly:true})` selects id/name and closes in `finally`; UI still asserts every row and count. Direct SQLite is appropriate for the original database-snapshot oracle, independent of API rendering. Path is checked against the expected isolated runtime path; this is a lexical guard, not a proof against junctions/symlinks nor proof of the running server's actual working directory. Read-only inspection in this review found SQLite and live API each had 3 matching rows, integrity `ok`; matching contents support but do not prove server/DB identity. The DB snapshot and subsequent UI rendering are not atomic if another actor writes. No original DB was opened by the test code; no cleanup required for these read-only tests.

`C-TC-014`: original input is exactly `Phụ kiện & Cáp (USB-C)`, expected non-empty accept and exact round-trip. UUID suffix preserves the special-character/non-empty objective but increases length and changes the exact input; HW02 C-GAP-R04 has no defined category length limit, so UUID is not a boundary-preserving substitute if an unknown length rule matters. Names need not be unique according to SRS; UUID reduces collisions for cleanup, rather than satisfying a stated uniqueness rule. Cleanup uses only the POST response ID checked against the before snapshot; response loss requires manual isolated-environment inspection. The current case is an adaptation rather than a literal reproduction; student should decide whether a second exact-name fixture is warranted later.

The original pilot C-TC-005/009/015 was not modified. Seven-case existing regression, report metadata and cleanup evidence from Batch 2 remain as recorded above; this review did not rerun a test suite because no test behavior changed. Error screenshot and trace artifacts exist for both failures; no new execution result is claimed.

### Batch 3 feasibility only

| ID | Objective and dependency | Preliminary feasibility / blocker |
|---|---|---|
| C-TC-002 | Empty list and friendly empty state; category/product empty fixture | Conditional: safely isolate and restore both tables without touching seed/original DB; do not reset shared runtime casually. |
| C-TC-004 | Safely render seeded markup as text without executing it | Conditional: unique inert payload, isolated fixture by API/DB, UI DOM assertion and response-ID cleanup. |
| C-TC-016 | Create markup via UI and verify safe render plus single mutation | Conditional: controlled payload and exact response-ID cleanup; ensure no unsafe script execution outside local sandbox. |
| C-TC-041 | Ordinary user cannot enter admin UI | Conditional: isolated user credentials/session, verify denial and no admin subsystem; avoid lockout and token leakage. |
| C-TC-043 | Required marker and inline error placement | Conditional: original no-POST/empty-name behavior and cleanup; no established error locator and SRS does not prescribe exact text. |

No reserve case selected: none of the five has been shown impossible; each requires the stated fixture or locator investigation. No Batch 3 scripts were written.

### Checkpoint 2 preparation

Git root `HW4`, branch `master`, HEAD `9ebb5d7953d3367cd8491ae4c400f9714a31f57a`; index was empty at inspection. Existing unrelated changes in `ai/template_mapping.md`, logging skill files and several untracked context/probe files predate this review and are excluded. Root `.gitignore` covers the sibling SUT/runtime and local databases; project ignore also excludes reports and screenshots, so final evidence must be deliberately selected and reviewed before publication. Pattern scan of proposed text files found no known seed passwords, JWT/API-key patterns or private-key headers; that scan is not an exhaustive privacy review. DOCX and trace/video may still include sensitive metadata and need inspection before publication.

From the project directory, **after separate student authorization**, proposed explicit paths:

```powershell
git add -- automation/tests/C-FR14.spec.ts test-data/C-FR14_pilot.json supporting/FR14_pilot_review.md bugs/FR14-heading-draft.md ai/AI_Audit_Report.md ai/AI-02_AI_Audit_Report_Working.docx ai/prompt_log.md
```

Inspect the full staged diff, including existing audit/log history, and review the DOCX before committing. Proposed message: `test(fr14): add category listing and heading coverage`. This review did not stage, commit or push. ART012 and ART013 remain pending student review.

Privacy check update: the working AI-02 DOCX contained no matches for a limited set of known credential/key patterns, which is not exhaustive. The Chromium C-TC-044 trace network data **does contain authentication-related patterns**; do not publish that trace unchanged. Review/redact sensitive fields and select an evidence-preservation method that still meets the assignment. No trace was staged.

## Final FR14 implementation batch — PENDING HUMAN REVIEW

Checkpoint 2: `6ae9db99fee5e2391acad99d2d848103672c8643`, seven files, local only. No artifact verdict changed. Source IDs in `HW02_C_test_basis.md:919–966` and requirements FR-12/14/21/22/24 remain the oracle.

Thirteen discovered tests: C-TC-001, 003, 004, 005, 009, 014, 015, 016, 041, 043, 044, 046, 047. C-TC-002 is not automated: making both category/product tables empty would modify existing shared seed state; a separately provisioned resettable SUT/database fixture was not established. C-TC-046 (button color, C-R17) replaces it. C-TC-047 (tab order, C-R19) is an additional reserve because C-TC-044's SPA-page interpretation is unresolved. Thus 12 cases other than C-TC-044 are implemented as candidate UI cases, subject to human review of limitations, not a claim of 12 approved cases.

- C-TC-004: API fixture creates unique inert local `<img>` markup; UI must render literal text, no img element or window sentinel; response-ID cleanup. C-TC-016 performs creation through UI and checks one mutation plus the same safe rendering. The payload can request only local `src=x`; no external endpoint. Accepting markup is not itself a vulnerability.
- C-TC-041: separate ordinary-user browser context, credentials from local environment, UI login and assertion that admin login remains and admin token/subsystem are absent. This does not replace backend authorization testing. An initial AI-generated version required an alert even though the oracle does not require one; it was changed to dismiss a possible dialog and check access state after login/network idle.
- C-TC-043: separate original UI marker/error-placement objective, not just C-TC-009's no-POST/state check; new empty record, if created, is cleaned by the actual response ID. Error locator searches semantic form-local regions; it may miss unmarked valid errors, so do not overstate its absence.
- C-TC-046: computed RGB channel comparisons approximate blue/red but do not fully classify all colors; student should review threshold semantics. C-TC-047 starts focus at category input and verifies Tab through add and each delete; this does not cover all earlier page focus targets, so full-page tab-order coverage remains a limitation. C-TC-014 appends UUID, preserving the special-character class but not exact length/input; C-TC-003 reads known isolated SQLite path read-only with a non-atomic snapshot; C-TC-044 remains a potential discrepancy, not a confirmed SRS defect.
- Cases use external JSON, separate browser contexts, one worker and response-ID cleanup. Assertion patterns include visibility/absence, text/value, counts/state, RGB and focus. Manual inspection is necessary if a POST succeeds but no trustworthy response ID reaches the client. C-TC-043 and C-TC-009 do not assert identical objectives despite shared invalid input.

TypeScript passed; Playwright lists 13 IDs, no `test.only`/`test.skip` found. New cases and reserves were individually exercised on Chromium; C-TC-043 failed and others passed. An initial C-TC-041 implementation assumed an alert and was corrected before full runs. All three full-suite runs executed 13 cases each: 10 passed, 3 failed, 0 skipped (39 executions total: 30 passed, 9 failed). Failures on each: C-TC-009 (empty accepted), C-TC-043 (marker/error-region check), C-TC-044 (heading heuristic; oracle unresolved). FR14 implementation is technically broad but final eligibility and FR09 readiness require student review of adaptations and partial C-TC-047 scope.

| Browser | Real full-suite report | Metadata |
|---|---|---|
| Chromium | `reports/html/full/C-FR14/chromium/2026-12-04T12-25-31-493Z-LgXK2E/index.html` | Banner visible: Run by 23120252, 2026-12-04T12:25:31.493Z, C-FR14, chromium |
| Firefox | `reports/html/full/C-FR14/firefox/2026-12-04T12-26-02-458Z-cMjXyG/index.html` | Banner visible: Run by 23120252, 2026-12-04T12:26:02.458Z, C-FR14, firefox |
| WebKit | `reports/html/full/C-FR14/webkit/2026-12-04T12-26-39-703Z-2T3QR2/index.html` | Banner visible: Run by 23120252, 2026-12-04T12:26:39.703Z, C-FR14, webkit |

Each was generated from real full-suite execution, not a probe. They are **local, provisional/intermediate**, despite the runner's `FULL` label, until 12-case eligibility and public-safe evidence are reviewed. Before series and after each engine, read-only SQLite showed only the same original IDs 1–3/names; final integrity `ok`. Traces and screenshots for each failure are attached locally.

Privacy blocker: a limited network-pattern scan identified authentication/cookie-related patterns in all nine failure traces (three per browser). HTML reports embed/attach run artifacts and may expose the same data. Screenshots and videos have not all been visually reviewed for secrets; report files and attachment paths may also reveal local paths. Do not publish the raw reports, screenshots, videos or traces. Preserve local originals, prepare separate redacted/excluded copies without changing statuses or timestamps, and verify them before public release; this has not yet been done. No evidence has been pushed, and project ignore rules still exclude generated reports. This is a submission/publication blocker, not a fabricated sanitized deliverable.

Proposed Checkpoint 3 after student review: `test(fr14): complete data-driven category automation suite`. Scope candidate: `automation/tests/C-FR14.spec.ts`, `automation/run-report.cjs`, `test-data/C-FR14_pilot.json`, `supporting/FR14_pilot_review.md`, both FR14 bug drafts, `ai/AI_Audit_Report.md`, `ai/AI-02_AI_Audit_Report_Working.docx`, `ai/prompt_log.md`; review exact diff and sensitive content before staging. No third commit or push. Remaining key decisions: resolve 044 oracle, assess 047 partial scope and 046 color heuristic, fix/export evidence safely, and choose whether C-TC-002 merits an isolated environment later. Do not count API-only auth as a UI case.
