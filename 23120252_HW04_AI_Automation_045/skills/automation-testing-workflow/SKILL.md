---
name: hw04-automation-testing-workflow
description: Design, run, and review data-driven Playwright tests for a selected web feature using traceable requirements and an explicitly disposable test environment.
---

# HW04 automation testing workflow

Use for a request to convert, execute, or review requirement-based web tests with Playwright. First confirm the requested feature, source requirements, test IDs, expected results, project/test path, browser(s), and allowed environment. If any essential requirement or execution target is unavailable, label it NOT VERIFIED; never invent an oracle or result.

1. **Trace and plan.** Inspect the SRS and original test cases. Record ID, source path/line, objective, input, preconditions, expected result, possible ambiguity, and whether automation is feasible. Mark new supplemental cases separately from source cases.
2. **Design.** Inspect the actual UI/DOM and existing Playwright config. Choose stable role/label locators where supported. Use external JSON/CSV, meaningful independent assertion patterns, identifiable fixtures, safe cleanup, and auto-retrying UI assertions. Distinguish UI state from API/database side effects. Do not change expected results to match behavior.
3. **Isolate.** Record Git status and preserve unrelated work. Never start a backend known to reseed the original database. Use a disposable project copy under a directory containing `.hw04-disposable`; verify endpoints, ports, fixtures, database path and cleanup scope. The original HW04 FR03/FR09 suites contain hard-coded database guards: copying them alone does not make them safe for a different DB. If isolation cannot be established, stop execution and document the blocker.
4. **Execute only when authorized.** For a selected ID and one browser, use the helper below from a disposable Playwright project. It performs a list preflight, requires exactly one selected test, creates a fresh HTML report and runs with one worker. Repeat sequentially for other browsers. A marker is necessary but does not prove the SUT, endpoints or data are isolated; verify those separately.

```powershell
node <skill>/scripts/run-selected.cjs --project <disposable-playwright-project> --spec <relative-spec> --case <case-id> --feature <feature-id> --browser chromium --out <new-evidence-parent>
```

5. **Review and report.** Examine real command exit, report payload and attachments. Record UTC timestamp, Student ID, feature, browser, exact case, PASS/FAIL/SKIP, environment and paths. FAIL is not automatically a SUT defect; distinguish locator, oracle, environment and insufficient-evidence cases. Record fixture identity, cleanup and snapshot scope. Do not claim whole-database integrity from selected tables.
6. **Privacy and audit.** Treat reports, traces, screenshots, paths and auth data as sensitive until reviewed. Do not emit OTPs, passwords, tokens or cookies; use masked evidence and keep raw data local. Preserve historical evidence and human verdicts. Record AI usage according to the current project policy; do not create Git commits, issues, publication or a human verdict without authorization.

For output fields see [output contract](references/output-contract.md). Example: on a disposable frontend copy, inspect FR03 and run a single non-mutating email-input assertion; cite the SRS/HW02 and report its actual outcome, including any locator limitation. For unrelated features repeat analysis from their own requirements rather than reusing the example oracle.
