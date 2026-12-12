# FR03 representative workflow — partial demonstration

## Request and traceability

Request: inspect forgot-password email input for HW02 A-TC-003. HW02 source `HW2/23120252_HW02_AI_DomainTesting_084/features/A/04_test_cases.md`, A-TC-003; `supporting/final_automation_coverage.md` row A-TC-003 associates malformed-email/native-validation objective with A-R02/A-R11 and FR-03/FR-22. The demo intentionally checks only the HTML input type, not the complete malformed-email submission/validation objective; SRS exact type wording must not be assumed if it is not specified.

Plan: navigate to `/login`, follow the actual forgot-password link, check the visible heading and input, then assert `type=email` from external demo dataset. UI source `frontend-web/src/pages/ForgotPassword.jsx:43–58` defines the input with `type=text`. Non-mutating interaction: no email filled, no submit, API requests aborted; no backend or database started. The disposable frontend server ran at loopback port 5179 and was stopped after capture. UI screenshot [fr03-ui-masked.png](fr03-ui-masked.png) shows context only, not the type assertion.

## Actual runs, 2026-12-12 UTC

| Browser | Case | Result | Observed | Report |
|---|---|---|---|---|
| Chromium | A-TC-003 | FAIL | expected `email`, received `text` | [report](featured-reports/chromium/index.html) |
| Firefox | A-TC-003 | FAIL | expected `email`, received `text` | [report](featured-reports/firefox/index.html) |
| WebKit | A-TC-003 | FAIL | expected `email`, received `text` | [report](featured-reports/webkit/index.html) |

Each report payload has one unexpected test and metadata with student ID/browser/UTC timestamp. Reports are path-redacted copies, subject to privacy review; original generated reports remain in the local review workspace. All three console logs are preserved as redacted copies. An earlier three-browser run before adding the feature banner remains under reports/; the linked featured reports are the later verification run. This run does not replace the historical full-suite evidence. FAIL is a mismatch against the HW02 attribute oracle, not proof of all validation behavior. No DB fixture or cleanup was needed, and no whole-DB integrity conclusion is made.

## Agent activation boundary

A separate real `codex exec` invocation explicitly requested `$hw04-automation-testing-workflow` in a disposable `.agents/skills/` project. Codex reported discovery and intention to use the skill, but Windows sandbox process creation was denied and it could not read the test; its final review was NOT VERIFIED. A first CLI attempt failed because the configured model was not available; a second used a visible available model. The three runs above were driven by this session using the helper, not by the sandbox-blocked child agent. Therefore an agent-driven end-to-end workflow on a complete feature is not established. Full local JSONL transcripts remain in the review workspace; they may contain local paths/tool details and are not public evidence.
