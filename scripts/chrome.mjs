// Bağımlılıksız Chrome denetimi (DevTools protokolü). PDF üretimi ve testler kullanır.
import { spawn } from 'node:child_process';
import { mkdtempSync, readFileSync, existsSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const BIN = process.env.CHROME || ['/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'].find(existsSync);
export const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

export async function launch() {
  if (!BIN) throw new Error('Chrome bulunamadı. CHROME ortam değişkenine yolunu yazın.');
  const dir = mkdtempSync(join(tmpdir(), 'ders-chrome-'));
  const proc = spawn(BIN, ['--headless=new', '--remote-debugging-port=0', `--user-data-dir=${dir}`, '--no-first-run', '--disable-extensions', '--allow-file-access-from-files', 'about:blank'], { stdio: 'ignore' });
  const f = join(dir, 'DevToolsActivePort');
  for (let i = 0; i < 100 && !existsSync(f); i++) await sleep(100);
  await sleep(100);
  const [port, path] = readFileSync(f, 'utf8').trim().split('\n');
  const ws = new WebSocket(`ws://127.0.0.1:${port}${path}`);
  await new Promise((r, j) => { ws.onopen = r; ws.onerror = j; });
  let id = 0; const wait = new Map(), subs = [];
  ws.onmessage = (m) => { const d = JSON.parse(m.data); if (d.id) { const w = wait.get(d.id); wait.delete(d.id); d.error ? w[1](new Error(d.error.message)) : w[0](d.result); } else subs.forEach((s) => s(d)); };
  const send = (method, params = {}, sessionId) => new Promise((r, j) => { wait.set(++id, [r, j]); ws.send(JSON.stringify({ id, method, params, sessionId })); });

  async function newPage({ width = 1366, height = 768, mobile = false } = {}) {
    const { targetId } = await send('Target.createTarget', { url: 'about:blank' });
    const { sessionId } = await send('Target.attachToTarget', { targetId, flatten: true });
    const s = (m, p) => send(m, p, sessionId), errors = [], requests = [];
    subs.push((d) => {
      if (d.sessionId !== sessionId) return;
      if (d.method === 'Runtime.exceptionThrown') errors.push(d.params.exceptionDetails.exception?.description || d.params.exceptionDetails.text);
      if (d.method === 'Log.entryAdded' && d.params.entry.level === 'error') errors.push(d.params.entry.text + ' ' + (d.params.entry.url || ''));
      if (d.method === 'Network.requestWillBeSent') requests.push(d.params.request.url);
    });
    await Promise.all(['Page', 'Runtime', 'Log', 'Network'].map((x) => s(x + '.enable')));
    const size = (w, h, mob = false) => s('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile: mob });
    await size(width, height, mobile);
    const js = async (expression) => { const r = await s('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true, userGesture: true }); if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text); return r.result.value; };
    const mouse = (type, x, y, extra = {}) => s('Input.dispatchMouseEvent', { type, x, y, button: 'left', buttons: type === 'mouseReleased' ? 0 : 1, clickCount: 1, pointerType: 'pen', force: .6, ...extra });
    return {
      s, js, size, errors, requests,
      async goto(url) { const p = new Promise((r) => subs.push(function f(d) { if (d.sessionId === sessionId && d.method === 'Page.loadEventFired') { subs.splice(subs.indexOf(f), 1); r(); } })); await s('Page.navigate', { url }); await p; await js('document.fonts.ready.then(()=>1)'); await sleep(80); },
      async shot(path) { const { data } = await s('Page.captureScreenshot', { format: 'png' }); (await import('node:fs')).writeFileSync(path, Buffer.from(data, 'base64')); },
      async pdf(opts = {}) { const { data } = await s('Page.printToPDF', { preferCSSPageSize: true, printBackground: true, ...opts }); return Buffer.from(data, 'base64'); },
      async drag(pts) { await mouse('mousePressed', ...pts[0]); for (const p of pts.slice(1)) await mouse('mouseMoved', ...p); await mouse('mouseReleased', ...pts[pts.length - 1]); },
      hover: (x, y, pointerType = 'pen') => mouse('mouseMoved', x, y, { button: 'none', buttons: 0, force: 0, pointerType }),
      press: (x, y) => mouse('mousePressed', x, y), release: (x, y) => mouse('mouseReleased', x, y),
      async click(x, y) { await mouse('mousePressed', x, y, { pointerType: 'mouse' }); await mouse('mouseReleased', x, y, { pointerType: 'mouse' }); },
      async key(key, code = key, vk = 0, modifiers = 0) { await s('Input.dispatchKeyEvent', { type: 'keyDown', key, code, windowsVirtualKeyCode: vk, modifiers }); await s('Input.dispatchKeyEvent', { type: 'keyUp', key, code, windowsVirtualKeyCode: vk, modifiers }); },
    };
  }
  return { newPage, async close() { await send('Browser.close').catch(() => {}); await Promise.race([new Promise((r) => proc.on('exit', r)), sleep(2000)]); proc.kill(); try { rmSync(dir, { recursive: true, force: true }); } catch {} } };
}
