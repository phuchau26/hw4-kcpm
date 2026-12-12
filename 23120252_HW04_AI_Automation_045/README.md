# HW04 — Automation Testing

Playwright automation for the three EShop web features selected in HW02: **FR-03** forgot/reset password (Pool A), **FR-09** discount coupons (Pool B), and **FR-14** category management (Pool C). The SUT SRS is the EShop `README.md` at baseline `85af3ba875c88283615e22cb108f13e2fccaf0e9`; related requirements include FR-01, FR-12, FR-21–23 where identified in the [coverage matrix](supporting/final_automation_coverage.md). Mobile is outside scope.

## Status and evidence

There are 45 implemented case IDs (16/13/16), each executed in three browsers in the historical baseline: 135 executions, 80 PASS, 55 FAIL, 0 SKIP. A failed automation assertion is not automatically a confirmed SUT defect. AI's internal candidate assessment is FR03 9, FR09 12, FR14 12; B-TC-015 has a partial monetary oracle and the matrix lists it separately. This classification is not a student/lecturer eligibility decision; 36 full-oracle cases have not been established. See [coverage](supporting/final_automation_coverage.md), [technical audit](supporting/final_technical_audit.md), and [evidence manifest](supporting/evidence_manifest.md). Some audit text describes earlier stages; use its dated sections for historical context.

## Stack and preparation

Node.js (historical runtime v24.11.0), npm, TypeScript, Playwright Test, Chromium, Firefox and WebKit. The SUT uses React/Vite frontends, an Express API, and SQLite. From this directory:

```powershell
npm ci
npx playwright install chromium firefox webkit
```

Installation commands are standard but **not rerun during this documentation session**. Existing dependencies and browsers were used in historical executions. Use a disposable isolated copy of EShop. The backend initializes/reseeds its SQLite database on startup; never point it at the original database. Historical copy layout is `../hw04-local-runtime/fr14-close/eshop-sut`, with API on 3000, web on 5173, admin on 5174. Follow the SUT's `setup_guide.md`; preparing a replacement runtime on a different machine is not yet verified. Each suite checks isolation; FR03/FR09 require the exact SQLite path hard-coded in the scripts. Do not assume Cloud can execute without recreating that layout and isolated credentials.

Set environment variables locally without committing their values:

```powershell
$env:HW04_ISOLATED_RUNTIME = 'yes'
$env:HW04_ISOLATED_SQLITE = (Resolve-Path '../hw04-local-runtime/fr14-close/eshop-sut/backend/database.sqlite').Path
# Set HW04_USER_EMAIL and HW04_USER_PASSWORD for FR09.
# Set HW04_ADMIN_EMAIL and HW04_ADMIN_PASSWORD for FR14.
# C-TC-041 additionally requires isolated ordinary-user credentials.
```

Credential variables must contain only accounts in the disposable runtime. The setup above is documented from code and prior runs; it was **not executed in this documentation session**. Consult the scripts for exact prerequisites and do not put secrets in reports or Git.

## Execution

External data: `test-data/A-FR03_batch1.json`, `B-FR09_batch1.json`, `C-FR14_pilot.json`; the coverage matrix maps source case IDs and test objectives. FR03 creates unique accounts, FR09 unique product/coupon fixtures, and FR14 tracks category IDs. Setup may use API/SQLite and UI performs the tested actions; cleanup refuses uncertain identity rather than deleting unrelated rows. One worker is configured because the database is shared.

```powershell
# Listing only, no test execution:
npx playwright test --list
# One browser/run at a time; use firefox or webkit in place of chromium:
node automation/run-report.cjs A-FR03 chromium full public
node automation/run-report.cjs B-FR09 chromium full public
node automation/run-report.cjs C-FR14 chromium full public
```

The report commands are the existing historical runner and were **not rerun in this documentation session**. They execute tests and require the isolated SUT and variables above. `public` disables trace/video but is not a privacy guarantee. Each invocation creates a fresh timestamped HTML report under `reports/html/public/full/<feature>/<browser>/`, with student ID and ISO timestamp. Prior checked copies and attachments are linked in [evidence manifest](supporting/evidence_manifest.csv). Raw authentication-related evidence must stay local. Reports and screenshots still require student privacy review.

## AI and remaining work

The student instructed and reviewed AI work; AI generated and refined scripts and documentation. Confirmed decisions and limitations are in [AI Audit](ai/AI_Audit_Report.md), working AI-02 and prompt log (local working copy, excluded pending privacy review). AI-03 personal confirmation, date and signature remain for the student. [AI critique](ai/AI_Critique.md) is an AI-assisted draft for student review. Remaining tasks include review of result/eligibility claims, report privacy and any correction of already-synchronized information, GitHub issues with screenshot evidence if approved, a genuine Vietnamese demo, student self-assessment, and final submission packaging. No issue, video or ZIP is created by this documentation step.

## Submission links and current proposed self-assessment

- Public repository: https://github.com/phuchau26/hw4-kcpm
- Demo video: **PENDING** — the student must record the required Vietnamese video and provide an unlisted YouTube link.
- GitHub Issues and screenshots of issue pages: **PENDING**, if defects are approved for publication. The `bugs/review/` files are unpublished review records and must not be presented as GitHub Issues.
- Historical test execution: 2026-12-05; 3 features, 45 case IDs, 135 browser executions, 80 PASS, 55 FAIL, 0 SKIP across Chromium, Firefox and WebKit. FAIL is an assertion outcome, not a confirmed defect count; confirmed published bug count is not established.
- The proposed filename score is **045/100**, derived from the review proposal below; this is not a student-approved score.

| Official criterion | Maximum | Proposed score |
|---|---:|---:|
| Task 1 — Feature A | 25 | 12 |
| Task 1 — Feature B | 25 | 17 |
| Task 1 — Feature C | 25 | 16 |
| Task 2 — Demo video | 15 | 0 |
| Agent Skills | 10 | 0 |
| Total | 100 | 45 |

The student must decide the final score. The assignment warns that missing a required document results in zero. The AI-03 form and personal declaration are unsigned; ART025 and privacy review remain pending. This folder is a review copy, not a completed or approved submission.

## Previous self-assessment notes — student action required

| Rubric item | Student score | Evidence / student rationale |
|---|---:|---|
| Automation scripts, data and review | PENDING | Coverage matrix and feature reviews |
| Browser reports and defect evidence | PENDING | Evidence manifest and bug drafts; privacy review pending |
| Demo and authorship | PENDING | Actual student recording/link required |
| AI audit, critique and Agent Skill | PENDING | AI-02, critique draft, skill sources; student review required |
| Documentation, repository and submission | PENDING | Quality audit, public Git history, final ZIP not yet prepared |

Scores and grading weights must be filled by the student against the official rubric; this table does not claim a grade. AI Audit currently records 25 IDs: 5 VALID, 19 INCOMPLETE, 0 INVALID and 1 PENDING HUMAN REVIEW (ART025). ART024 VALID accepts the screenshot artifact only, not technical eligibility, defect confirmation or privacy clearance.
