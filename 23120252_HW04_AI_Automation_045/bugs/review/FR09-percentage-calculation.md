# percentage coupon produces incorrect discount and total

**Review status:** unpublished; student approval and privacy review pending.  
**Feature:** FR09.  
**Test case:** B-TC-001, B-TC-030.  
**Requirement:** FR-09 formula; HW02 B-TC-001 and B-TC-030.  
**Environment:** isolated EShop test runtime, Playwright browser execution; historical reports below record browser and ISO run time. FR14 pilot-specific SUT revision and 2026-12-04 runs are documented in the original draft; full reports below are from the 2026-12-05 run. No retest in this review.  
**Preconditions:** disposable isolated test data, relevant test account and browser; coupon/product or category fixture as specified in the reproduction below. Do not use production data.  
**Reproduction steps:** Sign in; add isolated product priced 400000; open checkout; apply eligible 10% coupon. Compare displayed amounts.  
**Expected:** 10% gives discount 40000 and total 360000.  
**Actual:** Draft records discount -3600000 and total 4000000 in three browser runs.  
**Reproducibility:** limited to evidence in the linked historical reports; no independent current reproduction is claimed.  
**Severity / priority:** High / high, provisional.  
**Classification:** Potential SUT discrepancy.  
**Limitations:** Integral example avoids rounding ambiguity; source formula is a hypothesis and no order completion is asserted.

## Evidence

- [chromium historical HTML report](../../reports/html/public/full/B-FR09/chromium/2026-12-05T06-32-09-690Z-tMbow5-redacted/index.html) (search case ID; assert actual run/timestamp in report).
- [firefox historical HTML report](../../reports/html/public/full/B-FR09/firefox/2026-12-05T06-33-03-034Z-JMWO3Z-redacted/index.html) (search case ID; assert actual run/timestamp in report).
- [webkit historical HTML report](../../reports/html/public/full/B-FR09/webkit/2026-12-05T06-34-01-763Z-EB9m1l-redacted/index.html) (search case ID; assert actual run/timestamp in report).
- Original draft (original local draft; not in this review candidate) contains the specific historical observations and additional references. Assertions, DOM and screenshots have different evidential strength.

**Publication gate:** verify cited requirement and report attachments, screen all images/traces for privacy, and obtain the student's decision. Do not publish uncertain locator results as confirmed defects.
