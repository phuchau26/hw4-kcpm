# Validation

| Check | Result | Evidence / limit |
|---|---|---|
| Skill frontmatter/name | PASS | `quick_validate.py`: Skill is valid; node `--check` passed |
| Codex skill discovery | PASS | actual child Codex reported named skill discovered; separate local transcript |
| Agent execution of full workflow | NOT VERIFIED | child read-only sandbox denied `CreateProcessAsUserW`; no feature executed by child |
| Requirement trace / plan | PARTIAL | A-TC-003, HW02/coverage referenced; source SRS exact type wording not asserted |
| Selected Playwright test | PASS | three reports each contain one actual test |
| Browser projects | PASS | Chromium, Firefox, WebKit executed sequentially |
| Oracle | PARTIAL | heading, visibility, type attribute checked; native invalid-input behavior is not asserted |
| Reporting | PASS | three redacted report copies; banners show student ID, timestamp, feature, case and browser |
| Cleanup / isolation | PARTIAL | frontend-only copy; no backend/DB started. Dependency junction can update cache; no full database snapshot taken |
| Privacy | PARTIAL | screenshot mask visually checked; report path/email/JWT patterns scanned after redaction; human privacy review pending |
| Reuse on another feature | NOT VERIFIED | no other feature executed |
| Skill video | NOT VERIFIED | student must record actual demonstration |

Failure-path guard: running helper against the submission folder without `.hw04-disposable` failed before starting Playwright (exit 1). The marker is not a security boundary. Test FAIL on three browsers is intentional evidence of the observed UI mismatch, not an expected-failure annotation.
