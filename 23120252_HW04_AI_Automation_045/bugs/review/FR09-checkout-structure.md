# checkout lacks descriptive h1 and breadcrumb

**Review status:** unpublished; student approval and privacy review pending.  
**Feature:** FR09.  
**Test case:** B-TC-036.  
**Requirement:** FR-21, FR-23; HW02 B-TC-036.  
**Environment:** isolated EShop test runtime, Playwright browser execution; historical reports below record browser and ISO run time. FR14 pilot-specific SUT revision and 2026-12-04 runs are documented in the original draft; full reports below are from the 2026-12-05 run. No retest in this review.  
**Preconditions:** disposable isolated test data, relevant test account and browser; coupon/product or category fixture as specified in the reproduction below. Do not use production data.  
**Reproduction steps:** Sign in with isolated user; add an isolated product; navigate to checkout; inspect heading and breadcrumb structure.  
**Expected:** Descriptive h1 and breadcrumb.  
**Actual:** Reports show zero h1 and named-navigation breadcrumb selector failure; checkout heading was h2.  
**Reproducibility:** limited to evidence in the linked historical reports; no independent current reproduction is claimed.  
**Severity / priority:** Low / pending, provisional.  
**Classification:** Potential SUT discrepancy.  
**Limitations:** Breadcrumb locator covers only named navigation landmarks; screenshot alone does not establish DOM semantics.

## Evidence

- [chromium historical HTML report](../../reports/html/public/full/B-FR09/chromium/2026-12-05T06-32-09-690Z-tMbow5-redacted/index.html) (search case ID; assert actual run/timestamp in report).
- [firefox historical HTML report](../../reports/html/public/full/B-FR09/firefox/2026-12-05T06-33-03-034Z-JMWO3Z-redacted/index.html) (search case ID; assert actual run/timestamp in report).
- [webkit historical HTML report](../../reports/html/public/full/B-FR09/webkit/2026-12-05T06-34-01-763Z-EB9m1l-redacted/index.html) (search case ID; assert actual run/timestamp in report).
- Original draft (original local draft; not in this review candidate) contains the specific historical observations and additional references. Assertions, DOM and screenshots have different evidential strength.

**Publication gate:** verify cited requirement and report attachments, screen all images/traces for privacy, and obtain the student's decision. Do not publish uncertain locator results as confirmed defects.
