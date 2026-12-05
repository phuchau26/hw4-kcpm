# Draft: forgot-password page lacks an h1

Status: PENDING HUMAN REVIEW. Suggested severity low, priority medium. FR-21 and HW02 A-TC-037 require exactly one descriptive h1 per page. In the isolated runtime open the forgot-password form and inspect both steps after requesting an OTP for a temporary account. Expected one descriptive h1; the real UI has a visible h2 and zero h1 elements on both steps. The A-TC-037 full-suite HTML report contains the assertions and a real screenshot with OTP and input controls masked. The Vietnamese-language portion of A-TC-037 is not exhaustively assessed and does not affect this heading observation.

Screenshot evidence: [A-TC-037 masked browser capture](../reports/html/public/full/A-FR03/chromium/2026-12-05T06-07-35-844Z-zkijnV-redacted/index.html), under the case attachments. Inputs and OTP are masked; assertions provide the actual values or state. Browser: Chromium; additional Firefox and WebKit reports are listed in the review.

