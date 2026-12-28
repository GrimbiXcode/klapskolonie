// Setzt aus den Quelldateien zusammen: public/index.html (Seite), public/spiel.js (das Spiel) und public/welt/<ziel>.js (Weltteile, erst für die Reise geladen).
// Aufruf im Projektordner: node quelle/bauen.mjs
import { readFileSync as r, writeFileSync, readdirSync, rmSync, mkdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { oberste, freie } from './namen.mjs';
const l = n => r(new URL(n, import.meta.url), 'utf8');
// Die Version steht nur in package.json und erscheint auf dem Startbildschirm
const version = JSON.parse(l('../package.json')).version;
const kopf = l('a.html').replace('{{VERSION}}', version).replace(/https:\/\/fonts\.googleapis\.com[^"]+/, '/f/schrift.css').replace(/<meta name="claude:search"[^>]*>/, () => '<meta name="description" content="Schlüpf aus dem Ei und schlittere los. Das Pinguinspiel für dich und deine Freunde."><meta property="og:title" content="Klapskolonie"><meta property="og:description" content="Komm aufs Eis!"><meta name="theme-color" content="#d9735c"><link rel="icon" href="/bild.svg" type="image/svg+xml"><link rel="modulepreload" href="/three.module.min.js">');
const start = `if(window.KK_DA)throw Error('Das Spiel läuft schon');window.KK_DA=1;const KENNUNG='{{KENNUNG}}';
let THREE;try{THREE=await import('/three.module.min.js')}catch(e){document.getElementById('play').textContent='3D-Bibliothek nicht erreichbar. Bitte neu laden.';throw e}
await Promise.race([document.fonts.load('34px "Lilita One"').catch(()=>0),new Promise(r=>setTimeout(r,2500))]);
`;
// Vor den langen Teilen darf der Browser den Fortschritt zeichnen. Prozent nach gemessener Dauer
const SCHRITT = { c: [14, 'Eis wird gefroren …'], d: [22, 'Pinguine werden geweckt …'], f: [30, 'Geschenkfabrik wird aufgebaut …'], g: [35, 'Forschungsstation wird geheizt …'], h: [38, 'Spielzeugturm wird gestapelt …'],
  y: [46, 'Atlantis wird geflutet …'], n: [47, 'Skiberg wird präpariert …'], p: [52, 'Skifahrer schnallen an …'], o: [60, 'Pistenbullys werden gestartet …'], t: [69, 'Strandtücher werden ausgelegt …'], j: [75, 'Klapswil wird gebaut …'], stadt: [78, 'Kühe werden aufgestellt …'], alp: [80, 'Die Alp wird gemolken …'], bunker: [82, 'Hier gibt es nichts zu sehen …'], city: [83, 'Neonröhren werden vorgeglüht …'], traeger: [83, 'Enten werden aufgepumpt …'], grube: [84, 'Panade wird abgebaut …'], flug: [84, 'Klaps Air sucht einen Piloten …'], piste: [84, 'Der Yeti sucht sein Snowboard …'], trotti: [85, 'Trottis werden im Weg abgestellt …'], bunt: [86, 'Fassaden werden bemalt …'], zusammen: [86, 'Der Gong wird poliert …'], e: [87, 'Karte wird gezeichnet …'] };
const spiel = 'b u bunkr traegr m r i alpr gruber stollr nassr flugr c schlank x d f g k h s w y n p o q v t z l imbiss j stadt show ruck spur alp bunker city traeger staffel grube stollen nass flug piste trotti chilbi bunt buden raum raum_flug raum_turm1 raum_turm2 raum_block raum_laden raum_amt raum_werk raum_wohn ort_fabrik ort_turm ort_station ort_berg ort_bunker1 ort_bunker2 hunger steuer fern klappe winzig boden drunten speis sterne himmel attribut stabil welt konto zusammen zusammen2 zusammen3 anlass anlass2 anlass3 anzeige buch e'.split(' ').map(n => (SCHRITT[n] ? `await LADE.schritt(${SCHRITT[n][0]},'${SCHRITT[n][1]}');\n` : '') + l(n + '.js')).join('');

// Weltteile: quelle/welt/<ziel>/*.js bilden zusammen ein Modul. Was sie aus dem Spiel brauchen, wird hier gefunden und eingetragen
const eigen = oberste(start + spiel), teile = [], ab = new Set(), fehler = [];
for (const ziel of readdirSync(new URL('welt/', import.meta.url)).sort()) {
  const t = readdirSync(new URL(`welt/${ziel}/`, import.meta.url)).filter(n => n.endsWith('.js')).sort().map(n => l(`welt/${ziel}/${n}`)).join('');
  const { frei, geschrieben, unbekannt, doppelt } = freie(t, eigen);
  for (const n of geschrieben) fehler.push(`${ziel}: ${n} gehört dem Spiel und lässt sich hier nur lesen. Setzer in welt.js nehmen`);
  for (const n of unbekannt) fehler.push(`${ziel}: ${n} gibt es nirgends`);
  for (const n of doppelt) fehler.push(`${ziel}: ${n} heisst schon etwas im Spiel`);
  for (const n of frei) ab.add(n); teile.push([ziel, frei, t]);
}
if (fehler.length) { console.error('FEHLER\n  ' + fehler.join('\n  ')); process.exit(1); }
const modul = start + spiel + `export{${[...ab].sort().join(',')}};\n`;
// Die Kennung hängt an jeder Adresse. So trifft nie ein altes Fenster auf neue Dateien, und das Spiel läuft nie doppelt
const kennung = createHash('sha256').update(kopf + l('net.js') + modul + teile.map(t => t[0] + t[2]).join('')).digest('hex').slice(0, 10), aus = n => new URL('../public/' + n, import.meta.url);
const html = kopf + '<script>\n' + l('net.js') + `</script>\n<script type="module" src="/spiel.js?v=${kennung}" onerror="LADE.fehler()"></script>\n</body>\n</html>\n`;
writeFileSync(aus('index.html'), html); writeFileSync(aus('spiel.js'), modul.replace('{{KENNUNG}}', () => kennung));
rmSync(aus('welt'), { recursive: true, force: true }); mkdirSync(aus('welt'));
for (const [ziel, frei, t] of teile) writeFileSync(aus(`welt/${ziel}.js`), `import{${frei.join(',')}}from'/spiel.js?v=${kennung}';\n${t}export default WELTTEIL;\n`);
console.log('public/', 'Version', version, 'Kennung', kennung, 'Seite', Math.round(html.length / 1024), 'KB, Spiel', Math.round(modul.length / 1024), 'KB,', teile.map(t => `${t[0]} ${Math.round(t[2].length / 1024)} KB`).join(', '));
