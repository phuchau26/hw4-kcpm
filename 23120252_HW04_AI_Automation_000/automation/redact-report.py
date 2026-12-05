"""Create a report copy with the current project root removed from embedded JSON.

Usage: python automation/redact-report.py RAW_REPORT_DIR NEW_REPORT_DIR
This does not remove arbitrary secrets; review the copy before publication.
"""
import base64
import io
import json
import pathlib
import re
import shutil
import sys
import zipfile

src, dst = map(pathlib.Path, sys.argv[1:3])
if not (src / 'index.html').is_file() or dst.exists():
    raise SystemExit('Source report must exist and destination must be new')
shutil.copytree(src, dst)
index = dst / 'index.html'
html = index.read_text(encoding='utf-8')
pattern = re.compile(r'data:application/zip;base64,([A-Za-z0-9+/=]+)')
root = str(pathlib.Path.cwd().resolve())
variants = {root, root.replace('\\', '/')}
replacements = [0]

def redact(value):
    if isinstance(value, dict):
        return {key: redact(item) for key, item in value.items()}
    if isinstance(value, list):
        return [redact(item) for item in value]
    if isinstance(value, str):
        for prefix in variants:
            replacements[0] += value.count(prefix)
            value = value.replace(prefix, '<PROJECT_ROOT>')
    return value

def rewrite(match):
    original = zipfile.ZipFile(io.BytesIO(base64.b64decode(match.group(1))))
    out = io.BytesIO()
    with original, zipfile.ZipFile(out, 'w') as target:
        for info in original.infolist():
            content = original.read(info.filename)
            if info.filename.endswith('.json'):
                obj = json.loads(content)
                content = json.dumps(redact(obj), ensure_ascii=False, separators=(',', ':')).encode('utf-8')
            target.writestr(info, content)
    return 'data:application/zip;base64,' + base64.b64encode(out.getvalue()).decode('ascii')

html, archives = pattern.subn(rewrite, html)
if archives != 1:
    raise SystemExit('Unexpected embedded archive count; inspect the copy manually')
index.write_text(html, encoding='utf-8')
print(f'Created {dst}; redacted {replacements[0]} project-root occurrences in embedded JSON. Review all contents.')
