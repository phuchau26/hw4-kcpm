# HW04 — Main technical report (working draft)

This Markdown overview and the [LaTeX source](latex/main.tex) document the same historical baseline. Student review and submission tasks remain open; this is not a declaration that the assignment is complete.

## Objectives, SUT and traceability

The assignment retains the HW02 web features FR-03 (forgot/reset password), FR-09 (coupon) and FR-14 (category administration). SRS FR-01, FR-12, FR-21–23 are consulted where relevant; mobile is excluded. EShop at baseline `85af3ba` comprises React/Vite web/admin clients, Express API and SQLite. [Coverage matrix](../supporting/final_automation_coverage.md) connects the SRS/HW02 case, objective, data, execution and assessment; [feasibility](../supporting/automation_feasibility.md) is an initial analysis of 127 cases, not proof they all execute.

## Design and implementation

Playwright TypeScript uses external JSON for the three feature suites. Fixtures create identifiable isolated users/products/coupons/categories. API and SQLite are used for preparation and state checks; UI actions are executed in the browsers. Tests use one worker. Assertions cover visibility/count/text, type/state, API/database and focus/network as applicable. Roles/names are preferred when supported; some selectors, colors and error-location oracles remain uncertain. Hard assertions enforce prerequisites; soft assertions allow independent evidence collection. Category cleanup is based on verified IDs and stops with an explicit warning when POST identity is uncertain. Prior integrity/snapshot checks cover only the tables and runs documented in the reviews.

## Historical execution results

| Feature | IDs | Chromium PASS/FAIL | Firefox PASS/FAIL | WebKit PASS/FAIL |
|---|---:|---:|---:|---:|
| FR03 | 16 | 6/10 | 6/10 | 5/11 |
| FR09 | 13 | 9/4 | 9/4 | 9/4 |
| FR14 | 16 | 12/4 | 12/4 | 12/4 |

The nine actual reports contain 135 executions, 80 PASS, 55 FAIL and 0 SKIP. See the [per-execution evidence manifest](../supporting/evidence_manifest.csv). FAIL denotes assertion outcome, not an automatic confirmed SUT defect. AI's internal assessment recorded 9 FR03, 12 FR09 and 12 FR14 candidates, with B-TC-015's monetary oracle partial and separately identified in the matrix. Neither script counts nor those assessments prove 36 fully eligible cases; case-by-case review remains necessary.

## Defects, limitations and isolation

FR14 C-TC-009 observed creation of an empty category where validation was expected. FR09 percentage calculation and minimum boundary, and FR03 OTP length/confirmation/email type, have defect drafts in `bugs/`; check requirement and report evidence for each claim. Color, heading, focus and session observations have stated limitations. FR03 policy diagnostic variants contain confounding characteristics; WebKit focus behavior has not been checked across alternative configurations. Backend initialization can reset SQLite; run only against the designated disposable copy. Cleanup refuses uncertain identity rather than deleting unknown data.

## AI assistance, review and privacy

Student instructions and decisions are distinct from AI edits. The 23 AI artifacts have 4 VALID and 19 INCOMPLETE decisions; the verdicts do not automatically approve every test, result, eligibility claim or public report. See [audit](../ai/AI_Audit_Report.md), [critique draft](../ai/AI_Critique.md), and [prompt log](../ai/prompt_log.md). AI-03 signature/date are student responsibilities. Report data and screenshots underwent preliminary scanning and inspection, but no absolute privacy guarantee follows. Some report copies were pushed before final human privacy review; privacy review and any remediation remain open. Raw authentication traces stay local.

## Conclusion and outstanding work

The implementation and execution evidence are real, but complete-oracle coverage, privacy acceptance, genuine demo video, issue publication, self-assessment and final packaging remain unresolved. Eight history commits changed test scripts; `114741c` is the later documentation/evidence synchronization commit. Setup and execution commands, with verification status, are in the [README](../README.md). This documentation session did not rerun the full suite, stage, commit, push, create issues, or produce a video or ZIP.
