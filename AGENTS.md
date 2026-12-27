# Anleitung für Agents

Klapskolonie ist ein Pinguinspiel im Browser. Überblick und Aufbau stehen in `README.md`.

Diese Anleitung hält fest, was der Benutzer in früheren Sitzungen verlangt und korrigiert hat. **Er soll es nicht nochmals erklären müssen.** Lies vor der Arbeit die passende Datei ganz:

| Aufgabe | Datei |
|---|---|
| Neues Gebiet, neue Etappe, neuer Weltteil | `agents/neues-gebiet.md`, dann alle anderen |
| Geschichte, Figuren, Texte, Mechaniken, Ereignisse, Fähigkeiten | `agents/gestaltung.md` |
| Bauten, Räume, Texturen, Menüs, Handy | `agents/aussehen.md` |
| Jede Änderung am Code | `agents/technik.md` |
| Vor jedem Commit | `agents/pruefen.md` |

Widerspricht der Benutzer einer Regel hier oder nennt er eine neue, dann trage sie in derselben Aufgabe in die passende Datei ein.

## Worum es geht

Leitsatz des Benutzers: **«Das Spiel soll für WTF-Momente sorgen, lustige Begegnungen und Momente schaffen.»** Daran wird jede Idee gemessen.

1. **Alles reagiert.** Jede Figur lässt sich klapsen, reagiert absurd, steht wieder auf und macht weiter. Niemand steht nur da oder bleibt liegen.
2. **Nichts ist Attrappe.** Was nach Benutzen aussieht, tut etwas. Jeder Gegenstand hat mehrere lustige Verwendungen.
3. **Selbst entdecken.** Spuren legen statt erklären. Die Startinsel nicht mit fertigen Dingen füllen.
4. **Menschen bevölkern die Welt.** Neue Gebiete hauptsächlich mit Menschen, Pinguine nur vereinzelt und mit einem bestimmten Zweck.
5. **Ein Gebiet ist ein Paket:** Geschichte, Mechaniken, Ereignisse und Fähigkeiten. Nie nur eines davon.
6. **Leben aus Texturen,** nicht aus mehr Polygonen.
7. **Kein Name schwebt über einer Person.** Namen nur in Dialogen und auf Schildern.

## Zusammenarbeit

- Der Benutzer schreibt kurz und meist vom Handy. Antworte auf Deutsch, knapp, in Schweizer Schreibung (ss statt ß). Das gilt auch für Texte im Spiel, Commits und Doku.
- **Klarer Auftrag:** bauen, ohne vorher zu fragen. Details selbst entscheiden und im Bericht nennen.
- **«Idee», «Plane», «Was hältst du von»:** zuerst Einschätzung oder Konzept mit Empfehlung, noch kein Code. Höchstens drei nummerierte Fragen, jede mit eigenem Vorschlag. Ein «Ja» oder «Passt so» heisst: bauen.
- **Nachrichten während der Arbeit** einreihen, nichts verwerfen. «Danach:» gibt die Reihenfolge vor.
- **Gemeldeter Fehler:** das ganze Spiel nach derselben Art Fehler absuchen und alle Stellen beheben, nicht nur die auf dem Foto.
- **Nach `main` nur mit ausdrücklichem Ja,** jedes Mal neu und nur für den genannten Stand. Auf den eigenen Branch darf man immer pushen. Halte immer einen lauffähigen Commit bereit, denn der Merge kann mitten in der Arbeit verlangt werden.
- **Bericht am Schluss:** So kommst du hin, was neu ist, was geprüft wurde, was **nicht** geprüft wurde (Ton, echte Handys, Controller, Spielbalance), Version, Branch oder `main`. Rote Prüfungen immer vor der Merge-Frage nennen. Am Ende genau eine Ja/Nein-Frage. Bilder mitschicken, wenn es etwas zu sehen gibt.
- **Nach dem Merge** sagen, welche Version auf dem Startbildschirm stehen muss. Den Server sieht man von hier aus nicht.

### Offen: nicht bauen, zuerst besprechen

- Der Dungeon hinter **Stollen Null** in der Grube Goldbraun.

## Version anheben (Pflicht)

Der Startbildschirm zeigt die Version aus `package.json`. **Hebe sie bei jeder Aufgabe, die das Spiel oder den Server ändert, selbständig an.** Warte nicht auf eine Aufforderung und frage nicht nach.

| Änderung | Befehl |
|---|---|
| Neues: Gebiet, Figur, Aktion, Spiel, sichtbare Erweiterung | `npm version minor --no-git-tag-version` |
| Korrektur, Feinschliff, Tempo, Umbau ohne neue Inhalte | `npm version patch --no-git-tag-version` |
| Erste Stelle (`major`) | nur, wenn der Benutzer es ausdrücklich verlangt |

- Einmal pro Aufgabe, als letzter Schritt vor dem Commit, der gepusht wird. Nicht bei jedem Zwischencommit.
- Kommt in derselben Aufgabe noch etwas nach, das schon gepusht ist, dann wieder anheben.
- Der Befehl ändert `package.json` und `package-lock.json` und baut `public/` neu. Alles davon gehört in den Commit. Die Zahl nie von Hand ändern.
- Nur Dokumentation oder Tests geändert: Version bleibt.
- Subagents heben die Version nicht an. Das macht, wer ihre Arbeit zusammenführt.
- Nenne die neue Version im Schlussbericht.

### Beim Zusammenführen mit `main`

Zuerst `git fetch origin main`. Hat `main` inzwischen dieselbe oder eine höhere Version, gilt die von `main`, und darauf wird neu angehoben:

```
git checkout origin/main -- package.json package-lock.json   # nur, wenn dort sonst nichts Eigenes steht
npm version minor --no-git-tag-version                       # oder patch
```

So hat jeder Stand auf `main` eine eigene, höhere Nummer.

## Bauen und prüfen

- Quellen liegen in `quelle/`. Daraus entstehen mit `npm run bauen` die Seite `public/index.html`, das Spiel `public/spiel.js` und die Weltteile in `public/welt/`. Alle werden mit eingecheckt. Nie direkt bearbeiten, bei Merge-Konflikten neu bauen.
- `npm test` muss durchlaufen. Es prüft auch, ob der Startbildschirm die Version aus `package.json` zeigt.
- Bauen und Prüfen brauchen `npm install` (für `acorn`). Der Server braucht es nicht.
- `npm run pruefen` findet doppelte Namen. Sie verhindern sonst den Start oder überschreiben sich lautlos.
- `npm run bild -- <x> <z>` macht ein Bild aus dem laufenden Spiel. Immer selbst anschauen. Mehr in `agents/pruefen.md`.
