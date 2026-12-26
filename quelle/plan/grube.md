# Grube Goldbraun, Etappe 1: der Tagebau

Stand: Etappe 1 ist im Spiel (`quelle/gruber.js`, `quelle/grube.js`). Der Dungeon ist offen. Etappe 1 legt dafür nur ein zugenageltes Tor an, das klopft.

![Karte](grube.png)

## Lage und Masse

Die Werte stammen aus `grube.mjs`, gerechnet auf dem üblichen 2,5-m-Gitter.

| Was | Wert |
|---|---|
| Mitte | x 370, z 700 |
| Kesselrand | Radius 118, Höhe 39 |
| Sohle | Radius 34, Höhe 3 |
| Terrassen | Höhe 30, 21 und 12, je 16 m breit |
| Böschungen | 9 m hoch, 45°: hinunter auf dem Bauch, hinauf über die Rampe |
| Rampe | 435 m, im Mittel 8 %, unten bis 19 % |
| Zufahrt | vom Käseviertel bei z 687, bis 20 % steil |
| Aussenring | Felskranz bis Radius 150, danach Meer |

**Alles liegt über dem Meeresspiegel.** Das Meer ist eine einzige Fläche auf Höhe 0, und Kamera, Schwimmen und Licht gehen darunter von Wasser aus. Deshalb steigt die Strasse zuerst an. Oben sieht man dann auf einen Schlag in den Kessel.

**Die Strasse führt durch die Lücke neben dem Käseregal.** Das Regal steht genau am Ende der Käsegasse. Zwischen ihm und dem Wohnhaus sind 12 m frei.

## Orte

1. **Tor und Stempeluhr.** Schild: «Grube Goldbraun. Seit immer. Betreten auf eigene Flosse.»
2. **Steiger Sepp** mit Helmkiste.
3. **Kantine der Maulwürfe.** Tagesmenü: Paniertes. Beilage: Panade.
4. **Förderschacht.** Zu. «Lift kommt gleich. Gezeichnet, 1987.»
5. **Aufbereitung.** Brecher, Friteuse, Lohnschalter.
6. **Direktion.** Einziges Haus mit Teppich. Der Teppich ist paniert.
7. **Hannes,** der Schaufelradbagger, auf der mittleren Terrasse (rote Strecke).
8. **Zwei Muldenkipper** auf der Rampe.
9. **Haupttor zum Stollen.** Zu bis Etappe 2.
10. **Stollen Null.** Zugenagelt. «Hier ist nichts. Gezeichnet, die Direktion.»
11. **Panadehaufen** auf der Sohle, weiche Landung aus jeder Höhe.
12. **Abwasserrohr** auf der Meerseite. Vergittert bis Etappe 2.

## Mechaniken

**Abbauen.** An den Böschungen glänzen 24 Stellen. Drei Klapse lösen einen Brocken. Eine Stelle wächst nach 90 Sekunden nach. Brocken trägt man einzeln im Schnabel.

**Förderband.** 99 m lang, von der Sohle zur Aufbereitung, rund 18 Sekunden Fahrt. Es trägt Brocken, Spieler und Maulwürfe. Wer am Ende nicht abspringt, fällt durch die Friteuse und kommt paniert heraus: 60 Sekunden braune Kruste, der nächste Treffer prallt ab.

**Lohn.** Jeder Brocken bringt 3 Stäbli, ein goldener 15. Bei drei Brocken innert 20 Sekunden gibt es eine Akkordzulage.

**Hannes.** Fährt in 240 Sekunden einmal hin und zurück: je 106 Sekunden Fahrt, an beiden Enden 14 Sekunden Pause. Man kann auf ihm herumklettern. Das Schaufelrad hebt Spieler auf und wirft sie in den Panadehaufen. Klapse ins Rad machen ihn kitzlig.

**Muldenkipper.** Brauchen 60 Sekunden pro Weg und fahren gegengleich. Oben mitfahren ist erlaubt, davor stehen nicht. Unten kippen sie alles aus, auch Mitfahrende.

## Ereignisse

Alle 150 Sekunden, solange jemand in der Grube ist. Nie zweimal dasselbe hintereinander.

- **Goldrausch (60 s):** Eine Stelle leuchtet golden. Alle Maulwürfe rennen hin, meistens in die falsche Richtung.
- **Feierabend (30 s):** Sirene. 20 Maulwürfe stürmen die Rampe hinauf und nehmen alles mit, was im Weg steht. Danach kommen sie zurück, denn es war erst zehn Uhr.
- **Hannes hat Schluckauf (40 s):** Das Rad spuckt Brocken über den ganzen Kessel.
- **Es klopft (selten):** Alles hält an, auch Hannes. Drei dumpfe Schläge hinter Stollen Null. Dann arbeiten alle weiter und reden nicht darüber.

## Geschichte

Der Tagebau ist offen, sobald Klapswil offen ist (`S.s.auf`).

### Kapitel 1: Probezeit

**Ziel:** Mit Steiger Sepp reden. *Hinweis: «Hinter dem Käseregal führt eine Strasse den Hang hinauf. Oben brummt etwas.»*

> Halt! Helm! … Ach, du hast ja gar keinen. Dann halt ohne Halt.
>
> Ich bin Sepp. Steiger. Ich steige seit dreissig Jahren hinunter. Hinauf bin ich nie dazugekommen.
>
> Das hier ist Goldbraun. Das grösste Panadevorkommen der Welt. Woher es kommt? Das fragt man hier nicht. Man isst es.
>
> Nimm einen Helm aus der Kiste. Dann stempeln. Dreimal. Einmal für dich, einmal für die Direktion, einmal, weil die Uhr klemmt.

**Aufgabe:** Helm holen, dreimal stempeln. Beim dritten Mal klemmt die Flosse, und die Uhr stempelt den Schnabel. *Hinweis: «Hol dir einen Helm und stemple dreimal bei der Uhr am Tor.»*

### Kapitel 2: Schicht im Kessel

> Du hast «Eingang» auf dem Schnabel. Das geht nicht mehr weg. Bei mir steht «Ausgang». Seit dreissig Jahren. Stimmt nie.
>
> Jetzt die Arbeit. Klaps die Wand, wo sie glänzt. Brocken nehmen, aufs Band legen, fertig. Leg dich nicht selber drauf.
>
> Alle legen sich selber drauf.
>
> Früher hat uns Schmutzli die ganze Ernte abgekauft. Für die Strümpfe. Jetzt macht er Ferien. Die Direktion sagt, wir müssen tiefer graben. Ich sage nichts. Ich habe eine Familie. Irgendwo.

**Aufgabe:** Zehn Brocken aufs Band. *Hinweis: «Klaps glänzende Stellen los und leg zehn Brocken aufs Förderband.»*

### Abschluss von Etappe 1

> Zehn Brocken! Und du bist nur zweimal paniert worden. Oder dreimal. Dreh dich um. Ja. Dreimal.
>
> Hier, dein Lohn. Und der Helm gehört dir.
>
> Hast du das gehört? Das Klopfen? Nein? Gut. Ich auch nicht. Schon seit elf Jahren nicht.

**Belohnung:** Grubenhelm als Hut, 40 Stäbli, Ast «Grube» im Skilltree. *Hinweis: «Der Stollen ist noch zu. Sepp sucht den Schlüssel. Er hängt an seinem Helm.»*

### Sprüche der Maulwürfe

- «Schön hell heute.» «Das ist die Nacht.»
- «Ich grabe nur bis zur Pension. Die ist da unten irgendwo.»
- «Mein Vater war Maulwurf. Mein Grossvater auch. Ich wollte Tänzer werden.»
- «Wer hat das Licht angemacht?!» (nach einem Klaps)
- «Das melde ich der Gewerkschaft! Die Gewerkschaft bin ich!» (nach einem Klaps)

## Fähigkeiten in Etappe 1

- **Spitzschnabel** (3 Stufen): zwei Klapse statt drei, dann zwei Brocken auf einmal tragen, dann mehr goldene Brocken.
- **Panadepanzer** (2 Stufen): Kruste hält länger, dann prallen zwei Treffer ab. Wirkt in allen Gebieten.

Grubenlicht, Sprengmeister, Weichenklaps und Maulwurfsgang folgen mit den Stollen.

## Technik

**Neue Dateien:** `gruber.js` (Lage und Boden, reine Daten) und `grube.js` (Bau, Leute, Mechaniken, Geschichte), beide in `bauen.mjs` eintragen.

**Diese Stellen gehen heute davon aus, dass östlich von Klapswil nichts ist:**

| Stelle | Was zu tun ist |
|---|---|
| `b.js`: `H`, `gl` | Grube vor `inL` prüfen, das bei z > 220 jedes x beansprucht |
| `u.js`: `inWorld`, `bound` | Grube und Zufahrt zur Welt zählen, sonst schiebt die Grenze Spieler zurück |
| `i.js`: `landR` | Einschnitt für die Strasse |
| `traeger.js`, `staffel.js`, `v.js` | Entenjet, Dosenanzug und Helikopter werden bei x > 165 auf z ≤ 215 bzw. 219 begrenzt |
| `e.js`: `drawMap` | eigener Kartenausschnitt |
| `server.js`: `nahDran` | nicht nötig: Kruste und Brocken reisen im bestehenden Feld `al` mit |

**Abgleich:** Hannes, Kipper und Band laufen nach der gemeinsamen Uhr `ck()`, wie der Zug. Auch die Ereignisse folgen aus der Uhr, ein Gastgeber ist nicht nötig. Abgebaute Stellen und Brocken auf dem Band werden als einzelne Meldungen verschickt; wer später dazukommt, sieht eine abgebaute Stelle bis zu 90 Sekunden zu früh wieder. Damit ist Hannes viel einfacher als zuerst befürchtet. Für das Stehen auf ihm ist der Boden des Schiffs (`shipFloor`) das Vorbild.

**Spielstand:** `S.mk` Kapitel, `S.mb` Zählerstand bei Kapitelbeginn. Beide Namen sind frei.

## Fertig, wenn

- man zu Fuss von der Käsegasse bis zur Sohle und zurück kommt, ohne hängen zu bleiben
- Käserollen und Käseregal funktionieren wie bisher
- zwei Spieler Hannes, Kipper und Band am selben Ort sehen
- man mit Entenjet, Helikopter und Dosenanzug hinein- und hinausfliegen kann
- beide Kapitel allein und zu zweit spielbar sind
- `npm test` durchläuft und die Bildrate im Kessel nicht unter der von Klapswil liegt

---

# Etappe 2: der obere Stollen (gebaut)

- **Lorennetz:** Bahnhof → Weiche 1 → Ostkurve oder Kristallkammer; Ostkurve → Weiche 2 → Südkurve oder Schanze mit Lücke. Weichen stellt man mit dem Hebel oder mit einem Klaps aus der fahrenden Lore. In Kurven lehnen, sonst bremst die Lore.
- **Licht:** Das Helmlicht hält rund 40 Sekunden und lädt sich bei Lampen und Kristallen auf.
- **Sprengen:** Dynamit bei Dora holen, an die Wand setzen, rennen. Drei Wände bis zur Goldkammer.
- **Schlagwetter:** 15 Sekunden bis zur Druckwelle, sicher ist man in den Hallen.
- **Kapitel:** Kein Licht für Kari, Der Streik, Dora zählt bis drei.
- **Fähigkeiten:** Grubenlicht (ab Stufe 2 leuchten die Adern), Sprengmeister (Ducken und Springen: Raketensprung, überall), Weichenklaps.

- **Einsturz:** Schutt auf dem Gleis, zwölf Klapse oder eine schnelle Lore räumen ihn weg.
- **Geisterlore:** hält alle acht Minuten 15 Sekunden im Bahnhof und fährt ins geheime Znünizimmer.
- **Draisine:** Springen pumpt, abwechselnd zu zweit geht es schneller.
- **Maulwurfsgang:** Shift halten, überall.

## Etappe 3: Nasser Stollen und Knusperhöhle (gebaut)

- **Wasserstand:** zwei Räder im Pumpwerk, drei Stufen, für alle gleich. Bei Hochwasser erreicht man die Simse, bei Ebbe geht das Tor im Osten auf.
- **Tauchgänge** mit Luftblasen, Olga die Grubenolmin.
- **Wassereinbruch:** alle sechs Minuten eine Welle, die alle ins Freie spült. Sicher ist man auf den Simsen und im Osten.
- **Knusperhöhle:** Pilze zum Hüpfen, Bratölsee (paniert), Kristalle, Geysir zurück in den Kessel und etwas Grosses unter der Kruste.
- **Kapitel:** Land unter, Weichenstellung, Hannes hat Hunger, Es klopft.

Offen: Risse im Tor bei jedem Klopfen. Der Dungeon hinter Stollen Null wird zuerst besprochen.
