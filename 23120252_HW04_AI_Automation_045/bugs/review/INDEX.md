# FR03 / FR09 / FR14 — defect review records

All records are unpublished review drafts. The source runs are historical; no new tests were run. Status and priority require human decision.

| Record | Case | Classification | Main limitation |
|---|---|---|---|
| [FR03-confirm-field](FR03-confirm-field.md) | A-TC-035 | Potential SUT discrepancy | Control count does not prove mismatch handling or a successful reset. |
| [FR03-email-format](FR03-email-format.md) | A-TC-003 | Potential SUT discrepancy | Attribute assertion establishes type, not all downstream validation behavior. |
| [FR03-error-placement](FR03-error-placement.md) | A-TC-002, A-TC-004, A-TC-036 | Locator/assertion limitation | Selector does not cover every valid error markup; absence is not proved. |
| [FR03-heading](FR03-heading.md) | A-TC-037 | Potential SUT discrepancy | Screenshots establish reported h1 counts, not all color/language requirements. |
| [FR03-otp-length](FR03-otp-length.md) | A-TC-001 | Potential SUT discrepancy | Length alone does not establish randomness or expiry; no OTP value is disclosed. |
| [FR03-password-policy](FR03-password-policy.md) | A-HW04-001, A-HW04-004–007 | Insufficient evidence | Diagnostic claims of reset success, password change and cleanup are NOT VERIFIED; missing confirmation and alert-text heuristics confound interpretation. |
| [FR03-positive-color](FR03-positive-color.md) | A-TC-037 | Locator/assertion limitation | Color classification heuristic may misclassify; visual and semantic interpretation require review. |
| [FR03-step-navigation](FR03-step-navigation.md) | A-TC-034 | Locator/assertion limitation | Alternative visual or accessible progress indicators may be missed; no authorization claim. |
| [FR09-checkout-structure](FR09-checkout-structure.md) | B-TC-036 | Potential SUT discrepancy | Breadcrumb locator covers only named navigation landmarks; screenshot alone does not establish DOM semantics. |
| [FR09-minimum-boundary](FR09-minimum-boundary.md) | B-TC-014 | Potential SUT discrepancy | A source > comparison is a plausible cause, not independently proven by the screenshot; no order is submitted. |
| [FR09-percentage-calculation](FR09-percentage-calculation.md) | B-TC-001, B-TC-030 | Potential SUT discrepancy | Integral example avoids rounding ambiguity; source formula is a hypothesis and no order completion is asserted. |
| [FR14-empty-category](FR14-empty-category.md) | C-TC-009 | Potential SUT discrepancy | SRS does not itself ban a safely rejected POST; error-region locator cannot establish all possible feedback markup. Snapshot covers categories, not whole database. |
| [FR14-heading](FR14-heading.md) | C-TC-044 | Locator/assertion limitation | Whether the selected SPA section is a separate page remains interpretive; keyword heuristic is not a complete semantic oracle. |
| [FR14-invalid-session](FR14-invalid-session.md) | C-HW04-003 | Insufficient evidence | Transient menu is not proof of protected data access or authorization bypass; no independent video evidence. |
