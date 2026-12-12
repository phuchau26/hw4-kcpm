#!/usr/bin/env node
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const args = process.argv.slice(2); const opt = {};
for (let i = 0; i < args.length; i += 2) {
  if (!args[i]?.startsWith('--') || !args[i + 1] || args[i + 1].startsWith('--')) throw Error('Use --project DIR --spec FILE --case ID --feature FEATURE --browser chromium|firefox|webkit --out DIR');
  opt[args[i].slice(2)] = args[i + 1];
}
for (const k of ['project','spec','case','feature','browser','out']) if (!opt[k]) throw Error(`Missing --${k}`);
if (!/^[A-Za-z0-9_-]+$/.test(opt.case)) throw Error('Case ID must contain only letters, numbers, _ or -');
if (!/^[A-Za-z0-9_-]+$/.test(opt.feature)) throw Error('Feature must contain only letters, numbers, _ or -');
if (!['chromium','firefox','webkit'].includes(opt.browser)) throw Error('Unsupported browser');
const project = fs.realpathSync(opt.project);
if (!fs.existsSync(path.join(project,'.hw04-disposable'))) throw Error('Refuse: disposable project marker missing');
const spec = fs.realpathSync(path.resolve(project,opt.spec));
if (path.relative(project,spec).startsWith('..') || path.isAbsolute(path.relative(project,spec))) throw Error('Refuse: spec escapes disposable project');
const cli = require.resolve('@playwright/test/cli', { paths: [project] });
const grep = `(?:^|\\s)${opt.case.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')}(?:\\s|$)`;
const specArgument = path.relative(project, spec).split(path.sep).join('/');
const base = ['test',specArgument,`--project=${opt.browser}`,`--grep=${grep}`,'--workers=1'];
const list = spawnSync(process.execPath,[cli,...base,'--list','--reporter=json'],{cwd:project,encoding:'utf8',maxBuffer:10*1024*1024});
if (list.status !== 0) { process.stderr.write(list.stderr || 'Playwright list failed; inspect selected path and ID.\n'); process.exit(list.status || 1); }
let data; try { data = JSON.parse(list.stdout); } catch { throw Error('Preflight returned invalid JSON'); }
let count=0; function visit(x){ if(x.specs) for(const s of x.specs) count += (s.tests || []).length; for(const child of x.suites || []) visit(child); }
for(const suite of data.suites || []) visit(suite);
if(count !== 1) throw Error(`Refuse: expected exactly one listed test; got ${count}`);
const parent=path.resolve(opt.out); fs.mkdirSync(parent,{recursive:true});
const now=new Date().toISOString(), dir=fs.mkdtempSync(path.join(parent,now.replace(/[:.]/g,'-')+'-'));
const result=spawnSync(process.execPath,[cli,...base,'--reporter=html'],{cwd:project,stdio:'inherit',env:{...process.env,PLAYWRIGHT_HTML_OUTPUT_DIR:dir,PLAYWRIGHT_HTML_OPEN:'never'}});
const index=path.join(dir,'index.html');
if(fs.existsSync(index)) {
 const html=fs.readFileSync(index,'utf8'); const line=`Run by: 23120252 | ${now} | Feature: ${opt.feature} | Case: ${opt.case} | Browser: ${opt.browser} | LOCAL REVIEW ONLY`;
 if(!/<body\b/i.test(html)) throw Error('Unexpected report HTML: missing body');
 fs.writeFileSync(index,html.replace(/<body([^>]*)>/i,`<body$1><div style="padding:12px;background:#e8f0fe;color:#111;font:16px sans-serif">${line}</div>`));
 console.log(`Report: ${index}`);
} else console.error('No HTML report generated');
process.exit(result.status ?? 1);
