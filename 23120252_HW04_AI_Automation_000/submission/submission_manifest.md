# Submission manifest — preparation only, no final ZIP

Official source: `../De/2026.HW04.Automation Testing_En.pdf`, sections 6–7 and 9–14. Filename: `<StudentID>_HW04_AI_Automation_<SelfAssessedGrade>.zip`; student selects the grade.

| Item | Candidate location | Status |
|---|---|---|
| README, test summary, self-assessment | `README.md` | Student score/rationale pending |
| Main report Markdown/PDF and LaTeX source | `report/` | Working copy; update audit and review visual output |
| AI Audit Markdown/PDF and prompt log | `ai/AI_Audit_Report.*`, `ai/prompt_log.md` | Final privacy/student review required; log may contain private workspace paths |
| AI Critique Markdown/PDF | `ai/AI_Critique.*` | AI-assisted draft awaiting student review |
| Disclosure | `ai/AI-03_AI_Disclosure_Form_Working.docx` | Student personal confirmation/date/signature pending |
| Tests/data/config/skill | `automation/`, `test-data/`, `playwright.config.ts`, `package*.json`, `skills/` | Review for reproducibility |
| Nine reports and selected screenshots | paths in `supporting/evidence_manifest.csv` | Human privacy review and final selection required |
| Bug reports and screenshots of GitHub issues | `bugs/`, actual issue pages | Drafts only; no issue created/approved |
| Git log and public repo | `git_log.txt`, GitHub | Verify current history at packaging |
| Unlisted narrated demo | `demo/README.md` | Actual recording/link pending |

Exclude `.env`, tokens/credentials, `node_modules`, browser caches, local SUT/runtime, raw auth traces, databases and backups. Keep originals locally; review all remaining user-identifying data with the student. Do not create final ZIP before required content and human approvals exist.
