# Neues Gebiet: vom Auftrag bis zum Merge

So lief die Grube Goldbraun ohne eine einzige Korrektur durch. Ausbauten bestehender Gebiete überspringen Schritt 1 und 2.

## 1. Konzept im Chat

Zuerst README, `quelle/plan/` und die Skill-Liste lesen, damit nichts doppelt kommt. Dann ohne Code vorschlagen: Idee in einem Satz, Lage und Eingang, Orte, Besetzung (Menschen, Pinguine mit Begründung), Kapitel, Mechaniken, Ereignisse, Fähigkeiten, Verknüpfungen, Etappen. Höchstens drei Fragen mit eigenem Vorschlag.

Gibt der Benutzer ein Gebiet direkt in Auftrag («Erstelle ein weiteres Gebiet: …», «Mach weiter mit …»), dann den Plan nur kurz nennen und bauen.

## 2. Plan im Repo

Bei grossen Gebieten nach dem Muster von `quelle/plan/flughafen.md` und `grube.md`, ohne die Version anzuheben:

- `<gebiet>.md`: Lage und Masse, Orte, Mechaniken mit Zahlen, Ereignisse, **fertige Dialoge**, Fähigkeiten, Tabelle der Codestellen, Abgleich, Spielstand, «Fertig, wenn …», Entscheidungen.
- `<gebiet>.mjs`: rechnet Gelände und Bahnen mit den echten Daten nach. Fand schon Flugbahnen unter dem Boden und Strassen durchs Käseregal.
- `<gebiet>.png`: Karte.

Annahmen messen, nicht raten.

## 3. In Etappen bauen

Jede Etappe ist für sich spielbar und mergbar. Reihenfolge:

1. Boden, Grenzen, Kamera, Karte, Licht. Hinein- und hinausgehen klappt.
2. Bauten und Texturen, Bilder ansehen.
3. Figuren mit Bewegung und Klapsfolgen.
4. Mechaniken, dann Ereignisse.
5. Kapitel, Belohnungen, Hut.
6. Fähigkeiten, Sternbild, Entdeckungen, Töne.
7. Viele Kleinigkeiten: Schilder, Sprüche, geheime Ecken, Essen.

## 4. Fertig, wenn

- [ ] Geschichte, Mechaniken, Ereignisse **und** Fähigkeiten sind da
- [ ] Der Eingang ist ohne Erklärung auffindbar und passt zum Fortschritt
- [ ] Jede Figur ist klapsbar, reagiert, steht wieder auf. Keine Attrappen
- [ ] Hauptsächlich Menschen, keine Namen über Köpfen
- [ ] Alle Einhängestellen aus `technik.md` sind erledigt
- [ ] Alle Fahrzeuge kommen hinein und hinaus: Trotti, Putschauto, Heli, Entenjet, Dosenanzug
- [ ] Alle Kapitel laufen allein und zu zweit, auch mit einem alten Spielstand
- [ ] Geprüft nach `pruefen.md`, auch auf Handygrösse
- [ ] README-Abschnitt und Planstatus nachgeführt, Version angehoben

## Arbeit aufteilen

Ein zusammenhängendes Gebiet baut am besten eine einzige Sitzung. Aufteilen lohnt sich bei vielen gleichartigen, unabhängigen Teilen wie Räumen (83 Stockwerke mit sieben Subagents):

- Zuerst selbst Gerüst, Prüfwerkzeug und Ausgangswerte anlegen und committen.
- Pro Subagent ein eigener `git worktree`, Branch, Port und **eine eigene Quelldatei**, ganz in `{ … }` gehüllt.
- Alle bekommen denselben schriftlichen Auftrag: Stil, Bausteine, Grenzen aus `aussehen.md`, dazu pro Raum eine Ideenliste und die freizuhaltenden Wege.
- Subagents committen weder `public/index.html` noch die Version und pushen nicht. Bericht: ein Satz pro Raum, Dreiecke, neue Aktionen, Ungeprüftes.
- Danach zusammenführen, jedes Bild selbst ansehen, alle neuen Aktionen auslösen.
