# Draft: forgot-password email input lacks HTML email validation

PENDING HUMAN REVIEW. Suggested severity low; priority medium. HW02 A-TC-003/A-TC-035 and A-R11 require an email input with native format validation. In the isolated runtime, open login → forgot password, enter the malformed HW02 input and submit. Expected HTML email validity rejection without proceeding. Observed input type `text` and no native email validation; the app stays at step 1 after a server error. See actual A-TC-003/035 HTML reports in the review. Do not infer that malformed accounts can be registered from this observation.

Screenshot evidence: [A-TC-003 masked browser capture](../reports/html/public/full/A-FR03/chromium/2026-12-05T06-07-35-844Z-zkijnV-redacted/index.html), under the case attachments. Inputs and OTP are masked; assertions provide the actual values or state. Browser: Chromium; additional Firefox and WebKit reports are listed in the review.


## Assertion screenshot — pending GitHub issue

Captured from the saved Chromium report (run started 2026-12-05 06:27:56.381 UTC); this is not a new test run. Full-size privacy inspection performed; final human review is pending.

- [A-TC-003 assertion](../evidence/screenshots/fr03/A-TC-003-chromium-assertion.png) — capture 2026-12-07T14:45:56.448Z.
