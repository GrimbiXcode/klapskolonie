// Prüft die Regeln der Weltenverteilung mit kurzen Fristen. Aufruf: npm test
import { readFileSync } from 'node:fs';
Object.assign(process.env, { PORT: '0', WELT_MAX: '4', WELT_AUTO: '2', SERVER_MAX: '14', PLATZ_S: '2', WELT_LEER_S: '2', UNTAETIG_S: '30', IP_MAX: '50' });
const { bereit, stand, beenden, KENNUNG, nahDran } = await import('../server.js'); const { default: WS } = await import('ws');
const port = await bereit, warte = ms => new Promise(r => setTimeout(r, ms));
let gut = 0, schlecht = 0; const ok = (t, c, z) => { c ? gut++ : schlecht++; console.log(c ? 'ok    ' : 'FEHLER', t, c ? '' : JSON.stringify(z)); };
const geh = (q = {}, kopf = {}) => new Promise(r => { const ws = new WS(`ws://localhost:${port}/ws?` + new URLSearchParams(q), { headers: kopf }), o = { ws, leute: {}, frei: '', zu: 0, u: 0 };
  ws.on('message', d => { const m = JSON.parse(d); if (m.t === 'hallo') { Object.assign(o, { id: m.id, s: m.s, w: m.w, will: m.will, leute: m.p }); r(o); } else if (m.t === 'da') o.leute[m.id] = m.p; else if (m.t === 'weg') delete o.leute[m.id]; else if (m.t === 'frei') o.frei = m.w;
    else if (m.t === 'u') { o.u++; for (const i in m.u) for (const k in m.u[i]) { o.leute[i][k] = m.u[i][k]; o.n = (o.n || 0) + 1; } } else if (m.t === 'voll') { o.voll = 1; r(o); } });
  ws.on('close', c => { o.zu = c; r(o); }); ws.on('error', e => { o.fehler = e.message; }); });
const p = (o, d) => o.ws.send(JSON.stringify({ t: 'p', d }));

const a = await geh(), b = await geh(), c = await geh();
ok('zwei Fremde in derselben Welt', a.w === b.w, [a.w, b.w]); ok('der Dritte bekommt eine neue Welt (WELT_AUTO)', c.w !== a.w);
p(a, { p: [1, 0, 2], m: ['Anna'] }); await warte(200); ok('b sieht a', b.leute[a.id]?.m?.[0] === 'Anna', b.leute); ok('c sieht a nicht', !c.leute[a.id]);
const f1 = await geh({ w: a.w }), f2 = await geh({ w: a.w }); ok('Freunde kommen per Link über die Automatik hinaus dazu', f1.w === a.w && f2.w === a.w); ok('Neue bekommen den ganzen Stand', f1.leute[a.id]?.m?.[0] === 'Anna');
const f3 = await geh({ w: a.w }); ok('volle Welt: anderswo, aber auf der Warteliste', f3.w !== a.w && f3.will === a.w, f3.w); ok('landet in der vollsten Welt mit Platz', f3.w === c.w, [f3.w, c.w]);
f2.ws.send('{"t":"ade"}'); await warte(300); ok('Nachrücker wird gerufen', f3.frei === a.w); ok('Verlassen wird sofort gemeldet', !a.leute[f2.id]);
const dieb = await geh({ w: a.w }); ok('der zugesagte Platz ist geschützt', dieb.w !== a.w, dieb.w); dieb.ws.send('{"t":"ade"}');
const f3b = await geh({ w: a.w, s: f3.s }); ok('Nachrücker kommt hinein', f3b.w === a.w, f3b.w);
b.ws.terminate(); await warte(400); const b2 = await geh({ s: b.s, w: b.w }); ok('kurzer Abbruch: gleicher Spieler, gleicher Platz', b2.id === b.id && b2.w === b.w); ok('die anderen sahen ihn durchgehend', !!a.leute[b.id]);
b2.ws.terminate(); await warte(3300); const b3 = await geh({ s: b.s }); ok('nach Ablauf ist der Platz weg', b3.id !== b.id);
const eig = await geh({ w: 'flinker-kiesel' }); ok('Link auf eine verschwundene Welt belebt sie wieder', eig.w === 'flinker-kiesel');
const mist = await geh({ w: '<script>' }); ok('fremde Namen werden ignoriert', /^[a-z]+-[a-z]+$/.test(mist.w) && mist.w !== '<script>');
const neu = await geh({ neu: '1' }), neu2 = await geh({ neu: '1', s: neu.s }); ok('neuer Raum auf Wunsch, auch wenn anderswo Platz ist', !Object.keys(neu.leute).length && neu2.w !== neu.w, [neu.w, neu2.w]);
const rl = async () => (await fetch(`http://localhost:${port}/raeume`)).json(), r1 = await rl(); ok('Raumliste zeigt aktive Räume mit Belegung', r1.max === 4 && r1.raeume.find(r => r.w === a.w)?.n === 3 && r1.raeume.some(r => r.w === neu2.w), r1); ok('leere Räume fehlen in der Liste', !r1.raeume.some(r => r.w === neu.w), r1);
const pr = await geh({ neu: 'privat' }), r2 = JSON.stringify(await rl()); ok('privater Raum mit Schlüssel im Namen', /^[a-z]+-[a-z]+-[a-z0-9]{10}$/.test(pr.w), pr.w); ok('privater Raum fehlt in der Liste', !r2.includes(pr.w.split('-')[2]), r2);
const gast = await geh({ w: pr.w }); ok('per Link kommt man in den privaten Raum', gast.w === pr.w, gast.w); gast.ws.send('{"t":"ade"}'); await warte(100);
const rat = await geh({ w: pr.w.split('-').slice(0, 2).join('-') }); ok('ohne Schlüssel kommt man nicht hinein', rat.w !== pr.w, rat.w); rat.ws.send('{"t":"ade"}');
const auto = []; for (let i = 0; i < 3; i++) auto.push(await geh()); ok('niemand wird einem privaten Raum zugeteilt', auto.every(o => o.w && o.w !== pr.w) && Object.keys(pr.leute).length === 0, auto.map(o => o.w)); for (const o of [pr, ...auto]) o.ws.send('{"t":"ade"}');
neu2.ws.send('{"t":"ade"}'); await warte(200); ok('verlassener Raum verschwindet sofort aus der Liste', !(await rl()).raeume.some(r => r.w === neu2.w));
const boese = await geh({}, { origin: 'https://boese.example' }); ok('fremde Webseiten werden abgewiesen', !!boese.fehler, boese);
p(a, { gross: 'x'.repeat(7000), __proto__x: 1, 'a"b': 1 }); a.ws.send('kein json'); a.ws.send('[]'); await warte(200); ok('zu Grosses und Unsinn wird verworfen', a.ws.readyState === 1 && !f1.leute[a.id]?.gross);
a.ws.send('x'.repeat(9000)); await warte(300); ok('übergrosse Nachricht trennt', a.zu === 1009, a.zu);
const viele = []; for (let i = 0; i < 16; i++) viele.push(await geh()); ok('Obergrenze des Servers', viele.some(v => v.voll) && stand().spieler <= 14, stand());
const h = await (await fetch(`http://localhost:${port}/w/flinker-kiesel`)).text(); ok('Weltlink liefert das Spiel', h.includes('<title>Klapskolonie</title>'));
const pk = JSON.parse(readFileSync(new URL('../package.json', import.meta.url))); ok('Startbildschirm zeigt die Version aus package.json (sonst: npm run bauen)', h.includes(`<p id="ver">Version ${pk.version}</p>`), pk.version);
const hol = async w => { const r = await fetch(`http://localhost:${port}${w}`), t = await r.text(); return [r.status, t, r.headers.get('cache-control')]; }, sp = await hol('/spiel.js?v=' + KENNUNG), pr1 = await hol('/welt/probe.js?v=' + KENNUNG);
ok('Seite, Spiel und Weltteile tragen dieselbe Kennung', KENNUNG.length === 10 && h.includes(`/spiel.js?v=${KENNUNG}`) && sp[1].includes(`KENNUNG='${KENNUNG}'`) && pr1[1].includes(`from'/spiel.js?v=${KENNUNG}'`), KENNUNG);
for (const w of ['/spiel.js?v=alt', '/spiel.js', '/welt/probe.js?v=alt', '/welt/probe.js']) { const r = await hol(w); ok('fremde Kennung bekommt nichts: ' + w, r[0] === 409 && r[2] === 'no-store', r[0]); }
{ const drueben = { x: 3200, z: 200 }, daheim = { x: 0, z: 400 }; ok('im Weltteil gelten Skiberg und Strand als fern', !nahDran(drueben, daheim, 'bk') && !nahDran(drueben, daheim, 'st') && !nahDran({ x: 3200, z: -200 }, daheim, 'at') && nahDran(daheim, drueben, 'st') && nahDran({ x: 300, z: 0 }, daheim, 'bk')); }
const bad = await fetch(`http://localhost:${port}/..%2fserver.js`); ok('keine Dateien ausserhalb', bad.status === 404, bad.status); ok('Gesundheitsprüfung', (await (await fetch(`http://localhost:${port}/health`)).json()).ok);
for (const o of [b3, c, f1, f3b, eig, mist, ...viele]) if (o.ws.readyState === 1) o.ws.send('{"t":"ade"}'); await warte(4800); ok('leere Welten verschwinden', stand().spieler === 0 && stand().welten === 0, stand());
console.log(`\n${gut} in Ordnung, ${schlecht} fehlerhaft`); beenden(); process.exit(schlecht ? 1 : 0);
