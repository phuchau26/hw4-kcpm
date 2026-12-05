# Draft: reset action uses green rather than blue

Status: PENDING HUMAN REVIEW. Suggested severity low, priority low. FR-21 and HW02 A-TC-037 require positive actions to be blue. On the isolated forgot-password form, request an OTP for a temporary account and inspect the reset button at step 2. Expected a blue positive action; observed green in the browser screenshot and computed RGB. The test uses a channel heuristic that can misclassify some colors; student review of the screenshot is required. OTP and input controls are masked in the A-TC-037 full-suite report. This color observation is distinct from the missing h1.

Screenshot evidence: [A-TC-037 masked browser capture](../reports/html/public/full/A-FR03/chromium/2026-12-05T06-07-35-844Z-zkijnV-redacted/index.html), under the case attachments. Inputs and OTP are masked; assertions provide the actual values or state. Browser: Chromium; additional Firefox and WebKit reports are listed in the review.

