# reset action uses green rather than blue

**Review status:** unpublished; student approval and privacy review pending.  
**Feature:** FR03.  
**Test case:** A-TC-037.  
**Requirement:** FR-21; HW02 A-TC-037.  
**Environment:** isolated EShop test runtime, Playwright browser execution; historical reports below record browser and ISO run time. FR14 pilot-specific SUT revision and 2026-12-04 runs are documented in the original draft; full reports below are from the 2026-12-05 run. No retest in this review.  
**Preconditions:** disposable isolated test data, relevant test account and browser; coupon/product or category fixture as specified in the reproduction below. Do not use production data.  
**Reproduction steps:** Open reset step 2 in an isolated session and inspect the reset control and its computed style.  
**Expected:** Positive action is blue.  
**Actual:** Historical test describes green control and a failed RGB heuristic.  
**Reproducibility:** limited to evidence in the linked historical reports; no independent current reproduction is claimed.  
**Severity / priority:** Low / low, provisional.  
**Classification:** Locator/assertion limitation.  
**Limitations:** Color classification heuristic may misclassify; visual and semantic interpretation require review.

## Evidence

- [A-TC-037-chromium-assertion-step1.png](../../evidence/screenshots/fr03/A-TC-037-chromium-assertion-step1.png) (assertion image; review privacy)
- [A-TC-037-chromium-assertion-step2.png](../../evidence/screenshots/fr03/A-TC-037-chromium-assertion-step2.png) (assertion image; review privacy)
- [chromium historical HTML report](../../reports/html/public/full/A-FR03/chromium/2026-12-05T06-27-56-381Z-CiayeD-redacted/index.html) (search case ID; assert actual run/timestamp in report).
- [firefox historical HTML report](../../reports/html/public/full/A-FR03/firefox/2026-12-05T06-29-17-941Z-oPaGB1-redacted/index.html) (search case ID; assert actual run/timestamp in report).
- [webkit historical HTML report](../../reports/html/public/full/A-FR03/webkit/2026-12-05T06-30-53-432Z-MkpE52-redacted/index.html) (search case ID; assert actual run/timestamp in report).
- Original draft (original local draft; not in this review candidate) contains the specific historical observations and additional references. Assertions, DOM and screenshots have different evidential strength.

**Publication gate:** verify cited requirement and report attachments, screen all images/traces for privacy, and obtain the student's decision. Do not publish uncertain locator results as confirmed defects.
