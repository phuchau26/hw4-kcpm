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
