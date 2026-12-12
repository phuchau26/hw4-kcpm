# HW04 — Main technical report (working draft)

This Markdown overview and the accompanying [PDF report](main_report.pdf) document the same historical baseline. Student review and submission tasks remain open; this is not a declaration that the assignment is complete.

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

Student instructions and decisions are distinct from AI edits. The 25 AI artifacts comprise 5 VALID, 19 INCOMPLETE and 1 PENDING HUMAN REVIEW decision; the verdicts do not automatically approve every test, result, eligibility claim or public report. See [audit](../ai/AI_Audit_Report.md), [critique draft](../ai/AI_Critique.md), and prompt log (local working copy; excluded pending privacy review). AI-03 signature/date are student responsibilities. Report data and screenshots underwent preliminary scanning and inspection, but no absolute privacy guarantee follows. Some report copies were pushed before final human privacy review; privacy review and any remediation remain open. Raw authentication traces stay local.

## Conclusion and outstanding work

The implementation and execution evidence are real, but complete-oracle coverage, privacy acceptance, genuine demo video, issue publication, self-assessment and final packaging remain unresolved. Eight history commits changed test scripts; `2faeca4` is the current committed evidence checkpoint. Setup and execution commands, with verification status, are in the [README](../README.md). The current finalization session did not rerun the suite, stage, commit, push, create issues, or produce a video or ZIP.

## Independent case-by-case technical classification

This assessment is distinct from historical browser outcomes, the original rubric and existing AI eligibility decisions. FULL does not mean PASS, and FAIL does not by itself confirm a SUT defect. See the consolidated review matrix for source references, assertions and limitations.

| Feature | Case ID | Chromium | Firefox | WebKit | Independent classification |
|---|---|---|---|---|---|
| A-FR03 | A-TC-001 | FAIL | FAIL | FAIL | PARTIAL |
| A-FR03 | A-TC-002 | FAIL | FAIL | FAIL | PARTIAL |
| A-FR03 | A-TC-003 | FAIL | FAIL | FAIL | PARTIAL |
| A-FR03 | A-TC-004 | FAIL | FAIL | FAIL | PARTIAL |
| A-FR03 | A-TC-034 | FAIL | FAIL | FAIL | PARTIAL |
| A-FR03 | A-TC-035 | FAIL | FAIL | FAIL | PARTIAL |
| A-FR03 | A-TC-036 | FAIL | FAIL | FAIL | PARTIAL |
| A-FR03 | A-TC-037 | FAIL | FAIL | FAIL | PARTIAL |
| A-FR03 | A-TC-038 | PASS | PASS | FAIL | PARTIAL |
| A-FR03 | A-HW04-001 | FAIL | FAIL | FAIL | PARTIAL |
| A-FR03 | A-HW04-002 | PASS | PASS | PASS | FULL |
| A-FR03 | A-HW04-003 | PASS | PASS | PASS | FULL |
| A-FR03 | A-HW04-004 | FAIL | FAIL | FAIL | SUPPLEMENTARY |
| A-FR03 | A-HW04-005 | PASS | PASS | PASS | SUPPLEMENTARY |
| A-FR03 | A-HW04-006 | PASS | PASS | PASS | SUPPLEMENTARY |
| A-FR03 | A-HW04-007 | PASS | PASS | PASS | SUPPLEMENTARY |
| B-FR09 | B-TC-001 | FAIL | FAIL | FAIL | FULL |
| B-FR09 | B-TC-002 | PASS | PASS | PASS | FULL |
| B-FR09 | B-TC-003 | PASS | PASS | PASS | FULL |
| B-FR09 | B-TC-009 | PASS | PASS | PASS | FULL |
| B-FR09 | B-TC-013 | PASS | PASS | PASS | FULL |
| B-FR09 | B-TC-014 | FAIL | FAIL | FAIL | PARTIAL |
| B-FR09 | B-TC-004 | PASS | PASS | PASS | PARTIAL |
| B-FR09 | B-TC-015 | PASS | PASS | PASS | PARTIAL |
| B-FR09 | B-TC-023 | PASS | PASS | PASS | FULL |
| B-FR09 | B-TC-024 | PASS | PASS | PASS | FULL |
| B-FR09 | B-TC-030 | FAIL | FAIL | FAIL | FULL |
| B-FR09 | B-TC-031 | PASS | PASS | PASS | FULL |
| B-FR09 | B-TC-036 | FAIL | FAIL | FAIL | PARTIAL |
| C-FR14 | C-TC-005 | PASS | PASS | PASS | PARTIAL |
| C-FR14 | C-TC-009 | FAIL | FAIL | FAIL | PARTIAL |
| C-FR14 | C-TC-015 | PASS | PASS | PASS | PARTIAL |
| C-FR14 | C-TC-014 | PASS | PASS | PASS | FULL |
| C-FR14 | C-TC-001 | PASS | PASS | PASS | PARTIAL |
| C-FR14 | C-TC-003 | PASS | PASS | PASS | PARTIAL |
| C-FR14 | C-TC-044 | FAIL | FAIL | FAIL | SUPPLEMENTARY |
| C-FR14 | C-TC-004 | PASS | PASS | PASS | FULL |
| C-FR14 | C-TC-016 | PASS | PASS | PASS | FULL |
| C-FR14 | C-TC-041 | PASS | PASS | PASS | FULL |
| C-FR14 | C-TC-043 | FAIL | FAIL | FAIL | PARTIAL |
| C-FR14 | C-TC-046 | PASS | PASS | PASS | SUPPLEMENTARY |
| C-FR14 | C-TC-047 | PASS | PASS | PASS | PARTIAL |
| C-FR14 | C-HW04-001 | PASS | PASS | PASS | FULL |
| C-FR14 | C-HW04-002 | PASS | PASS | PASS | FULL |
| C-FR14 | C-HW04-003 | FAIL | FAIL | FAIL | SUPPLEMENTARY |

Classification totals: FR03 2 FULL / 10 PARTIAL / 4 SUPPLEMENTARY; FR09 9 / 4 / 0; FR14 6 / 7 / 3. These are independent technical assessments, not student approval or a rubric score. Historical diagnostic scripts without raw execution output remain NOT VERIFIED.
