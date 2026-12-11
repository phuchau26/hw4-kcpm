# Draft: OTP length differs from FR-03

PENDING HUMAN REVIEW. Suggested severity medium; priority high. Requirement FR-03 and HW02 A-TC-001 require a six-digit demo OTP. In the isolated runtime, open login → forgot password, enter the unique registered test account, and request an OTP. Expected six digits and progression to step 2; observed a four-digit numeric OTP and progression. Browser evidence: A-TC-001 HTML execution reports, with OTP value withheld; see the review for report paths. Account is created for the run and removed afterward. This establishes format, not randomness or expiry; no security impact beyond the observed discrepancy is claimed.

Screenshot evidence: [A-TC-001 masked browser capture](../reports/html/public/full/A-FR03/chromium/2026-12-05T06-07-35-844Z-zkijnV-redacted/index.html), under the case attachments. Inputs and OTP are masked; assertions provide the actual values or state. Browser: Chromium; additional Firefox and WebKit reports are listed in the review.


## Assertion screenshot — pending GitHub issue

Captured from the saved Chromium report (run started 2026-12-05 06:27:56.381 UTC); this is not a new test run. Full-size privacy inspection performed; final human review is pending.

- [A-TC-001 assertion](../evidence/screenshots/fr03/A-TC-001-chromium-assertion.png) — capture 2026-12-07T14:45:56.148Z.
