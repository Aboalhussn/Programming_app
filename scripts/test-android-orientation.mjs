// Runs against an emulator/phone with the debug APK installed and open (needs adb, Node 22+).
import { execSync } from 'node:child_process';
const sh = (c) => execSync(c, { encoding: 'utf8' });
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
let failed = 0;
const check = (name, ok, extra = '') => { console.log(`${ok ? 'PASS' : 'FAIL'}  ${name} ${extra}`); if (!ok) failed++; };

let sock;
for (let i = 0; i < 40 && !sock; i++) {
  sock = sh('adb shell cat /proc/net/unix').match(/webview_devtools_remote_\d+/)?.[0];
  if (!sock) await wait(3000);
}
if (!sock) throw new Error('WebView not found');
sh(`adb forward tcp:9333 localabstract:${sock}`);
await wait(5000);
const page = (await (await fetch('http://127.0.0.1:9333/json')).json()).find((p) => p.type === 'page');
const ws = new WebSocket(page.webSocketDebuggerUrl);
await new Promise((r, j) => { ws.onopen = r; ws.onerror = j; });
let id = 0; const pend = {};
ws.onmessage = (m) => { const d = JSON.parse(m.data); pend[d.id]?.(d.result); };
const js = (expression) => new Promise((r) => { pend[++id] = (x) => r(x?.result?.value); ws.send(JSON.stringify({ id, method: 'Runtime.evaluate', params: { expression, userGesture: true, awaitPromise: true, returnByValue: true } })); });
const size = () => js('JSON.stringify([innerWidth, innerHeight, !!document.fullscreenElement])').then(JSON.parse);
const portrait = ([w, h]) => h > w;
const rotate = (n) => sh(`adb shell settings put system user_rotation ${n}`);
const shot = (n) => sh(`adb exec-out screencap -p > shot-${n}.png`);

sh('adb shell settings put system accelerometer_rotation 0');
// Android's one-time "Viewing full screen" tip would take the first back press
sh('adb shell settings put secure immersive_mode_confirmations confirmed');
let s = await size(); check('starts in portrait', portrait(s), s);
rotate(1); await wait(3000);
s = await size(); check('phone turned sideways: app stays portrait', portrait(s), s); shot('app-sideways');
rotate(0); await wait(2000);

// Same path YouTube's button takes: an iframe with allowfullscreen asks for full screen.
await js(`(async()=>{window.__mark=1;const f=document.createElement('iframe');f.id='tv';f.allowFullscreen=true;f.style='position:fixed;inset:0;width:100%;height:200px;z-index:9999';f.srcdoc='<body style="margin:0;background:#c00;color:#fff;font:40px sans-serif">VIDEO</body>';document.body.append(f);await new Promise(r=>f.onload=r);})()`);
const full = () => js(`document.getElementById('tv').contentDocument.body.requestFullscreen().then(()=>'ok',e=>String(e))`);
console.log('request:', await full()); await wait(4000);
s = await size(); check('full-screen video is landscape', !portrait(s) && s[2], s); shot('video-fullscreen');
const url = await js('location.href');
console.log(sh('adb shell dumpsys window | grep mCurrentFocus').trim());
sh('adb shell input keyevent 4'); await wait(4000);
s = await size(); check('back button leaves full screen, portrait again', portrait(s) && !s[2], s); shot('after-back');
check('same screen, app not restarted', (await js('window.__mark')) === 1 && (await js('location.href')) === url);
console.log('request:', await full()); await wait(4000);
s = await size(); check('full screen works a second time', !portrait(s) && s[2], s);
await js('document.getElementById("tv").contentDocument.exitFullscreen()'); await wait(4000);
s = await size(); check('exit button returns to portrait', portrait(s) && !s[2], s);

// Progress file: "save as" screen writes the file, share sheet opens
await js(`window.__r='waiting';Capacitor.Plugins.ProgressFile.save({name:'SkillForge-test.json',text:'{"ok":"سلام"}'}).then(r=>window.__r=r.done,e=>window.__r=String(e));0`);
await wait(6000);
sh('adb shell uiautomator dump /sdcard/ui.xml');
const btn = sh('adb shell cat /sdcard/ui.xml').match(/text="SAVE"[^>]*bounds="\[(\d+),(\d+)\]\[(\d+),(\d+)\]"/i);
if (btn) sh(`adb shell input tap ${(+btn[1] + +btn[3]) / 2} ${(+btn[2] + +btn[4]) / 2}`);
await wait(4000);
check('progress file is saved', (await js('window.__r')) === true && /سلام/.test(sh('adb shell "cat /sdcard/Download/SkillForge-test.json || true"')), String(await js('window.__r')));
await js(`window.__r='waiting';Capacitor.Plugins.ProgressFile.share({name:'SkillForge-test.json',text:'{}'}).then(r=>window.__r=r.done,e=>window.__r=String(e));0`);
await wait(4000);
check('share sheet opens', (await js('window.__r')) === true && /chooser|intentresolver/i.test(sh('adb shell dumpsys window | grep mCurrentFocus')));
ws.close();
process.exit(failed ? 1 : 0);
