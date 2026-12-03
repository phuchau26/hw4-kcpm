# HW04 LaTeX report build

This is an independent copy of the HW05 LaTeX system with HW05-specific content removed. It retains the established fonts, colors, margins, cover design, logo, header/footer, page numbering, table of contents, modular chapters, and appendices.

From this directory, build after real report content exists:

```text
xelatex -interaction=nonstopmode -halt-on-error -output-directory=build main.tex
xelatex -interaction=nonstopmode -halt-on-error -output-directory=build main.tex
```

The initialization check may use `build/`, but generated build artifacts are not submission content and should remain ignored. The final PDF should be renamed to `23120252_HW04_Automation_Testing_Report.pdf` under `report/` only after the report is complete and visually reviewed.
