// Welche Namen ein Modul zuoberst anlegt und welche es von aussen braucht. Für bauen.mjs und test/namen.mjs
import { parse } from 'acorn';
const lies = t => parse(t, { ecmaVersion: 'latest', sourceType: 'module' });
const muster = (p, f) => { if (!p) return; if (p.type === 'Identifier') f(p.name); else if (p.type === 'ObjectPattern') for (const q of p.properties) muster(q.value || q.argument, f); else if (p.type === 'ArrayPattern') for (const q of p.elements) muster(q, f); else if (p.type === 'AssignmentPattern') muster(p.left, f); else if (p.type === 'RestElement') muster(p.argument, f); };
const kinder = function* (n) { for (const k in n) { const v = n[k]; if (Array.isArray(v)) { for (const q of v) if (q?.type) yield q; } else if (v?.type) yield v; } };
const istFn = n => /Function/.test(n.type);
// Namen eines Blocks; var und Funktionen steigen bis zur Funktion auf
function sammle(liste, ziel) { for (const n of liste) { const d = /^Export/.test(n.type) && n.declaration || n;
  if (d.type === 'VariableDeclaration') for (const x of d.declarations) muster(x.id, a => ziel.add(a)); else if ((d.type === 'FunctionDeclaration' || d.type === 'ClassDeclaration') && d.id) ziel.add(d.id.name); else if (d.type === 'ImportDeclaration') for (const x of d.specifiers) ziel.add(x.local.name); } return ziel; }
function vars(n, ziel) { if (n.type === 'VariableDeclaration' && n.kind === 'var') for (const x of n.declarations) muster(x.id, a => ziel.add(a)); for (const k of kinder(n)) if (!istFn(k)) vars(k, ziel); return ziel; }
export const oberste = t => { const b = lies(t); return vars(b, sammle(b.body, new Set())); };
const UMGEBUNG = new Set(['undefined', 'NaN', 'Infinity', 'arguments', 'window', 'document', 'navigator', 'location', 'performance', 'innerWidth', 'innerHeight', 'devicePixelRatio', 'setTimeout', 'clearTimeout', 'setInterval', 'clearInterval', 'requestAnimationFrame', 'fetch', 'localStorage', 'sessionStorage', 'Image', 'Path2D', 'Blob', 'URL', 'AbortSignal', 'addEventListener', 'removeEventListener', 'matchMedia', 'console', 'crypto',
  ...Object.getOwnPropertyNames(globalThis).filter(n => /^[A-Z]|^(is|parse|encode|decode|structuredClone|queueMicrotask)/.test(n))]);
/** frei: Namen aus dem Spiel. geschrieben: davon zugewiesene. unbekannt: gibt es nirgends. doppelt: heisst im Spiel schon etwas */
export function freie(t, spiel) {
  const baum = lies(t), eigen = vars(baum, sammle(baum.body, new Set())), frei = new Set(), geschrieben = new Set(), unbekannt = new Set(), vielleicht = new Set();
  const nimm = (name, S, schreibt) => { if (S.some(s => s.has(name))) return; if (spiel.has(name)) { frei.add(name); if (schreibt) geschrieben.add(name); } else if (!UMGEBUNG.has(name)) unbekannt.add(name); };
  const ziel = (p, S) => { if (p.type === 'Identifier') nimm(p.name, S, true); else if (p.type === 'MemberExpression') geh(p, S); else if (p.type === 'AssignmentPattern') { ziel(p.left, S); geh(p.right, S); } else if (p.type === 'Property') { if (p.computed) geh(p.key, S); ziel(p.value, S); } else for (const k of kinder(p)) ziel(k, S); };
  const deko = (p, S) => { if (!p || p.type === 'Identifier') return; if (p.type === 'AssignmentPattern') { deko(p.left, S); geh(p.right, S); } else if (p.type === 'Property') { if (p.computed) geh(p.key, S); deko(p.value, S); } else for (const k of kinder(p)) deko(k, S); };
  function geh(n, S) {
    if (!n) return;
    switch (n.type) {
      case 'Identifier': nimm(n.name, S); return;
      case 'UnaryExpression': if (n.operator === 'typeof' && n.argument.type === 'Identifier') vielleicht.add(n.argument.name); geh(n.argument, S); return; // mit typeof geprüfte Namen dürfen fehlen
      case 'MemberExpression': geh(n.object, S); if (n.computed) geh(n.property, S); return;
      case 'Property': case 'PropertyDefinition': case 'MethodDefinition': if (n.computed) geh(n.key, S); geh(n.value, S); return;
      case 'VariableDeclarator': deko(n.id, S); geh(n.init, S); return;
      case 'AssignmentExpression': ziel(n.left, S); geh(n.right, S); return;
      case 'UpdateExpression': ziel(n.argument, S); return;
      case 'LabeledStatement': geh(n.body, S); return;
      case 'BreakStatement': case 'ContinueStatement': case 'ImportDeclaration': case 'MetaProperty': return;
      case 'ExportNamedDeclaration': geh(n.declaration, S); return;
      case 'CatchClause': { const s = new Set(); muster(n.param, a => s.add(a)); geh(n.body, [s, ...S]); return; }
      case 'BlockStatement': case 'Program': case 'StaticBlock': { const T = [sammle(n.body, new Set()), ...S]; for (const k of n.body) geh(k, T); return; }
      case 'SwitchStatement': { geh(n.discriminant, S); const T = [sammle(n.cases.flatMap(c => c.consequent), new Set()), ...S]; for (const c of n.cases) { geh(c.test, T); for (const k of c.consequent) geh(k, T); } return; }
      case 'ForStatement': case 'ForInStatement': case 'ForOfStatement': { const a = n.init || n.left, T = [a?.type === 'VariableDeclaration' ? sammle([a], new Set()) : new Set(), ...S]; if (n.left && a.type !== 'VariableDeclaration') ziel(a, T); else geh(a, T); for (const k of [n.right, n.test, n.update, n.body]) geh(k, T); return; }
      case 'ClassDeclaration': case 'ClassExpression': { const T = [new Set(n.id ? [n.id.name] : []), ...S]; geh(n.superClass, T); geh(n.body, T); return; }
    }
    if (istFn(n)) { const s = new Set(n.id ? [n.id.name] : []); for (const p of n.params) muster(p, a => s.add(a)); if (n.type !== 'ArrowFunctionExpression') s.add('arguments'); vars(n.body, s); const T = [s, ...S]; for (const p of n.params) deko(p, T); geh(n.body, T); return; }
    for (const k of kinder(n)) geh(k, S);
  }
  geh(baum, [eigen]); return { frei: [...frei].sort(), geschrieben: [...geschrieben], unbekannt: [...unbekannt].filter(n => !vielleicht.has(n)), doppelt: [...eigen].filter(n => spiel.has(n)) };
}
