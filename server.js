// Klapskolonie: liefert das Spiel aus und verbindet Spieler in kleinen Welten.
// Der Server rechnet nichts vom Spiel. Er verteilt Zustände, prüft Grösse und Tempo und teilt Spieler zu.
import http from 'node:http';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, extname, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { randomBytes, randomInt, createHash } from 'node:crypto';
import { gzipSync, brotliCompressSync, constants as Z } from 'node:zlib';
import { WebSocketServer } from 'ws';
import { konto, kontoStand, kontoZu } from './konto.js';

const zahl = (name, std, min, max) => {
  const v = Number(process.env[name] || std);
  return Number.isFinite(v) ? Math.min(max, Math.max(min, v)) : std;
};
export const CFG = {
  port: zahl('PORT', 3000, 0, 65535),
  weltMax: zahl('WELT_MAX', 12, 1, 64),          // harte Grenze pro Welt
  weltAuto: zahl('WELT_AUTO', 8, 1, 64),         // bis hier wird automatisch aufgefüllt
  serverMax: zahl('SERVER_MAX', 100, 1, 5000),   // alle Welten zusammen
  ipMax: zahl('IP_MAX', 30, 1, 5000),            // Verbindungen pro Internetanschluss
  leerS: zahl('WELT_LEER_S', 600, 1, 86400),     // leere Welt verschwindet
  platzS: zahl('PLATZ_S', 60, 1, 3600),          // Platz bleibt nach Verbindungsabbruch reserviert
  untaetigS: zahl('UNTAETIG_S', 300, 5, 86400),  // Tab im Hintergrund
  taktMs: zahl('TAKT_MS', 75, 20, 1000),         // nahe Spieler, 75 ms sind rund 13 pro Sekunde
  fernMs: zahl('FERN_MS', 500, 50, 3000),        // weit entfernte Spieler
  nah: zahl('NAH_M', 130, 10, 5000),
  proxy: process.env.TRUST_PROXY !== '0',        // hinter Coolify steht immer ein Proxy
};
CFG.weltAuto = Math.min(CFG.weltAuto, CFG.weltMax);

// ───────── Dateien: einmal laden, einmal packen ─────────
const PUB = join(dirname(fileURLToPath(import.meta.url)), 'public');
const TYP = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.woff2': 'font/woff2', '.svg': 'image/svg+xml', '.txt': 'text/plain; charset=utf-8' };
const DATEI = new Map(), summe = createHash('sha256');
(function lade(ordner, weg) {
  for (const n of readdirSync(ordner).sort()) {
    const p = join(ordner, n);
    if (statSync(p).isDirectory()) { lade(p, weg + n + '/'); continue; }
    const roh = readFileSync(p), typ = TYP[extname(n)]; if (!typ) continue;
    summe.update(roh);
    const pack = !typ.startsWith('font/');
    DATEI.set(weg + n, { typ, roh, etag: '"' + createHash('sha256').update(roh).digest('base64url').slice(0, 20) + '"',
      gz: pack && gzipSync(roh, { level: 9 }), br: pack && brotliCompressSync(roh, { params: { [Z.BROTLI_PARAM_QUALITY]: 9 } }) });
  }
})(PUB, '/');
export const VERSION = summe.digest('hex').slice(0, 10);
// Spiel und Weltteile gehören zusammen. Wer noch eine alte Fassung offen hat, bekommt hier keine neuen Dateien
export const KENNUNG = String(DATEI.get('/index.html')?.roh).match(/\/spiel\.js\?v=(\w+)/)?.[1] || '';

const SICHER = {
  'x-content-type-options': 'nosniff', 'referrer-policy': 'no-referrer', 'x-frame-options': 'DENY',
  'content-security-policy': "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; connect-src 'self' ws: wss:; object-src 'none'; base-uri 'none'; frame-ancestors 'none'",
};
// Nur die eigene Seite darf sich verbinden und Konten ändern
function eigeneSeite(req) {
  const o = req.headers.origin; if (!o) return true;
  let h = ''; try { h = new URL(o).host; } catch { /* leer */ }
  return !!h && (h === req.headers.host || h === ((CFG.proxy && req.headers['x-forwarded-host']) || req.headers.host));
}
function http_(req, res) {
  let weg = '/', v = ''; try { const u = new URL(req.url, 'http://x'); weg = decodeURIComponent(u.pathname); v = u.searchParams.get('v'); } catch { /* bleibt / */ }
  if (weg === '/konto' || weg.startsWith('/konto/')) { konto(weg, req, res, { sicher: SICHER, proxy: CFG.proxy, eigen: eigeneSeite, raumOk: nameOk }); return; }
  if (req.method !== 'GET' && req.method !== 'HEAD') { res.writeHead(405, SICHER).end(); return; }
  if (weg === '/health') { res.writeHead(200, { 'content-type': 'application/json', 'cache-control': 'no-store' }).end(JSON.stringify(stand())); return; }
  if (weg === '/raeume') { res.writeHead(200, { ...SICHER, 'content-type': 'application/json', 'cache-control': 'no-store' }).end(JSON.stringify(raeume())); return; }
  if (weg === '/' || /^\/w\/[^/]*\/?$/.test(weg)) weg = '/index.html';
  const d = DATEI.get(weg), teil = weg === '/spiel.js' || weg.startsWith('/welt/');
  if (teil && v !== KENNUNG) { res.writeHead(409, { ...SICHER, 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'no-store' }).end('Flug annulliert. Bitte Seite neu laden.'); return; }
  if (!d) { res.writeHead(404, { ...SICHER, 'content-type': 'text/plain; charset=utf-8' }).end('Hier ist nur Eis.'); return; }
  const h = { ...SICHER, 'content-type': d.typ, etag: d.etag, vary: 'accept-encoding', 'cache-control': weg === '/index.html' ? 'no-cache' : teil ? 'public, max-age=31536000, immutable' : 'public, max-age=86400' };
  if (req.headers['if-none-match'] === d.etag) { res.writeHead(304, h).end(); return; }
  const ae = String(req.headers['accept-encoding'] || ''); let b = d.roh;
  if (d.br && /\bbr\b/.test(ae)) { b = d.br; h['content-encoding'] = 'br'; } else if (d.gz && /\bgzip\b/.test(ae)) { b = d.gz; h['content-encoding'] = 'gzip'; }
  h['content-length'] = b.length; res.writeHead(200, h).end(req.method === 'HEAD' ? undefined : b);
}

// ───────── Welten ─────────
const W1 = 'flinker frecher stiller runder kleiner dicker mutiger kecker munterer sanfter schneller weiser wilder tapferer bunter kalter heller lustiger fauler hungriger nasser rutschiger glatter weicher schlauer froher milder satter wacher zarter'.split(' ');
const W2 = 'kiesel hering pinguin eisberg schneeball gletscher seehund walfisch schal schnabel frost gipfel krill anker kompass schlitten husky sturm nordstern polarfuchs schornstein leuchtturm dampfer wollschal eiszapfen fisch tintenfisch dorsch lachs schneemann'.split(' ');
const S1 = new Set(W1), S2 = new Set(W2);
export const nameOk = n => { if (typeof n !== 'string' || n.length > 60) return false; const t = n.split('-'); return (t.length === 2 || t.length === 3 && /^[a-z0-9]{10}$/.test(t[2])) && S1.has(t[0]) && S2.has(t[1]); };
// Private Räume tragen einen zufälligen dritten Teil: nicht zu erraten, und privat auch nach einem Neustart des Servers
const privat = n => n.split('-').length === 3;
const schluessel = () => Array.from({ length: 10 }, () => 'abcdefghijklmnopqrstuvwxyz0123456789'[randomInt(36)]).join('');
const wahl = a => a[Math.floor(Math.random() * a.length)];
const welten = new Map(), sitzung = new Map(), ipZahl = new Map();
let raus = 0, rein = 0, bytesRaus = 0;

class Welt {
  constructor(name) { this.name = name; this.leute = new Map(); this.leer = Date.now(); this.wartet = new Set(); this.frei = new Map(); }
  // belegte Plätze, dazu die kurz zugesagten für Nachrücker
  get voll() { return this.leute.size + this.frei.size; }
}
function neuerName(p) { for (let i = 0; i < 400; i++) { const n = wahl(W1) + '-' + wahl(W2) + (p ? '-' + schluessel() : ''); if (!welten.has(n)) return n; } return null; }
function welt(name) { let w = welten.get(name); if (!w) { w = new Welt(name); welten.set(name, w); } return w; }
// Ohne Wunsch: die vollste Welt mit Platz, damit man nicht allein ist
function zuteilen() {
  let best = null;
  for (const w of welten.values()) if (!privat(w.name) && w.voll < CFG.weltAuto && (!best || w.voll > best.voll)) best = w;
  if (best) return best;
  const n = neuerName(); return n && welt(n);
}
// Für die Auswahl beim Start: Welten, in denen gerade jemand spielt, die vollsten zuerst. Private fehlen
export function raeume() {
  const l = []; for (const w of welten.values()) if (!privat(w.name) && [...w.leute.values()].some(s => s.ws)) l.push({ w: w.name, n: w.voll });
  return { max: CFG.weltMax, auto: CFG.weltAuto, raeume: l.sort((a, b) => b.n - a.n || (a.w < b.w ? -1 : 1)) };
}
export function stand() {
  let leute = 0, aktiv = 0; for (const w of welten.values()) { leute += w.leute.size; if (w.leute.size) aktiv++; }
  return { ok: true, version: VERSION, spieler: leute, welten: aktiv, rein, raus, mbRaus: Math.round(bytesRaus / 1e5) / 10, konten: kontoStand() };
}

// ───────── Spieler ─────────
class Spieler {
  constructor(id, geheim, w) {
    this.id = id; this.geheim = geheim; this.w = w; this.ws = null; this.ip = ''; this.da = new Map(); // Feld → fertiger JSON-Text
    this.groesse = 0; this.x = 0; this.z = 0; this.sicht = new Map(); // je Mitspieler: was ihm noch fehlt
    this.zuletzt = Date.now(); this.weg = 0; this.sichtbar = true; this.topf = 80; this.topfT = Date.now(); this.minus = 0;
  }
}
const sende = (s, text) => { if (s.ws && s.ws.readyState === 1) { s.ws.send(text); raus++; bytesRaus += text.length; } };
const zustand = s => '{' + [...s.da].map(([k, v]) => `"${k}":${v}`).join(',') + '}';

// Wo etwas passiert: Zustände, die nur an einem Ort zählen, gehen in voller Rate nur dorthin.
export function nahDran(an, von, feld) {
  const da = an.x < 2400;                                         // östlich davon liegen die Weltteile, dort zählt nur der Abstand
  if (feld === 'n') return an.x < 170 && an.z > -200;             // Figuren der Kolonie
  if (feld === 'bk') return da && an.x > 90;                            // Skiberg
  if (feld === 'at') return da && an.z < -170;                          // Atlantis
  if (feld === 'st' || feld === 'vb') return da && an.z > 150;          // Strand
  const dx = an.x - von.x, dz = an.z - von.z; return dx * dx + dz * dz < CFG.nah * CFG.nah;
}
const DROSSEL = new Set(['p', 'n', 'bk', 'at', 'st', 'vb', 'sh', 'dr', 'zs']);      // laufende Bewegung; alles andere geht sofort

function takt() {
  const t = Date.now();
  for (const w of welten.values()) for (const an of w.leute.values()) {
    const ws = an.ws; if (!ws || ws.readyState !== 1 || !an.sicht.size) continue;
    if (ws.bufferedAmount > 262144) continue;                     // langsame Leitung: später kommt der neueste Stand
    let teile = '';
    for (const [id, o] of an.sicht) {
      if (!o.fehlt.size) continue; const von = w.leute.get(id); if (!von) continue;
      let f = '';
      for (const k of o.fehlt) {
        if (DROSSEL.has(k)) { if (!nahDran(an, von, k) && t - (o.t.get(k) || 0) < CFG.fernMs) continue; o.t.set(k, t); }
        o.fehlt.delete(k); f += (f ? ',' : '') + `"${k}":${von.da.get(k) ?? 'null'}`;
      }
      if (f) teile += (teile ? ',' : '') + `"${id}":{${f}}`;
    }
    if (teile) sende(an, `{"t":"u","u":{${teile}}}`);
  }
}
function zeigen(s) { // allen anderen vorstellen
  s.sichtbar = true;
  for (const o of s.w.leute.values()) if (o !== s) { o.sicht.set(s.id, { fehlt: new Set(), t: new Map() }); sende(o, `{"t":"da","id":"${s.id}","p":${zustand(s)}}`); }
}
function verstecken(s) { if (!s.sichtbar) return; s.sichtbar = false; for (const o of s.w.leute.values()) if (o !== s) { o.sicht.delete(s.id); sende(o, `{"t":"weg","id":"${s.id}"}`); } }
function begruessen(s, extra) {
  s.sicht.clear(); const l = [];
  for (const o of s.w.leute.values()) if (o !== s && o.sichtbar) { s.sicht.set(o.id, { fehlt: new Set(), t: new Map() }); l.push(`"${o.id}":${zustand(o)}`); }
  sende(s, `{"t":"hallo","id":"${s.id}","s":"${s.geheim}","w":"${s.w.name}","v":"${VERSION}","max":${CFG.weltMax}${extra || ''},"p":{${l.join(',')}}}`);
}
function entfernen(s) {
  verstecken(s); s.w.leute.delete(s.id); sitzung.delete(s.geheim); if (!s.w.leute.size) s.w.leer = Date.now(); nachruecken(s.w);
}
function nachruecken(w) {
  for (const s of w.wartet) {
    if (w.voll >= CFG.weltMax) return;
    w.wartet.delete(s); if (!s.ws || s.ws.readyState !== 1) continue;
    w.frei.set(s.geheim, Date.now() + 45e3); sende(s, `{"t":"frei","w":"${w.name}"}`);
  }
}

function nachricht(s, roh) {
  rein++; const t = Date.now(); s.topf = Math.min(80, s.topf + (t - s.topfT) * .03); s.topfT = t;
  if (s.topf < 1) { if (++s.minus > 400) s.ws.close(4008, 'zu schnell'); return; } s.topf--;
  let m; try { m = JSON.parse(roh); } catch { return; }
  if (!m || typeof m !== 'object') return;
  if (m.t === 'ade') { s.ade = true; s.ws.close(1000); return; }
  if (m.t !== 'p' || !m.d || typeof m.d !== 'object' || Array.isArray(m.d)) return;
  const neu = [];
  for (const k of Object.keys(m.d).slice(0, 32)) {
    if (!/^[a-z][a-z0-9]{0,7}$/.test(k)) continue;
    const v = m.d[k], alt = s.da.get(k);
    if (v === null) { if (alt === undefined) continue; s.da.delete(k); s.groesse -= alt.length; neu.push(k); continue; }
    const j = JSON.stringify(v); if (j === alt || s.da.size >= 32 && alt === undefined) continue;
    if (s.groesse + j.length - (alt ? alt.length : 0) > 6000) continue;
    s.groesse += j.length - (alt ? alt.length : 0); s.da.set(k, j); neu.push(k);
    if (k === 'p' && Array.isArray(v)) {
      let x = Number(v[0]) || 0, z = Number(v[2]) || 0;
      if (v[14] === 1) { const sh = schiff(s.w); if (sh) { x += sh[0]; z += sh[1]; } } // an Bord zählt die Lage des Schiffs
      s.x = x; s.z = z;
    }
  }
  if (!neu.length) return; s.zuletzt = t;
  for (const o of s.w.leute.values()) { const q = o !== s && o.sicht.get(s.id); if (q) for (const k of neu) q.fehlt.add(k); }
}
function schiff(w) { for (const o of w.leute.values()) { const j = o.da.get('sh'); if (j) { try { const a = JSON.parse(j); return [Number(a[0]) || 0, Number(a[1]) || 0]; } catch { return null; } } } return null; }

// ───────── Verbindung ─────────
const adresse = req => { const f = CFG.proxy && String(req.headers['x-forwarded-for'] || '').split(',').pop().trim(); return f || req.socket.remoteAddress || '?'; };
function verbinden(ws, req) {
  const q = new URL(req.url, 'http://x').searchParams, ip = req.ip_;
  ipZahl.set(ip, (ipZahl.get(ip) || 0) + 1); ws.lebt = true; ws.on('pong', () => { ws.lebt = true; }); ws.on('error', () => {});
  const abIp = () => { const n = ipZahl.get(ip) - 1; if (n > 0) ipZahl.set(ip, n); else ipZahl.delete(ip); };
  let wunsch = q.get('w'); if (!nameOk(wunsch)) wunsch = null;
  const eigene = !wunsch && ['1', 'privat'].includes(q.get('neu')); // ausdrücklich ein neuer Raum
  const alt = sitzung.get(q.get('s') || '');
  let s, extra = '';
  if (alt && !eigene && (!wunsch || alt.w.name === wunsch)) { // gleicher Spieler, Verbindung war kurz weg
    s = alt; if (s.ws) { const v = s.ws; s.ws = null; v.close(4009, 'anderswo'); } s.weg = 0; s.ade = false; s.minus = 0;
  } else {
    let zusage = false;
    if (wunsch && welten.has(wunsch)) { const f = welten.get(wunsch).frei; if (alt && f.has(alt.geheim)) { f.delete(alt.geheim); zusage = true; } }
    if (alt) entfernen(alt); // wechselt die Welt
    if (sitzung.size >= CFG.serverMax) { ws.send('{"t":"voll"}'); ws.close(4003, 'voll'); ws.on('close', abIp); return; }
    let w = null, wartet = null;
    if (wunsch) { const z = welten.get(wunsch) || welt(wunsch); if (zusage || z.voll < CFG.weltMax) w = z; else wartet = z; }
    if (eigene) { const n = neuerName(q.get('neu') === 'privat'); w = n && welt(n); }
    if (!w) w = zuteilen(); if (!w) { ws.close(4003, 'voll'); ws.on('close', abIp); return; }
    s = new Spieler(randomBytes(6).toString('base64url').replace(/[^a-zA-Z0-9]/g, 'x'), randomBytes(18).toString('base64url'), w);
    while (w.leute.has(s.id)) s.id += 'a';
    w.leute.set(s.id, s); sitzung.set(s.geheim, s); if (wartet) { wartet.wartet.add(s); extra = `,"will":"${wartet.name}"`; }
  }
  s.ws = ws; s.ip = ip; s.zuletzt = Date.now(); begruessen(s, extra);
  if (!s.sichtbar || !alt || alt !== s) zeigen(s);
  ws.on('message', (d, bin) => { if (!bin && s.ws === ws) nachricht(s, d.toString()); });
  ws.on('close', () => { abIp(); if (s.ws !== ws) return; s.ws = null; s.weg = Date.now(); if (s.ade) entfernen(s); });
}

const server = http.createServer(http_);
const wss = new WebSocketServer({ noServer: true, maxPayload: 8192, perMessageDeflate: false });
server.on('upgrade', (req, sock, head) => {
  const nein = (c, t) => { sock.write(`HTTP/1.1 ${c} ${t}\r\nConnection: close\r\n\r\n`); sock.destroy(); };
  sock.on('error', () => {});
  let u; try { u = new URL(req.url, 'http://x'); } catch { return nein(400, 'Bad Request'); }
  if (u.pathname !== '/ws') return nein(404, 'Not Found');
  if (!eigeneSeite(req)) return nein(403, 'Forbidden');
  req.ip_ = adresse(req); if ((ipZahl.get(req.ip_) || 0) >= CFG.ipMax) return nein(429, 'Too Many Requests');
  wss.handleUpgrade(req, sock, head, ws => verbinden(ws, req));
});

// ───────── Aufräumen ─────────
function ordnen() {
  const t = Date.now();
  for (const s of [...sitzung.values()]) {
    if (!s.ws) { if (t - s.weg > 5000) verstecken(s); if (t - s.weg > CFG.platzS * 1000) entfernen(s); }
    else if (t - s.zuletzt > CFG.untaetigS * 1000) { s.ade = true; s.ws.close(4001, 'untaetig'); }
  }
  for (const w of [...welten.values()]) {
    for (const [k, bis] of w.frei) if (bis < t || !sitzung.has(k)) w.frei.delete(k);
    for (const s of w.wartet) if (!sitzung.has(s.geheim)) w.wartet.delete(s);
    if (w.wartet.size) nachruecken(w);
    if (!w.leute.size && !w.wartet.size && !w.frei.size && t - w.leer > CFG.leerS * 1000) welten.delete(w.name);
  }
}
const uhren = [setInterval(takt, CFG.taktMs), setInterval(ordnen, Math.min(1000, CFG.platzS * 500)),
  setInterval(() => { for (const ws of wss.clients) { if (!ws.lebt) { ws.terminate(); continue; } ws.lebt = false; ws.ping(); } }, 20000)];

export const bereit = new Promise(r => server.listen(CFG.port, () => { const p = server.address().port; console.log(`Klapskolonie ${VERSION} auf Port ${p}: ${CFG.weltAuto}/${CFG.weltMax} pro Welt, ${CFG.serverMax} insgesamt`); r(p); }));
export function beenden() { uhren.forEach(clearInterval); for (const ws of wss.clients) ws.close(1012, 'neustart'); server.close(); kontoZu(); setTimeout(() => process.exit(0), 1500).unref(); }
for (const s of ['SIGTERM', 'SIGINT']) process.on(s, beenden);
