# Drunten (Australien), Etappe 3a und 3b

**Stand:** gebaut (1.14.0), beide Etappen. Karte: `australien.png`, Prüfung: `node quelle/plan/australien.mjs karte.svg`.

In der Post von Klapswil hängt eine Ansichtskarte verkehrt herum. Sie hängt richtig. Verkehrt hängt die Insel, von der sie kommt: **Drunten**. An manchen Stellen fällt man dort nach oben. Die Leute haben sich daran gewöhnt und tragen Helme.

**Tonfall:** Witze gehen über Amt, Reisende und uns. Heilige Orte und die Kultur der Ureinwohner kommen in Witzen nicht vor. Es gibt auch keine Nachbildungen davon.
**Besetzung:** rund 70 Menschen. Einzige Pinguine sind die sechs Zwergpinguine. Sie haben einen Zweck: Sie kennen die Schraube.

## Lage und Masse

Weltteil `drunten`, Mitte x 6750, z 0, Breite 468. Örtliche Masse, Mitte 0/0.

| Ort | x, z | Grösse | Höhe |
|---|---|---|---|
| Steg | 0, 216 | 12 × 30 | Ankunft 0, 222 |
| Dorf Drunten | 0, 92 | 32 × 64 | 5 |
| Amt für Schwerkraft | −50, 132 | 28 × 18 | 5 |
| Känguru-Bahnhof | 38, 56 | 22 × 16 | 5 |
| Das grosse Ding | 44, 90 | 16 × 16 | 5 |
| Schlucht | x −185 bis 60, z −60 | 38 breit | Boden 6 |
| Deckel mit Oberdrunten | x −120 bis −10, z −60 | 110 × 52 | unten 24, oben 30 |
| Himmelsloch | −65, −60 | Radius 7 | durch den Deckel |
| Schafstation | −130, 50 | 56 × 46 | 5 |
| Emu-Hauptquartier | 125, −15 | 86 × 70 | 5 |
| Die Schraube | 110, −120 | 34 × 34 | 18 |
| Pinguinbucht | −124, 124 | 20 × 16 | 5 |
| Strand, Rettungsturm | 128, 132 | flach | 0 bis 2.6 |
| Grillplatz | 78, 146 | 18 × 12 | 2.6 |

## Figuren

| Wer | Macke |
|---|---|
| **Rolf Retour**, Pöstler | Stellt per Bumerang zu. Jeder Brief kommt zurück. Er nennt das Kundentreue. |
| **Gloria Lot**, Leiterin des Amts für Schwerkraft | Ihr ist schwindlig. Seit 1998. Im Amt ist alles angeschraubt, auch der Kaffee. |
| **Kurt Welle**, Rettungsschwimmer | Kann nicht schwimmen. Rettet darum nur an Land, und zwar jeden. |
| **Wirtin Uschi Unterdach**, Pub «Zum Umfallen» in Oberdrunten | Schenkt nach oben ein. Trinkgeld fällt ihr in den Schoss. |
| **Brigadier Federer-Stoss**, ein Emu | Hat einen Krieg gewonnen und erzählt jedem davon. Spricht über einen Dolmetscher, der sich schämt. |
| **Sechs Zwergpinguine** | Tragen einen Schraubenschlüssel, der grösser ist als sie. Sagen nur, was nötig ist. |

Dazu Reisende mit Rucksack, Surferinnen, Schafscherer, Grillmeister, Beamte, Oberdruntner, Kinder.

## Mechaniken

1. **Kopfüber.** Vier gelbe Kippstellen (Radius 2.6). Wer unten hineinläuft, fällt nach 0.35 s zur Decke hinauf (1.5 s), die Kamera rollt mit. An der Decke läuft man normal: Knopf nach rechts heisst nach rechts auf dem Bild. Springen geht, man fällt nach oben zurück. Die gleiche Stelle an der Decke bringt einen hinunter. Über den Rand oder ins Himmelsloch: Man fällt in den Himmel (2.2 s, Blick auf die Insel) und kommt am Strand wieder herunter. Mit «Ruhiges Bild» rollt die Kamera nicht: kurz abblenden, dann steht das Bild schon gedreht.
2. **Bumerang-Klaps.** Im Dorf leihen (Aktion am Ständer). Klapsen wirft: 16 m hinaus im Bogen, dann zurück. Trifft auf dem Hinweg und auf dem Rückweg. Wer beim Rückweg nicht klapst, bekommt ihn selbst ab. Fangen (Klaps in den letzten 0.5 s): Serie, bei 3 doppelte Reichweite.
3. **Känguru-Taxi.** Einsteigen am Bahnhof oder bei jedem Känguru. Es hüpft von selbst (Sprung 0.8 s), man lenkt. Springen genau beim Aufkommen (±0.14 s): grosser Satz. Im Beutel liegt fremdes Gepäck. Klapsen wirft etwas davon hinaus: Toaster, Zahnbürste, ein zweites Känguru.
4. **Surfen.** Am Strand liegen Brett, Grill und Kurt. Alle drei schwimmen, Kurt schreit. Wellen kommen alle 9 s aus der Uhr. Auf der Welle bleiben gibt Punkte, Springen gibt Drehungen.
5. **Emu-Reiten.** Das Emu will alle paar Sekunden woanders hin (Pfeil am Kopf). Gegenlenken oder mitgehen. Klapsen: Sprint. Es wirft einen nie ab, es ist nur enttäuscht.
6. **Die Schraube.** Eine Stange am Schraubenkopf packen und im Kreis schieben. Je Vierteldrehung kippt die Insel: Alle fallen für 6 s nach oben und kommen wieder herunter.

## Ereignisse (alle 120 s aus der gemeinsamen Uhr)

| Nr. | Name | Dauer | Was man tun kann |
|---|---|---|---|
| 0 | Emu-Manöver | 50 s | 24 Emus rennen durchs Dorf. Mitrennen, reiten, umwerfen. |
| 1 | Schwerkraftausfall | 40 s | Alle schweben, Sprünge gehen 12 m hoch. Leute anstupsen, sie treiben davon. |
| 2 | Schafstau | 50 s | 30 Schafe blockieren die Strasse. Klapsen: rollen als Kugeln weg, Kegeln zählt. |
| 3 | Riesenwelle | 45 s | Wer am Strand steht oder surft, wird bis ins Dorf getragen. |
| 4 | Pinguinparade | 60 s | Sechs Zwerge gehen im Gänsemarsch vom Meer zur Schraube. Mitgehen, tragen helfen. |
| 5 | Grillinspektion | 45 s | Das Amt prüft die Wurst. Würste fliegen (wegen der Schwerkraft nach oben), fangen und essen. |

## Geschichte

Kapitel 1 gibt Moni an Gate 2, wenn man zum ersten Mal Drunten wählt.

1. **Unzustellbar** (Moni): «Sie fliegen nach Drunten? Dann nehmen Sie den mit.» «Der Brief kommt seit acht Jahren zurück. Ich habe ihn schon zu Weihnachten bekommen. Zweimal.» «Bitte in die Hand geben. Nicht werfen. Auf keinen Fall werfen.» — *Brief bei Rolf Retour in der Post abgeben (1).*
2. **Kundentreue** (Rolf Retour): «Ein Brief! Mit Marke! Moment.» *(wirft ihn, er kommt zurück)* «Sehen Sie? Treu.» «Ich stelle per Bumerang zu. Dreissig Jahre. Es ist noch nie etwas angekommen, aber auch nie etwas verloren gegangen.» «Versuchen Sie es. Vielleicht liegt es an mir.» — *5 Briefkästen im Dorf mit dem Bumerang treffen.*
3. **Der Antrag** (Gloria Lot): «Bitte setzen Sie sich. Und halten Sie sich fest. Nein, fester.» «Der Brief ist für Oberdrunten. Das liegt über uns. Sozusagen unter der Decke.» «Ich gehe da nicht hinauf. Mir ist schon hier unten zu weit oben.» — *In Oberdrunten 4 Türen klopfen.*
4. **Eilsendung** (Uschi Unterdach): «Endlich! Die Rechnung vom Installateur!» «Hier steht: Insel montiert, bitte nachziehen. Gezeichnet: unleserlich, sehr klein.» «Nachziehen? Das muss Brigadier Federer-Stoss wissen. Nehmen Sie das Känguru. Zu Fuss kommt man bei dem nicht an.» — *10 grosse Sätze mit dem Känguru.* Lohn: **Korkenhut**, 40 Stäbli, 1 Punkt.
5. **Der Krieg** (Brigadier, der Dolmetscher übersetzt): «Er sagt, sie haben 1932 gewonnen.» «Er sagt es nochmals.» «Er sagt, wer über Schrauben reden will, reitet zuerst die Front ab. Es tut mir leid.» — *5 Fahnen auf einem Emu abreiten.*
6. **Rettung an Land** (Kurt Welle): «Halt! Nicht bewegen! Sie stehen an Land, ich rette Sie!» «Die Kleinen mit dem Schraubenschlüssel? Die kommen aus dem Meer. Da kann ich nicht hin. Da ist Wasser.» «Bringen Sie mich hinaus. Ich schreie nur ein wenig.» — *3 Wellen reiten, auf Brett, Grill oder Kurt.*
7. **Die Kleinen** (ein Zwergpinguin): «Sechs.» «Wir sind sechs. Hier ist einer.» «Der Schlüssel ist schwer.» — *Die 5 andern finden: im Beutel, im Pub, im Grill, unter einem Schaf, im Himmel.* Sie watscheln einem nach.
8. **Linksgewinde** (die Sechs): «Drehen.» «Links.» «Festhalten.» — *Die Schraube 4 Vierteldrehungen.* Bei jeder kippt die Insel.
9. **Alle andern** Gloria steht kerzengerade: «Mir ist nicht mehr schwindlig. Wieso ist mir nicht mehr schwindlig?» Zwergpinguine: «Drunten ist richtig. Schon immer.» «Alle andern hängen falsch.» «Es fehlt eine Unterlagscheibe. Aus Gold. Die Rechnung ging nach Dubai.» Lohn: **Kipphelm**, 60 Stäbli, 2 Punkte. In Klapswil lässt sich die Karte jetzt umdrehen. Dann steht Klapswil auf dem Kopf.

## Pass

Eigene Doppelseite, acht Stempel: Steg, Post, Oberdrunten, Pub, Strand, Schafstation, Emu-Hauptquartier, Geheim (auf der Wolke über dem Himmelsloch). Voll: 1 Punkt.

## Fähigkeiten, Ast «Drunten», wirken überall

| Fähigkeit | Stufen | Wirkung |
|---|---|---|
| Bumerang | 2 | Klapsen ins Leere wirft einen Bumerang, 10 / 16 m, trifft hin und zurück |
| Beutel | 2 | 4 / 8 mehr Platz im Rucksack |
| Kopfüber | 2 | In der Luft Tauchtaste: 1.2 / 2 s nach oben fallen, dann Bauchklatscher |
| Emu-Ruf | 2 | Wer dich umwirft, den überrennt ein Emu. Alle 40 / 20 s |
| Wellenreiter | 2 | Bäuchlings übers Wasser flitzen, solange du schnell bist |

## Technik

- `fern.js` kennt mehrere Ziele: `FZ[ziel]` mit Name, Kapiteln, Pass, Feldern. Gate 2 fragt, sobald mehr als ein Ziel gebaut ist. Alle Ziele sind nach dem Rundflug offen.
- Der gemeinsame Flug trägt das Ziel mit, die Kabine ebenso.
- Spielstand: `dk` (Kapitel 0 bis 9), `db` (Zählerstand), `dt` (Stempel, 8 Bit).
- Modi 86 Decke, 87 nach oben fallen, 88 Känguru, 89 Emu, 90 Surfen, 91 Schraube, 92 Himmelssturz. Hüte 28 und 29.
- Kamera: `WELT.dreh?.()` gibt die Drehung in Bogenmass (0 bis π). Sie dreht Bild und Steuerung zusammen.
- Alles Bewegte rechnet aus `ck()`. Kein `Math.random` beim Bauen.

## Fertig, wenn

- Alle neun Kapitel aufgehen, allein und ohne Ereignis abzuwarten.
- Jede Figur sich klapsen lässt und wieder aufsteht. Kinder geben High Five.
- Man aus jedem Modus jederzeit aussteigen kann, an der Decke, im Beutel, auf dem Emu und auf der Welle.
- `test/welt.mjs reisen drunten` grün ist, kein Stück über 60 ms.
- Die vollste Stelle unter Klapswil bleibt (664 Zeichenaufrufe, 2.7 Mio Dreiecke).
- Handybilder hoch und quer ohne Überlauf sind, auch an der Decke.

## Ausbau: die Riffbucht (gebaut, 1.23.0)

Auftrag des Benutzers: «Man soll im meer auch jagen können oder gejagt werden.» Code: `quelle/welt/drunten/g_meer.js`, Boden in `a_land.js` (`QMB`, Mitte 152/229, Radius 76, Tiefe rund 14 m).

**Grundidee:** Wer schuldet, wird gejagt. Zuerst schuldet die Insel dem Kredithai, dann stellt sich heraus, dass der Vertrag kopfüber unterschrieben wurde. Ab da schuldet er.

| Beute | Verhalten | Preis |
|---|---|---|
| Büchsensardinen | langsam, füllen zuerst den Bauch | 1 |
| Stiefel | läuft im Zickzack, zwei ergeben ein Paar (+3) | 1 |
| Tintenfisch | tintet beim ersten Mal und ist weg | 2 |
| Kugelfisch | schleudert einen hinaus, ausser man klapst | 3 |
| Goldbarsch | schneller als man selbst, wird nach 4.5 s müde | 6 |

**Herr Zins** (`QMZ`): Zustände `patr, warn, jagd, hol, biss, fest, mued, wart, flucht, ritt`. Er jagt ab Kapitel 11, sonst wenn man drei Stück im Netz hat, einen Kredit nimmt oder ihn klapst. Vor jedem Biss holt er 0.85 s aus, in der zweiten Hälfte dreht er nicht mehr mit. Drei Fehlbisse oder ein Fels: 6 bis 10 s wehrlos. Sicher ist man in den drei Telefonkabinen und an Land. Jeder hat seinen eigenen Herrn Zins, die andern sehen ihn und können ihn mit einem Klaps ablenken.

**Im Hai:** Warteraum bei 620/0, Höhe 200. Hinaus über das Zäpfchen.

**Kapitel:** 10 Frischer Fang (Nell Netz, 8 Tiere), 11 Die Mahnung (Frau Soll, 4 Bissen ausweichen), 12 Termin beim Chef (4 Akten im Hai), 13 Zahltag (Herrn Zins fünfmal klapsen), 14 Rettung zu Wasser (Kurt stellt ihn ein, darum jagt er weiter, jetzt als Retter). Lohn: Haimelone, 60 Stäbli, 2 Punkte.

**Ereignisse:** 6 Hausbesuch (Herr Zins fährt auf dem Rollbrett über den Strand), 7 Büchsenwanderung (40 Sardinen ziehen durch die Bucht).

**Fähigkeiten, überall:** Jagdrausch (nach jedem Fang schneller schwimmen), Kugelfisch (aufblasen statt einstecken, alle 35 / 18 s).

Neue Figuren sind Menschen, dazu ein Hai. Kein Pinguin.
