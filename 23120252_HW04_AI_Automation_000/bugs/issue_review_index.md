# GitHub issue review index — drafts, NOT published

All classifications are evidence-based working assessments, not student-confirmed defects or authorization to publish. Each linked draft contains reproduction context, expectation, observation and evidence; selected screenshots require privacy review.

| Draft | Working classification | Requirement / case | Expected vs observed | Evidence / limitation |
|---|---|---|---|---|
| [FR03-otp-length-draft.md](FR03-otp-length-draft.md) | Observed discrepancy | FR-03 / A-TC-001 | numeric OTP length expected 6; observed 4 | assertion screenshot and three reports; randomness unproven |
| [FR03-email-format-draft.md](FR03-email-format-draft.md) | Observed discrepancy | FR-22 / A-TC-003 | email input expected email; actual text | assertion screenshot; browser validation consequence requires full report |
| [FR03-confirm-field-draft.md](FR03-confirm-field-draft.md) | Observed discrepancy | FR-03 / A-TC-035 | two password inputs expected; one observed | assertion screenshot; mismatch behavior not tested |
| [FR03-heading-draft.md](FR03-heading-draft.md) | Observed discrepancy | FR-21 / A-TC-037 | one h1 expected per page; zero at both steps | two assertion screenshots; language/color have separate limitations |
| [FR03-error-placement-draft.md](FR03-error-placement-draft.md) | Potential discrepancy | FR-22 / A-TC-002/004/036 | in-page error above submit expected; locator found none | locator cannot establish absence of every possible error markup |
| [FR03-password-policy-draft.md](FR03-password-policy-draft.md) | Potential discrepancy | FR-01/03 password policy | policy expected; rejection differs | diagnostic classes confounded; inspect draft for observed controls |
| [FR03-positive-color-draft.md](FR03-positive-color-draft.md) | Potential discrepancy | FR-21 / A-TC-037 | positive action should be blue; heuristic failed | RGB heuristic and semantics need review |
| [FR03-step-navigation-draft.md](FR03-step-navigation-draft.md) | Potential discrepancy | FR-03 / A-TC-034 | step indicator/navigation required; selected indicator absent | locator coverage uncertain |
| [FR09-checkout-structure-draft.md](FR09-checkout-structure-draft.md) | Potential discrepancy | FR-21/23 / B-TC-036 | heading/breadcrumb expected; locator failure | breadcrumb landmark locator may miss other structures |
| [FR09-minimum-boundary-draft.md](FR09-minimum-boundary-draft.md) | Observed discrepancy | FR-09 / B-TC-014 | threshold acceptance expected; exact minimum rejected | three reports; inspect screenshots and fixture |
| [FR09-percentage-calculation-draft.md](FR09-percentage-calculation-draft.md) | Observed discrepancy | FR-09 / B-TC-001 | SAVE10 400000 expected 40000 discount and 360000 total; actual differs | three reports; integer example avoids rounding issue |
| [FR14-empty-category-draft.md](FR14-empty-category-draft.md) | Observed discrepancy | FR-14 / C-TC-009 | empty category rejected expected; creation observed | three reports; HW02 no-POST expectation is additional to SRS |
| [FR14-heading-draft.md](FR14-heading-draft.md) | Potential discrepancy | FR-21 / C-TC-044 | descriptive h1 expected; admin shell h1 and category h2 observed | meaning of page and keyword heuristic need interpretation |
| [FR14-invalid-session-draft.md](FR14-invalid-session-draft.md) | Observation | FR-12 / C-HW04-003 | invalid session should not retain admin access; transient UI observed | not proof of protected data access or authorization failure |

Observed discrepancy means a specific mismatch is supported by cited reports; confirmation and issue publication remain student decisions. GitHub returned zero issues during this review. Do not infer production impact, defect severity or acceptance from an assertion alone.
