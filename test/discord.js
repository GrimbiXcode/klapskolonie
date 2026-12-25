// Nachgestelltes Discord für die Tests: jeder Code ist zugleich die Benutzer-ID
import http from 'node:http';
export function discord(id = () => '10001') {
  const s = http.createServer(async (req, res) => {
    const u = new URL(req.url, 'http://x'), json = (c, d) => res.writeHead(c, { 'content-type': 'application/json' }).end(JSON.stringify(d));
    if (u.pathname === '/oauth2/authorize') return res.writeHead(302, { location: u.searchParams.get('redirect_uri') + '?' + new URLSearchParams({ code: id(), state: u.searchParams.get('state') }) }).end();
    if (u.pathname === '/api/v10/oauth2/token') {
      let b = ''; for await (const t of req) b += t; const q = new URLSearchParams(b);
      return q.get('client_secret') === 'geheim' && q.get('redirect_uri').endsWith('/konto/zurueck') && /^\d+$/.test(q.get('code')) ? json(200, { access_token: 'T' + q.get('code') }) : json(400, {});
    }
    if (u.pathname === '/api/v10/users/@me') { const i = String(req.headers.authorization).slice(8); return json(200, { id: i, username: 'u' + i, global_name: 'Spieler ' + i }); }
    json(404, {});
  });
  return new Promise(r => s.listen(0, () => r({ url: 'http://localhost:' + s.address().port, zu: () => s.close() })));
}
