// Generates a real Playwright HTML report in a fresh run directory.
const { spawnSync } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');
const [feature, browser, mode = 'pilot'] = process.argv.slice(2);
if (!['A-FR03', 'B-FR09', 'C-FR14'].includes(feature) || !['chromium', 'firefox', 'webkit'].includes(browser) || !['pilot', 'probe'].includes(mode)) {
  console.error('Usage: node automation/run-report.cjs <A-FR03|B-FR09|C-FR14> <chromium|firefox|webkit> [pilot|probe]'); process.exit(2);
}
if (mode === 'pilot' && feature !== 'C-FR14') { console.error('Only the FR14 pilot exists.'); process.exit(2); }
const timestamp = new Date().toISOString();
const parent = path.resolve('reports/html', mode, feature, browser);
fs.mkdirSync(parent, { recursive: true });
const dir = fs.mkdtempSync(path.join(parent, timestamp.replace(/[:.]/g, '-') + '-'));
const config = mode === 'probe' ? 'automation/probes/reporting.config.ts' : 'playwright.config.ts';
const testPath = mode === 'probe' ? 'reporting.probe.spec.ts' : 'C-FR14.spec.ts';
const cli = require.resolve('@playwright/test/cli');
const result = spawnSync(process.execPath, [cli, 'test', testPath, '--config', config, `--project=${browser}`], {
  stdio: 'inherit', env: { ...process.env, HW04_REPORT_DIR: dir, HW04_ARTIFACTS_DIR: dir + '-artifacts' },
});
const index = path.join(dir, 'index.html');
if (fs.existsSync(index)) {
  const metadata = `Run by: 23120252 | ${timestamp} | Feature: ${feature} | Browser: ${browser} | ${mode.toUpperCase()}`;
  const html = fs.readFileSync(index, 'utf8');
  if (!html.includes('<body')) throw new Error('Unexpected Playwright HTML structure; metadata not injected');
  fs.writeFileSync(index, html.replace(/<body([^>]*)>/i, `<body$1><div id="hw04-run-metadata" style="padding:12px;background:#e8f0fe;color:#111;font:16px sans-serif">${metadata}</div>`));
  console.log(`Report: ${index}`);
} else console.error('No HTML report generated.');
process.exit(result.status ?? 1);
