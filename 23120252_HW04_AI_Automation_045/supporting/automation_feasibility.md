# Phase 2 automation feasibility — PENDING HUMAN REVIEW

## Method and scope

`automation_feasibility.csv` enumerates the first design row for each original ID from the recovered HW02 basis, retaining its expected-result text and linking to its source line. Its input/procedure cells retain HW02 shorthand; resolve fixture definitions and detailed procedures in the referenced basis before design. Classifications assess the original test, not whether the SUT will pass. Setup through API or isolated database is allowed for UI tests, but an original test whose principal action/assertion is an API request or password storage inspection is not a UI test. No browser automation has been implemented or executed.

READY requires enough confirmed UI access and fixtures to design the *entire* original case. CONDITIONAL denotes a potential UI route with fixture, locator or original-flow caveats; it does not promise executable end-to-end coverage. NEEDS INVESTIGATION means a missing oracle or unestablished method; NOT SUITABLE means the original principal test is outside web UI automation. Existing expected results are not modified to match implementation. All 127 assessments require student review.

| Feature | READY | CONDITIONAL | NEEDS INVESTIGATION | NOT SUITABLE | Total |
|---|---:|---:|---:|---:|---:|
| FR03 | 0 | 31 | 5 | 2 | 38 |
| FR09 | 0 | 25 | 10 | 6 | 41 |
| FR14 | 0 | 16 | 1 | 31 | 48 |
| Total | 0 | 72 | 16 | 39 | 127 |

Phase 1 used different categories: A 8 UI / 0 investigate / 28 special / 2 not pure UI; B 25 / 7 / 3 / 6; C 13 / 8 / 2 / 25. Counts are not directly interchangeable. Demo OTP replaces the assumed email dependency for many A cases, but source has no confirmation input; A-014 expiry remains unresolved, A-015 specifies HTTP replay, A-033 storage inspection, and A-029–032 require the missing input. For C, C-002/003 need DB fixtures but remain UI assertions; C-042 has localStorage setup plus UI access assertion. Conversely original C-010–013 and C-017–019 specify API create, so are not UI tests even though oracle gaps also exist; C-026 specifies DELETE. C-045 is an observation with no applicable oracle.

## Candidates, not final selections

- FR03: A-TC-001–004, 006–011, 034–038 (15). First-step and structural cases can expose missing behavior. Cases 006–011 require progressing to step two and original confirmation-related setup; missing confirm field prevents the full original procedure until feasibility is demonstrated. Thus 12 *candidate IDs* exist, but 12 complete original scripts are not established. A-TC-005 and 016–028 are reserves with the same restriction and isolated account reset needs. A-TC-014 lacks a quantified expiry oracle/fixture; A-TC-029–032 target a missing field. A-TC-015/033 require direct HTTP/storage as principal checks.
- FR09: B-TC-001–004, 009, 013–015, 022–024, 030–031, 035–039 (18). The original procedures require controllable cart, coupon, user and usage fixtures; B-015 deliberately has no rounding assertion. B-TC-025–029 and 040–041 are reserves. At least 12 candidates are supported provisionally, pending real browser and fixture verification.
- FR14: C-TC-001–005, 009, 014–016, 041–044, 046–048 (16). Some original checks include database snapshot or localStorage setup, but retain UI as the principal subject. Confirm exact original procedure and creation method, and avoid substituting API-only cases. At least 12 candidates are provisional, pending browser access to the category panel and fixtures.

## Observed discrepancies and limitations

- A-TC-001: prior isolated API returned a four-digit OTP, versus six required by SRS; UI display of that response has not been exercised in this follow-up. Source lacks confirmation input (A-TC-029–032, 035); a missing control is an observable defect but is not execution of a mismatch case.
- B-TC-014: prior API rejected SAVE10 at 300000, versus SRS acceptance. At 300001 the prior API returned a negative discount; B-TC-015 asserts eligibility but explicitly omits integer rounding, so do not count that observation as its complete result. Percent formula discrepancy also relates to B-TC-001/030; their exact fixture totals were not executed in this follow-up. Chrome showed an editable total and unauthenticated checkout page; B-TC-016/022 still require their complete original procedures.
- C-TC-038: prior isolated API allowed user-token category creation, contrary to FR-12; this is API evidence, not a UI case result. C-TC-041/042 remain unverified; browser profile already had session state.
- Missing oracle/decisions: exact OTP expiry and controllable clock; coupon rounding, case/space normalization and discount caps; category update scope, duplicates, blank normalization, referenced-product deletion and missing IDs. Preserve HW02 gap status rather than invent expected values.

## Fixtures and isolation

Use only the documented isolated runtime; its server startup destroys and reseeds its own database. Establish unique test users and category names, per-test coupon usage/cart state, deterministic product prices, safe snapshot or fixture restoration, and serial execution wherever global SQLite state or in-memory carts are shared. Account reset and token reuse affect later tests; never reset the original database. Test data must live in separate CSV/JSON later. Candidate assertions include visibility/absence, exact text or numeric equality, and state/attribute checks; three-browser runs and report metadata remain Phase 3 implementation/execution work.

Browser exploration is PARTIAL: Chrome accessibility observation is available, but not full DOM, complete category interaction, or all three feature flows. See `sut_exploration.md` for runtime versus source-only locator evidence. Student should review candidate scope, missing-control handling, fixture strategy, oracle gaps, and acceptance of the changed classifications before Phase 3.
