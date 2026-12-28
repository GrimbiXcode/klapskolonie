# Technik: Aufbau, Einhängestellen, Fallen

Three.js ohne Bundler und ohne TypeScript. Zeilennummern wandern, darum hier nur Namen. Vor dem Übernehmen kurz mit `grep` prüfen.

## Aufbau

- `quelle/bauen.mjs` hängt alle Dateien der Liste `spiel` **in dieser Reihenfolge** zu einem einzigen Modul zusammen, `public/spiel.js`. `e.js` bleibt zuletzt. Weltteile sind eigene Module, siehe unten.
- **Ein gemeinsamer Namensraum.** Ein doppelter Name, und das Spiel startet nicht. Schlüssel in `SFX`, `LBT`, `SK`, `DTU` und `WEAR` überschreiben sich dagegen **lautlos**. Darum eigenes Präfix pro Gebiet (Grube `g…`, Klapsträger `v…`), auch für Zähler in `S.s` und Netz-Ereignisse. `npm run pruefen` findet beides, dazu Töne, die es nicht gibt (sie bleiben stumm). Zähler und Ereignisse findet es nicht: diese mit `grep` suchen.
- Der Code ist dicht, mit sehr langen Zeilen und kurzen deutschen Namen. Den Stil beibehalten. Kommentare auf Deutsch, dort wo etwas nicht offensichtlich ist.
- Lesen mit `sed -n … | cut -c1-900`. Ändern mit einem Python-Skript und `assert s.count(alt) == 1` vor jedem Ersetzen.
- Mathematik ist ohne `Math.` verfügbar (`sin`, `hypot`, `clamp`, `lerp`, `sst`). Ausnahmen wie `Math.atan` und `Math.random` ausschreiben.

## Wichtigste Bausteine

| Name | Zweck |
|---|---|
| `P`, `S`, `S.s`, `I` | Spieler, Spielstand, Zähler im Spielstand, Eingabe |
| `inc(k)`, `gain(n)`, `geld(n)`, `S.pts` | Zähler, Erfahrung, Stäbli, Fähigkeitspunkte |
| `toast(t, gross)`, `rede(name, sätze, danach)`, `sag_(figur, text)`, `kette(name)` | Meldung, Dialog, Sprechblase, Serie |
| `sfx`, `sfxAt(k, x, z)`, `SFX`, `tone`, `hiss`, `vox` | Töne. Alle werden erzeugt, es gibt keine Tondateien |
| `kFrame`, `kBox`, `kCyl`, `kP`, `bau(fn, material, gruppe)` | Bauten samt Kollision |
| `puff`, `confetti`, `shake`, `fade(fn)` | Effekte |
| `ck()`, `now` | gemeinsame Uhr aller Spieler, eigene Spielzeit |
| `act(k, …)`, `onEvent` | Ereignis an alle, Empfang |
| `num(v, min, max, ersatz)` | jeden fremden oder gespeicherten Wert begrenzen |
| `rk(k)` | gelernte Stufe einer Fähigkeit |
| `attr(k)`, `magen()` | Punkte eines Attributs (0 bis 10), grösster Wert für `S.en`. Essen immer mit `S.en=min(magen(),S.en+n)`, nie mit 100 |
| `P.mode` | 0 Gehen, 1 Bauch, 2 geklapst, 3 Schwimmen, 4 Luft, 5 Rutsche, darüber Fahrzeuge und Sonderzustände |

## Einhängestellen für ein neues Gebiet

Dateipaar: `xyr.js` mit Lage, Boden und Bahnen als **reine Daten**, `xy.js` mit Bauten, Figuren, Mechaniken, Ereignissen und Geschichte. Vorbilder sind `gruber.js` und `grube.js`, am neusten `flugr.js`, `flug.js` und `raum_flug.js`. Alle Fundstellen der Vorbilder zeigt `grep -nE '\b(inGr|grCtx|slapGr|grText|grubeTick)\b' quelle/*.js`, für Räume unter der Erde dasselbe mit `inS`.

| Datei | Was |
|---|---|
| `bauen.mjs` | beide Dateien in `spiel`, Ladetext in `SCHRITT` |
| `b.js` | Boden `H`, `gl`, `gradL`; neue Werte des Spielstands in `adopt()` begrenzen (Kapitel, `S.wear`) |
| `r.js` | `HS`, `inLW` |
| `u.js` | `inWorld`, `bound`, bei Räumen auch `dry`, `aCam`. Sonst schiebt die Grenze Spieler hinaus |
| `i.js`, `j.js` | `landR` für Einschnitte (beide Seiten begrenzen), Landnetz und Bäume aussparen |
| `d.js` | Grenzen in `syncRemotes`. Sonst kleben Mitspieler am Rand der alten Welt |
| `traeger.js`, `staffel.js`, `v.js` | Entenjet, Dosenanzug und Heli haben eigene Grenzen; dazu `ziele()`, `WOHER`, Modus-Verteiler |
| `stadt.js` | `landCtx` (Taste E), Modus-Verteiler, Kameraabstand `landD` |
| `e.js` | Klapskette in `doSlap`, Karte in `drawMap`, Aufgabentext, Takt in `step`, Anwesenheitsfeld, Entdeckungen `DISC` (neue **hinten** anhängen, die Nummern stehen im Spielstand), Testhaken |
| `t.js` | `WMAX`, `MMAX` für neue Hüte und Modi |
| `stabil.js` | `ORTM`: Modi, in denen der Ort nicht gespeichert wird |
| `himmel.js` | `SBI`: Sternbild mit einem Platz pro Fähigkeit |
| `sterne.js` | `SKT`: Beschreibung und ein Text pro Stufe. Wer eine Wirkung ändert, ändert den Text. Was fehlt oder zu lang ist, meldet `npm run pruefen` |
| `buch.js` | Klapsbuch: Geschichte in `BKG`, eine Notiz pro Kapitel in `BKN`, ein Satz pro Zähler aus `DISC` in `BKE`, allenfalls ein Gerücht in `BKH`. Was fehlt, meldet `npm run pruefen`. Ein Weltteil markiert sein Ziel in `ziele(dot)` mit `#ffc22e`, sonst findet es das Buch nicht |
| `server.js` | `nahDran` und `DROSSEL` für laufende Bewegungen; neue Servermodule im `Dockerfile` |

Freie Nummern für Modus und Hut vorher suchen, auch auf offenen Branches (`git branch -r`). Zwei Sitzungen griffen schon zur selben Nummer.

## Weltteile

Quellen in `quelle/welt/<ziel>/*.js`, Lader in `quelle/welt.js`, kleinstes Vorbild ist `quelle/welt/probe/insel.js` (nur in Tests erreichbar). Eintrag in `WZIEL` mit eigenem Platz x über 2400, mindestens 1500 m vom nächsten entfernt. **Aus x allein folgt, wer wo ist.** Tokoro liegt bei 3200, Drunten bei 6750, die Mitte liegt immer bei z 0.

Der Weltteil legt `const WELTTEIL={…}` an. Das Spiel fragt überall nur `WELT`, die obige Tabelle gilt für ihn also nicht:

| Schlüssel | Zweck |
|---|---|
| `w`, `ufer: [x, z, yaw]`, `H(x, z)`, `bau(g, x)` | Pflicht: Kantenlänge, Ankunft, Boden, Aufbau in die Gruppe `g` |
| `gl`, `gradL`, `grenze(o)` | nur wenn anders als `H` samt festen Körpern (`addS`) und Kreis |
| `takt(dt)`, `ctx()`, `klaps()`, `modi(dt, wx, wz, mv, wy)` | jeder Schritt, Taste E, Klaps ins Leere (`true`: erledigt), Modus ab 71 (dafür `MMAX` anheben) |
| `licht(dt)`, `karte()`, `ziele(dot)`, `text()` | Stimmung, eigenes Kartenbild 208 × 208, Kartenpunkte, Aufgabe im Menü |
| `netz()`, `ereignis([k, …], by)` | Anwesenheitsfeld `wt`, Empfang von `act('we', k, …)` |
| `weg()` | eigene Uhren und Verweise lösen. Gruppe, feste Körper, Geometrien und Texturen räumt der Lader ab |

Weitere Schlüssel: `kam()` Kameraabstand und `klapsM()` Klaps in eigenen Modi, `treffer(l, x, y, z, R)` Ziele für Rundumklapse, `ankunft()` statt `weltUfer`.

- **Fernflug** (`quelle/fern.js`, gehört zum Kern): Kabine bei x 8400, Pass, Kapiteltexte `JKA`. Die Kabine `KAB` beantwortet dieselben Fragen wie ein Weltteil. Darum fragt das Spiel `fernO(x)` und nicht `WELT` direkt. Ein neues Ziel braucht: Eintrag in `FZL` (die Reihenfolge ist eine Netzkennung, nur hinten anhängen), Doppelseite `PAZ.<ziel>` im Pass, Zeile in `feWahl()` (`quelle/drunten.js`), Anzeigetafel in `raum_flug.js`, `SBI` in `himmel.js`.
- **Verfolger im Wasser:** `P.gej=now+.3` jeden Schritt setzen, dann pocht der rote Rand wie beim Orka. Aktionen beim Schwimmen gibt es auf Drunten über `QCTX.immer[3]`. Reicht ein Weltteil über seinen Kreis hinaus, gibt er `grenze(o)` ab (`qmGrenze`). Schwimmtests brauchen im Stand `sk:{fed:1}`, sonst treibt der Pinguin nur an der Oberfläche.
- **Wohnung im Rucksack** (`quelle/boden.js`, Kern): Raum bei x 7600 bis 8000, `BOH` antwortet wie `KAB`. Jeder Besitzer hat einen eigenen Platz auf der z-Achse (`boSl(id)`). `P.bo` merkt sich, woher man kam. `nebenR(x)` heisst: in einem Raum, der zu keinem Weltteil gehört. Neue Dinge im Rucksack brauchen eine Zeile in `boTausch` und `boNutz` und, ohne eigene Form, eine in `BODG`.
- **Kopfüber** (`quelle/drunten.js`): Wer auf dem Kopf steht, setzt jeden Schritt `P.kz=now+.1`. Kamera, Steuerung und Pinguin drehen dann von selbst. Nur in den Modi aus `kopfO` hängt man wirklich an der Decke, sonst ist es ein Kopfstand am Boden.
- `WELT.schwer()` gibt den Faktor für die Schwerkraft. Achtung: `P.vy-=…*f()` liest `P.vy`, **bevor** `f` läuft. Eine Grenze gehört darum in den Rückgabewert.
- `bauFrei` baut ohne feste Körper (bewegte oder gedrehte Teile), `wKam(yaw)` setzt die Kamera neu an. Feste Körper mit `t:2` sind Rampen und brauchen `ya`/`yb`, sonst ist `t:0` richtig.
- **Grosse Weltteile** melden ihre Teile in einer Anmeldestelle an (`quelle/welt/tokoro/a_kern.js`: `TBAU`, `TTAKT`, `TCTX`, `TKLAPS`, `TMODI`, `TEV`, `TNETZ` …). So lassen sich Dateien unabhängig voneinander bauen, auch gleichzeitig.
- **Winzig** (`quelle/winzig.js`, Kern): `schrumpfe(sek)`, `klein()`, `P.gr` ist die eigene Grösse, `r.grN` die der Mitspieler. Kamera, Tempo, Sprung und Wandabstand richten sich danach. Feste Abstände in neuem Code mit `P.gr` malnehmen. Modi, in denen man klein bleiben darf, stehen in `kleinOk`.
- **Innenraum eines Weltteils:** weit draussen auf der gleichen Platte bauen (Tokoro: örtlich x 640, y 200) und nur zeichnen, wenn die Kamera dort ist. Wer nach dem Neuladen drin aufwacht, wird hinausgestellt (`P.tiD`).
- **Bildatlas Tokoro:** 2048², fast voll. Neue Felder über `TATL` anmelden, bei «Atlas voll» kleiner machen.
- **Viele Menschen:** `menge(gruppe, trachten, n)` zeichnet sie mit wenigen Aufrufen, in der Ferne mit grober Fassung.
- `bau` ist ein Generator: nach jedem Stück `yield`, höchstens etwa 10 ms Arbeit dazwischen. `WSTAT.stueck` nennt das längste.
- Namen aus dem Spiel einfach benutzen, `bauen.mjs` trägt die Importe ein. Sie sind **nur lesbar**: Für `shake` und Ähnliches Setzer in `welt.js` anlegen (`setBebe`). Eigene Namen dürfen im Spiel nicht vorkommen. Beides meldet schon das Bauen.
- `weltLaden(k, sag)` gibt `''` oder einen Grund aus `WMELD` zurück. Drei Sekunden nach der Abreise räumt `weltTick` ab.
- Jede Adresse trägt die Kennung der Fassung. Eine fremde Kennung beantwortet der Server mit 409, sonst liefe das Spiel doppelt. Nach jedem Ausliefern trifft das alle offenen Fenster: Der Fernflug bietet dann «Neu laden und abheben» an (`feNeu`, `feWeiter`).
- **Keine Meldung darf in eine Sackgasse führen** (B). Jeder Knopf muss etwas ändern, und nach Esc muss es weitergehen.
- Bereichsprüfungen im Spiel (`inG`, `inL`, `inA`) enden bei `WELTX`. Neue Prüfungen wie `P.x > 165` ebenso begrenzen, sonst gilt der Weltteil als Skiberg. Mitspieler drüben haben `r.weg`.

## Tasten

- **Nie Strg, Alt oder die Windows-Taste belegen.** Strg + W (Laufen) schliesst den Tab, und im Fenster kann das keine Seite verhindern. Nur im Vollbild greift die Tastensperre (`SPERR` in `e.js`), neue Tasten dort eintragen. Der Benutzer bekam so mitten im Spiel die Frage «Seite verlassen». Die Nachfrage (`beforeunload` in `steuer.js`) bleibt als letzte Sicherung.
- **Shift nur als Zweitbelegung.** Fünfmal Shift öffnet bei Windows die Einrastfunktion. Haupttaste für Bauch und Tauchen ist X, Texte nennen X.
- Belegung in `KM` (`e.js`), Hilfetext in `stText()` (`steuer.js`).

## Mehrspieler

- **Alles Regelmässige allein aus `ck()` berechnen:** Fahrzeuge, Ereignisse, Rundgänge. Dann stimmt es bei allen ohne Netzverkehr und ohne Gastgeber.
- Übers Netz geht nur, was jemand auslöst: `act('kürzel', …)`. Den Empfang mit `onEvent` verketten und alle Werte mit `num` begrenzen.
- **Wer später kommt, muss den Stand sehen.** Dauerhaftes gehört ins Anwesenheitsfeld des Gebiets (`sPack()` als Vorbild).
- **Der Server nimmt nur 32 Felder** pro Nachricht und Spieler und 6000 Zeichen, der Rest fällt still weg. Das Spiel kennt schon 27 Feldnamen. Bestehende Felder mitbenutzen oder die Grenze in `server.js` anheben.
- Verfolger rechnet der verfolgte Spieler, frei laufende Gegner der Gastgeber (`NET.host`).
- Mitfahrende übertragen Fahrzeug und Platz, nicht den Ort. Sonst fahren sie neben der Gondel her.
- `Math.random` beim Aufbau ist verboten: Die Welt muss bei allen gleich sein. `rng(zahl)` nehmen. Die Reihenfolge in `DING` und `LEU_S` ist eine Netzkennung, darum nur hinten anhängen.
- **Neues Spiel für mehrere:** in `quelle/zusammen.js` einhängen (am einfachsten wie in `quelle/zusammen3.js`: ein Eintrag mit `zsNeu(name, hinweis, dauer, plätze, siegtext, {gong, kennt, hin, tick, box, hit, hau, ev, …})`). Gong, Einladung, Rohrpost, Füllfiguren, Leitung und Preise sind dort schon gelöst. Gemeinsame Ereignisse nach Uhr gehören in `quelle/anlass3.js`, ebenfalls ein Eintrag, mit `zeNeu`. Kommt ein Gebiet dazu, in `zusammen.js` und `anlass.js` die Längen von `ZSA`, `ZGR` und `ZEA` sowie die Gongfarbe ergänzen und in `zsSicht` festlegen, wann der Gong zu sehen ist. Dinge, die nur während eines Spiels da sind, mit `ygZeig` und `ygMensch` zeigen: Sie verschwinden von selbst. Was in Atlantis sichtbar sein soll und schon beim Laden entsteht, muss in die Liste `keep` in `quelle/y.js`, sonst blendet die Tiefe es aus. Zu zweit prüfen, auch dass jemand mittendrin aussteigt.
- **Gewinne aus Mehrspielerspielen** sind Stäbli, Erfahrung und die Wanderglocke, nie Fähigkeitspunkte. Wer allein spielt, darf nichts verpassen.

## Boden, Wasser, Kollision

- **Unter y = 0 gilt alles als Wasser.** Neue Gebiete ganz darüber legen oder als eigenen Raum mit Test wie `inS(x, y, z)`.
- Schwimmen rechnet fest mit Höhe 0. Wasser auf anderer Höhe braucht einen eigenen Modus wie `nSwim`.
- Bewegte Böden: Gefälle `[0, 0]` liefern, sonst rutscht man ab.
- Schnelle Pinguine übersprangen dünne Wände (B: «durchglitchen»). `wandWache` tastet den Weg ab. Neue Wände mit Tempo prüfen.
- Bänke, Pfosten und Dekor versperren gern Wege. Das zeigen nur Ablauftests.
- Aktionen auf E dürfen sich nicht verdecken. Reihenfolge im `…Ctx` prüfen.

## Tempo und Speicher (B: keine Ruckler, keine Abstürze)

- Kleinteile in eine eigene Gruppe legen, die nur in der Nähe sichtbar ist. Gelände und weithin Sichtbares getrennt.
- Geländenetze in Stücke teilen, Verstreutes mit `instF` in Felder gruppieren.
- `kRnd = 0` für Kisten ohne Fasen: halbiert die Dreiecke. Winziges braucht winzige Geometrie.
- Ein neues Gebiet darf nicht langsamer sein als Klapswil. Zeichenaufrufe, Dreiecke und Ladezeit vorher und nachher messen.
- Weltteile (Japan und folgende) werden erst beim Hinfliegen geladen, nicht beim Start. Siehe «Weltteile».
- Vom Umbau auf WebGPU wurde abgeraten: rund 50 eigene Shader-Stellen.

## Spielstand

- **Nie Fortschritt verlieren.** Alte Stände müssen laden und am alten Ende der Geschichte weiterkommen. Bei neuen Kapiteln die Obergrenze in `adopt()` anheben.
- Weichen zwei Stände voneinander ab, bleiben beide. Löschen braucht zwei Schritte.
- Das Spiel lädt sich **nie** selbst neu. Ort und Fortschritt werden laufend gespeichert.
- Anmeldung und Datenbank bleiben freiwillig: Ohne sie läuft alles.
