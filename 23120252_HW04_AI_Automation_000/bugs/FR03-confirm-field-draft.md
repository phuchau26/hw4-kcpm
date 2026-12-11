# Draft: reset form lacks password confirmation field

PENDING HUMAN REVIEW. Suggested severity medium; priority high. FR-03 and HW02 A-TC-035 require new-password and confirmation inputs. In the isolated runtime, request an OTP for an isolated temporary user and inspect step 2. Expected two password inputs and matching validation; observed one password input and no confirmation input. The OTP value is withheld from evidence. See A-TC-035 HTML reports listed in the review. This verifies the missing UI control, not acceptance of an incorrectly confirmed password or successful reset.

Screenshot evidence: [A-TC-035 masked browser capture](../reports/html/public/full/A-FR03/chromium/2026-12-05T06-07-35-844Z-zkijnV-redacted/index.html), under the case attachments. Inputs and OTP are masked; assertions provide the actual values or state. Browser: Chromium; additional Firefox and WebKit reports are listed in the review.


## Assertion screenshot — pending GitHub issue

Captured from the saved Chromium report (run started 2026-12-05 06:27:56.381 UTC); this is not a new test run. Full-size privacy inspection performed; final human review is pending.

- [A-TC-035 assertion](../evidence/screenshots/fr03/A-TC-035-chromium-assertion.png) — capture 2026-12-07T14:45:26.774Z.
