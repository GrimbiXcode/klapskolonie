// Klapsbuch: Jede Geschichte braucht je Kapitel eine Notiz, jeder Zähler in DISC einen Satz bei den Erlebnissen. Liest nur die Quellen, ohne Browser
import { readFileSync, readdirSync } from 'node:fs';
import { parse } from 'acorn';
const ordner = new URL('../quelle/', import.meta.url), listen = {}, disc = [], fehler = [];
const wert = n => n.type === 'Literal' ? n.value : null, feld = (o, k) => o.properties.find(p => (p.key?.name ?? p.key?.value) === k)?.value;
let BKG, BKN, BKE, BKF;
for (const f of readdirSync(ordner).filter(n => n.endsWith('.js'))) {
  const t = readFileSync(new URL(f, ordner), 'utf8');
  const zaehler = n => { const q = t.slice(n.start, n.end); return n.type === 'SpreadElement' ? [...q.matchAll(/'(\w+)'/g)].map(m => m[1]) : [...q.matchAll(/S\.s\.(\w+)/g)].map(m => m[1]); };
  for (const n of parse(t, { ecmaVersion: 'latest', sourceType: 'module', allowAwaitOutsideFunction: true }).body) {
    for (const d of n.declarations || []) {
      if (d.id.name === 'BKN') BKN = d.init; else if (d.id.name === 'BKF') BKF = d.init.properties.map(p => p.key.name);
      let a = d.init; if (a?.type === 'CallExpression' && a.callee.object?.type === 'ArrayExpression') a = { ...a.callee.object, map: 1 };
      if (a?.type !== 'ArrayExpression') continue;
      if (d.id.name === 'BKG') BKG = a; else if (d.id.name === 'BKE') BKE = a; else listen[d.id.name] = a.elements.length;
      if (/^DISC/.test(d.id.name)) disc.push(...a.elements.flatMap(e => a.map ? [e.value] : zaehler(e)));
    }
    const c = n.expression; if (c?.type === 'CallExpression' && c.callee.property?.name === 'push' && c.callee.object.name) {
      if (/^DISC/.test(c.callee.object.name)) disc.push(...c.arguments.flatMap(zaehler)); else if (listen[c.callee.object.name]) (listen['+' + c.callee.object.name] = c.arguments.length);
      else listen['+' + c.callee.object.name] = c.arguments.length;
    }
  }
}
for (const g of BKG.elements) { const k = wert(feld(g, 'k')), T = feld(g, 'T').name, soll = listen[T] + (listen['+' + T] || 0), ist = feld(BKN, k)?.elements.length; if (soll !== ist) fehler.push(`${k}: ${soll} Kapitel in ${T}, aber ${ist ?? 'keine'} Notizen in BKN`); }
const satz = BKE.elements.flatMap(q => wert(feld(q, 'l')).split('|').map(l => l.slice(0, l.indexOf(' ')))), da = new Set(satz);
for (const k of new Set(disc)) if (!da.has(k)) fehler.push(`${k}: steht in DISC, hat aber keinen Satz in BKE`);
for (const k of da) if (!disc.includes(k) && !BKF.includes(k)) fehler.push(`${k}: hat einen Satz in BKE, steht aber nicht in DISC`);
for (const k of satz.filter((k, i) => satz.indexOf(k) !== i)) fehler.push(`${k}: steht zweimal in BKE`);
if (disc.length < 400) fehler.push(`Nur ${disc.length} Zähler gelesen, die Prüfung selbst ist kaputt`);
if (fehler.length) { console.error('Klapsbuch unvollständig\n  ' + fehler.join('\n  ')); process.exit(1); }
console.log(`Klapsbuch vollständig (${BKG.elements.length} Geschichten, ${satz.length} Erlebnisse)`);
