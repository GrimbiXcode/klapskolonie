# Tokoro, Ausbau «Winzig»

**Status:** Etappe 1 und 2 gebaut (1.15.0), Etappe 3 offen. Anders als geplant: Das kalte Becken steht als gekachelter Ring auf dem Boden statt darin, in der Reihe am Rettich stehen acht Leute statt zwölf, und niemand trägt den winzigen Pinguin als Hut, man klettert selbst hinauf. Gehört zur Insel aus `japan.md`. Karte: `winzig.png`, Prüfung: `node quelle/plan/winzig.mjs karte.svg` (liest Gelände, Bahn und Orte direkt aus `a_land.js`).

**Idee in einem Satz:** Auf Tokoro kann man bisher nur grösser werden. Neben der heissen Quelle liegt eine kalte, und wer hineinfällt, geht ein wie ein Wollpullover.

**Besetzung.** Menschen: Okawari, Yuge, Jikan und alle Bewohner wie bisher. Neu: Herr Kozeni (Schichtleiter im Automaten), neun Angestellte, Frau Nejiko (Etikettiererin) und vier Rettichbauern. Pinguine: keine neuen. Onkel Urs bleibt der einzige und bekommt eine kleine Szene, weil er im Becken nebenan sitzt.

## 1. Was der Versuch gezeigt hat

In einer Wegwerf-Kopie lief der Pinguin mit `P.gr=0.2` über die Insel, ohne Fehler.

| Frage | Ergebnis |
|---|---|
| Kamera | Zuerst klebte sie senkrecht über dem Kopf: `aCam` hält 28 bis 45 cm Abstand zu Boden und Wänden. Mit mitwachsenden Abständen steht sie 1,3 bis 1,4 m hinter dem Pinguin, knapp über dem Boden |
| Anblick | Automaten werden Hochhäuser, Kiesrillen werden Felder, Schuhe werden Fahrzeuge. Trägt die ganze Idee |
| Tempo | 1,8 m/s, also etwa halb so schnell wie gross. Fühlt sich dadurch schnell an |
| Bodenbilder | Aus der Nähe weich. Kies und Steinplatten brauchen eine feinere Schicht, die nur winzig sichtbar ist |
| Schatten | Der blaue Fleck unter dem Pinguin ist zu gross und muss mitschrumpfen |

Noch nicht geprüft: Stufen, Schwimmen, Mitspieler und echte Handys.

## 2. Orte

Örtliche Masse, Mitte der Insel bei 0/0.

| Ort | Lage | Beschreibung |
|---|---|---|
| Kaltes Becken | −73 / −107, 11 × 11 m | Rundes Becken aus blauen Kacheln am Rand des Badedorfs. Raureif, eine Leine mit eingegangener Wäsche, ein Schild «Kalt. Wirklich.» |
| Letzter Automat | −29 / 41, bestehend | Nummer 39 der Automatengasse, der Automat, der Automaten verkauft. Sein Münzschlitz ist der Eingang |
| Im Automaten | eigener Raum bei x 640, Boden auf Höhe 200 | 44 × 30 m, 22 m hoch, drei Hallen |
| Stilles Örtchen | 26 / 92, 7 × 7 m | Weisses Häuschen auf der Wiese hinter der Ladenstrasse |
| Rettichfeld | −120 / 62, bestehend | Hier wird gezogen |
| Rettich Nr. 1 | 46 / −126 | Hier kommt er heraus: am Berg, 250 m weiter |
| Rodeobahn | 154 m, von 26 m Höhe bis zum Strand | Trifft weder Bahn noch Kartonstadt |

## 3. Winzig

**Wie man es wird.** Ins kalte Becken springen. Der Pinguin zittert eine halbe Sekunde, dann zieht er sich ruckartig zusammen, mit dem Geräusch eines Korkens. Der Hut braucht eine Sekunde länger und liegt so lange über ihm.

**Zahlen**

| | Normal | Winzig |
|---|---|---|
| Grösse | 1 | 0,2, etwa 20 cm |
| Dauer | | 120 s, im Automaten steht die Uhr still |
| Tempo | 1 | 0,48 |
| Sprung | 1 | 0,55, reicht auf einen Schuh oder eine Stufe |
| Klaps | wirft um | kitzelt |

**Wie man wieder gross wird.** Zeit läuft ab, heisses Quellwasser, oder der Knopf «Aufwärmen» (Springen halten). Steckt man dabei in etwas Engem, trägt man es fünf Sekunden als Hut.

**Was winzig alles geht**

1. **Kitzelklaps.** Die Leute spüren etwas, suchen es und klapsen sich selbst um. Drei Kitzler auf dieselbe Person: Sie klapst die Nachbarin, und es gibt eine Kette.
2. **Schuhe.** Wer nahe an Füssen steht, wird übersehen. Tritt jemand auf einen, wird man platt wie eine Briefmarke und segelt drei Sekunden durch die Luft. Man kann auf einen Schuh springen und mitfahren.
3. **Hüte.** Vom Schuh aus klettert man hoch und wohnt im Hut (Modus 93). Man schaut oben hinaus, lenkt mit dem Stick und klapst für einen Richtungswechsel. Die Person wundert sich laut.
4. **Kiesrechen.** Suna recht den Kies. Auf dem Rechen fährt man mit (Modus 94) und zieht eine eigene Rille. Wer die Runde schafft, hat einen Pinguin in den Kies gezeichnet.
5. **Reitfische.** Man passt jetzt auf die kleinen Fische. Sie springen höher, als man möchte.
6. **Nudelrinne.** Winzig rutscht man in der Nudel statt auf ihr. Damit ist man in etwa 44 Sekunden vom Becken beim letzten Automaten, zu Fuss dauert es doppelt so lang.
7. **Punkt-Express.** In die Tasche des Kondukteurs. Fahrkarte kostet einen Fünftel.
8. **Onkel Urs.** Er hält einen für einen Badeschwamm und benutzt einen auch so.
9. **Grosse Mitspieler** können Winzige aufheben, auf den Kopf setzen und werfen. Ein Klaps von ihnen schickt einen 30 m weit.

Nicht erlaubt ist winzig mit Riesenkostüm, Kartonpanzer und Fahrzeugen. Der Versuch gibt einen Satz statt eines Fehlers.

## 4. Im Automaten

Man springt in den Münzschlitz, rollt als Münze eine Rinne hinunter und wird gewogen: «Falschgeld. Darf bleiben.» Der Raum ist fünffach gross gebaut. **Darum läuft man darin in normaler Grösse,** und Kamera, Sprung und Mitspieler funktionieren wie überall.

| Halle | Was dort geschieht |
|---|---|
| **Unten: Ausgabe** | Bestellte Dosen rollen vorbei. Man springt auf und rollt mit. Der Ausgang ist die Klappe: Man wird mit einer Dose ausgegeben |
| **Mitte: Lager** | Regalschlucht mit Dosen, Socken und Suppe. Eine Feder schiebt alles nach vorn, auch einen selbst. Pausenraum mit einem Automaten. Darin arbeitet jemand, noch kleiner |
| **Oben: Knöpfe** | Zwölf Knöpfe von hinten. Drückt draussen jemand, fährt der Knopf herein und schleudert den Bediener weg. Von hier lenkt man, was draussen herauskommt |

- **Schichtbetrieb.** Alle 60 Sekunden Schichtwechsel mit Hupe: Alle legen sich hin, die anderen stehen auf. Das dauert vier Sekunden und sieht von aussen aus wie ein Flackern.
- **Echte Kunden.** Kauft draussen ein Mitspieler, kommt seine Bestellung innen als Licht an. Wer sie bedient, entscheidet, was er bekommt. Allein bestellen die Bewohner.
- **Münzregen.** Jede Münze von draussen fällt als wagenradgrosses Stück durch die Decke. Man kann darauf reiten (Modus 95).
- **Pausenautomat.** Er gibt Dinge heraus, die für hier zu gross sind: eine ganze Erbse, ein Reiskorn als Sitzbank, einen Knopf als Tisch.
- **Hinaus** geht es jederzeit durch die Ausgabeklappe oder mit Springen an der Rückgabetaste.

## 5. Das stille Örtchen

Man setzt sich (Modus 96) und hat vor sich 40 Knöpfe ohne Beschriftung. Mit dem Stick wählt man, mit Aktion drückt man. Die Belegung wechselt jeden Spieltag, für alle gleich.

- **Sechs Musik,** vom Alphorn bis zu Meeresrauschen mit Möwe, die beleidigt.
- **Acht Wetter:** Föhn, Nebel, Schnee, Duft «Neuwagen».
- **Acht Bewegung:** Drehen, Wippen, Massage, Haus fährt fünf Meter vor und tut, als sei nichts gewesen.
- **Sechs Post und Telefon.** Einer ruft in Klapswil an. Dort klingelt es bei jemandem, der gerade dran ist, und alle Spieler sehen den Satz.
- **Fünf Licht.** Einer macht auf der ganzen Insel das Licht aus.
- **Fünf nichts.** Eine Stimme bedankt sich dafür.
- **Ein Knopf** hört auf, alle anderen auszulösen.
- **Einer ist der Schleudersitz.** 244 m in fünf Sekunden, Landung im Grossen Becken neben Onkel Urs. Nachgerechnet, die Bahn trifft nichts.

Höflicher Humor: Musik und Technik, keine Körperwitze. Alle 40 gefunden: ein Entdeckungseintrag und die Fernbedienung für zu Hause, die im Iglu dieselben Knöpfe hat.

## 6. Ereignis: Grosse Rettichernte

Siebtes Ereignis, reiht sich in `TEVF` ein. Dauer 60 Sekunden.

1. Vier Bauern ziehen am grössten Blatt des Feldes. Es bewegt sich nicht. Dorfbewohner stellen sich hinten an, bis zu zwölf.
2. Wer mitmacht, hält Aktion und klapst im Takt. Mitspieler zählen doppelt. Allein schafft man es in rund 25 Sekunden, verloren geht nichts.
3. Der Rettich gibt nach. Die ganze Reihe fliegt nach hinten um.
4. Im Feld steht nur ein Loch. **Die Wurzel ist 250 m lang und kommt am Berg heraus.**
5. Durch das Loch gelangt man in drei Sekunden zum Berg und landet auf Rettich Nr. 1.
6. **Rettichrodeo** (Modus 97): 154 m bergab bis ins Meer, rund 15 Sekunden. Lenken, springen, Mitfahrende hinunterklapsen. Bis zu vier sitzen auf demselben Rettich.
7. Unten liegt er als Steg im Wasser, bis das Ereignis vorbei ist. Alle essen davon.

## 7. Geschichte

Vier neue Kapitel nach «Elf Jahre, ein Film». Wer die Insel schon fertig hat, bekommt von Okawari sofort eine Nachricht. Die Mechaniken gehen auch ohne Geschichte.

**Kapitel 9: Der kleine Film.** Okawari, Filmstudio.
> «Der Film war ein Erfolg. Darum drehen wir die Fortsetzung.»
> «Das Budget ist geschrumpft. Die Kulissen sind geschrumpft. Es fehlt nur noch die Besetzung.»
> «Oben im Bad gibt es ein kaltes Becken. Bitte nicht zu lange einwirken lassen.»

Aufgabe: ins kalte Becken springen. Yuge steht daneben: «Ich habe es allen gesagt. Mein zweiter Mann hat nicht gehört. Er wohnt jetzt im ersten.»
Fertig: «Du bist 20 cm gross. Okawari sucht dich schon. Er steht vielleicht auf dir.» Belohnung 120 Erfahrung.

**Kapitel 10: Grosses Kino.** Okawari, mit Lupe.
> «Wunderbar. Ich sehe Sie kaum.»
> «Die erste Szene heisst: Niemand bemerkt den Helden. Das können Sie bereits.»

Aufgabe: acht Leute kitzeln. Hinweis: «Winzig neben jemandem klapsen. Er klapst sich dann selbst.»
Fertig: «Acht Leute haben sich geklapst. Die Polizei sucht niemanden.» Belohnung 140 Erfahrung.

**Kapitel 11: Schichtwechsel.** Okawari.
> «Für die zweite Szene brauchen wir ein Hochhaus. Von innen.»
> «Der letzte Automat summt manchmal. Ich glaube, er summt ein Lied.»

Aufgabe: durch den Münzschlitz, dann drei Bestellungen bedienen. Herr Kozeni am Eingang:
> «Sie sind die Verstärkung? Wir haben 1987 danach gefragt.»
> «Knopf leuchtet, Dose schieben, verbeugen. Der Kunde sieht es nicht. Wir verbeugen uns trotzdem.»

Fertig: «Drei Kunden zufrieden. Einer wollte Suppe und hat jetzt Socken.» Belohnung 160 Erfahrung.

**Kapitel 12: Noch kleiner.** Herr Kozeni, Pausenraum.
> «Unser Pausenautomat klemmt. Das ist noch nie passiert.»
> «Bitte schauen Sie hinein. Nur mit einem Auge. Die da drinnen sind schüchtern.»

Aufgabe: den Pausenautomaten dreimal klapsen. Beim dritten Mal geht die Rückwand auf. Dahinter steht **Okawari in normaler Grösse und schaut zum Fenster hinein**: Der ganze Automat stand die ganze Zeit in einer Schuhschachtel in seinem Studio.
> «Und Schnitt! Das war die Szene.»
> «Alle Schauspieler waren echt. Niemand hat es ihnen gesagt.»
> Kozeni: «Bekommen wir jetzt Verstärkung?»

Belohnung: 60 Stäbli, zwei Fähigkeitspunkte, 300 Erfahrung und der **Fingerhut** als Kopfbedeckung (Nr. 30). Danach läuft in Klapswils Kino die Fortsetzung auf einer Leinwand, so gross wie eine Briefmarke. Köder für Dubai: In der Rückgabe liegt eine Münze aus Gold, zu gross für den Schlitz.

## 8. Fähigkeiten

| Name | Stufen | Wirkung, überall in der Welt |
|---|---|---|
| **Eingegangen** | 3 | Bauchplatsch in kaltes Wasser macht 15, 25 oder 40 Sekunden winzig. Abklingzeit 90 Sekunden. Auf Stufe 3 nimmt man den Nächststehenden mit |
| **Kitzelklaps** | 2 | Auch in normaler Grösse kitzelt jeder zehnte oder fünfte Klaps: Das Opfer klapst sich selbst und dann den Nächsten |

Freigeschaltet durch die erste Schrumpfung und acht Gekitzelte. Ausserhalb von Tokoro gelten Bauch, Kitzeln, Schuhe und Aufheben. Auf der Insel zusätzlich alles aus Abschnitt 3.

## 9. Codestellen

| Stelle | Änderung |
|---|---|
| `fern.js`, Wachsen um Zeile 160 | Neuer Zustand `P.klT` mit Ziel 0,2. `wachs` kann nur vergrössern, der Rücksetzer prüft nur nach oben |
| `u.js`, `aCam` | Abstände 0,28, 0,3 und 0,45 mal `min(1, P.gr)`. Das ist die wichtigste Stelle |
| `e.js`, `camera` und `step` | Feste Zuschläge 0,25, 0,3 und 0,5 ebenso. Tempo mal `gr^0,45`, dazu Sprung, Schrittlänge und Schattenfleck |
| `d.js`, Zeile 191 | `grN` nimmt schon Werte ab 0 an, nichts zu ändern. Mit zwei Spielern prüfen |
| `b.js`, `adopt` | `S.jk` höchstens 14 statt 9. Neues Feld für die gefundenen Knöpfe |
| `fern.js`, `JKA` | Eintrag 9 bleibt als Übergang, neu 10 bis 14. Die Anzeige rechnet ab 10 eins ab, damit Kapitel 9 auch so heisst |
| `g_riese.js`, `trOkawari` | Bricht heute bei `n>8` ab |
| `c_zug.js`, `tzGrenze` | Innenraum ausnehmen, sonst zieht der Inselkreis einen zurück |
| `a_land.js`, `H` und `gl` | Boden des Innenraums bei x 618 bis 662 |
| `t.js` | Hüte bis 30. Modi 93 bis 97 sind frei, `MMAX` reicht |
| Neu | `h_klein.js` (Becken, Winzigsein), `i_automat.js` (Innenraum), `j_oertchen.js`, `k_rettich.js`, Fähigkeiten in `klappe.js` |

**Zu zweit.** Grösse und Modus reisen schon mit. Neu sind Aufheben und Werfen, Bestellungen im Automaten, Zugkraft am Rettich und der Anruf. Die Uhr aller Abläufe ist `ck()`. Fällt der Gastgeber weg, laufen sie weiter.

**Spielstand.** Alte Stände mit `jk` 9 stehen genau vor Kapitel 9, es braucht keine Umrechnung. Wer im Automaten aufhört, macht vor dem Automaten weiter.

**Tempo.** Innenraum und Insel sind 406 m auseinander und nie gleichzeitig zu sehen. Auf der Insel kommen zwei kleine Bauten dazu. Grenze bleibt: am Steg nicht mehr Zeichenaufrufe als heute.

## 10. Etappen

1. **Winzig:** Kamera, Becken, Kitzeln, Schuhe, Hüte, Rechen, Fähigkeiten, Kapitel 9 und 10.
2. **Automat und Kleinigkeiten:** Innenraum, Örtchen, Rettichernte, Kapitel 11 und 12. Die drei Teile sind unabhängig und können gleichzeitig entstehen.
3. **Später, eigener Plan:** Fernsehshow «Bitte nicht hinfallen». Hindernislauf auf Flössen, die anderen lösen am Schaltpult die Fallen aus.

## 11. Fertig, wenn

- [ ] Die Kamera winzig nie im Boden, in einer Wand oder in einem Schuh steckt, auch auf Handygrösse
- [ ] Man aus jedem Zustand jederzeit hinauskommt und nirgends stecken bleibt, wenn man gross wird
- [ ] Alle vier Kapitel allein und zu zweit aufgehen, auch mit einem alten Spielstand
- [ ] Alle 40 Knöpfe etwas tun und alle Angestellten klapsbar sind
- [ ] Das Ereignis allein zu schaffen ist und danach alle wieder stehen
- [ ] Start, Laden und Zeichenaufrufe nicht schlechter sind als in 1.14.0
- [ ] `npm test`, `npm run pruefen` und der Reisetest für Tokoro grün sind

## 12. Entscheidungen

- **20 cm und nicht kleiner.** Bei 20 cm sind Schuhe und Hüte brauchbar und die Bodenbilder noch erträglich.
- **Innenraum fünffach gross statt Pinguin winzig.** So sind Kamera und Sprung dort kein Risiko.
- **Der Automat 39** ist schon aus Kapitel 4 bekannt und bleibt als einziger stehen, wenn beim Ereignis Automatenwanderung die andern davonlaufen. Der Eingang ist also immer da.
- **Die Wendung mit der Schuhschachtel** bleibt bis zum Schluss ungesagt. Im Automaten hört man ab und zu gedämpft «Nochmals, bitte.»
