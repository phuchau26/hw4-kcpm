# coupon rejected at minimum order value

**Review status:** unpublished; student approval and privacy review pending.  
**Feature:** FR09.  
**Test case:** B-TC-014.  
**Requirement:** FR-09 C3; HW02 B-TC-014.  
**Environment:** isolated EShop test runtime, Playwright browser execution; historical reports below record browser and ISO run time. FR14 pilot-specific SUT revision and 2026-12-04 runs are documented in the original draft; full reports below are from the 2026-12-05 run. No retest in this review.  
**Preconditions:** disposable isolated test data, relevant test account and browser; coupon/product or category fixture as specified in the reproduction below. Do not use production data.  
**Reproduction steps:** Sign in; add isolated fixture priced 300000; open checkout; apply eligible 10% coupon with minimum 300000.  
**Expected:** Coupon accepted at exact minimum; expected discount 30000 and total 270000.  
**Actual:** Historical reports show coupon rejected at the threshold.  
**Reproducibility:** limited to evidence in the linked historical reports; no independent current reproduction is claimed.  
**Severity / priority:** Medium / high, provisional.  
**Classification:** Potential SUT discrepancy.  
**Limitations:** A source > comparison is a plausible cause, not independently proven by the screenshot; no order is submitted.

## Evidence

- [chromium historical HTML report](../../reports/html/public/full/B-FR09/chromium/2026-12-05T06-32-09-690Z-tMbow5-redacted/index.html) (search case ID; assert actual run/timestamp in report).
- [firefox historical HTML report](../../reports/html/public/full/B-FR09/firefox/2026-12-05T06-33-03-034Z-JMWO3Z-redacted/index.html) (search case ID; assert actual run/timestamp in report).
- [webkit historical HTML report](../../reports/html/public/full/B-FR09/webkit/2026-12-05T06-34-01-763Z-EB9m1l-redacted/index.html) (search case ID; assert actual run/timestamp in report).
- Original draft (original local draft; not in this review candidate) contains the specific historical observations and additional references. Assertions, DOM and screenshots have different evidential strength.

**Publication gate:** verify cited requirement and report attachments, screen all images/traces for privacy, and obtain the student's decision. Do not publish uncertain locator results as confirmed defects.
