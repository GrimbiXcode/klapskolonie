// Prüft Anmeldung und Spielstände mit echtem Postgres und nachgestelltem Discord. Aufruf: DATABASE_URL=… npm run test:konto
import { discord } from './discord.js';
if (!process.env.DATABASE_URL) { console.error('DATABASE_URL fehlt. Nimm eine leere Testdatenbank.'); process.exit(1); }
const { default: pg } = await import('pg'), alt = new pg.Client({ connectionString: process.env.DATABASE_URL }); await alt.connect();
if ((await alt.query("SELECT to_regclass('konto') AS k")).rows[0].k === null) await alt.query(`CREATE TABLE konto (id text PRIMARY KEY, name text NOT NULL, stand json, rev text NOT NULL DEFAULT '', erstellt timestamptz NOT NULL DEFAULT now(), gespeichert timestamptz);
  CREATE TABLE sitzung (hash text PRIMARY KEY, konto text NOT NULL REFERENCES konto(id) ON DELETE CASCADE, bis timestamptz NOT NULL, rev text NOT NULL DEFAULT '');
  INSERT INTO konto (id, name, stand, rev, gespeichert) VALUES ('999991', 'Alt', '{"v":1,"name":"Umzug","lvl":6}', 'r1', now()), ('999992', 'Leer', NULL, '', NULL);
  INSERT INTO sitzung VALUES ('h1', '999991', now() + interval '1 day', 'r1')`); // Stand von 1.10
const D = await discord();
Object.assign(process.env, { PORT: '0', DISCORD_URL: D.url, DISCORD_CLIENT_ID: 'kk', DISCORD_CLIENT_SECRET: 'geheim', OEFFENTLICHE_URL: '' });
const { bereit, stand, beenden } = await import('../server.js'), port = await bereit, B = 'http://localhost:' + port;
let gut = 0, schlecht = 0; const ok = (t, c, z) => { c ? gut++ : schlecht++; console.log(c ? 'ok    ' : 'FEHLER', t, c ? '' : JSON.stringify(z)); };
for (let i = 0; i < 50 && stand().konten !== 'bereit'; i++) await new Promise(r => setTimeout(r, 100));
ok('Datenbank bereit', stand().konten === 'bereit', stand());

const um = (await alt.query("SELECT s.id, s.stand->>'name' AS name, s.rev, z.revs FROM spielstand s JOIN sitzung z ON z.konto = s.konto WHERE s.konto = '999991'")).rows; ok('Spielstand von 1.10 ist umgezogen', um.length === 1 && um[0].id === 'alt' && um[0].name === 'Umzug' && um[0].rev === 'r1' && um[0].revs.alt === 'r1', um);
ok('leeres altes Konto bleibt leer', !(await alt.query("SELECT 1 FROM spielstand WHERE konto = '999992'")).rowCount); await alt.end();
const kekse = r => Object.fromEntries(r.headers.getSetCookie().map(k => k.split(';')[0].split(/=(.*)/s).slice(0, 2)));
const hol = (weg, keks = '', o = {}) => fetch(B + weg, { redirect: 'manual', ...o, headers: { cookie: keks, ...o.headers } });
const anfang = async (w = '', kopf) => { const r = await hol('/konto/an' + w, '', { headers: kopf }); return { r, ziel: new URL(r.headers.get('location')), keks: 'kk_an=' + kekse(r).kk_an }; };
const zurueck = (a, code, st = a.ziel.searchParams.get('state')) => hol('/konto/zurueck?' + new URLSearchParams({ code, state: st }), a.keks);
const rein = async (id, w) => { const r = await zurueck(await anfang(w), id); return { r, keks: 'kk_konto=' + kekse(r).kk_konto }; };
const lies = async keks => (await hol('/konto', keks)).json();
const setze = (keks, d, kopf) => hol('/konto/stand', keks, { method: 'PUT', body: JSON.stringify(d), headers: { 'content-type': 'application/json', ...kopf } }).then(r => r.status);
const X = String(Date.now()), Y = X + '1', S = (name, lvl = 1) => ({ v: 1, name, lvl });

ok('ohne Anmeldung kein Konto', JSON.stringify(await lies('')) === '{"an":true}'); ok('ohne Anmeldung kein Speichern', await setze('', {}) === 401);
const a = await anfang('?w=flinker-kiesel'); ok('Weiterleitung zu Discord', a.ziel.origin === D.url && a.ziel.searchParams.get('scope') === 'identify' && a.ziel.searchParams.get('redirect_uri') === B + '/konto/zurueck', a.ziel.href);
const px = await anfang('', { 'x-forwarded-proto': 'https', 'x-forwarded-host': 'spiel.example' }); ok('hinter dem Proxy: https und sicherer Keks', px.ziel.searchParams.get('redirect_uri') === 'https://spiel.example/konto/zurueck' && /; Secure/.test(px.r.headers.get('set-cookie')), px.ziel.href);
const f = await zurueck(a, X, 'falsch'); ok('fremder Rückruf wird abgewiesen', f.headers.get('location') === '/w/flinker-kiesel?konto=fehler' && !kekse(f).kk_konto, f.headers.get('location'));
const f2 = await zurueck(await anfang(), 'mist'); ok('falscher Code: keine Anmeldung', f2.headers.get('location') === '/?konto=fehler' && !kekse(f2).kk_konto);
const ab = await anfang(), f3 = await hol('/konto/zurueck?error=access_denied&state=' + ab.ziel.searchParams.get('state'), ab.keks); ok('Abbruch bei Discord', f3.headers.get('location') === '/?konto=nein');
const weit = await rein(X, '?w=//boese.example'); ok('keine Weiterleitung auf fremde Seiten', weit.r.headers.get('location') === '/', weit.r.headers.get('location'));
const e = await rein(X, '?w=flinker-kiesel'); ok('Anmeldung führt in den Raum zurück', e.r.headers.get('location') === '/w/flinker-kiesel'); ok('Sitzung ist für Skripte unsichtbar', /kk_konto=[^,]*HttpOnly; SameSite=Lax/.test(e.r.headers.get('set-cookie')));
const k0 = await lies(e.keks); ok('neues Konto ist leer', k0.id === X && k0.name === 'Spieler ' + X && !k0.staende.length, k0);

const d = { id: X, platz: 'p1', alt: [''], neu: 'aa', stand: S('Pingo', 3) }; ok('Speichern', await setze(e.keks, d) === 200);
const g2 = await rein(X), k1 = await lies(g2.keks); ok('zweites Gerät sieht den Stand', k1.staende[0].stand.name === 'Pingo' && k1.staende[0].rev === 'aa' && k1.staende[0].id === 'p1', k1);
ok('zweites Gerät speichert weiter', await setze(g2.keks, { ...d, alt: ['aa'], neu: 'bb', stand: S('Pingo', 4) }) === 200);
ok('veralteter Stand überschreibt nichts', await setze(e.keks, { ...d, alt: ['aa', 'cc'], neu: 'cc' }) === 409 && (await lies(e.keks)).staende[0].stand.lvl === 4);
ok('jedes Gerät erfährt, was von ihm zuletzt ankam', (await lies(e.keks)).zuletzt.p1 === 'aa' && (await lies(g2.keks)).zuletzt.p1 === 'bb');
ok('unbestätigte Fassung darf nochmals kommen', await setze(g2.keks, { ...d, alt: ['aa', 'bb'], neu: 'bb', stand: S('Pingo', 5) }) === 200 && (await lies(e.keks)).staende[0].stand.lvl === 5);
const y = await rein(Y); ok('Konten sind getrennt', !(await lies(y.keks)).staende.length); ok('Stand für ein anderes Konto wird abgewiesen', await setze(y.keks, d) === 409);
ok('fremde Webseiten können nicht speichern', await setze(e.keks, { ...d, alt: ['bb'] }, { origin: 'https://boese.example' }) === 403);
ok('Unsinn wird abgewiesen', await setze(e.keks, { ...d, stand: { v: 2 } }) === 400 && await setze(e.keks, { ...d, alt: [1] }) === 400 && await setze(e.keks, null) === 400);
ok('zu Grosses wird abgewiesen', await setze(e.keks, { ...d, alt: ['bb'], stand: { ...S('x'), z: 'x'.repeat(250000) } }) === 413);
const l = await hol('/konto/ab', e.keks, { method: 'POST' }); ok('Abmelden', l.status === 200 && !(await lies(e.keks)).id && !!(await lies(g2.keks)).id);
const P = (n, alt = '') => setze(g2.keks, { id: X, platz: n, alt: [alt], neu: 'n' + n, stand: S(n, 1) }), ids = async () => (await lies(g2.keks)).staende.map(s => s.id).sort().join();
const z = []; for (let i = 2; i <= 9; i++) z.push(await P('p' + i)); ok('mehrere Spielstände', z.every(c => c === 200) && (await lies(g2.keks)).staende.length === 9, z);
const viele = await Promise.all(['q1', 'q2', 'q3', 'q4'].map(n => P(n))); ok('höchstens 10, auch gleichzeitig', viele.filter(c => c === 200).length === 1 && (await lies(g2.keks)).staende.length === 10, viele);
const weg = await hol('/konto/stand?platz=p2', g2.keks, { method: 'DELETE' }), gw = await lies(g2.keks); ok('Spielstand löschen, vermerkt für andere Geräte', weg.status === 200 && gw.staende.length === 9 && gw.geloescht.join() === 'p2', gw.geloescht);
ok('gelöschter Stand kommt nicht von selbst zurück', await P('p2', 'np2') === 409); ok('neu angelegt darf er wieder', await P('p2') === 200 && !(await lies(g2.keks)).geloescht.length);
ok('Löschen trifft nur das eigene Konto', (await hol('/konto/stand?platz=p3', y.keks, { method: 'DELETE' })).status === 200 && (await ids()).includes('p3'));
ok('schlechte Kennung wird abgewiesen', await P('../x') === 400 && await P(5) === 400 && (await hol('/konto/stand', g2.keks, { method: 'DELETE' })).status === 400);
ok('Löschen nur angemeldet und von der eigenen Seite', (await hol('/konto', e.keks, { method: 'DELETE' })).status === 401 && (await hol('/konto', g2.keks, { method: 'DELETE', headers: { origin: 'https://boese.example' } })).status === 403 && (await ids()).includes('p1'));
const g3 = await rein(X), w = await hol('/konto', g2.keks, { method: 'DELETE' }); ok('Löschen meldet alle Geräte ab', w.status === 200 && /kk_konto=;.*Max-Age=0/.test(w.headers.get('set-cookie')) && !(await lies(g2.keks)).id && !(await lies(g3.keks)).id);
ok('andere Konten bleiben', (await lies(y.keks)).id === Y); const n = await lies((await rein(X)).keks); ok('danach beginnt das Konto leer', !n.staende.length && !n.geloescht.length && !n.zuletzt.p1, n);
console.log(`\n${gut} in Ordnung, ${schlecht} fehlerhaft`); D.zu(); beenden(); process.exit(schlecht ? 1 : 0);
