// Skilltree: Jede Fähigkeit in SK braucht in SKT eine Beschreibung und einen Text pro Stufe, kurz genug fürs Handy. Liest nur die Quellen, ohne Browser
import { readFileSync, readdirSync } from 'node:fs';
import { parse } from 'acorn';
const ordner = new URL('../quelle/', import.meta.url), sk = new Map(), skt = new Map(), fehler = [];
const name = p => p.key?.name ?? p.key?.value, dateien = d => readdirSync(d, { withFileTypes: true }).flatMap(e => e.isDirectory() ? dateien(new URL(e.name + '/', d)) : /\.js$/.test(e.name) ? [new URL(e.name, d)] : []);
const merke = (k, o) => { const m = o.type === 'ObjectExpression' && o.properties.find(p => name(p) === 'm')?.value.value; if (m) sk.set(k, m); };
const geh = n => {
  if (n.type === 'VariableDeclarator' && n.id.name === 'SK' && n.init?.type === 'ObjectExpression') for (const p of n.init.properties) merke(name(p), p.value);
  if (n.type === 'VariableDeclarator' && n.id.name === 'SKT') for (const p of n.init.properties) { if (skt.has(name(p))) fehler.push(`${name(p)}: steht zweimal in SKT`); skt.set(name(p), p.value.elements.map(e => e.value)); }
  if (n.type === 'CallExpression' && n.callee.property?.name === 'assign' && n.arguments[0]?.name === 'SK') for (const p of n.arguments[1].properties) merke(name(p), p.value);
  if (n.type === 'AssignmentExpression' && n.left.type === 'MemberExpression' && n.left.object.name === 'SK' && !n.left.computed) merke(n.left.property.name, n.right);
  for (const k in n) for (const v of [n[k]].flat()) if (v?.type) geh(v);
};
for (const f of dateien(ordner)) geh(parse(readFileSync(f, 'utf8'), { ecmaVersion: 'latest', sourceType: 'module', allowAwaitOutsideFunction: true, allowReturnOutsideFunction: true }));
for (const [k, m] of sk) {
  const t = skt.get(k); if (!t) { fehler.push(`${k}: hat keine Beschreibung in SKT`); continue; }
  if (m < 99 && t.length !== m + 1) fehler.push(`${k}: ${m} Stufen, aber ${t.length - 1} Stufentexte`);
  t.forEach((s, i) => { const l = i ? 62 : 100; if (!s) fehler.push(`${k}: leerer Text`); else if (s.length > l) fehler.push(`${k}: Text ${i} hat ${s.length} Zeichen, höchstens ${l}`); else if (s.includes('ß')) fehler.push(`${k}: ß statt ss`); });
}
for (const k of skt.keys()) if (!sk.has(k)) fehler.push(`${k}: steht in SKT, aber nicht in SK`);
if (sk.size < 90) fehler.push(`Nur ${sk.size} Fähigkeiten gelesen, die Prüfung selbst ist kaputt`);
if (fehler.length) { console.error('Skilltree unvollständig\n  ' + fehler.join('\n  ')); process.exit(1); }
console.log(`Skilltree vollständig (${sk.size} Fähigkeiten beschrieben)`);
