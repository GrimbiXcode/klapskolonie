# Flughafen Klapswil: das Tor zur Welt

Stand: Etappe 1 ist gebaut (Version 1.12.0). Etappe 2 mit Japan ist der nächste Schritt. Die Entscheidungen stehen am Schluss.

![Karte](flughafen.png)

## Idee

Der Flughafen gehört «Klaps Air». Ihr Werbespruch: «Wir können es auch nicht.»

**Hier arbeiten und reisen Menschen.** Pinguine kommen nur vereinzelt und gezielt vor. Am Flughafen sind es zwei: Kapitänin Moni Sinkflug, ein Vogel, der nicht fliegen kann und niemandem davon erzählt, und ein getarnter Reisender mit Schnauz. Das gilt auch für alle Weltteile.

Er muss zwei Dinge leisten:

1. **Selbst Spass machen,** auch ohne Reiseziel. Gepäckanlage, Rollfeld und Tower sind ein eigenes Gebiet.
2. **Weitere Weltteile anschliessen,** ohne dass das Spiel jedes Mal langsamer startet. Während des Flugs wird das Ziel nachgeladen.

## Etappen

| Etappe | Inhalt | Danach kann man |
|---|---|---|
| **1. Flughafen** | Damm, Terminal, Gepäckanlage, Rollfeld, Tower, Rundflug, Kapitel 1 bis 4 | über die ganze bekannte Welt fliegen und wieder landen |
| **2. Fernflug und Japan** | Nachladen, Kabine, Pass mit Stempeln, erster Weltteil | nach Japan reisen, allein oder zusammen |
| **3. Australien** | zweiter Weltteil nach demselben Muster | |
| **4. Dubai** | dritter Weltteil | |

Weitere Ziele brauchen danach nur noch einen eigenen Ordner und einen Eintrag im Flugplan. Jeder Weltteil bekommt vor dem Bau einen eigenen Plan wie diesen.

---

# Etappe 1: der Flughafen

## Lage und Masse

Ein Damm im Meer westlich von Klapswil, gegenüber der Grube Goldbraun. Die Werte rechnet `flughafen.mjs` mit dem echten Gelände der Stadt nach.

| Was | Wert |
|---|---|
| Bereich | x −552 bis −205, z 525 bis 872, gleich gross wie die Grube |
| Höhe | 12, wie die Stadt. Alles liegt über dem Meer |
| Zufahrt | Verlängerung der Strasse beim Chilbiplatz (z 727), eben, durch einen Einschnitt im Felskranz mit bis zu 27 m hohen Wänden |
| Damm | x −500 bis −236, z 545 bis 852, mit steiler Böschung. Im Westen führt eine Rampe aus dem Meer hinauf |
| Piste | 291 m, genau in Nord-Süd-Richtung |
| Terminal | 24 × 130 m, zwei Stockwerke, drei Finger mit je einem Standplatz |
| Abflug | nach Norden und Süden über offenes Meer, beide Wege sind frei |

Den Flughafen sieht man erst, wenn man aus dem Einschnitt kommt. Das ist derselbe Effekt wie beim Kessel der Grube.

## Orte

1. **Zufahrt.** Schild: «Flughafen Klapswil. International, sobald jemand kommt.»
2. **Vorfahrt.** Hier endet ein Shuttle ab Haltestelle Chilbiplatz. E-Trottis stehen im Weg, wie überall.
3. **Terminal.** Oben Abflug: Schalter, Sicherheitskontrolle, Duty-free, Gates. Unten Ankunft: Gepäckband, Zoll, Fundbüro.
4. **Gepäckanlage.** Unten im Terminal, hinter der Klappe mit den Gummilappen.
5. **Gates 1 bis 3.** In Etappe 1 fährt nur Gate 1. An Gate 2 steht «Wegen Gate verspätet». Gate 3 ist aufgemalt.
6. **Tower.** Von Möwen besetzt. Sie betrachten den Luftraum als ihr Eigentum.
7. **Hangar.** Ein Flugzeug in Einzelteilen und eine Bauanleitung mit einer übrigen Schraube.
8. **Fracht und Zoll.** Kisten mit Aufschriften aus allen Gebieten: Panade, Käse, Lachs, «Nicht Schmutzli».
9. **Piste.**
10. **Rollfeld** mit Gepäckwagen und Schlepper.
11. **Pistenende.** Eine Rutsche ins Meer. «Für den Fall, dass die Piste nicht reicht.»
12. **Heliplatz.**

## Mechaniken

**Gepäckanlage.** Man legt sich am Schalter aufs Band und wird Gepäck. Bis zum Rollfeld dauert die Fahrt 34 Sekunden: Klappe, Röntgen (man sieht sein Skelett und die gegessenen Fische), Weichen, Schleuder, Rutsche. Wer Weichen klapst, bestimmt den Ausgang: Gepäckausgabe, Rollfeld oder Fundbüro. Die Weichen gelten für alle im Raum.

**Sicherheitskontrolle.** Es piepst immer. Manchmal kommt ein Fisch nicht aus dem Röntgen zurück. Durchrutschen auf dem Bauch geht auch, dann läuft Zöllner Zumstein hinterher.

**Einweisen.** Mit zwei Kellen ein Flugzeug auf den Standplatz winken: links, rechts, Stopp. Es macht genau, was man winkt. Auch wenn dort ein Glacestand steht.

**Gepäckwagen.** Ein Zug mit bis zu sechs Anhängern. Jeder Koffer verlängert ihn. In Kurven schlenkert der hinterste. Mitspieler können auf den Anhängern mitfahren.

**Triebwerk.** Wer hinter einem startenden Flugzeug steht, fliegt auch. Über den Rand des Damms ins Meer.

**Rundflug.** Gate 1, rund 106 Sekunden in der Luft über Insel, Skiberg, Grube, Stadt und Klapsalp. Das Flugzeug folgt ab dem Boarding der gemeinsamen Uhr und ist für alle am selben Ort. Mitfahrende dürfen auf den Flügel und jederzeit abspringen. Einen Fallschirm gibt es, er ist ein Badetuch.

### So läuft jeder Flug

| Phase | Dauer | Was passiert |
|---|---|---|
| Boarding | 20 s | Beginnt, wenn der Erste einsteigt. Alle im Raum lesen es auf der Anzeige und können dazukommen |
| Rollen und Start | 31 s | Das Flugzeug fährt sichtbar über das Rollfeld |
| Flug | Rundflug 106 s, Fernflug ab 45 s | Fernflug ab Etappe 2 in der Kabine |
| Landung und Rückweg zum Gate | 35 s | |

Niemand wartet auf einen Fahrplan. Fährt der Flug ohne einen los, startet der nächste nach der Rückkehr.

## Ereignisse

Alle 150 Sekunden nach der gemeinsamen Uhr, solange jemand am Flughafen ist. Nie zweimal dasselbe hintereinander.

- **Gate-Wechsel (40 s):** Durchsage. Alle Reisenden rennen von Gate 1 zu Gate 3 und wieder zurück.
- **Koffer Nummer 13 (45 s):** Ein Koffer flüchtet durchs Terminal. Drei Klapse, dann geht er auf. Inhalt: noch ein Koffer.
- **Notlandung (50 s):** Santas Schlitten braucht die Piste. Wer darauf steht, wird Teil der Landung.
- **Möwenalarm (40 s):** Der Tower funkt durcheinander. Alle Flugzeuge am Boden fahren im Kreis.
- **Schaumteppich (60 s):** Die Feuerwehr übt. Die ganze Piste ist eine Bauchrutsche bis ins Meer.

## Geschichte

Offen, sobald Klapswil offen ist (`S.s.auf`), wie die Grube.

### Kapitel 1: Reisepass

**Ziel:** Mit Beat Boarding am Schalter reden. *Hinweis: «Hinter der Chilbi führt eine Strasse durch den Fels. Es riecht nach Kerosin und Gipfeli.»*

> Willkommen bei Klaps Air. Ich bin Beat. Beat Boarding. Ich kann nichts dafür.
>
> Wohin darf es gehen? Wir haben Rundflug. Und Rundflug. Der Rundflug ist heute sehr beliebt.
>
> Ohne Pass geht nichts. Der Automat steht dort drüben. Er macht die Fotos immer im falschen Moment. Klaps ihn, dann macht er sie im richtigen falschen Moment.

**Aufgabe:** Passfoto machen. Das Foto zeigt den eigenen Pinguin genau dann, wenn er klapst, und bleibt im Pass. *Hinweis: «Klaps den Fotoautomaten im Terminal.»*

### Kapitel 2: Handgepäck

> Schönes Bild. Sie sehen darauf aus wie ein Unfall. Das ist biometrisch.
>
> Jetzt noch das Gepäck. Haben Sie Gepäck? Nein? Dann sind Sie das Gepäck. Bitte hinlegen.

**Aufgabe:** Einmal durch die Gepäckanlage fahren und beim Rollfeld herauskommen. *Hinweis: «Leg dich aufs Gepäckband. Klaps die Weiche zum Rollfeld.»*

### Kapitel 3: Frau Möwe hat das Sagen

> Sie sind draussen! Und in einem Stück! Das schaffen die Koffer selten.
>
> Ein Problem gibt es noch. Der Tower gibt keine Starterlaubnis. Seit sechs Jahren. Dort oben sitzt Frau Möwe. Sie sagt, wer nicht fliegen kann, soll es lassen.

**Aufgabe:** Auf den Tower und drei Möwen von den Funkgeräten klapsen. Danach verhandelt Frau Möwe. *Hinweis: «Steig auf den Tower und klaps drei Möwen vom Funkgerät.»*

> Pommes. Jeden Tag eine Portion. Mit Mayonnaise. Dann dürft ihr in meinen Himmel.
>
> Aber nur im Kreis.

### Kapitel 4: Erstflug

**Aufgabe:** Einen Rundflug machen und wieder landen, im Flugzeug oder ohne. *Hinweis: «Gate 1. Einsteigen, anschnallen, Daumen drücken. Du hast keinen Daumen.»*

> Meine Damen und Herren, hier spricht Ihre Kapitänin, Moni Sinkflug. Wir haben die Reisehöhe erreicht. Ich bin selber überrascht.

### Abschluss von Etappe 1

> Sie sind zurück! Das Flugzeug auch! Das hatten wir noch nie beides.
>
> Schauen Sie. Die Anzeige. Sie blättert. Das hat sie seit sechs Jahren nicht gemacht.
>
> T … O … K … Das ist entweder Tokio, oder sie ist kaputt.

**Belohnung:** Pilotenmütze als Hut, 40 Stäbli, Ast «Reisen» im Skilltree.

### Durchsagen

- «Der Flug nach Zürich fällt aus. Zürich wurde nicht gefunden.»
- «Herr Müller, bitte zum Schalter. Alle Herren Müller. Auch der mit dem Schnabel.»
- «Lassen Sie Ihr Gepäck nicht unbeaufsichtigt. Es läuft sonst weg.»
- «Verspätung wegen Pünktlichkeit eines anderen Fluges.»

## Fähigkeiten

- **Vielflieger** (3 Stufen): länger gleiten beim Abspringen, überall in der Welt.
- **Handgepäck** (2 Stufen): schneller auf dem Gepäckband, und Zumstein lässt die Fische in Ruhe. Mit Stufe 2 verliert man bei einem Treffer keine Steine mehr.

---

# Etappe 2: Fernflug und Weltteile

## Kabine

Der Fernflug spielt in einer Kabine über den Wolken. Alle Passagiere sitzen zusammen darin. Dabei lädt das Ziel, der Flug dauert deshalb so lange wie nötig, mindestens 45 Sekunden.

- **Turbulenz:** Schwerkraft weg, dann wieder da. Alles, was lose ist, fliegt.
- **Servierwagen:** Bauchschlitten im Mittelgang.
- **Armlehnenkrieg:** Du, ein Sitznachbar, eine Lehne, viele Klapse.
- **Schlafen:** Aktion halten überspringt den Rest, sobald das Ziel geladen ist.

## Pass

Jeder Weltteil gibt einen Stempel für die Ankunft und weitere für Entdeckungen. Der Pass zeigt das Foto aus Kapitel 1 und liegt im Menü.

## Ziele

Jedes Ziel braucht eine Mechanik, die es sonst nirgends gibt, und einen einzelnen, gezielten Auftritt von Pinguinen. Alle anderen Figuren sind Menschen. Die Witze gehen auf Kosten der Reisenden und der Bürokratie, nicht auf Kosten der Leute dort.

| Ziel | Der Pinguin-Auftritt | Eigene Mechanik | Weitere Ideen |
|---|---|---|---|
| **Japan** | Im Onsen in den Bergen ist es heiss. Sie halten es für einen Defekt und bleiben, bis jemand kommt | **Riesenpinguin:** Im Kostüm wächst man auf 30 m und stapft durch eine Modellstadt aus Karton | Schnellzug, der auf die Sekunde fährt und Zuspätkommende per Druckluft nachschickt. Kapselhotel. Automaten, die alles verkaufen, auch andere Automaten |
| **Australien** | Zwergpinguine wohnen wirklich dort und kommen jeden Abend in einer Parade aus dem Meer | **Kopfüber:** In manchen Gegenden zeigt die Schwerkraft nach oben | Reisen im Känguru-Beutel. Emus, die einen Krieg gewonnen haben und das gern erzählen. Bumerang-Klaps, der zurückkommt |
| **Dubai** | In der Skihalle leben echte Pinguine. Sie wissen nicht, dass draussen Wüste ist | **Hitze:** Draussen läuft eine Leiste ab, Schatten und Klimaanlagen kühlen. Sand ist Schnee, der brennt | Ausbruch aus der Skihalle. Lift in den 160. Stock, der unterwegs abstimmen lässt. Dünen auf dem Bauch |
| Später | | | Island, New York, Ägypten. Und Thun: 40 Minuten Zug, 11 Stunden Flug |

---

# Technik

## Das eigentliche Problem: der Start

Heute wird die ganze Welt beim Laden gebaut. Gemessen in dieser Umgebung (ohne Grafikkarte, also nur als Vergleich brauchbar):

| Was | Wert |
|---|---|
| Spielcode | 1,9 MB, gepackt 655 KB |
| Bis der Startknopf frei ist | 8,3 s |
| Speicher von JavaScript danach | rund 490 MB, noch nicht aufgeräumt |

Drei weitere Weltteile auf dieselbe Art würden Ladezeit und Speicher für alle erhöhen, auch für jene, die nie fliegen. Deshalb lädt jeder Weltteil erst beim Fliegen.

**Das ist ausprobiert.** In einer Kopie liegt das Spiel in einer eigenen Datei und exportiert seine Bausteine. Ein zweites Modul hat sie während des Spiels geholt, ein Objekt bei x 3000 gebaut und weiter die laufende Spielzeit gelesen. Der Start dauerte gleich lang (8,4 s), es gab keine Fehler.

## Aufbau

- `bauen.mjs` schreibt neu `public/spiel.js` statt alles in `index.html`, dazu pro Ziel eine Datei `public/welt/<ziel>.js` aus `quelle/welt/<ziel>/`. Die Liste der Exporte erzeugt es selbst.
- **Weltteile dürfen importierte Werte nur lesen.** Für veränderliche wie `shake` braucht es kleine Setzer im Kern.
- **Der Server liefert Spiel und Weltteile unter der Kennung der laufenden Fassung.** Nach einem Update passt ein altes Fenster nicht zum neuen Weltteil. Dann heisst es: «Flug annulliert. Bitte Seite neu laden.» Ohne diese Prüfung liefe das Spiel im Fenster doppelt.
- **Ein Weltteil meldet sich mit einem festen Satz Funktionen an:** Boden, Grenze, Himmel und Licht, Takt, Aktionen auf Taste E, Klapsziele, Karte, Entladen. Der Kern fragt nur noch «In welchem Weltteil bin ich?» statt in jeder Datei einen neuen Sonderfall zu bekommen.
- **Lage:** Jeder Weltteil liegt weit draussen ab x 3000, mit mindestens 1200 m Abstand. Der Nebel endet bei 650 m, man sieht also nie hinüber.
- **Rückflug:** Der Weltteil wird entladen, Grafikspeicher eingeschlossen.

## Diese Stellen stehen heute im Weg

| Stelle | Heute | Was zu tun ist | Etappe |
|---|---|---|---|
| `d.js`: `syncRemotes` | Mitspieler werden auf x −260 bis 570 begrenzt | erweitern, sonst sieht man alle anderen am Rand der Stadt kleben | 1 |
| `server.js` | 24 Felder pro Spieler. Das Spiel führt bereits 26 Namen. Im Test kamen von 26 Feldern 24 an | Grenze auf 32 anheben | 1 |
| `u.js`: `inWorld`, `bound` | Westlich der Stadt ist die Welt zu Ende | Damm und Zufahrt dazuzählen | 1 |
| `b.js`: `H`, `gl`; `r.js`: `HS` | Alles mit z über 220 gilt als Strand oder Stadt | Flughafen und Weltteile vorher prüfen | 1, 2 |
| `i.js`: `landR` | Felskranz ohne Lücke | Einschnitt bei z 727 | 1 |
| `j.js`: `BAUM` | Bäume stehen auf dem Felskranz | im Einschnitt weglassen | 1 |
| `traeger.js`, `staffel.js`, `v.js` | Entenjet, Dosenanzug und Heli enden bei x −205 bis −215 | bis −560 | 1 |
| `c.js`: Wasser | 2200 m grosse Fläche um den Nullpunkt | folgt in Weltteilen der Kamera, Tiefe für das Ufer neu berechnen | 2 |
| `server.js`: `nahDran` | Skiberg zählt ab x 90 | Weltteile ausnehmen, sonst reist dessen Verkehr mit | 2 |
| `stabil.js`: `ortZurueck` | setzt sofort an den gespeicherten Ort | Weltteil zuerst laden. Klappt das nicht, geht es zur Ankunftshalle | 2 |
| `e.js`: `explore`, `drawMap` | eine Kette aus Sonderfällen | Eintrag für den Flughafen, Weltteile bringen ihre Karte mit | 1, 2 |

## Übriges

- **Neue Dateien in Etappe 1:** `flugr.js` (Lage und Boden, reine Daten), `flug.js` (Bau, Leute, Mechaniken, Geschichte), `raum_flug.js` (Einrichtung des Terminals).
- **Abgleich:** Ein Flug beginnt mit einem Ereignis aus Gate und Startzeit. Danach folgt alles aus der gemeinsamen Uhr. Ein neues Anwesenheitsfeld trägt laufende Flüge für später Dazukommende.
- **Spielstand:** `S.fk` Kapitel, `S.fb` Zählerstand bei Kapitelbeginn. Beide Namen sind frei. Ab Etappe 2 dazu die Stempel.
- **Neuladen im Flug:** Zurück an das Gate. Ein Flug wird nie gespeichert.

## Etappe 1 ist fertig, wenn

- man zu Fuss, mit Trotti und Putschauto vom Chilbiplatz bis zum Pistenende und zurück kommt
- zwei Spieler dasselbe Flugzeug am selben Ort sehen, zusammen einsteigen und einzeln abspringen können
- Mitspieler auf der Piste von der Stadt aus am richtigen Ort stehen
- alle vier Kapitel allein und zu zweit spielbar sind
- Entenjet, Heli und Dosenanzug hinein- und hinauskommen
- Ladezeit und Bildrate in Klapswil nicht spürbar schlechter sind als vorher
- `npm test` und `node quelle/plan/flughafen.mjs` durchlaufen

## Etappe 2 ist fertig, wenn ausserdem

- der Start ohne Flug gleich schnell ist wie nach Etappe 1
- nach fünf Hin- und Rückflügen der Speicher nicht weiter wächst
- ein Verbindungsabbruch, ein Neuladen und ein Update des Servers während des Flugs gut ausgehen

---

# Entscheidungen

1. **Erstes Ziel:** Japan.
2. **Der Flughafen öffnet** zusammen mit Klapswil.
3. **Freischalten:** Nach dem ersten Rundflug sind alle gebauten Ziele offen.
