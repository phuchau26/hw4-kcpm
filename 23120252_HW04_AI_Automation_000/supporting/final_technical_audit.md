# Final technical audit — PENDING HUMAN REVIEW

> **Current update — 2026-12-11:** ART024 was confirmed VALID by the student. Current audit: 24 IDs, 5 VALID, 19 INCOMPLETE, 0 INVALID, 0 PENDING. Earlier numbers, pending statements and Git checkpoints below are historical. Sixteen older prompt/output wording differences were aligned across Markdown and DOCX. Current technical, privacy and submission review: [finalization audit](finalization_audit_2026-12-11.md).


Source: `../De/2026.HW04.Automation Testing_En.pdf` pp. 3–7, sections 5–7 and 9–14. Statuses are evidence-based AI assessments, not student approval.

| Requirement / source | Evidence | Status | Limitation and next action |
|---|---|---|---|
| Same HW02 A/B/C web features, p.3 | `supporting/feature_selection.md`; FR03/FR09/FR14 scripts | PASS | Student verifies scope. |
| At least 12 AI-generated cases per feature, p.4 | 16/13/16 IDs in `final_automation_coverage.md`, datasets and Playwright discovery | PARTIAL | 45 implemented; complete-oracle AI candidates 9/12/12, FR03 seven supplementary, FR09 one partial; student verifies rubric suitability. |
| Positive/negative/edge combinations, p.4 | FR03 required and policy, FR09 nominal/threshold, FR14 creation/empty/one-character; datasets | PARTIAL | FR03 successful full reset blocked by missing confirmation and OTP mismatch; document cases not fully automated. |
| External JSON; 3 assertion patterns per feature, p.4 | `test-data/*batch1.json`, `test-data/C-FR14_pilot.json`; `automation/tests/` | PASS | Visibility/count, text/value and state/network/focus patterns exist; student reviews assertions. |
| Three browsers and nine real reports, pp.4,6 | Nine paths in `final_automation_coverage.md`; actual runs 135, PASS 80 / FAIL 55 / SKIP 0 | PARTIAL | Report copies have student ID and ISO timestamps and correspond to current test scripts; privacy and final selection remain pending. |
| Defect Markdown and screenshot per actual GitHub issue, pp.4,7 | `bugs/`, latest report attachments | PARTIAL | Drafts and screenshots exist; no public GitHub issues confirmed. Student reviews defects and authorizes publishing. |
| Document unautomatable cases, p.4 | `supporting/FR03_automation_review.md`, coverage matrix | PARTIAL | Confirmation missing, OTP randomness/expiry and several original procedures unresolved; student checks final report. |
| Eight script-changing commits, p.6 | `git log --name-only -- '*.spec.ts'`: 9ebb5d7, 6ae9db9, 59951c7, 4d4f3ea, a19ff95, 47070b0, 282b43b, 668ead5 | PASS | Export text log and publish repository with student authorization. |
| AI interaction log and audit, pp.1–2,5–6 | `ai/prompt_log.md`, `ai/AI_Audit_Report.md`, working DOCX; logging skill | PARTIAL | Pending human review, privacy review and final Markdown/PDF required. |
| Agent Skill, p.5 and p.7 rubric | `skills/hw04-ai-session-log/SKILL.md`; `skills/` | PARTIAL | Logging skill exists; actual automation skill demonstration/video not established. |
| Student human review, pp.1–2,4 | `supporting/human_review_guide.md` | PENDING HUMAN ACTION | Student must review and record own decisions; AI cannot approve artifacts. |
| Demo video, p.5 | `demo/README.md` | PENDING HUMAN ACTION | Student must record unlisted >=5-minute Vietnamese narration and authorship evidence. |
| Main report Markdown/PDF and AI Critique/Audit Markdown/PDF, pp.6–7 | `report/main_report.md`, `report/latex/`, `ai/AI_Critique.md`, `ai/AI_Audit_Report.md` | PARTIAL | Existing templates/documents need completion, 200–300-word critique and final PDFs; human review. |
| Public repository, README, self-assessment, Git log, ZIP, p.7 | `README.md`, Git history, `submission/` | PENDING HUMAN ACTION | README still says initialization/TODO; public link, self-score, log export and final ZIP not verified; no push or packaging in this session. |

## Submission readiness checklist

- Present and checked: three scripts, JSON datasets, nine local report candidates, defect drafts, masked screenshots, eight script-changing commits, logging skill and pending audit records.
- Present but needs editing: `README.md` (stale initialization and TODOs), `report/main_report.md`, LaTeX report tree, AI Audit and AI Critique Markdown/TeX, working AI-02 DOCX and template mapping; produce final PDFs and review privacy.
- Not verified / not yet prepared: completed public repository and GitHub issues, public report links, text Git log export, actual unlisted demo video, verified automation-skill demonstration, final ZIP. Do not infer existence from placeholders.
- Student action: substantive human review, verdicts, self-assessment, genuine voice/authorship video and decisions about publishing. No issue, remote push, fabricated video or final ZIP was created.
