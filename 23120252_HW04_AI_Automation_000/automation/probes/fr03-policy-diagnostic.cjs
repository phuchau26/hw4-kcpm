// Local diagnostic only. Never print credentials, OTPs, alert contents, or screenshots.
const { chromium, webkit } = require('@playwright/test');
const { DatabaseSync } = require('node:sqlite');
const { randomUUID, randomBytes, createHash } = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');
const dbPath = path.resolve('../hw04-local-runtime/fr14-close/eshop-sut/backend/database.sqlite');
if (process.env.HW04_ISOLATED_RUNTIME !== 'yes' || fs.realpathSync(process.env.HW04_ISOLATED_SQLITE || '.') !== fs.realpathSync(dbPath)) throw Error('Unknown isolated database');
const db = new DatabaseSync(dbPath);
const snapshot = () => createHash('sha256').update(JSON.stringify(db.prepare('SELECT * FROM users ORDER BY id').all())).digest('hex');
const initial = snapshot();
async function run() {
 const browser = await chromium.launch();
 try {
  for (const kind of ['control','special','upper','lower','digit']) {
   const marker = 'HW04-DIAG-' + randomUUID(), email = marker + '@example.invalid', old = randomBytes(20).toString('hex');
   let id; const page = await browser.newPage();
   try {
    const r = await fetch('http://localhost:3000/api/register',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({name:marker,email,password:old})});
    if (!r.ok) throw Error('registration failed'); id=(await r.json()).id;
    const row=db.prepare('SELECT name,email FROM users WHERE id=?').get(id);
    if (!row || row.name!==marker || row.email!==email) throw Error('isolated fixture mismatch');
    let dialog = false, requests = 0;
    page.on('dialog', d => { dialog=true; void d.dismiss(); });
    page.on('request', r => { if(r.url().endsWith('/api/reset-password')) requests++; });
    await page.goto('http://127.0.0.1:5173/login');
    await page.getByRole('link',{name:'Quên mật khẩu?'}).click();
    await page.locator('form input').first().fill(email);
    await page.getByRole('button',{name:'Lấy mã OTP'}).click();
    await page.getByRole('button',{name:'Đặt lại mật khẩu'}).waitFor();
    const token=db.prepare('SELECT reset_token FROM users WHERE id=?').get(id).reset_token;
    if (!token || !/^\d+$/.test(token)) throw Error('missing issued OTP');
    const supplied={ control:'Aa1 bcdefg', special:'Aa1 bcdefg', upper:'aa1!bcdefg', lower:'AA1!BCDEFG', digit:'Aa!bcdefgh' }[kind];
    await page.evaluate(({token,supplied})=>{const fields=document.querySelectorAll('form input'); for(const [i,v] of [token,supplied].entries()){Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set.call(fields[i],v);fields[i].dispatchEvent(new Event('input',{bubbles:true}));}},{token,supplied});
    await page.getByRole('button',{name:'Đặt lại mật khẩu'}).click();
    await require('@playwright/test').expect.poll(()=>dialog || requests>0).toBe(true);
    if(requests) await require('@playwright/test').expect.poll(()=>db.prepare('SELECT reset_token FROM users WHERE id=?').get(id).reset_token===null).toBe(true);
    const after=db.prepare('SELECT password,reset_token FROM users WHERE id=?').get(id);
    console.log(JSON.stringify({kind,otpDigits:token.length,dialog,requests,passwordChanged:after.password!==old,tokenConsumed:after.reset_token===null}));
   } finally {
    await page.close();
    if(id!==undefined && Number(db.prepare('DELETE FROM users WHERE id=? AND name=? AND email=?').run(id,marker,email).changes)!==1) throw Error('cleanup identity mismatch');
    if(snapshot()!==initial) throw Error('users snapshot mismatch; inspect manually');
   }
  }
 } finally { await browser.close(); }
 console.log(JSON.stringify({usersSnapshotMatches:snapshot()===initial,integrity:db.prepare('PRAGMA integrity_check').get().integrity_check})); db.close();
}
run().catch(e=>{console.error('Diagnostic failed:',e.message);process.exitCode=1;});
