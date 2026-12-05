# Draft: forgot-password step indicator missing

PENDING HUMAN REVIEW. Suggested severity low; priority medium. FR-03 and HW02 A-TC-034 require a step indicator and return-to-login control. Open forgot password, inspect step 1, request OTP for a unique isolated account and inspect step 2. Expected a clear step indicator; no matching indicator was observed. A header link labeled “Đăng nhập” is present and must be assessed as a possible return-to-login control; a step-2 button also returns to step 1. The indicator locator tests common text forms, so other visual or accessibility-only indicators need review. See A-TC-034 HTML execution evidence; OTP withheld. This is a UI discrepancy, not evidence of an authorization bypass.

Screenshot evidence: [A-TC-034 masked browser capture](../reports/html/public/full/A-FR03/chromium/2026-12-05T06-07-35-844Z-zkijnV-redacted/index.html), under the case attachments. Inputs and OTP are masked; assertions provide the actual values or state. Browser: Chromium; additional Firefox and WebKit reports are listed in the review.

