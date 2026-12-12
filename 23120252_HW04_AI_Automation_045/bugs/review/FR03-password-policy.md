# reset UI rejects a policy-compliant password

**Review status:** unpublished; student approval and privacy review pending.  
**Feature:** FR03.  
**Test case:** A-HW04-001, A-HW04-004–007.  
**Requirement:** FR-01 and FR-03; independent HW04 policy probes.  
**Environment:** isolated EShop test runtime, Playwright browser execution; historical reports below record browser and ISO run time. FR14 pilot-specific SUT revision and 2026-12-04 runs are documented in the original draft; full reports below are from the 2026-12-05 run. No retest in this review.  
**Preconditions:** disposable isolated test data, relevant test account and browser; coupon/product or category fixture as specified in the reproduction below. Do not use production data.  
**Reproduction steps:** Use a disposable account and independently generated passwords; inspect the formal test case results and controls.  
**Expected:** The specified composition classes are enforced.  
**Actual:** Formal test reports show failures for selected policy checks; historic exploratory probe has no surviving raw execution evidence.  
**Reproducibility:** limited to evidence in the linked historical reports; no independent current reproduction is claimed.  
**Severity / priority:** Medium / high, provisional.  
**Classification:** Insufficient evidence.  
**Limitations:** Diagnostic claims of reset success, password change and cleanup are NOT VERIFIED; missing confirmation and alert-text heuristics confound interpretation.

## Evidence

- [chromium historical HTML report](../../reports/html/public/full/A-FR03/chromium/2026-12-05T06-27-56-381Z-CiayeD-redacted/index.html) (search case ID; assert actual run/timestamp in report).
- [firefox historical HTML report](../../reports/html/public/full/A-FR03/firefox/2026-12-05T06-29-17-941Z-oPaGB1-redacted/index.html) (search case ID; assert actual run/timestamp in report).
- [webkit historical HTML report](../../reports/html/public/full/A-FR03/webkit/2026-12-05T06-30-53-432Z-MkpE52-redacted/index.html) (search case ID; assert actual run/timestamp in report).
- Original draft (original local draft; not in this review candidate) contains the specific historical observations and additional references. Assertions, DOM and screenshots have different evidential strength.

**Publication gate:** verify cited requirement and report attachments, screen all images/traces for privacy, and obtain the student's decision. Do not publish uncertain locator results as confirmed defects.
