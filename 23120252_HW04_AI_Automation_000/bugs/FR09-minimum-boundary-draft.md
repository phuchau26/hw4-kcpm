# Draft — coupon rejected at minimum order value

**Status:** PENDING HUMAN REVIEW; do not create an issue yet. **Suggested severity:** medium. **Priority:** high.

Requirement: SUT README FR-09 C3 requires total >= minimum; HW02 B-TC-014 / B-R05, B-R12, B-R14. On isolated `fr14-close` runtime, log in as test user, add one fixture product priced 300000, go to checkout and apply seeded active SAVE10 (minimum 300000, 10%, unused). Expected acceptance with 30000 discount and 270000 final. Actual UI in Chromium, Firefox and WebKit rejects the coupon at this threshold, so no discount/final result is displayed. Evidence: B-TC-014 screenshots and actual HTML reports under `reports/html/public/pilot/B-FR09/`; select the final run listed in the review handoff. Source uses `>` where FR-09 requires `>=`, a plausible cause subject to review. This is distinct from the percent arithmetic defect.

Boundary comparison: B-TC-013 at 299999 rejects as required; B-TC-014 at 300000 rejects contrary to the requirement; B-TC-015 at 300001 accepts in the Chromium new-case run. B-TC-015 intentionally checks acceptance only because the HW02 oracle leaves rounding unspecified; acceptance does not mean its displayed discount is correct. See the final browser reports listed in the review for current evidence.
