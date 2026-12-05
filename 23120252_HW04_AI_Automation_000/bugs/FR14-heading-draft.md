# Draft: category heading hierarchy — semantic interpretation pending

PENDING HUMAN REVIEW; no GitHub issue created. SRS FR-21 requires each page to have one h1 describing its content; HW02 C-TC-044 explicitly expects one h1 describing the category page. In the admin SPA category tab, runtime DOM has h1 `EShop Admin` and h2 `Quản lý Danh mục` (`frontend-admin/src/App.jsx:225,296`); there are no other heading elements or explicit heading roles in this view. The h2 names the section but does not literally satisfy HW02's h1 condition. Whether FR-21's 'page' means the full admin SPA or its selected category view is a semantic interpretation needing student/course clarification. The test checks for the category keyword in h1; that is a heuristic and may reject a valid synonym or accept a misleading title. Therefore report a potential discrepancy, not a confirmed defect solely from the generic h1.

Chromium, Firefox and WebKit intermediate seven-case runs all failed this heuristic assertion. Their HTML reports and real screenshots/traces are linked in `supporting/FR14_pilot_review.md` Batch 2. Review the interpretation and heuristic before assigning a defect verdict.

Full 13-case runs again failed this heuristic on all three engines. Suggested severity **low** for heading semantics and priority **pending** until SPA page interpretation is resolved; this is not a confirmed defect. Real screenshot/trace references are in the Final batch section of `supporting/FR14_pilot_review.md`; raw traces require privacy treatment before publication.

Latest submission-profile rerun again failed on all three engines; report and screenshot references are in `supporting/FR14_eligibility_privacy.md`. The semantic interpretation remains unresolved and no issue was created.

2026-12-05 rerun again failed on all three engines; C-TC-044 remains supplementary and is excluded from the required 12 because its SPA-page interpretation is unresolved. The closure section of `supporting/FR14_eligibility_privacy.md` links the real evidence.
