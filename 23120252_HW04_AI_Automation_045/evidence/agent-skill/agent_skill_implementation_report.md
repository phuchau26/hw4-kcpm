# Implementation report

The previous skill was backed up locally in `HW04-review-work-20261211/automation-testing-workflow-before-20261212/`. The actual submission folder is `23120252_HW04_AI_Automation_045` (the task's variant without `_AI_` does not exist).

- `SKILL.md`: trace requirements, plan, inspect UI, external data, fixtures, safety, reporting and evidence-driven review.
- `scripts/run-selected.cjs`: validates a disposable marker, browser and case, resolves the selected spec under project, runs a JSON list preflight requiring one test, and writes a fresh HTML report with ID/feature/browser/UTC timestamp; one worker. A marker does not prove target isolation. Original HW04 FR03/FR09 scripts hard-code a different database path; they are not safe to run merely by copying.
- `agents/openai.yaml`: updated description while preserving explicit-only invocation; `references/output-contract.md`: minimum traceability fields.
- The initial helper failed with a Windows absolute-path file-selection issue. It was fixed by converting the verified project-relative spec path to forward slashes, and the runs below use the fixed helper.

The real EShop frontend was copied to a disposable review workspace; backend was not started because its database initialization drops tables. Dependencies were linked locally rather than vendored. Vite may have updated its dependency cache through the junction; no claim is made about unchanged cache state. Original suites, datasets, signed documents and historical results were not edited.
