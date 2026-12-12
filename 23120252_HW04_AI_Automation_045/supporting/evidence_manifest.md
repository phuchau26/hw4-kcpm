# Evidence manifest — historical runs, privacy review pending

The accompanying [CSV](evidence_manifest.csv) contains one row per real execution, extracted from embedded Playwright JSON in the nine reports in [coverage](final_automation_coverage.md). Times are UTC. Expected fields summarize objectives; exact oracles are in the HW02 basis and scripts. A FAIL means an assertion failed; inspect the report before classifying its cause. Missing attachments are explicit.

The baseline is 135 executions: 80 PASS, 55 FAIL, 0 SKIP. Prior scans checked known credential/JWT/path patterns and screenshots were inspected in contact sheets; this cannot prove absence of sensitive data. Report copies were synchronized to the remote before final human privacy approval; student privacy review and any remediation remain open. Original raw reports remain local. Never publish raw authentication traces.

| Feature | Browser | Pass | Fail | Skip |
|---|---|---:|---:|---:|
| A-FR03 | chromium | 6 | 10 | 0 |
| A-FR03 | firefox | 6 | 10 | 0 |
| A-FR03 | webkit | 5 | 11 | 0 |
| B-FR09 | chromium | 9 | 4 | 0 |
| B-FR09 | firefox | 9 | 4 | 0 |
| B-FR09 | webkit | 9 | 4 | 0 |
| C-FR14 | chromium | 12 | 4 | 0 |
| C-FR14 | firefox | 12 | 4 | 0 |
| C-FR14 | webkit | 12 | 4 | 0 |

## Redaction comparison — documentation session

All nine redacted report copies were compared with their corresponding raw local reports. Embedded JSON differed only where the project-root string was replaced; the substitution applies recursively to JSON strings and is not limited to report metadata. All 98 retained non-index attachment files were byte-identical to the corresponding raw attachments. No claim is made about fields or pixels not covered by these comparisons. The 43 unique screenshots were inspected again as contact sheets; this is preliminary, not human approval or proof of absence of sensitive data.

## FR03 assertion captures — 2026-12-07

These are screenshots of real Chromium HTML-report assertion blocks, not new test executions. Report run began 2026-12-05 06:27:56.381 UTC; per-case start times are in the CSV. Captures are in UTC below. Source report and original attached screenshots remain unchanged. OTP values are not shown. Cropping on A-TC-001 and A-TC-003 excludes code/sample email; other assertion captures contain no email value, credential or unredacted machine path. Full assertion screenshots are stored separately in the ignored local runtime. Each submission copy was inspected at full size; final human privacy review is pending. No GitHub issues currently exist; all four are **pending issue publication**.

| Case | Captured UTC | Screenshot | Observed assertion |
|---|---|---|---|
| A-TC-001 | 2026-12-07T14:45:56.148Z | [assertion](../evidence/screenshots/fr03/A-TC-001-chromium-assertion.png) | OTP length expected 6, received 4; no OTP value |
| A-TC-003 | 2026-12-07T14:45:56.448Z | [assertion](../evidence/screenshots/fr03/A-TC-003-chromium-assertion.png) | input type expected email, received text |
| A-TC-035 | 2026-12-07T14:45:26.774Z | [assertion](../evidence/screenshots/fr03/A-TC-035-chromium-assertion.png) | step 2 password inputs expected 2, received 1 |
| A-TC-037 | 2026-12-07T14:45:27.124Z | [assertion](../evidence/screenshots/fr03/A-TC-037-chromium-assertion-step1.png) | h1 expected 1, received 0; step 1 |
| A-TC-037 | 2026-12-07T14:45:27.210Z | [assertion](../evidence/screenshots/fr03/A-TC-037-chromium-assertion-step2.png) | h1 expected 1, received 0; step 2 |

Source: [Chromium HTML report](../reports/html/public/full/A-FR03/chromium/2026-12-05T06-27-56-381Z-CiayeD-redacted/index.html). Captures show assertion outputs; evaluate the complete report and case oracle before classifying defects. No FR09/FR14 screenshot was added without a specific identified gap.
