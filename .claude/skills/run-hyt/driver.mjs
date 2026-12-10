#!/usr/bin/env node
// Driver for the Hôtel Regina demo site (index.html at repo root).
// Serves the repo root on a throwaway local port (same as Vercel static hosting),
// drives it with headless Chromium via Playwright, and writes screenshots.
//
// Usage (from repo root):
//   node .claude/skills/run-hyt/driver.mjs smoke                 # full check, exit 1 on failure
//   node .claude/skills/run-hyt/driver.mjs shot [opts]           # one screenshot
//   node .claude/skills/run-hyt/driver.mjs book 2027-01-10 2027-01-12 3 [--lang en]
//   node .claude/skills/run-hyt/driver.mjs eval "document.title" [opts]
//   node .claude/skills/run-hyt/driver.mjs serve [port]          # just serve, Ctrl-C to stop
// Options: --mobile  --dark  --lang fr|en  --hash presentation  --full  --no-fonts  --fix-viewport
//          --section histoire|chambres|terrasse|quartier|contact  --out <file.png>
//          --url <https://...>  (drive a deployed copy instead of the local file)
// Screenshots land in /tmp/hyt-shots/ unless --out is given.

import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

// Playwright is pre-installed globally in the container (/opt/node-tools); resolve it
// from there if it is not in a local node_modules (this repo has no package.json).
const require = createRequire(import.meta.url);
let chromium;
for (const p of ['playwright', '/opt/node-tools/node_modules/playwright']) {
  try { ({ chromium } = require(p)); break; } catch {}
}
if (!chromium) { console.error('playwright not found: npm i -g playwright'); process.exit(2); }

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');
const SHOTS = '/tmp/hyt-shots';
fs.mkdirSync(SHOTS, { recursive: true });

const argv = process.argv.slice(2);
const cmd = argv.shift() || 'smoke';
const opt = { pos: [] };
for (let i = 0; i < argv.length; i++) {
  const a = argv[i];
  if (['--mobile', '--dark', '--full', '--no-fonts', '--fix-viewport'].includes(a)) opt[a.slice(2)] = true;
  else if (a.startsWith('--')) opt[a.slice(2)] = argv[++i];
  else opt.pos.push(a);
}

const TYPES = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml' };
function serve(port = 0) {
  const srv = http.createServer((req, res) => {
    let p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    if (p.endsWith('/')) p += 'index.html';
    const f = path.join(ROOT, p);
    if (!f.startsWith(ROOT) || f.includes(`${path.sep}.`) || !fs.existsSync(f)) { res.writeHead(404); return res.end('404'); }
    res.writeHead(200, { 'content-type': TYPES[path.extname(f)] || 'application/octet-stream' });
    fs.createReadStream(f).pipe(res);
  });
  return new Promise(r => srv.listen(port, '127.0.0.1', () => r(srv)));
}

async function open({ mobile, dark, lang, hash } = opt) {
  let srv, base = opt.url;
  if (!base) { srv = await serve(); base = `http://127.0.0.1:${srv.address().port}/`; }
  const browser = await chromium.launch();
  const ctx = await browser.newContext({
    ...(mobile ? { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true }
               : { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 }),
    colorScheme: dark ? 'dark' : 'light',
    locale: lang === 'en' ? 'en-GB' : 'fr-FR',
  });
  // Google Fonts load fine through the container proxy (~1s). --no-fonts blocks them for
  // offline runs; the page then falls back to Georgia / system-ui (narrower glyphs).
  if (opt['no-fonts']) await ctx.route(/fonts\.(googleapis|gstatic)\.com/, r => r.abort());
  // Never actually leave for wa.me / booking.com: record the URL and stop there.
  const outbound = [];
  await ctx.route(/^https:\/\/(wa\.me|www\.booking\.com|www\.google\.com)\//, r => { outbound.push(r.request().url()); r.fulfill({ body: 'blocked by driver', contentType: 'text/plain' }); });
  // index.html ships without <meta name="viewport"> (it was exported as an artifact body),
  // so real phones lay it out at 980px. --fix-viewport injects the tag to preview the fix.
  if (opt['fix-viewport']) await ctx.addInitScript(() => document.addEventListener('DOMContentLoaded', () => {
    const m = document.createElement('meta'); m.name = 'viewport'; m.content = 'width=device-width, initial-scale=1, viewport-fit=cover'; document.head.prepend(m);
  }));
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push('pageerror: ' + e.message));
  page.on('console', m => { if (m.type() === 'error' && !/ERR_FAILED|fonts/.test(m.text())) errors.push('console: ' + m.text()); });
  await page.goto(base + (hash ? '#' + hash : ''), { waitUntil: 'load' });
  if (lang) await page.click(`.lang button[data-lang="${lang}"]`);
  await page.waitForSelector('#rooms .room');
  await page.waitForTimeout(400 + 24 * 140); // lit windows of the SVG facade switch on one by one
  const close = async () => { await browser.close(); srv?.close(); };
  return { page, errors, outbound, close, base };
}

async function shot(page, name) {
  const file = opt.out || path.join(SHOTS, `${name}.png`);
  if (opt.section) { await page.locator('#' + opt.section).scrollIntoViewIfNeeded(); await page.waitForTimeout(300); }
  await page.screenshot({ path: file, fullPage: !!opt.full });
  console.log('screenshot', file);
  return file;
}

const tag = () => [opt.mobile ? 'mobile' : 'desktop', opt.dark && 'dark', opt['fix-viewport'] && 'fixvp', opt.lang, opt.hash, opt.section, opt.full && 'full'].filter(Boolean).join('-');

if (cmd === 'serve') {
  const srv = await serve(+opt.pos[0] || 8080);
  console.log(`serving ${ROOT} on http://127.0.0.1:${srv.address().port}/  (Ctrl-C to stop)`);
} else if (cmd === 'shot') {
  const s = await open();
  await shot(s.page, tag());
  if (s.errors.length) console.log(s.errors.join('\n'));
  await s.close();
} else if (cmd === 'eval') {
  const s = await open();
  console.log(JSON.stringify(await s.page.evaluate(opt.pos[0]), null, 2));
  await s.close();
} else if (cmd === 'book') {
  const [d1, d2, g = '2'] = opt.pos;
  const s = await open();
  await s.page.fill('#d1', d1);
  await s.page.dispatchEvent('#d1', 'change');
  if (d2) await s.page.fill('#d2', d2);
  await s.page.selectOption('#gp', g);
  await s.page.locator('#bookf').scrollIntoViewIfNeeded();
  await shot(s.page, 'book-' + tag());
  await Promise.all([s.page.waitForURL(/wa\.me/), s.page.click('#bookf button[type=submit]')]);
  const u = new URL(s.outbound.at(-1));
  console.log('whatsapp', u.origin + u.pathname);
  console.log('message ', u.searchParams.get('text'));
  await s.close();
} else if (cmd === 'smoke') {
  const fails = [];
  const ok = (c, m) => { console.log((c ? 'ok   ' : 'FAIL ') + m); if (!c) fails.push(m); };
  for (const mobile of [false, true]) {
    opt.mobile = mobile; opt.lang = undefined;
    const s = await open();
    const p = s.page;
    const v = mobile ? 'mobile' : 'desktop';
    ok(await p.title() === 'Hôtel Regina Tétouan', `${v}: title`);
    ok(await p.locator('#rooms .room').count() === 5, `${v}: 5 room cards rendered`);
    ok(await p.locator('#stops li').count() === 7, `${v}: 7 walking stops rendered`);
    ok(await p.locator('#scene svg .win[fill="#ffcf79"]').count() > 0, `${v}: facade SVG drawn, windows lit`);
    const broken = await p.$$eval('img', is => is.filter(i => !i.complete || i.naturalWidth === 0).length);
    ok(broken === 0, `${v}: all ${await p.locator('img').count()} inline photos decoded (${broken} broken)`);
    ok(/^https:\/\/wa\.me\/212\d+\?text=/.test(await p.getAttribute('.wa-link', 'href')), `${v}: WhatsApp links wired`);
    ok(await p.locator('#demo').isVisible(), `${v}: demo banner visible by default`);
    const overflow = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    ok(overflow <= 0, `${v}: no horizontal overflow (${overflow}px)`);
    if (mobile) {
      const w = await p.evaluate(() => innerWidth);
      ok(w === 390, `mobile: <meta name="viewport"> present (layout width ${w}px, want 390)`);
      ok(await p.locator('.mbar').isVisible(), 'mobile: sticky WhatsApp bar visible');
    }
    await shot(p, v);
    // language toggle
    await p.click('.lang button[data-lang="en"]');
    ok(await p.textContent('#chambres h2') === 'Rooms', `${v}: EN toggle translates`);
    ok(/Hello/.test(decodeURIComponent(await p.getAttribute('.wa-link', 'href'))), `${v}: EN WhatsApp message`);
    ok(await p.evaluate(() => localStorage.getItem('regina-lang')) === 'en', `${v}: language persisted`);
    await p.click('.lang button[data-lang="fr"]');
    // presentation mode hides the demo notes banner
    await p.evaluate(() => { location.hash = 'presentation'; });
    await p.waitForTimeout(100);
    ok(!(await p.locator('#demo').isVisible()), `${v}: #presentation hides demo banner`);
    ok(s.errors.length === 0, `${v}: no JS errors ${s.errors.join(' | ')}`);
    await s.close();
  }
  // booking form -> WhatsApp message
  opt.mobile = false;
  const s = await open();
  await s.page.fill('#d1', '2027-03-10');
  await s.page.dispatchEvent('#d1', 'change');
  ok(await s.page.inputValue('#d2') === '2027-03-11', 'booking: departure auto-set to arrival + 1');
  await s.page.selectOption('#gp', '3');
  await Promise.all([s.page.waitForURL(/wa\.me/), s.page.click('#bookf button[type=submit]')]);
  const msg = new URL(s.outbound.at(-1)).searchParams.get('text');
  ok(msg.includes('du 10/03/2027 au 11/03/2027 pour 3 personne(s)'), `booking: message "${msg}"`);
  await s.close();
  console.log(fails.length ? `\n${fails.length} FAILED` : '\nALL OK');
  process.exit(fails.length ? 1 : 0);
} else {
  console.error('unknown command: ' + cmd); process.exit(2);
}
