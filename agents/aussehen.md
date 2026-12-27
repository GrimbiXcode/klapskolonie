# Aussehen: Räume, Texturen, Figuren, Menüs

**(B)** heisst: vom Benutzer so verlangt.

## Texturen vor Polygonen (B)

Leere Flächen sind ein Fehler. Die Stadt «wirkte leer», der Klapsträger sollte «mit Texturen lebendiger wirken». Bilddateien gibt es keine, alles wird gemalt oder gerechnet:

| Wofür | Womit |
|---|---|
| Grosse Oberflächen (Gelände, Beton, Metall, Holz, Rost, Pfützen, Kacheln, Markierungen) | Shader mit `patch(material, schlüssel, {pars, color, rough, normal, emis})` in `quelle/c.js`. Weltort `vWP`, Normale `vWN`, Rauschen `fbm`, `vn`, `h21`. Vorbilder: `vtMat()` in `traeger.js`, Gelände in `grube.js` |
| Wandbilder, Plakate, Wimpel, Beete, Bodenmarkierungen in der Stadt | Atlas in `quelle/bunt.js`: `F('name', …)`, dann `bWand`, `bBoden`, `bKreuz`, `bSchnur` |
| Poster, Teppiche, Regale, Schilder in Räumen | ein `bildAtlas` pro Datei (`quelle/raum.js`) |
| Einzelnes Schild | `textP(text, b, h, grund, schrift, grösse)` |
| Bewegte Anzeige | Canvas-Textur, nur bei geändertem Inhalt neu zeichnen |
| Ferne Leute, Bäume | beim Start in Bilder gebacken (`bunt.js`) |

- Zu starke Muster wirken schmutzig. Nieten, Rost und Pfützen dezent, feine Details mit der Entfernung ausblenden.
- GLSL-Namen nie mit `gl_` beginnen, das ist reserviert. Eigene Namen mit `_` beenden (`n1_`). Jeder `patch` braucht einen eigenen Schlüssel.
- **Flackern** entsteht durch zwei Flächen auf gleicher Höhe. Mindestens 0,02 Abstand, Teppiche 0,045 über dem Boden.
- Schriften aus Laufrichtung prüfen: Kopf stehend oder gespiegelt ist der häufigste Fehler. Gegen Spiegelschrift `bildAtlas(N, 1)`.
- Leuchtendes mit `hdr(r, g, b)`. Keine neuen Lichtquellen, Licht wird in Farben gebacken oder im Shader gerechnet.
- Bunt und warm, klare Farben, Abendstimmung. Stil am Bestehenden ausrichten und Bilder nebeneinander vergleichen.

## Räume (B: «nicht nur ein kleiner Dancefloor in der Mitte»)

- **Häuser sind begehbar (B),** und jedes Stockwerk ist ein echter Ort, der bis an die Wände gefüllt ist. Fragen: Wer ist hier, was tut man wo, was hängt an der Wand, was liegt herum? Die Disko hat Theke, DJ, Garderobe und Toilettenschlange.
- **Das Kernstück darf nicht fehlen (B).** Ein Kino ohne Leinwand ist kein Kino.
- Pro Raum ein bis zwei Witze und höchstens zwei neue Aktionen.
- Rahmen: rund 6000 Dreiecke pro Stockwerk, Wohnhaus 2500. Gänge mindestens 1,2 breit, ausserhalb der Stadt 1,5. Tür, Treppe und Lift frei, mindestens die Hälfte des Bodens begehbar.
- `raum(haus, stock, y => {…})` läuft zweimal, für Kollision und Bild. Darin keine Nebenwirkungen und kein `Math.random`, nur `rng(zahl)`.

## Figuren

- Menschen: `HBAS`, `LOFT` und `LIMB` für den Körper, `rigB` für die Gelenke, `rigP(figur, dt)` für die Haltung. Vorbilder `HUM` in `g.js`, `BADH` am Strand, `leutG` in der Stadt.
- Viele gleiche Figuren als `InstancedMesh`, einzelne wichtige mit Gelenken.
- **Sitzende (B, dreimal gemeldet):** Knie beugen, Gesäss auf die Sitzfläche, nichts versinkt im Boden und niemand schwebt. Stuhl, Bank und Boden brauchen verschiedene Haltungen. Immer von der Seite ansehen.
- Gehende: Tempo kurz vor dem Ziel drosseln und den Gang glätten, sonst zittert die Figur zwischen Gehen und Stehen (B: «Leute und Steinböcke flackern»).
- Pinguine: Arten mit Bemalung in `c.js`. Nach echten Fotos prüfen, der Benutzer kennt die Arten.
- Fahrzeuge und Gondeln: Einstieg sichtbar machen (Podest), nichts fährt durch Dächer, Mitspieler sitzen sichtbar **darin** (B).

## Menüs und Handy

- **Zuerst auf dem Handy ansehen (B):** 390 × 844 hoch und 844 × 390 quer, dazu 360 breit. Der Skilltree war dort zu breit. Lange Wörter mit `\u00ad` trennen.
- **Anzeigen im Spiel nie von selbst ausblenden (B).** Auf Schnee brauchen helle Symbole einen dunklen Grund.
- **Dezent heisst nicht unsichtbar (B).** Feine Balken ohne Beschriftung und kleine Schrift ohne Grund sieht niemand. Anzeigen sind Gegenstände, die mitspielen (`quelle/anzeige.js`): Blechschild fürs Chaos, reissendes Band beim Befreien (`BDA` und `BDW` pro Modus), abgenagter Fisch für den Orka. Zähler oben bekommen die Klasse `taf`, Meldungen (`toast`) sind Zettel, kurze grosse stehen über dem Pinguin. Anzeigen gehören dorthin, wo man hinschaut, und bewegen sich nur, wenn sich etwas ändert.
- IDs in `a.html` sind einmalig. Ein doppeltes `id` nimmt lautlos einer anderen Taste das Aussehen.
- **Das Handy darf nie zoomen (B).**
- **Warten ist nie stumm (B).** Fortschritt und aktueller Schritt sichtbar, bei Fehlern ein Weg weiter. Auch das Ende des Ladens darf nicht hängen.
- **PC (B):** Maus wird gefangen und steuert den Blick, Esc öffnet das Menü und gibt sie frei, Controller werden von selbst erkannt.
- Jede neue Aktion geht mit Tastatur, Touch und Controller. Zuerst prüfen, welche Tasten frei sind (`quelle/steuer.js`). Am besten genügen Klaps und Aktion (E).
- **Zurück im Browser** öffnet das Menü und beendet nie das Spiel (B).
- Menüs dürfen eine eigene Bildidee haben. Der Skilltree ist ein Sternenhimmel nach dem Vorbild von Skyrim (B).
