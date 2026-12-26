// Freiwillige Anmeldung mit Discord. Hält den Spielstand in Postgres fest.
// Ohne DATABASE_URL, DISCORD_CLIENT_ID und DISCORD_CLIENT_SECRET bleibt alles aus, und das Spiel zeigt keine Anmeldung.
import { randomBytes, createHash } from 'node:crypto';
import pg from 'pg';

const E = process.env, DISCORD = (E.DISCORD_URL || 'https://discord.com').replace(/\/+$/, ''); // DISCORD_URL nur für die Tests
const EIGEN = (E.OEFFENTLICHE_URL || '').trim().replace(/\/+$/, '');
const TAGE = 180, MAX = 200_000, PLAETZE = 10;                    // Gültigkeit der Anmeldung, Grösse eines Spielstands in Bytes, Spielstände pro Konto
export const AN = !!(E.DATABASE_URL && E.DISCORD_CLIENT_ID && E.DISCORD_CLIENT_SECRET);
const db = AN && new pg.Pool({ connectionString: E.DATABASE_URL, max: 5, connectionTimeoutMillis: 5000, query_timeout: 8000 });
let da = false, zu = false, uhr = 0;

async function einrichten() {
  try {
    await db.query(`
      CREATE TABLE IF NOT EXISTS konto (
        id text PRIMARY KEY, name text NOT NULL, erstellt timestamptz NOT NULL DEFAULT now());
      ALTER TABLE konto ADD COLUMN IF NOT EXISTS geloescht text[] NOT NULL DEFAULT '{}';
      CREATE TABLE IF NOT EXISTS spielstand (
        konto text NOT NULL REFERENCES konto(id) ON DELETE CASCADE, id text NOT NULL, stand json NOT NULL, rev text NOT NULL,
        gespeichert timestamptz NOT NULL DEFAULT now(), PRIMARY KEY (konto, id));
      CREATE TABLE IF NOT EXISTS sitzung (
        hash text PRIMARY KEY, konto text NOT NULL REFERENCES konto(id) ON DELETE CASCADE, bis timestamptz NOT NULL);
      ALTER TABLE sitzung ADD COLUMN IF NOT EXISTS revs jsonb NOT NULL DEFAULT '{}';
      -- Vor 1.11 lag der einzige Spielstand direkt beim Konto. Er zieht als «alt» um
      DO $$ BEGIN
        IF EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = current_schema() AND table_name = 'konto' AND column_name = 'stand') THEN
          INSERT INTO spielstand (konto, id, stand, rev, gespeichert) SELECT id, 'alt', stand, rev, coalesce(gespeichert, now()) FROM konto WHERE stand IS NOT NULL;
          UPDATE sitzung SET revs = jsonb_build_object('alt', rev) WHERE rev <> '';
          ALTER TABLE konto DROP COLUMN stand, DROP COLUMN rev, DROP COLUMN gespeichert;
          ALTER TABLE sitzung DROP COLUMN rev;
        END IF;
      END $$;`);
    da = true; console.log('Konten: Datenbank bereit');
  } catch (e) { console.error('Konten: Datenbank nicht erreichbar, neuer Versuch in 5 s:', e.message || e.code); if (!zu) uhr = setTimeout(einrichten, 5000); }
}
if (db) { db.on('error', e => console.error('Konten:', e.message)); einrichten(); }
export const kontoStand = () => !AN ? 'aus' : da ? 'bereit' : 'keine Datenbank';
export function kontoZu() { zu = true; clearTimeout(uhr); if (db) db.end().catch(() => {}); }

const hash = t => createHash('sha256').update(t).digest('base64url');
const keks = (req, n) => { for (const t of String(req.headers.cookie || '').split(';')) { const i = t.indexOf('='); if (t.slice(0, i).trim() === n) return t.slice(i + 1).trim(); } return ''; };
const setze = (n, v, s, weg, sicher) => `${n}=${v}; Path=${weg}; Max-Age=${s}; HttpOnly; SameSite=Lax${sicher ? '; Secure' : ''}`;
function basis(req, proxy) {
  if (EIGEN) return EIGEN;
  const k = n => proxy && String(req.headers[n] || '').split(',')[0].trim();
  return (k('x-forwarded-proto') === 'https' ? 'https' : 'http') + '://' + (k('x-forwarded-host') || req.headers.host);
}
async function wer(req) {
  const t = keks(req, 'kk_konto'); if (!t) return null;
  return (await db.query('SELECT k.id, k.name, k.geloescht, s.revs, s.hash FROM sitzung s JOIN konto k ON k.id = s.konto WHERE s.hash = $1 AND s.bis > now()', [hash(t)])).rows[0] || null;
}
const platzOk = id => typeof id === 'string' && /^[a-z0-9]{1,40}$/.test(id);
// Das Konto ist dabei gesperrt, damit zwei Geräte zusammen nicht über die Grenze kommen
async function neuerPlatz(konto, id, wert) {
  const c = await db.connect();
  try {
    await c.query('BEGIN'); await c.query('SELECT 1 FROM konto WHERE id = $1 FOR UPDATE', [konto]);
    const n = (await c.query('SELECT count(*)::int AS n FROM spielstand WHERE konto = $1', [konto])).rows[0].n; let gut = 0;
    if (n < PLAETZE) {
      gut = (await c.query('INSERT INTO spielstand (stand, rev, konto, id) VALUES ($1, $2, $3, $4) ON CONFLICT DO NOTHING', wert)).rowCount;
      if (gut) await c.query('UPDATE konto SET geloescht = array_remove(geloescht, $2::text) WHERE id = $1', [konto, id]);
    }
    await c.query('COMMIT'); c.release(); return [gut, n >= PLAETZE];
  } catch (e) { c.release(e); throw e; }
}
async function koerper(req) {
  if (Number(req.headers['content-length']) > MAX) return null;
  const l = []; let n = 0;
  for await (const b of req) { n += b.length; if (n > MAX) return null; l.push(b); }
  return Buffer.concat(l).toString();
}
async function discord(code, zurueck) {
  const kopf = { 'user-agent': `DiscordBot (${new URL(zurueck).origin}, 1.0)`, accept: 'application/json' }, signal = AbortSignal.timeout(8000);
  const r = await fetch(DISCORD + '/api/v10/oauth2/token', { method: 'POST', signal, headers: { ...kopf, 'content-type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ grant_type: 'authorization_code', code, redirect_uri: zurueck, client_id: E.DISCORD_CLIENT_ID, client_secret: E.DISCORD_CLIENT_SECRET }) });
  if (!r.ok) throw new Error('Discord lehnt den Code ab: ' + r.status);
  const u = await fetch(DISCORD + '/api/v10/users/@me', { signal, headers: { ...kopf, authorization: 'Bearer ' + (await r.json()).access_token } });
  if (!u.ok) throw new Error('Discord nennt den Benutzer nicht: ' + u.status);
  const d = await u.json(); if (!/^\d{5,25}$/.test(d.id)) throw new Error('Discord: unerwartete Antwort');
  return { id: d.id, name: String(d.global_name || d.username || 'Discord').slice(0, 40) };
}

// Beantwortet alles unter /konto. o: { sicher: Kopfzeilen, proxy, eigen(req), raumOk(name) }
export async function konto(weg, req, res, o) {
  const json = (c, d, h) => res.writeHead(c, { ...o.sicher, 'content-type': 'application/json', 'cache-control': 'no-store', ...h }).end(JSON.stringify(d));
  const geh = (url, kekse) => res.writeHead(302, { ...o.sicher, location: url, 'cache-control': 'no-store', 'set-cookie': kekse }).end();
  const was = req.method + ' ' + weg, start = basis(req, o.proxy), sicher = start.startsWith('https:'), zurueck = start + '/konto/zurueck';
  try {
    if (!AN) return json(was === 'GET /konto' ? 200 : 404, { an: false });
    if (req.method !== 'GET' && !o.eigen(req)) return json(403, {});
    if (!da) return json(503, {});
    if (was === 'GET /konto') {
      const k = await wer(req); if (!k) return json(200, { an: true });
      const l = (await db.query('SELECT id, rev, stand FROM spielstand WHERE konto = $1 ORDER BY gespeichert DESC', [k.id])).rows;
      return json(200, { an: true, id: k.id, name: k.name, staende: l, geloescht: k.geloescht, zuletzt: k.revs }); // zuletzt: was dieses Gerät je Spielstand zuletzt gespeichert hat
    }
    if (was === 'GET /konto/an') {
      const w = new URL(req.url, 'http://x').searchParams.get('w'), st = randomBytes(18).toString('base64url');
      return geh(DISCORD + '/oauth2/authorize?' + new URLSearchParams({ response_type: 'code', client_id: E.DISCORD_CLIENT_ID, scope: 'identify', state: st, redirect_uri: zurueck }),
        [setze('kk_an', st + '.' + (o.raumOk(w) ? w : ''), 600, '/konto', sicher)]);
    }
    if (was === 'GET /konto/zurueck') {
      const q = new URL(req.url, 'http://x').searchParams, [st, w] = keks(req, 'kk_an').split('.'), ziel = o.raumOk(w) ? '/w/' + w : '/', weg_ = setze('kk_an', '', 0, '/konto', sicher);
      if (!st || q.get('state') !== st) return geh(ziel + '?konto=fehler', [weg_]);
      if (!q.get('code')) return geh(ziel + '?konto=' + (q.get('error') === 'access_denied' ? 'nein' : 'fehler'), [weg_]);
      try {
        const d = await discord(q.get('code'), zurueck), t = randomBytes(32).toString('base64url');
        await db.query('INSERT INTO konto (id, name) VALUES ($1, $2) ON CONFLICT (id) DO UPDATE SET name = excluded.name', [d.id, d.name]);
        await db.query('DELETE FROM sitzung WHERE bis < now() OR hash = $1', [hash(keks(req, 'kk_konto'))]);
        await db.query('INSERT INTO sitzung (hash, konto, bis) VALUES ($1, $2, now() + make_interval(days => $3))', [hash(t), d.id, TAGE]);
        return geh(ziel, [weg_, setze('kk_konto', t, TAGE * 86400, '/', sicher)]);
      } catch (e) { console.error('Konten: Anmeldung gescheitert:', e.message); return geh(ziel + '?konto=fehler', [weg_]); }
    }
    if (was === 'PUT /konto/stand') {
      const k = await wer(req); if (!k) return json(401, {});
      if (!/^application\/json\b/.test(req.headers['content-type'] || '')) return json(415, {});
      const roh = await koerper(req); if (roh === null) return json(413, {}, { connection: 'close' });
      let m; try { m = JSON.parse(roh); } catch { return json(400, {}); }
      const s = m && m.stand, rev = r => typeof r === 'string' && /^[a-z0-9]{0,40}$/.test(r);
      if (!s || s.v !== 1 || typeof s.name !== 'string' || !rev(m.neu) || !m.neu || !Array.isArray(m.alt) || m.alt.length > 50 || !m.alt.every(rev)) return json(400, {});
      // Nur wer den zuletzt gespeicherten Stand kennt, darf ihn ersetzen. Sonst hat inzwischen ein anderes Gerät gespeichert
      if (m.id !== k.id) return json(409, {});
      const id = m.platz === undefined ? 'alt' : m.platz; if (!platzOk(id)) return json(400, {}); // Seiten von vor 1.11 kennen keine Plätze
      const wert = [JSON.stringify(s), m.neu, k.id, id];
      let gut = (await db.query('UPDATE spielstand SET stand = $1, rev = $2, gespeichert = now() WHERE konto = $3 AND id = $4 AND rev = ANY($5::text[])', [...wert, m.alt])).rowCount, voll = false;
      if (!gut && m.alt.includes('')) [gut, voll] = await neuerPlatz(k.id, id, wert);
      if (gut) await db.query('UPDATE sitzung SET revs = revs || jsonb_build_object($1::text, $2::text) WHERE hash = $3', [id, m.neu, k.hash]);
      return json(gut ? 200 : 409, { voll });
    }
    if (was === 'DELETE /konto/stand') { // die Kennung bleibt vermerkt, damit andere Geräte ihn auch entfernen statt neu hochladen
      const k = await wer(req), id = new URL(req.url, 'http://x').searchParams.get('platz'); if (!k) return json(401, {}); if (!platzOk(id)) return json(400, {});
      await db.query('WITH w AS (DELETE FROM spielstand WHERE konto = $1 AND id = $2) UPDATE konto SET geloescht = (array_prepend($2::text, array_remove(geloescht, $2::text)))[1:200] WHERE id = $1', [k.id, id]);
      return json(200, {});
    }
    if (was === 'POST /konto/ab') {
      await db.query('DELETE FROM sitzung WHERE hash = $1', [hash(keks(req, 'kk_konto'))]);
      return json(200, {}, { 'set-cookie': setze('kk_konto', '', 0, '/', sicher) });
    }
    if (was === 'DELETE /konto') { // samt Spielstand und allen Anmeldungen
      const k = await wer(req); if (!k) return json(401, {});
      await db.query('DELETE FROM konto WHERE id = $1', [k.id]);
      return json(200, {}, { 'set-cookie': setze('kk_konto', '', 0, '/', sicher) });
    }
    json(404, {});
  } catch (e) {
    console.error('Konten:', e.message || e.code); if (!res.headersSent) json(503, {}); else res.destroy();
  }
}
