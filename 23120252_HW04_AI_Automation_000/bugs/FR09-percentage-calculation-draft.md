# Draft — percentage coupon produces incorrect discount and total

**Status:** PENDING HUMAN REVIEW; do not create an issue yet. **Suggested severity:** high. **Priority:** high.

Requirement: SUT README FR-09 formula and HW02 B-TC-001 / B-R12, B-R14. On isolated `fr14-close` runtime, log in as test user, add one fixture product priced 400000 to cart, navigate to checkout and apply seeded active SAVE10 (10%, minimum 300000, unused). Expected discount 40000 and final total 360000. Actual UI on Chromium, Firefox and WebKit shows discount -3600000 and final 4000000. This is a real browser observation; the defect is one calculation problem, not three browser bugs. The source percent formula is a plausible cause, requiring student confirmation. Evidence: B-TC-001 failure screenshots and actual HTML reports under `reports/html/public/pilot/B-FR09/`; select the final run listed in the review handoff. No rounding uncertainty affects this integral example. The case does not establish how coupon authentication is enforced.

Additional HW02 B-TC-030 uses an isolated 1% coupon with the same 400000 subtotal: expected discount 4000 and final 396000; Chromium UI displayed discount 0 and final 400000 in the new-case run. This supports the same percent calculation defect, not a separate bug. See the full-suite reports in the review for latest three-browser evidence.
