// Fährt das echte Spiel im Browser, für Bilder und Abläufe. Braucht Playwright mit Chromium (in Cloud-Sitzungen vorhanden, bewusst nicht in package.json).
// Als Befehl:  npm run bild -- <x> <z> [--y=12] [--yaw=0] [--pit=.25] [--vor=2] [--handy] [--js="T.mGo(2)"] [--aus=datei.jpg]
// Als Baukasten: import { oeffne } from './spiel.mjs'; const s = await oeffne(); await s.hin(370, 700); await s.bild('a.jpg'); await s.zu();
import { createRequire } from 'node:module';
import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

let server = null;
/** Startet Server und Spiel. o: handy, w (Raum für mehrere Spieler, sonst allein), stand (Teile des Spielstands), breit, hoch, scharf (doppelt so viele Bildpunkte, für schirm) */
export async function oeffne(o = {}) {
  if (!server) { Object.assign(process.env, { PORT: process.env.PORT || '0' }); server = await import('../server.js'); }
  const port = await server.bereit;
  let pw; try { pw = createRequire(import.meta.url)('playwright'); } catch { throw Error('Playwright fehlt. In Cloud-Sitzungen ist es global installiert, sonst: npm i -g playwright'); }
  const browser = await pw.chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const ctx = await browser.newContext({ viewport: { width: o.breit || (o.handy ? 844 : 1280), height: o.hoch || (o.handy ? 390 : 720) }, hasTouch: !!o.handy, isMobile: !!o.handy, deviceScaleFactor: o.scharf ? 2 : 1 });
  const seite = await ctx.newPage(), fehler = [];
  seite.setDefaultTimeout(180e3);
  seite.on('pageerror', e => fehler.push(e.stack || e.message));
  seite.on('console', m => { if (m.type() === 'error') fehler.push(m.text()); });
  await seite.addInitScript(w => { window.__test = {}; try { localStorage.setItem('kk-allein', w ? '0' : '1'); localStorage.setItem('klapskolonie-grafik', '1'); } catch { /* egal */ } }, o.w || '');
  await seite.goto(`http://localhost:${port}/${o.w ? 'w/' + o.w : ''}`);
  await seite.waitForFunction(() => window.LADE && !document.getElementById('play').disabled);
  await seite.click('#play');
  await seite.waitForFunction(() => !document.getElementById('hud').hidden);
  // Alles offen, geschlüpft und satt. Danach läuft die Zeit nur noch mit vor()
  await seite.evaluate(stand => { const T = window.__test, S = T.S_(); T.freeze(); Object.assign(S.s, { auf: 1, strand: 1, berg: 1 }, stand.s); const { s, ...rest } = stand; Object.assign(S, { en: 100 }, rest); }, o.stand || {});
  const s = {
    seite, fehler,
    /** Rechnet im Spiel. fn bekommt T = window.__test und das Argument a */
    js: (fn, a) => typeof fn === 'string' ? seite.evaluate(`{const T=window.__test;(${fn})}`) : seite.evaluate(`(${fn})(window.__test,${JSON.stringify(a ?? null)})`),
    /** Spielt so viele Sekunden vor, in Schritten zu 1/30 s */
    vor: (sek = 1) => seite.evaluate(n => { for (let i = 0; i < n; i++) window.__test.grSch(1 / 30); }, Math.round(sek * 30)),
    /** Setzt den Pinguin hin. Ohne y auf den höchsten Boden */
    async hin(x, z, { y = null, yaw = 0 } = {}) { await seite.evaluate(([x, z, y, yaw]) => { const { P, gl } = window.__test; Object.assign(P, { x, z, y: y ?? gl(x, z, 400), yaw, vx: 0, vy: 0, vz: 0, mode: 0, pitch: 0, roll: 0 }); }, [x, z, y, yaw]); },
    blick: (yaw, pit = .25) => seite.evaluate(([a, b]) => window.__test.setCam(a, b), [yaw, pit]),
    async bild(datei) { const d = await seite.evaluate(() => { window.__test.grBild(); return [...document.querySelectorAll('canvas')].sort((a, b) => b.width * b.height - a.width * a.height)[0].toDataURL('image/jpeg', .9); }); writeFileSync(datei, Buffer.from(d.split(',')[1], 'base64')); return datei; },
    /** Mit Anzeige und Menüs, dafür langsamer */
    schirm: datei => seite.screenshot({ path: datei }),
    zu: () => browser.close(),
  };
  await s.vor(12);
  return s;
}
export const ende = code => { server?.beenden(); process.exit(code); };

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const a = process.argv.slice(2), opt = Object.fromEntries(a.filter(v => v.startsWith('--')).map(v => { const i = v.indexOf('='); return i < 0 ? [v.slice(2), true] : [v.slice(2, i), v.slice(i + 1)]; }));
  const [x, z] = a.filter(v => !v.startsWith('--')).map(Number);
  if (!Number.isFinite(x) || !Number.isFinite(z)) { console.log('Aufruf: npm run bild -- <x> <z> [--y=] [--yaw=] [--pit=] [--vor=] [--handy] [--js=] [--aus=]'); process.exit(2); }
  const s = await oeffne({ handy: !!opt.handy }), yaw = +(opt.yaw || 0), aus = opt.aus || 'bild.jpg';
  await s.hin(x, z, { y: opt.y === undefined ? null : +opt.y, yaw });
  if (opt.js) console.log('js:', await s.js(opt.js));
  await s.blick(yaw, +(opt.pit || .25)); await s.vor(+(opt.vor || 2)); await s.bild(aus);
  const p = await s.js(({ P }) => [P.x, P.y, P.z, P.mode].map(v => Math.round(v * 100) / 100));
  console.log(aus, 'Ort und Modus', p.join(' '), s.fehler.length ? '\nFEHLER ' + s.fehler.join('\n') : 'ohne Fehler');
  await s.zu(); ende(s.fehler.length ? 1 : 0);
}
