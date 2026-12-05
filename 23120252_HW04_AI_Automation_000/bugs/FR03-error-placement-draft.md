# Draft: request validation errors are not shown above submit in the page

PENDING HUMAN REVIEW. Suggested severity low; priority medium. HW02 A-TC-002/A-TC-004/A-TC-036 and A-R12 require an in-page error above the relevant submit button. On the isolated login → forgot-password page, submit an empty email or an unregistered reserved-domain address; for A-TC-036 also request an OTP with a temporary account and submit empty required fields at step 2. Expected an in-page error above the relevant submit. Observed browser required-field validation for empty inputs and a browser alert for the unregistered address; no matching in-page error was observed. The exact message is unspecified; the locator covers alert/live regions and common red-error classes, not every conceivable markup. See HTML execution evidence in the review.

Screenshot evidence: [A-TC-036 masked browser capture](../reports/html/public/full/A-FR03/chromium/2026-12-05T06-07-35-844Z-zkijnV-redacted/index.html), under the case attachments. Inputs and OTP are masked; assertions provide the actual values or state. Browser: Chromium; additional Firefox and WebKit reports are listed in the review.

