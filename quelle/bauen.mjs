// Setzt public/index.html aus den Quelldateien zusammen. Aufruf im Projektordner: node quelle/bauen.mjs
import { readFileSync as r, writeFileSync } from 'node:fs';
const l = n => r(new URL(n, import.meta.url), 'utf8');
const kopf = l('a.html').replace(/https:\/\/fonts\.googleapis\.com[^"]+/, '/f/schrift.css').replace(/<meta name="claude:search"[^>]*>/, () => '<meta name="description" content="Schlüpf aus dem Ei und schlittere los. Das Pinguinspiel für dich und deine Freunde."><meta property="og:title" content="Klapskolonie"><meta property="og:description" content="Komm aufs Eis!"><meta name="theme-color" content="#d9735c"><link rel="icon" href="/bild.svg" type="image/svg+xml">');
const start = `let THREE;try{THREE=await import('/three.module.min.js')}catch(e){document.getElementById('play').textContent='3D-Bibliothek nicht erreichbar. Bitte neu laden.';throw e}
await Promise.race([document.fonts.load('34px "Lilita One"').catch(()=>0),new Promise(r=>setTimeout(r,2500))]);
`;
// Vor den langen Teilen darf der Browser den Fortschritt zeichnen. Prozent nach gemessener Dauer
const SCHRITT = { c: [14, 'Eis wird gefroren …'], d: [24, 'Pinguine werden geweckt …'], f: [31, 'Geschenkfabrik wird aufgebaut …'], g: [36, 'Forschungsstation wird geheizt …'], h: [40, 'Spielzeugturm wird gestapelt …'],
  y: [47, 'Atlantis wird geflutet …'], n: [50, 'Skiberg wird präpariert …'], p: [57, 'Skifahrer schnallen an …'], o: [66, 'Pistenbullys werden gestartet …'], t: [76, 'Strandtücher werden ausgelegt …'], e: [83, 'Karte wird gezeichnet …'] };
const spiel = 'b u m r c x d f g k h s w y n p o q v t z l e'.split(' ').map(n => (SCHRITT[n] ? `await LADE.schritt(${SCHRITT[n][0]},'${SCHRITT[n][1]}');\n` : '') + l(n + '.js')).join('');
const html = kopf + '<script>\n' + l('net.js') + '</script>\n<script type="module">\n' + start + spiel + '</script>\n</body>\n</html>\n';
writeFileSync(new URL('../public/index.html', import.meta.url), html);
console.log('public/index.html', Math.round(html.length / 1024), 'KB');
