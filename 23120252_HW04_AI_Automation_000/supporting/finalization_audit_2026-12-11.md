# HW04 finalization audit — 2026-12-11 (working review)

## Rubric and coverage

| Requirement | Status | Evidence / limitation |
|---|---|---|
| HW02 web features A/B/C | VERIFIED COMPLETE | FR03, FR09, FR14; `feature_selection.md` and three suites. |
| 12 converted cases per feature, external data, assertions | COMPLETE WITH LIMITATIONS | 16/13/16 implemented IDs; `test-data/*batch1.json`, `C-FR14_pilot.json`; internal AI assessment 9 FR03, 12 FR09, 12 FR14 candidates, plus B-TC-015 partial oracle recorded separately. This assessment is not the rubric itself and does not prove 36 full-oracle cases. Historical documents differ on whether partial case is included; do not total it twice. |
| Three browsers, nine HTML reports | COMPLETE WITH LIMITATIONS | Nine report JSON archives parsed 2026-12-11: 135 executions, 80 PASS, 55 FAIL, 0 SKIP. Report metadata identifies student and ISO time. Historical runs 2026-12-05; no rerun. Privacy review pending. |
| Fixtures, cleanup and isolation | COMPLETE WITH LIMITATIONS | Tests require designated runtime; IDs/markers and snapshots protect fixtures. FR14 cleanup fails visibly on uncertain POST identity. Historical FR03/FR09 hashes cover users/products/coupons/coupon_usage/orders only; SQLite integrity `ok` in recorded runs. No new database check was executed. Backend startup can reseed DB. |
| Eight script commits | VERIFIED COMPLETE | `git log -- '*.spec.ts'`: 9ebb5d7, 6ae9db9, 59951c7, 4d4f3ea, a19ff95, 47070b0, 282b43b, 668ead5. |
| Audit and critique | PENDING HUMAN REVIEW | 24 IDs, 5 VALID, 19 INCOMPLETE, zero pending. AI-02 form has template fields/signature pending; critique is AI-assisted draft for student review. 16 older wording mismatches reconciled with Markdown without changing verdict/reason/fix. |
| Defects/issues | PENDING HUMAN REVIEW | 14 draft files classified in `bugs/issue_review_index.md`; no GitHub issue as of check. Separate defect confirmation from assertion FAIL. |
| Demo video, authorship, self-assessment | NOT STARTED | `demo/README.md` and `demo/demo_plan.md`: student must perform genuine recording and own self-assessment. |
| Final ZIP | NOT STARTED | `submission/submission_manifest.md`; final packaging waits for student actions and privacy review. |

## Privacy audit

Repository `phuchau26/hw4-kcpm` is public, `master` HEAD `2faeca4`. A pattern-based scan of unique textual historical Git blobs found student name and local path patterns in earlier blobs; email patterns also occurred, including a student-address path and synthetic example.invalid fixtures. It did not flag JWT or GitHub token patterns in scanned plain blobs. This scan excludes PDF/DOCX/images and compressed embedded report data, and cannot establish secret absence. The repository has already published historical personal data; no history rewrite or public deletion was attempted. Prior nine report copy comparisons/redaction are documented in `evidence_manifest.md`; human privacy review remains a release gate. Never publish raw authentication traces, DB, .env, isolated credentials, node_modules or backups.

## Git and reconciliation

HEAD and origin matched `2faeca40d44c529386c5e95a6af9e50728bfd11b` at start. Existing personal/local changes were preserved; no stage, commit or push. `AI_Audit_Report.md` and AI-02 DOCX matched all 24 artifact IDs and all five columns after whitespace normalization after the 16 wording corrections. Review timestamps and existing student verdicts preserved. ART024 VALID is limited to evidence artifact and does not approve defects, eligibility or privacy. New documentation remains student-review material; no new human verdict inferred.

## Remaining blockers

FR03 full-oracle eligibility below internal target, B-TC-015 rounding unspecified, policy diagnostic confounding, WebKit focus configuration not independently verified; human privacy decisions, issue approval/screenshots, real video, self-assessment and final ZIP remain open. The 23-artifact statements in dated sections of old reviews are historical; current audit has 24.
