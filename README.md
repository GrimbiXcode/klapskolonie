# Klapskolonie auf dem eigenen Server

Ein Container liefert das Spiel aus und verbindet die Spieler. Spielstände liegen im Browser der Spieler. Wer mag, meldet sich mit Discord an und hat seinen Spielstand auf jedem Gerät. Dafür braucht es eine Postgres-Datenbank. Ohne sie läuft das Spiel genauso, nur ohne Anmeldung.

## In Coolify einrichten

1. Lade diesen Ordner in ein Git-Repository.
2. Lege in Coolify eine neue Anwendung aus dem Repository an, mit **Dockerfile** als Build Pack.
3. Trage bei **Ports Exposes** `3000` ein.
4. Trage deine Domain mit `https://` ein. WebSockets laufen über dieselbe Domain, dafür ist nichts weiter nötig.
5. Starte das Deployment. Unter `/health` siehst du danach Spielerzahl und Welten.

Lass nur **eine** Instanz laufen. Die Welten liegen im Arbeitsspeicher, zwei Instanzen würden die Spieler trennen.

## Räume und Einzelspieler

Auf dem Startbildschirm wählt man, wo man spielt:

- **Mit anderen**: Die Liste zeigt alle Räume, in denen gerade jemand spielt. Man tritt einem bei, öffnet einen neuen oder einen privaten. Ein Link von Freunden (`/w/…`) wählt deren Raum vor.
- **Allein**: Das Spiel läuft nur im eigenen Browser und belegt keinen Platz auf dem Server.

Verbunden wird erst beim Losspielen. Über **Zur Raumwahl** im Menü kommt man zurück. 

**Private Räume** stehen nicht in der Liste (`/raeume`), und niemand wird ihnen zugeteilt. Hinein kommt nur, wer den Link hat (Menü, **Freunde holen**). Er endet mit einem zufälligen Schlüssel, etwa `/w/flinker-kiesel-x7k2m9qa4b`. Wer ihn kennt, kann ihn weitergeben. Alle anderen aktiven Räume sind für jeden sichtbar.

## Anmeldung mit Discord

Freiwillig. Sie erscheint auf dem Startbildschirm und im Menü bei **Spielstand**, sobald diese drei Variablen gesetzt sind:

| Name | Wert |
|---|---|
| `DATABASE_URL` | `postgres://benutzer:passwort@host:5432/datenbank` |
| `DISCORD_CLIENT_ID` | Client ID der Discord-Anwendung |
| `DISCORD_CLIENT_SECRET` | Client Secret der Discord-Anwendung |

1. Lege im [Discord Developer Portal](https://discord.com/developers/applications) eine Anwendung an. Unter **OAuth2** stehen Client ID und Client Secret.
2. Trage dort bei **Redirects** `https://deine-domain/konto/zurueck` ein, zum Ausprobieren auch `http://localhost:3000/konto/zurueck`.
3. Lege in Coolify eine Postgres-Datenbank an und nimm ihre interne URL als `DATABASE_URL`. Mit `docker-compose.yml` ist die Datenbank schon dabei.
4. Setze die Variablen und starte neu. Die Tabellen entstehen von selbst. `/health` zeigt bei `konten`, ob alles steht: `bereit`, `keine Datenbank` oder `aus`.

Meldet Discord eine ungültige Weiterleitung, erkennt der Server die eigene Adresse falsch. Setze dann `OEFFENTLICHE_URL` auf `https://deine-domain`.

Gespeichert werden Discord-ID, Anzeigename und Spielstand, sonst nichts. Eine Anmeldung gilt 180 Tage. Fotos und Einstellungen bleiben im Browser. Liegen im Browser und im Konto verschiedene Spielstände, fragt das Spiel, welcher gelten soll. Fällt die Datenbank aus, geht das Spiel weiter und holt das Speichern nach.

## Vollbild

Die Taste steht auf dem Startbildschirm, im Spiel unter der Karte (auf flachen Bildschirmen nur im Menü). Safari auf dem iPhone kann Webseiten nicht im Vollbild zeigen, dort fehlt sie.

## Steuerung

Am Computer fängt das Spiel die Maus und bewegt damit den Blick. Linke Maustaste klapst, rechte führt die Aktion aus. **Esc** öffnet das Menü mit den Optionen und gibt die Maus frei. Controller werden erkannt, sobald man eine Taste drückt, und bedienen auch Menü und Startbildschirm. Die ganze Belegung steht im Menü unter **Steuerung**.

## Rucksack

Wird im Skilltree gelernt und mit **T** (Controller: Steuerkreuz rechts, Handy: Knopf oben links) geöffnet. Neue Gegenstände kommen in `quelle/ruck.js` mit `ruDef(...)` dazu.

## Grafik

`quelle/schlank.js` zeichnet von verstreuten Objekten nur, was Kamera, Spiegelung oder Schatten sehen, übersetzt alle Shader beim Laden und senkt bei «Grafik: Auto» zuerst die Auflösung und erst dann die Effekte.

## Einstellungen

Alle sind optionale Umgebungsvariablen. Die für die Anmeldung stehen oben.

| Name | Standard | Wirkung |
|---|---|---|
| `WELT_MAX` | 12 | Höchstzahl Spieler in einer Welt |
| `WELT_AUTO` | 8 | Bis hier schlägt der Startbildschirm einen Raum von selbst vor. Wer ihn antippt oder einen Link hat, kommt bis `WELT_MAX` hinein |
| `SERVER_MAX` | 100 | Höchstzahl Spieler insgesamt |
| `WELT_LEER_S` | 600 | Sekunden, bis eine leere Welt verschwindet |
| `PLATZ_S` | 60 | Sekunden, die ein Platz nach einem Verbindungsabbruch reserviert bleibt |
| `UNTAETIG_S` | 300 | Sekunden ohne Spiel, bis der Platz frei wird |
| `TAKT_MS` / `FERN_MS` | 75 / 500 | Abstand der Updates von nahen und weit entfernten Spielern |
| `NAH_M` | 130 | Bis zu dieser Entfernung gilt ein Spieler als nah |
| `IP_MAX` | 30 | Verbindungen pro Internetanschluss |
| `TRUST_PROXY` | 1 | Auf `0` setzen, wenn kein Proxy davor steht |

## Spielstand von Claude mitnehmen

1. Öffne das Spiel bei Claude, dann im Menü **Mitnehmen**. Der Spielstand wird als Text kopiert.
2. Öffne das Spiel auf deinem Server, dann im Menü **Einsetzen**. Füge den Text ein und tippe auf **Übernehmen**.

## Lokal starten und ändern

```
npm install
npm start                  # http://localhost:3000
npm test                   # Regeln der Welten
DATABASE_URL=… npm run test:konto   # Anmeldung und Spielstände, braucht eine leere Testdatenbank
npm run last -- 100 20     # 100 simulierte Spieler, 20 Sekunden (nur Linux)
node quelle/bauen.mjs      # nach Änderungen in quelle/ das Spiel neu zusammensetzen
```

## Grenzen

Das Gerät eines Mitspielers berechnet Robben, Menschen und Schiff. Der Server prüft Grösse und Tempo der Nachrichten, aber nicht, ob jemand schummelt. Einen Filter für Spielernamen gibt es nicht.
