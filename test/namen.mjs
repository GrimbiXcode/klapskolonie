// Alle quelle/*.js laufen in einem einzigen Modul. Findet Syntaxfehler und doppelte Namen (dann startet das Spiel gar nicht)
// und Schlüssel, die sich in SFX, LBT, SK oder WEAR über Dateien hinweg lautlos überschreiben. Aufruf: npm run pruefen
import { readFileSync, writeFileSync, mkdtempSync, rmSync, readdirSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
const ort = n => new URL('../' + n, import.meta.url); let schlecht = 0;
const html = readFileSync(ort('public/index.html'), 'utf8'), m = html.match(/<script type="module">\n([\s\S]*)<\/script>/);
const d = mkdtempSync(join(tmpdir(), 'klaps-')), f = join(d, 'spiel.mjs'); writeFileSync(f, m[1]);
const r = spawnSync(process.execPath, ['--check', f], { encoding: 'utf8' }); rmSync(d, { recursive: true });
if (r.status) { schlecht++; console.log('FEHLER im Modul:', r.stderr.split('\n').filter(z => /Error/.test(z)).join(' '), '\n ', (r.stderr.match(/spiel\.mjs:(\d+)/) || []).slice(1).map(n => m[1].split('\n')[n - 1].slice(0, 160)).join('')); }
// Schlüssel der obersten Ebene in Object.assign(NAME,{…}) und const NAME={…}, ohne Texte und Regex zu parsen: Klammern zählen, Zeichenketten überspringen
function schluessel(t, i) {
  const k = []; let tief = 0, start = true;
  for (; i < t.length; i++) {
    const c = t[i];
    if (c === "'" || c === '"' || c === '`') { const a = i; for (i++; t[i] !== c; i++) if (t[i] === '\\') i++; if (tief === 1 && start && /^\s*:/.test(t.slice(i + 1, i + 5))) k.push(t.slice(a + 1, i)); start = false; continue; }
    if (c === '/' && t[i + 1] === '/') { i = t.indexOf('\n', i); continue; }
    if ('{[('.includes(c)) { tief++; start = tief === 1; continue; }
    if ('}])'.includes(c)) { if (!--tief) return k; start = false; continue; }
    if (tief === 1 && c === ',') { start = true; continue; }
    if (tief === 1 && start && /[\w$]/.test(c)) { const w = t.slice(i).match(/^[\w$]+/)[0]; if (/^\s*:/.test(t.slice(i + w.length, i + w.length + 4))) k.push(w); i += w.length - 1; start = false; }
  }
  return k;
}
const wo = {};
for (const n of readdirSync(ort('quelle')).filter(n => n.endsWith('.js'))) {
  const t = readFileSync(ort('quelle/' + n), 'utf8');
  for (const x of t.matchAll(/(?:Object\.assign\((SFX|LBT|SK|DTU),|const (SFX|LBT|SK|DTU)=)(?=\{)/g)) for (const k of schluessel(t, x.index + x[0].length)) ((wo[(x[1] || x[2]) + '.' + k]) ??= []).push(n);
  for (const x of t.matchAll(/\bSFX\.(\w+)=(?!=)/g)) ((wo['SFX.' + x[1]]) ??= []).push(n);
  for (const x of t.matchAll(/\bWEAR\[(\d+)\]=(?!=)/g)) ((wo['WEAR.' + x[1]]) ??= []).push(n);
}
for (const k in wo) if (wo[k].length > 1) { schlecht++; console.log('DOPPELT', k, 'in', wo[k].join(', ')); }
// Ein Ton, den es nicht gibt, bleibt lautlos (sfxAt, sfx) oder wirft einen Fehler (SFX.x)
for (const n of readdirSync(ort('quelle')).filter(n => n.endsWith('.js'))) {
  const t = readFileSync(ort('quelle/' + n), 'utf8'), da = new Set();
  for (const x of t.matchAll(/\bSFX\.(\w+)|\bsfx(?:At)?\(((?:[^,'()]*\?)?(?:pick\(\[)?'\w+'(?:[,:]'\w+')*)/g)) for (const k of x[1] ? [x[1]] : [...x[2].matchAll(/'(\w+)'/g)].map(m => m[1])) if (!wo['SFX.' + k]) da.add(k);
  for (const k of da) { schlecht++; console.log('TON FEHLT', k, 'in', n); }
}
console.log(schlecht ? schlecht + ' Fehler' : `Namen in Ordnung (${Object.keys(wo).length} Schlüssel geprüft)`); process.exit(schlecht ? 1 : 0);
