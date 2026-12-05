# Draft: invalid session transiently displays admin menu — PENDING HUMAN REVIEW

- Requirement: SRS FR-12 restricts admin UI to authenticated admin; NEW HW04 case C-HW04-003 checks browser access with a dummy invalid session. It is not an HW02 case.
- Setup/reproduction: in isolated browser context, place an invalid dummy session token in admin local storage, reload admin UI and observe rendered menu until login returns.
- Expected: invalid session must not expose the category-management interface.
- Observed: the observer detected a visible category menu during startup, then login UI returned and the invalid token was removed; this happened in Chromium, Firefox and WebKit on 2026-12-05. This is preliminary UI evidence, not proof that protected data or API mutations were accessible.
- Evidence: actual HTML reports referenced in `supporting/FR14_eligibility_privacy.md`; failure screenshots show the eventual login screen, not the brief menu. Observer code and failure result are the direct automated observation; independent video review is not available in the public profile.
- Proposed severity/priority: low to medium pending student review of exposure and reproducibility; no confirmed security-impact claim or GitHub Issue.
