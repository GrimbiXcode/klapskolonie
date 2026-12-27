# Prüfen und ausliefern

Eine CI gibt es nicht. Was hier nicht geprüft wird, merkt erst der Benutzer.

## Ablauf

```
npm run bauen        # quelle/ → public/index.html, spiel.js, welt/
npm run pruefen      # Syntax, doppelte Namen, überschriebene Schlüssel, fehlende Töne, Lücken im Klapsbuch und im Skilltree (Sekunden)
npm test             # Server, Räume, Version
npm run bild -- 6 560 --yaw=0 --aus=/pfad/bild.jpg   # Bild aus dem laufenden Spiel (rund 40 s)
```

`npm run bild` kennt ausserdem `--y`, `--pit`, `--vor` (Sekunden vorspulen), `--handy` und `--js="T.mGo(2)"`. Bilder in den Scratchpad schreiben, nicht ins Repo.

## Abläufe durchspielen

`node test/welt.mjs` prüft Laden, Abräumen und Speicher der Weltteile im echten Spiel. Nach Änderungen an `welt.js` oder an einem Weltteil laufen lassen. Schneller geht es in drei Teilen nebeneinander: `reisen`, `spielen`, `stand`. `reisen tokoro` und `reisen drunten` prüfen die grossen Weltteile. Die Dauer der Baustücke gilt nur, wenn daneben kein anderer Browser läuft.

Steuern im Test nur mit echten Tasten (`dispatchEvent(new KeyboardEvent('keydown',{code:'KeyW'}))`). Was man direkt in `I.x` oder `I.y` schreibt, überschreibt `readKeys` sofort wieder, und der Test misst dann eine Fahrt ohne Lenken.

`test/spiel.mjs` ist der Baukasten für eigene Skripte (im Scratchpad, mit vollem Pfad importieren):

```js
import { oeffne, ende } from '/home/user/klapskolonie/test/spiel.mjs';
const s = await oeffne({ stand: { s: { gda: 1 }, mk: 2 } });      // allein, geschlüpft, alles offen
await s.hin(370, 700);                                            // hinsetzen
await s.js(T => T.setCk(661));                                    // gemeinsame Uhr stellen, löst Ereignisse aus
await s.js(T => T.doSlap()); await s.vor(1);                      // klapsen, eine Sekunde spielen
console.log(await s.js(T => T.S_().s), s.fehler);                 // Zähler und Seitenfehler
await s.zu(); ende(0);
```

- `T` ist `window.__test` am Ende von `quelle/e.js`. Neue Gebiete tragen dort ihre Bausteine ein.
- **Zwei Spieler:** zweimal `oeffne({ w: 'flinker-kiesel' })`. Beide abwechselnd mit `vor(.3)` weiterspielen und dazwischen kurz warten, sonst kommt nichts an. Einen weiteren später öffnen, um Dazukommende zu prüfen.
- **Wege** mit echter Taste ablaufen (`s.seite.keyboard.down('w')`, dann `vor`) und melden, wenn der Ort stehen bleibt.
- Die Zeit steht zwischen den Aufrufen still, nichts mit Warten prüfen. Jeder Befehl mit `timeout`, höchstens drei Browser gleichzeitig, Mehrspielertests einzeln.
- Der Rechner hier hat keine Grafikkarte. Bildrate nur im Vergleich zu einem bestehenden Ort bewerten.

## Was geprüft gehört

1. **Bilder selbst ansehen,** aus mehreren Richtungen, dazu Handy hoch und quer. Schweben, Versinken, Flackern, Spiegelschrift und leere Ecken sieht man nur dort.
2. Jede neue Mechanik, jedes Kapitel, jedes Ereignis einmal auslösen.
3. Zwei Spieler sehen dasselbe, später Dazukommende auch.
4. Alter Spielstand lädt und kommt weiter.
5. Stichprobe in den anderen Gebieten, keine Seitenfehler.
6. Bei Konto oder Datenbank: `DATABASE_URL=… npm run test:konto` mit einer leeren Testdatenbank.

Gemeldete Fehler zuerst nachstellen und messen, dann beheben, dann gleich messen (die Hochhauswand: 800 Würfe, danach 0 Durchbrüche). Sieht ein Fehler alt aus, mit `git worktree` am unveränderten `main` vergleichen.

## Merge nach `main` (nur nach Ja des Benutzers)

1. `git fetch origin main`. Oft haben parallele Sitzungen inzwischen gemergt.
2. Zuerst `main` in den eigenen Branch holen. Bei Konflikten in Listen beide Seiten behalten, `public/` immer neu bauen. Modus- und Hutnummern, Tasten und Kürzel auf neue Überschneidungen prüfen.
3. Version nach `AGENTS.md`, dann **alles** nochmals prüfen, auch die Gebiete der anderen.
4. `git merge-base --is-ancestor origin/main HEAD && git push origin HEAD:main`, oder per Pull Request, wenn der Benutzer einen will.
5. Melden: welche Version live stehen muss, und ob sich der Server geändert hat.
