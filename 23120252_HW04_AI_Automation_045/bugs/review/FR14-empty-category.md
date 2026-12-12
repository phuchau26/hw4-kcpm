# empty category is accepted — PENDING HUMAN REVIEW

**Review status:** unpublished; student approval and privacy review pending.  
**Feature:** FR14.  
**Test case:** C-TC-009.  
**Requirement:** FR-14 and FR-22; HW02 C-TC-009.  
**Environment:** isolated EShop test runtime, Playwright browser execution; historical reports below record browser and ISO run time. FR14 pilot-specific SUT revision and 2026-12-04 runs are documented in the original draft; full reports below are from the 2026-12-05 run. No retest in this review.  
**Preconditions:** disposable isolated test data, relevant test account and browser; coupon/product or category fixture as specified in the reproduction below. Do not use production data.  
**Reproduction steps:** Sign in as isolated admin; open category management; leave name empty; submit; inspect response and category snapshot; clean up only identified test category.  
**Expected:** Empty name rejected; no new category; HW02 additionally expects no POST.  
**Actual:** Historical pilot records POST 200 and category snapshot growth 3→4 on each browser.  
**Reproducibility:** limited to evidence in the linked historical reports; no independent current reproduction is claimed.  
**Severity / priority:** Medium / medium-high, provisional.  
**Classification:** Potential SUT discrepancy.  
**Limitations:** SRS does not itself ban a safely rejected POST; error-region locator cannot establish all possible feedback markup. Snapshot covers categories, not whole database.

## Evidence

- [chromium historical HTML report](../../reports/html/public/full/C-FR14/chromium/2026-12-05T05-02-33-968Z-LtPMBM-redacted/index.html) (search case ID; assert actual run/timestamp in report).
- [firefox historical HTML report](../../reports/html/public/full/C-FR14/firefox/2026-12-05T05-03-03-546Z-BaVxKO-redacted/index.html) (search case ID; assert actual run/timestamp in report).
- [webkit historical HTML report](../../reports/html/public/full/C-FR14/webkit/2026-12-05T05-03-39-371Z-8yXhja-redacted/index.html) (search case ID; assert actual run/timestamp in report).
- Original draft (original local draft; not in this review candidate) contains the specific historical observations and additional references. Assertions, DOM and screenshots have different evidential strength.

**Publication gate:** verify cited requirement and report attachments, screen all images/traces for privacy, and obtain the student's decision. Do not publish uncertain locator results as confirmed defects.
