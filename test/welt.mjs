// Prüft das Laden und Abräumen von Weltteilen im echten Spiel, mit der Probeinsel. Braucht Playwright wie spiel.mjs. Aufruf: node test/welt.mjs (alles) oder mit reisen, spielen, stand für einen Teil. reisen geht auch mit einem anderen Ziel: node test/welt.mjs reisen tokoro
import { oeffne, ende } from './spiel.mjs';
let schlecht = 0; const ok = (t, c, z) => { if (!c) schlecht++; console.log(c ? 'ok    ' : 'FEHLER', t, z === undefined ? '' : JSON.stringify(z)); };
const teil = process.argv[2], mit = n => !teil || teil === n;
const ZIEL = process.argv[3] || 'probe';
const s = await oeffne(teil === 'stand' ? { breit: 480, hoch: 270 } : {}), X = { probe: 5200, drunten: 6750 }[ZIEL] || 3200, cdp = await s.seite.context().newCDPSession(s.seite);
await s.js(() => { window.requestAnimationFrame = f => setTimeout(f, 0); }); // das Bild steht still, die Pausen beim Laden sollen trotzdem kurz sein
const mb = async () => { await cdp.send('HeapProfiler.collectGarbage'); return Math.round((await cdp.send('Runtime.getHeapUsage')).usedSize / 1e5) / 10; };
const lage = () => s.js(T => { const i = T.ren.info.memory; T.grBild(); return { geo: i.geometries, tex: i.textures, prog: T.ren.info.programs.length, fest: T.ASOL.length, raster: T.AGR.size }; });
const laden = () => s.js(async (T, k) => { const r = await T.weltLaden(k); return { r, ...T.WSTAT }; }, ZIEL);
if (mit('spielen')) {
  ok('ohne Weltteil liegt dort tiefes Meer', await s.js(T => T.H(5200, 0) === -20 && !T.WELT)); ok('lädt', (await laden()).r === '');
  await s.hin(X, 100); await s.vor(1.5); const p = await s.js(({ P }) => [P.x, P.y, P.z, P.mode].map(Math.round)); ok('steht auf der Insel', p[0] === X && p[1] > 3 && p[3] === 0, p); await s.bild(process.env.AUS || '/dev/null');
  ok('feste Körper halten', await s.js(T => T.gl(5100, -90, 30) > 12));
  ok('Taste E', await s.js(T => { T.P.x = 5200; T.P.z = 110; const c = T.context(); c?.f(); return c?.l === 'Proben' && T.WELT.log.includes('probe'); }));
  ok('Klaps', await s.js(T => { T.P.z = 125; T.P.mode = 0; T.P.slapCd = 0; T.doSlap(); for (let i = 0; i < 9; i++) T.grSch(1 / 30); return T.WELT.log.includes('klaps'); }));
  await s.js(T => T.drawMap()); ok('Karte und Nebel', await s.js(T => Array.isArray(T.S.exw_probe)));
  await s.hin(X + 400, 0, { y: 0 }); await s.vor(.5); ok('Grenze hält', await s.js(T => Math.hypot(T.P.x - 5200, T.P.z) < 240));
  await s.js(T => T.beach()); ok('ans Ufer der Insel', await s.js(T => T.P.x === 5200 && T.P.z === 120));
  await s.js(T => T.beach(1)); await s.vor(5); ok('«Nach Hause» führt heim und räumt ab', await s.js(T => T.P.x < 200 && !T.WELT));
}
if (mit('reisen')) {
  await s.hin(6, 560); await s.vor(1); const vor = await lage(), lauf = [], offen = [];
  for (let n = 0; n < 6; n++) { const l = await laden(); await s.hin(X, 100); await s.vor(1); await lage();
    // Mitzählen, was der Weltteil selbst angelegt hat und ob alles davon freigegeben wird. Die Gesamtzahlen taugen dafür nicht: Sie wachsen auch daheim, wenn neue Leute und Schilder ins Bild kommen
    await s.js(T => { const je = (w, f) => w.traverse(o => { if (o.geometry) f(o.geometry); if (o.isInstancedMesh) f(o); for (const m of [o.material].flat()) if (m) { f(m); for (const k in m) if (m[k]?.isTexture) f(m[k]); } }), da = new Set(), eigen = new Set(), g = T.WELT.g; g.removeFromParent(); je(T.scene, x => da.add(x)); T.scene.add(g); je(g, x => { if (!da.has(x) && !T.SHARED.has(x)) eigen.add(x); }); eigen.add(T.WELT.tief); // SHARED: absichtlich geteilte Formen wie Hüte, sie bleiben und werden wiederverwendet
      const zahl = window.__zahl = { eigen: eigen.size, frei: 0 }, frei = () => { zahl.frei++; }; for (const x of eigen) x.addEventListener('dispose', frei); });
    await s.hin(6, 560); await s.vor(4); const z = await s.js(() => window.__zahl); if (z.eigen < 100 || z.frei < z.eigen) offen.push(z); if (!n) console.log('eigene Dinge der Insel', JSON.stringify(z)); lauf.push([l.stueck, l.wo, l.bild, l.pausen, l.ms, ...Object.values(await lage()), await mb()].map(v => Math.round(v * 10) / 10)); }
  console.log('längstes Stück ms, bei Stand (unter 1 Aufbau, 1.1 Kisten, 1.2 Shader, ab 2 Geometrien), grösste Textur ms, Pausen, ms, Geometrien, Texturen, Programme, Körper, Rasterfelder, MB'); for (const l of lauf) console.log('  ', l.join('  '));
  ok('abgeräumt', await s.js(T => !T.WELT)); const nach = await lage();
  ok('feste Körper wie vorher', nach.fest === vor.fest && nach.raster === vor.raster, [vor, nach]);
  ok('alles vom Weltteil freigegeben, bei jeder Reise', !offen.length, offen); const a = lauf[2], b = lauf[5]; ok('Shader und Arbeitsspeicher wachsen nicht', b[7] <= a[7] && b[10] - a[10] < 2, [a[10], b[10]]);
  ok('kein Stück über 60 ms', lauf.every(l => l[0] < 60));
}
if (mit('stand')) {
  // Kein Weltteil da, aber Ort dort: zurück nach Hause
  await s.hin(X, 0, { y: 5 }); await s.vor(1); ok('verirrt: zurück nach Hause', await s.js(T => T.P.x < 2400));
  // Neue Fassung auf dem Server, während das Fenster offen ist
  await s.seite.route('**/welt/probe.js*', r => r.fulfill({ status: 409, body: 'alt' })); ok('neue Fassung', await s.js(T => T.weltLaden('probe')) === 'alt'); await s.seite.unroute('**/welt/probe.js*');
  await s.seite.route('**/welt/probe.js*', r => r.abort()); ok('kein Netz', await s.js(T => T.weltLaden('probe')) === 'netz'); await s.seite.unroute('**/welt/probe.js*');
  ok('danach geht es wieder', (await laden()).r === '');
  // Spielstand auf der Insel: Seite neu laden
  await s.hin(X, 100); await s.vor(1.5); await s.js(T => { T.S.ort = [5200, T.P.y, 100, 0]; localStorage.setItem('kk-versuch', '0'); T.save(); });
  const neu = async () => { await s.seite.reload(); await s.seite.waitForFunction(() => window.LADE && !document.getElementById('play').disabled); await s.seite.click('#play'); await s.seite.waitForFunction(() => !document.getElementById('hud').hidden); return s.js(T => [T.P.x, T.P.z].map(Math.round)); };
  ok('weiter auf der Insel', (await neu())[0] === X);
  await s.js(T => { T.S.ort = [5200, 6, 100, 0]; localStorage.removeItem('kk-versuch'); T.save(); }); await s.seite.route('**/welt/probe.js*', r => r.fulfill({ status: 409, body: 'alt' }));
  const g2 = await neu(); ok('sonst an Gate 2', g2[0] === -346 && g2[1] === 700, g2);
}
const echt = s.fehler.filter(f => !/409|ERR_FAILED/.test(f)); ok('keine Fehler im Spiel', !echt.length, echt.slice(0, 5));
console.log(schlecht ? schlecht + ' fehlerhaft' : 'alles in Ordnung'); await s.zu(); ende(schlecht ? 1 : 0);
