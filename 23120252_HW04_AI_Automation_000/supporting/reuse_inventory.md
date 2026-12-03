# Reuse inventory

| Component inspected | Source | Decision | Reason |
|---|---|---|---|
| Student, course, lecturer, class information | HW05 `README.md`, `report/latex/chapters/00_student_information.tex`, `00_cover.tex` | Reused in HW04 templates | Preserve established identity and course metadata |
| LaTeX preamble, typography, margins, headers/footers, TOC and modular build | HW05 `report/latex/preamble.tex`, `main.tex` | Reused and retitled for HW04 | Preserve report consistency and independent build |
| University logo | HW05 `report/latex/figures/logo/university_logo.png` | Copied to HW04 LaTeX figures | Reusable identity asset |
| AI logging workflow | HW05 `skills/hw05-ai-session-log/` | Copied as `skills/hw04-ai-session-log/`, then retitled/path-adjusted | Required shared logging logic; fresh HW04 log only |
| AI-02 official form | Root `AI Templates/[AI-02] - FIT@HCMUS - AI Audit Report_En.docx` | Copied unchanged to `ai/forms/` | Mandatory AI Audit appendix |
| HW05 AI Critique/Audit content and PDFs | HW05 `ai/` | Not copied | Prior homework content and evidence must not leak into HW04 |
| HW05 performance plans, data, results, HTML reports and evidence | HW05 execution folders | Not copied | Unrelated to HW04 and would create false evidence |
| HW05 Git repository/history and build artifacts | HW05 `.git/`, `report/latex/build/`, generated outputs | Not copied | Explicitly prohibited by initialization request |
| HW05 performance-testing skill | HW05 `skills/performance-testing-workflow/` | Not copied | HW04 needs an automation skill, not a performance workflow |
| HW02 feature scope | HW02 `supporting/scope.md`, `README.md`, `report/Report.md` | Referenced only | Provides the three fixed feature choices; no scripts/evidence copied |
| HW02 execution evidence and old AI records | HW02 `evidence/`, `ai/` | Not copied | Not HW04 evidence; avoid stale AI history |

No `AGENTS.md` was found in the workspace or HW05 project during the read-only survey. No additional common agent instruction file was available to copy.
