// Setzt public/index.html aus den Quelldateien zusammen. Aufruf im Projektordner: node quelle/bauen.mjs
import { readFileSync as r, writeFileSync } from 'node:fs';
const l = n => r(new URL(n, import.meta.url), 'utf8');
// Die Version steht nur in package.json und erscheint auf dem Startbildschirm
const version = JSON.parse(l('../package.json')).version;
const kopf = l('a.html').replace('{{VERSION}}', version).replace(/https:\/\/fonts\.googleapis\.com[^"]+/, '/f/schrift.css').replace(/<meta name="claude:search"[^>]*>/, () => '<meta name="description" content="Schlüpf aus dem Ei und schlittere los. Das Pinguinspiel für dich und deine Freunde."><meta property="og:title" content="Klapskolonie"><meta property="og:description" content="Komm aufs Eis!"><meta name="theme-color" content="#d9735c"><link rel="icon" href="/bild.svg" type="image/svg+xml">');
const start = `let THREE;try{THREE=await import('/three.module.min.js')}catch(e){document.getElementById('play').textContent='3D-Bibliothek nicht erreichbar. Bitte neu laden.';throw e}
await Promise.race([document.fonts.load('34px "Lilita One"').catch(()=>0),new Promise(r=>setTimeout(r,2500))]);
`;
// Vor den langen Teilen darf der Browser den Fortschritt zeichnen. Prozent nach gemessener Dauer
const SCHRITT = { c: [14, 'Eis wird gefroren …'], d: [22, 'Pinguine werden geweckt …'], f: [30, 'Geschenkfabrik wird aufgebaut …'], g: [35, 'Forschungsstation wird geheizt …'], h: [38, 'Spielzeugturm wird gestapelt …'],
  y: [46, 'Atlantis wird geflutet …'], n: [47, 'Skiberg wird präpariert …'], p: [52, 'Skifahrer schnallen an …'], o: [60, 'Pistenbullys werden gestartet …'], t: [69, 'Strandtücher werden ausgelegt …'], j: [75, 'Klapswil wird gebaut …'], stadt: [78, 'Kühe werden aufgestellt …'], alp: [80, 'Die Alp wird gemolken …'], bunker: [82, 'Hier gibt es nichts zu sehen …'], city: [83, 'Neonröhren werden vorgeglüht …'], traeger: [83, 'Enten werden aufgepumpt …'], grube: [84, 'Panade wird abgebaut …'], flug: [84, 'Klaps Air sucht einen Piloten …'], piste: [84, 'Der Yeti sucht sein Snowboard …'], trotti: [85, 'Trottis werden im Weg abgestellt …'], bunt: [86, 'Fassaden werden bemalt …'], e: [87, 'Karte wird gezeichnet …'] };
const spiel = 'b u bunkr traegr m r i alpr gruber stollr nassr flugr c schlank x d f g k h s w y n p o q v t z l imbiss j stadt show ruck spur alp bunker city traeger staffel grube stollen nass flug piste trotti chilbi bunt buden raum raum_flug raum_turm1 raum_turm2 raum_block raum_laden raum_amt raum_werk raum_wohn ort_fabrik ort_turm ort_station ort_berg ort_bunker1 ort_bunker2 hunger steuer himmel stabil konto e'.split(' ').map(n => (SCHRITT[n] ? `await LADE.schritt(${SCHRITT[n][0]},'${SCHRITT[n][1]}');\n` : '') + l(n + '.js')).join('');
const html = kopf + '<script>\n' + l('net.js') + '</script>\n<script type="module">\n' + start + spiel + '</script>\n</body>\n</html>\n';
writeFileSync(new URL('../public/index.html', import.meta.url), html);
console.log('public/index.html', 'Version', version, Math.round(html.length / 1024), 'KB');
