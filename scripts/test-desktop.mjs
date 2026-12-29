// Drives the real packaged Windows app (CI): node scripts/test-desktop.mjs <path to SkillForge.exe>
import { _electron as electron } from 'playwright';
import { existsSync, mkdtempSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';

let failed = 0;
const check = (n, ok, x = '') => { console.log(`${ok ? 'PASS' : 'FAIL'}  ${n} ${x}`); if (!ok) failed++; };
const data = mkdtempSync(path.join(tmpdir(), 'sf-'));
const open = async () => {
  const app = await electron.launch({ executablePath: process.argv[2], args: ['--user-data-dir=' + data] });
  const page = await app.firstWindow();
  page.on('pageerror', (e) => check('no page error', false, e.message));
  return { app, page };
};
let { app, page } = await open();
await page.fill('#f-name', 'Tester'); await page.fill('#f-username', 'tester'); await page.fill('#f-pw', 'secret12'); await page.fill('#f-pw2', 'secret12');
await page.click('form button[type=submit]');
await page.waitForSelector('.home');
check('sidebar shown, bottom bar hidden', await page.locator('.sidenav').isVisible() && !(await page.locator('.bbar').isVisible().catch(() => false)));
const file = path.join(data, 'progress.json');
await app.evaluate(({ session }, p) => session.defaultSession.on('will-download', (_e, item) => item.setSavePath(p)), file);
await page.locator('.sidenav button', { hasText: /Profile|حسابي/ }).first().click();
await page.locator('.transfer .btn-primary').click();
for (let i = 0; i < 20 && !existsSync(file); i++) await page.waitForTimeout(250);
await page.waitForTimeout(500);
check('progress file saved to disk', existsSync(file) && JSON.parse(readFileSync(file, 'utf8')).app === 'skillforge-progress');
// YouTube embed (informational: YouTube may block CI machines)
const yt = await page.evaluate(() => new Promise((r) => { const f = document.createElement('iframe'); f.id = 'yt'; f.src = 'https://www.youtube-nocookie.com/embed/mklu2H3gxM8?enablejsapi=1'; f.onload = () => r('loaded'); document.body.append(f); setTimeout(() => r('timeout'), 15000); }));
await page.waitForTimeout(4000);
const frame = page.frames().find((f) => f.url().includes('youtube'));
const text = frame ? await frame.locator('body').innerText().catch(() => '') : '';
console.log('INFO  youtube:', yt, JSON.stringify(text.slice(0, 200)));
check('YouTube does not report error 153', !/153/.test(text));
await app.close();
({ app, page } = await open());
await page.waitForSelector('.home', { timeout: 15000 }).catch(() => {});
check('account still there after restart', (await page.locator('.home').count()) > 0);
await app.close();
process.exit(failed ? 1 : 0);
