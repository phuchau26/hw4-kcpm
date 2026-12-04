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
