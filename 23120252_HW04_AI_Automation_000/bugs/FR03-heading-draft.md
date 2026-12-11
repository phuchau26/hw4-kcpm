# Draft: forgot-password page lacks an h1

Status: PENDING HUMAN REVIEW. Suggested severity low, priority medium. FR-21 and HW02 A-TC-037 require exactly one descriptive h1 per page. In the isolated runtime open the forgot-password form and inspect both steps after requesting an OTP for a temporary account. Expected one descriptive h1; the real UI has a visible h2 and zero h1 elements on both steps. The A-TC-037 full-suite HTML report contains the assertions and a real screenshot with OTP and input controls masked. The Vietnamese-language portion of A-TC-037 is not exhaustively assessed and does not affect this heading observation.

Screenshot evidence: [A-TC-037 masked browser capture](../reports/html/public/full/A-FR03/chromium/2026-12-05T06-07-35-844Z-zkijnV-redacted/index.html), under the case attachments. Inputs and OTP are masked; assertions provide the actual values or state. Browser: Chromium; additional Firefox and WebKit reports are listed in the review.


## Assertion screenshot — pending GitHub issue

Captured from the saved Chromium report (run started 2026-12-05 06:27:56.381 UTC); this is not a new test run. Full-size privacy inspection performed; final human review is pending.

- [A-TC-037 assertion step 1](../evidence/screenshots/fr03/A-TC-037-chromium-assertion-step1.png) — capture 2026-12-07T14:45:27.124Z.
- [A-TC-037 assertion step 2](../evidence/screenshots/fr03/A-TC-037-chromium-assertion-step2.png) — capture 2026-12-07T14:45:27.210Z.
