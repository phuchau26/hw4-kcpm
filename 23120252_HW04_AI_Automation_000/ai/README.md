# AI compliance workspace

HW04 section 9 requires a complete AI Audit Report for every AI interaction when AI is used, including tool, date/time, verbatim prompt, and AI output. Section 10 requires a 200–300-word AI Critique. Section 14 requires both documents in Markdown and PDF.

Files prepared:

- `prompt_log.md`: fresh HW04 chronological log; no HW05 history is copied.
- `AI_Audit_Report.md`: working audit skeleton.
- `AI_Audit_Report.tex`: PDF-source skeleton; build only after real audit content exists.
- `AI_Critique.md`: 200–300-word critique placeholder; no text is invented now.
- `AI_Critique.tex`: PDF-source skeleton.
- `forms/`: only the unmodified official AI-02 form, because it is the directly required audit template.
- `template_mapping.md`: full comparison of the five companion templates AI-02 through AI-06.

The HW04 declaration is prepared as a mandatory disclosure paragraph inside the AI Audit Report and main report appendix. A separate AI-03 form is not copied because the HW04 PDF does not list it as a required submission file; the decision is documented in the mapping.

## PDF build

After real Markdown content is reviewed, run from this `ai/` directory:

```text
xelatex -interaction=nonstopmode -halt-on-error -output-directory=build AI_Audit_Report.tex
xelatex -interaction=nonstopmode -halt-on-error -output-directory=build AI_Critique.tex
```

The resulting PDFs are working outputs until the student reviews them visually and copies the final versions to the submission package.
