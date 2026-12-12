# forgot-password step indicator missing

**Review status:** unpublished; student approval and privacy review pending.  
**Feature:** FR03.  
**Test case:** A-TC-034.  
**Requirement:** FR-03; HW02 A-TC-034.  
**Environment:** isolated EShop test runtime, Playwright browser execution; historical reports below record browser and ISO run time. FR14 pilot-specific SUT revision and 2026-12-04 runs are documented in the original draft; full reports below are from the 2026-12-05 run. No retest in this review.  
**Preconditions:** disposable isolated test data, relevant test account and browser; coupon/product or category fixture as specified in the reproduction below. Do not use production data.  
**Reproduction steps:** Open forgot-password page; inspect step 1; request OTP for an isolated account and inspect step 2 and return controls.  
**Expected:** Clear progress indicator and return control.  
**Actual:** Selected indicator locator found no match; login header link and return-to-step-1 control exist.  
**Reproducibility:** limited to evidence in the linked historical reports; no independent current reproduction is claimed.  
**Severity / priority:** Low / medium, provisional.  
**Classification:** Locator/assertion limitation.  
**Limitations:** Alternative visual or accessible progress indicators may be missed; no authorization claim.

## Evidence

- [chromium historical HTML report](../../reports/html/public/full/A-FR03/chromium/2026-12-05T06-27-56-381Z-CiayeD-redacted/index.html) (search case ID; assert actual run/timestamp in report).
- [firefox historical HTML report](../../reports/html/public/full/A-FR03/firefox/2026-12-05T06-29-17-941Z-oPaGB1-redacted/index.html) (search case ID; assert actual run/timestamp in report).
- [webkit historical HTML report](../../reports/html/public/full/A-FR03/webkit/2026-12-05T06-30-53-432Z-MkpE52-redacted/index.html) (search case ID; assert actual run/timestamp in report).
- Original draft (original local draft; not in this review candidate) contains the specific historical observations and additional references. Assertions, DOM and screenshots have different evidential strength.

**Publication gate:** verify cited requirement and report attachments, screen all images/traces for privacy, and obtain the student's decision. Do not publish uncertain locator results as confirmed defects.
