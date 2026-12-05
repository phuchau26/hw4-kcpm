# Draft: empty category is accepted — PENDING HUMAN REVIEW

- Requirement: SRS FR-14 (`eshop-sut/README.md:186–189`) requires a non-empty category name; FR-22 requires form errors above submit. HW02 `supporting/HW02_C_test_basis.md:927` C-TC-009 additionally expects that no POST is sent. Exact error text is unspecified. SRS alone does not forbid a POST that the backend rejects safely.
- Environment: isolated EShop runtime, SUT commit `85af3ba875c88283615e22cb108f13e2fccaf0e9`, Playwright 1.65.2. Chromium, Firefox and WebKit sequential pilot runs, 2026-12-04 UTC. This is a draft, not a student-confirmed defect or GitHub issue.
- Reproduce: sign in as isolated admin; open Danh mục; leave category name empty; click Thêm mới. Before test there are three categories.
- Expected: empty name rejected, persistent data and UI list unchanged, appropriate inline error above submit; HW02 further requires no POST.
- Actual: all three runs sent POST, received HTTP 200 and API snapshot grew 3→4 with an empty-name category (new IDs 30, 33, 36). After reloading and waiting for all snapshot IDs to render, UI includes the new ID on each engine. Cleanup removed only the returned new ID; SQLite after all runs again showed original IDs 1, 2, 3.
- Validation region: source `frontend-admin/src/App.jsx:142–150,296–305` contains no visible inline error region; probe found no nonempty form-local semantic alert/error region. This is a locator-based observation, not proof that every possible differently structured error is absent. Error placement could not be checked because no candidate was found.
- Evidence (pilot, not final runs):
  - Chromium: `reports/html/pilot/C-FR14/chromium/2026-12-04T11-48-58-505Z-ASdnfC/index.html`.
  - Firefox: `reports/html/pilot/C-FR14/firefox/2026-12-04T11-49-06-652Z-HRkijS/index.html`.
  - WebKit: `reports/html/pilot/C-FR14/webkit/2026-12-04T11-49-16-288Z-r7uo6x/index.html`.
  - Each report links a real failure screenshot, video and trace in the sibling `-artifacts` directory. Report banners display actual ISO timestamp, feature, browser and student ID.

Recheck exact requirement interpretation, semantic error locator and run evidence before any student verdict or issue creation.

## Full-suite update

2026-12-04: C-TC-009 again observed POST 200 and insertion of an empty category in Chromium, Firefox and WebKit; C-TC-043 separately found no required marker and no matching form-local semantic error region. Both trace to the same category form/validation area; do not create duplicate issues without review. FR-22 requires a required marker and error above submit; the error locator is heuristic and does not establish that every conceivable feedback structure is absent. Suggested severity **medium** (invalid category state), priority **medium/high for coursework triage**; actual business impact and priority need student/product review. Reports/evidence paths are in `supporting/FR14_pilot_review.md` Final batch. Raw traces contain authentication-related patterns and must not be published unchanged.

Latest 2026-12-04 submission-profile rerun: C-TC-009 and C-TC-043 failed on all three engines; new real reports and privacy screening are recorded in `supporting/FR14_eligibility_privacy.md`. Candidate screenshots were visually inspected; no issue has been created and artifacts require review before publication.

2026-12-05: the new isolated runtime and 16-case runs reproduced C-TC-009 and C-TC-043 failures on all three browsers. Reports, screenshots, cleanup and privacy checks are referenced in the closure section of `supporting/FR14_eligibility_privacy.md`. C-TC-043's semantic error locator remains incomplete; do not infer absence of every possible valid feedback structure.
