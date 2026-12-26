# Anleitung für Agents

Klapskolonie ist ein Pinguinspiel im Browser. Überblick und Aufbau stehen in `README.md`.

## Version anheben (Pflicht)

Der Startbildschirm zeigt die Version aus `package.json`. **Hebe sie bei jeder Aufgabe, die das Spiel oder den Server ändert, selbständig an.** Warte nicht auf eine Aufforderung und frage nicht nach.

| Änderung | Befehl |
|---|---|
| Neues: Gebiet, Figur, Aktion, Spiel, sichtbare Erweiterung | `npm version minor --no-git-tag-version` |
| Korrektur, Feinschliff, Tempo, Umbau ohne neue Inhalte | `npm version patch --no-git-tag-version` |
| Erste Stelle (`major`) | nur, wenn der Benutzer es ausdrücklich verlangt |

- Einmal pro Aufgabe, als letzter Schritt vor dem Commit, der gepusht wird. Nicht bei jedem Zwischencommit.
- Kommt in derselben Aufgabe noch etwas nach, das schon gepusht ist, dann wieder anheben.
- Der Befehl ändert `package.json` und `package-lock.json` und baut `public/index.html` neu. Alle drei gehören in den Commit. Die Zahl nie von Hand ändern.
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

- Quellen liegen in `quelle/`. `public/index.html` entsteht daraus mit `npm run bauen` und wird mit eingecheckt. Nie direkt bearbeiten, bei Merge-Konflikten neu bauen.
- `npm test` muss durchlaufen. Es prüft auch, ob der Startbildschirm die Version aus `package.json` zeigt.
