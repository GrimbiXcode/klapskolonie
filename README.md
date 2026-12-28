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

## Spielstände

Unter **Spielstände** (Startbildschirm und Menü) legt man bis zu 10 Pinguine an, wechselt zwischen ihnen und löscht sie. Das geht auch ohne Anmeldung, dann liegen sie nur im Browser. **Neu schlüpfen** und **Einsetzen** betreffen immer den gewählten Spielstand.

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

Gespeichert werden Discord-ID, Anzeigename und Spielstände, sonst nichts. Eine Anmeldung gilt 180 Tage. Im Menü bei **Spielstand** löscht **Konto löschen** alles davon auf dem Server. Fotos und Einstellungen bleiben im Browser. Beim Anmelden kommen die Spielstände aus Browser und Konto zusammen. Wurde einer auf zwei Geräten verschieden weitergespielt, bleiben beide. Fällt die Datenbank aus, geht das Spiel weiter und holt das Speichern nach.

## Vollbild

Die Taste steht auf dem Startbildschirm, im Spiel unter der Karte (auf flachen Bildschirmen nur im Menü). Safari auf dem iPhone kann Webseiten nicht im Vollbild zeigen, dort fehlt sie.

Im Vollbild sperrt das Spiel Browser-Kürzel wie Strg + W, soweit der Browser es erlaubt. Esc öffnet dann das Menü, langes Esc verlässt das Vollbild.

## Steuerung

Am Computer fängt das Spiel die Maus und bewegt damit den Blick. Linke Maustaste klapst, rechte führt die Aktion aus. **Esc** öffnet das Menü mit den Optionen und gibt die Maus frei. Controller werden erkannt, sobald man eine Taste drückt, und bedienen auch Menü und Startbildschirm. Die ganze Belegung steht im Menü unter **Steuerung**.

## Klapsbuch

Ein kariertes Schulheft, in dem der Pinguin alles aufschreibt. Es öffnet sich mit **J**, mit dem Buch neben der Karte, im Menü oder am Controller mit einem Druck auf den linken Stick. Blättern: wischen, Pfeile, A/D oder LB/RB.

- **Offen:** alle begonnenen Geschichten mit der nächsten Aufgabe, dem Stand, der Entfernung und der Himmelsrichtung. «Auf die Karte» setzt ein rotes Buchzeichen auf die kleine Karte, in jeder Gegend. Weit weg klebt es am Rand. Unter «Gehört» stehen höchstens zwei Gerüchte über Gegenden, die noch niemand gefunden hat.
- **Geschichten:** pro abgeschlossenem Kapitel eine Notiz, dazu der Dialog zum Nachlesen. Kommende Kapitel bleiben leere Seiten.
- **Erlebnisse:** 474 kleine Dinge, nach Gegend geordnet. Was fehlt, ist nur eine leere Zeile. Unentdeckte Gegenden stehen nicht im Buch.

Alles entsteht aus dem vorhandenen Spielstand, auch bei alten Ständen. Neu gespeichert werden nur das Buchzeichen `S.bm` und die Abdrücke `S.bp`. Code: `quelle/buch.js`.

## Rucksack

Wird im Skilltree gelernt und mit **T** (Controller: Steuerkreuz rechts, Handy: Knopf oben links) geöffnet. Neue Gegenstände kommen in `quelle/ruck.js` mit `ruDef(...)` dazu.

**Doppelter Boden:** Ist der Rucksack ganz ausgebaut und fast voll, klopft es von unten. Dort wohnt Herr Bodenmann, Untermieter seit 1987. Seine Geschichte hat vier Kapitel. Danach oder unterwegs:

- **Tauschfächer** (Skilltree, 1 bis 3): etwas nach unten geben, weiterspielen, etwas anderes herausholen. Auf Stufe 3 passt auch ein Mensch hinein.
- **Hausordnung** (Skilltree, 1 bis 2): Herr Bodenmann fängt Verlorenes auf und frisiert Diebe.
- **Wohnung:** aus dem Rucksackfenster hineinklettern. Möbel ist, was gerade im Rucksack liegt, und jedes tut etwas. Wer daneben steht, schrumpft mit und kann hinterher.
- **Unterwegs:** Hausfest, Waschtag, Umzug, Besuch der Schwiegermutter. Ein Klaps mitten im Sprung wird von unten erwidert.

Im Labor der Forschungsstation steht auf der Gefriertruhe die **Znünibox**: acht Fächer für Essen, auch ohne Rucksack. Sind die Flossen voll, wandern Fische von selbst hinein. Wer sie hat, wird langsamer hungrig.

## Hunger

Unter 30 Prozent erscheint eine Gedankenblase (`quelle/hunger.js`). Je länger der Hunger dauert, desto grösser wird sie und desto grösser die Portion: vom Fisch über Geiss und Mensch bis zum Orka und zum Planeten. Neue Einträge kommen in `HUI`, gezeichnet wird das echte 3D-Modell. Mitspieler sehen die Blase auch.

## Klapsalp

Gelände und Orte stehen in `quelle/alpr.js` (schliesst bei z = 880 an Klapswil an), Zug, Mechaniken und Geschichte in `quelle/alp.js`. Der Zug fährt nach der gemeinsamen Uhr und steht deshalb bei allen am selben Ort.

## Unartigen-Amt

Der versteckte Komplex unter Santas Fabrik. Lage, Boden und Lorengleis stehen in `quelle/bunkr.js`, Bau, Leute, Mechaniken und Geschichte in `quelle/bunker.js`. Er liegt genau unter der Fabrik auf y = −46; `inU(x, y, z)` schaltet dort Boden, Wasser, Kamera und Licht um. Agenten und Ersatz-Santas laufen nach der gemeinsamen Uhr, ein Verfolger wird von der verfolgten Person übertragen. Der Eingang wird im Spiel bewusst nicht angekündigt.

## Klaps City

Am Strand steht ein Stromkasten mit der Aufschrift «Nicht klapsen». Wer die Strandgeschichte beendet hat, schaltet damit für den ganzen Raum die Nacht ein und wieder aus. Vorher flackert es nur. Ist 90 Sekunden niemand am Strand, wird es von selbst Tag. Der Code steht in `quelle/city.js`.

- **Wagen:** Tretauto, Glacewagen, Rasenmäher und Golfwagen lassen sich kapern. Klaps löst die Wagenwaffe aus, Fressen schaltet das Radio um, Springen lässt den Wagen hüpfen, Bauch driftet.
- **Seesterne:** Unfug bringt bis zu fünf. Die Kurverwaltung kommt mit Trottinett, Golfwagen und zuletzt mit dem Schwanenboot. Abstand, Wasser oder der Torbogen «Lack & Klaps» helfen.
- **Geschichte:** Don Pasquale vergibt neun Kapitel mit Lieferungen, Schutzgeld in Muscheln, Pedalo-Rennen und der Jagd auf Don Flamingo. Geschäfte verdienen nachts Stäbli.
- **Abgleich:** Ereignis `ci` für Nacht, Wagen und Treffer; `presence.ci` für Verfolger, Flamingo und geparkte Wagen. Verfolger rechnet jeweils der verfolgte Spieler. Freie Wagen fahren nach der Uhr des Gastgebers (`presence.ci[5]`), die anderen Spieler gleichen ihre sanft an.


## Grube Goldbraun
Der Panade-Tagebau östlich von Klapswil, offen zusammen mit Klapswil. Die Strasse beginnt im Käseviertel neben dem Käseregal. Lage, Gelände und Fahrzeugbahnen stehen in `quelle/gruber.js`, Bauten, Mechaniken, Ereignisse und Geschichte in `quelle/grube.js`, der Plan mit Karte in `quelle/plan/grube.md`. `inGr(x, z)` schaltet Boden, Karte und Taste E um. Der ganze Kessel liegt über y = 0, weil darunter überall Wasser gilt.

Hannes (Schaufelradbagger), die beiden Muldenkipper, die Maulwürfe und die Ereignisse folgen allein aus der gemeinsamen Uhr: `gEv()` nennt das laufende Ereignis, `gArb()` ist die Arbeitszeit, die beim Klopfen stehen bleibt. Modus 58 ist die Fahrt auf dem Förderband oder ein Wurf in den Panadehaufen.

### Oberer Stollen
Offen nach dem Kapitel «Schicht im Kessel», durchs Haupttor oder mit dem Lift. Der Raum liegt für sich allein bei y = −60 unter dem Kessel; `inS(x, y, z)` schaltet Boden, Kamera, Licht, Karte und Taste E um. `quelle/stollr.js` rechnet aus Räumen, Gängen und Gleisen (`SEDt`, fünf Einbahnkanten, zwei Weichen) ein Raster für Boden (`sBod`), Decke (`sDek`) und Abstand zur Wand (`sFrei`). `quelle/stollen.js` baut darauf Lore (Modus 59), Helmlicht, Kari, Streik, Doras Sprengungen und Schlagwetter. Lampen sind in die Eckfarben gebacken, die Helmlichter von bis zu vier Pinguinen rechnet der Fels-Shader.

Weichen (`gwe`) und Ladungen (`gbm`) gehen übers Netz. Gesprengte Wände stehen fünf Minuten offen. Schlagwetter und Einsturz folgen alle vier Minuten, die Geisterlore alle acht Minuten aus der gemeinsamen Uhr. Das Anwesenheitsfeld `gs` (`sPack`) trägt Weichen, offene Wände und Schutt, damit auch später Dazukommende den richtigen Stand sehen. Die Draisine ist ebenfalls Modus 59; Bits in `grBits()` unterscheiden Fahrer (32), Mitfahrer (64) und Geisterlore (128). Modus 60 ist der Maulwurfsgang. Stollen Null und das Abwasserrohr sind noch zu.

### Nasser Stollen und Knusperhöhle
Offen nach «Dora zählt bis drei» mit dem Kapitel «Land unter», durchs Abwasserrohr am Grubenrand oder das Loch in der Goldkammer. `inN(x, y, z)` ist der zweite Raum im Süden; `inS` gilt für beide, `inO` nur für den oberen Stollen. Grundriss und Wasserstand stehen in `quelle/nassr.js`, alles andere in `quelle/nass.js`.

Der Wasserstand hat drei Stufen (`NLV`) und wandert mit 0,45 m/s aus der gemeinsamen Uhr. Das Ereignis `nwa` stellt ihn um, das Feld `gs` trägt ihn für später Dazukommende. Geschwommen wird hier in Modus 61 (`nSwim`), weil das Schwimmen im Meer fest mit der Höhe 0 rechnet. Alle sechs Minuten spült eine Welle die nassen Gänge leer.

Hannes’ Bauch (Kapitel «Hannes hat Hunger») liegt im selben Raum, ist aber nur über die Klappe auf dem Bagger erreichbar. Das Tor von Stollen Null bleibt zu, der Dungeon dahinter ist noch offen.

## Flughafen Klapswil
Der Heimathafen von Klaps Air, auf einem Damm im Meer westlich von Klapswil und offen zusammen mit der Stadt. Die Strasse geht hinter dem Chilbiplatz durch den Fels weiter, vom Chilbiplatz fährt auch ein Shuttle. Lage, Gelände, Flugbahn und Gepäckband stehen als reine Daten in `quelle/flugr.js`, Bauten, Mechaniken, Ereignisse und Geschichte in `quelle/flug.js`, die Einrichtung des Terminals in `quelle/raum_flug.js`, der Plan mit Karte in `quelle/plan/flughafen.md`. `inFl(x, z)` schaltet Boden, Karte und Taste E um. `node quelle/plan/flughafen.mjs` prüft Gelände, Einschnitt und Flugbahn gegen das echte Gelände.

Ein Rundflug beginnt mit dem Ereignis `fhbo` und der Startzeit. Danach rechnet `flAt()` den Ort des Flugzeugs allein aus der gemeinsamen Uhr. Das Anwesenheitsfeld `fl` (`flPack`) trägt die Startzeit für später Dazukommende, dazu den Platz an Bord, die Zahl der Anhänger und das eingewiesene Flugzeug. Die Ereignisse (`apEv`) folgen ebenfalls der Uhr. Modus 62 ist der Rundflug, 63 das Einweisen, 64 der Gepäckschlepper, 65 die Mitfahrt auf einem Anhänger, 66 das Gepäckband.

**Restaurant «Zum letzten Aufruf»** (`quelle/speis.js`), oberes Stockwerk, Südende: Bestelltes startet in der Küche, dreht eine Schlaufe und landet auf einem Tisch, manchmal auf einem anderen als angesagt. Klapsen fängt Teller in der Luft. Die Teller der Gäste (`rlaNP`) und die Essensschlacht (`rlaS`, alle 210 Sekunden) folgen der gemeinsamen Uhr, Bestellungen gehen als `rlab` mit Startzeit an alle. Offene Rechnungen treibt Oberkellner Otto Anflug zu Fuss ein.

## Tokoro
Der erste Weltteil, zu erreichen mit dem Fernflug ab Gate 2, sobald der Rundflug geschafft ist. Tokoro ist Japanisch und heisst «Ort». Das Quellwasser der Insel lässt alles aufquellen, und niemand findet das besonders.
- **Fernflug:** Kabine mit Turbulenzen, in denen alles schwebt, Servierwagen und Notausgang. Dazu der Reisepass mit acht Stempeln.
- **Insel:** Punkt-Express samt Dach, Rohrpost für Verspätete, Nudelrinne, Grosses Becken, Automatengasse, Kiesgarten, Kapselhotel, Rettichfeld und zwölf Läden.
- **Kartonstadt:** Im Kostüm und nach einem Bad ist man 18 m gross. Klapsen fegt Häuser weg, Tauchen klatscht, Essen brüllt. Wer klein bleibt, rennt weg, fährt Kartonpanzer oder steigt dem Riesen auf den Kopf.
- **Winzig:** Neben der heissen Quelle liegt eine kalte. Wer hineinfällt, ist zwei Minuten lang 20 cm gross, reitet auf Schuhen, lenkt Menschen vom Hut aus und passt durch den Münzschlitz. Im letzten Automaten arbeiten Leute im Schichtbetrieb. Dazu das stille Örtchen mit 40 Knöpfen und die Rettichernte mit Rodeo ins Meer. Plan und Karte: `quelle/plan/winzig.md`.
- **Geschichte:** zwölf Kapitel, sieben Ereignisse und sieben Fähigkeiten. Bewohnt wird die Insel von Menschen. Der einzige Pinguin ist Onkel Urs, und den halten alle für einen Berg.

Plan und Karte: `quelle/plan/japan.md`. Code: `quelle/fern.js` (Flug, Pass, Kapitel), `quelle/klappe.js` und `quelle/welt/tokoro/`.

## Drunten
Der zweite Weltteil. Kapitänin Moni fragt an Gate 2, wohin es geht. Die Ansichtskarte in der Post von Klapswil hängt richtig, verkehrt hängt die Insel: In der Schlucht fällt man nach oben und läuft an der Decke weiter, durch das Dorf Oberdrunten. Wer dort über den Rand tritt, fällt in den Himmel und kommt am Strand wieder herunter.

- **Mechaniken:** Kopfüber, Bumerang-Klaps (kommt zurück, oft an den eigenen Kopf), Känguru-Taxi, Emu-Reiten, Surfen auf Brett, Grill oder Kurt, eine Schraube, an der die ganze Insel hängt.
- **Geschichte:** acht Kapitel vom unzustellbaren Brief bis zum Linksgewinde, acht Stempel auf der zweiten Doppelseite im Pass, acht Ereignisse, sieben Fähigkeiten.
- **Riffbucht:** Vor dem Strand wird gejagt: Büchsensardinen, Stiefel, Tintenfische, Kugelfische und Goldbarsche. Und man wird gejagt: Herr Zins ist ein Kredithai. Wer dreimal ausweicht oder ihn in einen Felsen lockt, kann ihn klapsen oder reiten. Wer nicht ausweicht, sitzt in seinem Warteraum und muss sich hinausniesen lassen. Dazu fünf Kapitel (10 bis 14), der Hausbesuch am Strand und die Büchsenwanderung.
- **Besetzung:** Menschen mit Helm. Einzige Pinguine sind die sechs Zwerge mit dem Schraubenschlüssel.

Plan und Karte: `quelle/plan/australien.md`. Code: `quelle/drunten.js` (Kapitel, Bumerang, Kopfstand, Fähigkeiten) und `quelle/welt/drunten/`, die Riffbucht in `g_meer.js`.

## Der Klapsträger
Über der Klapsalp, hinter Klapswil, brummt eine Wolke. Man sieht sie schon aus der Stadt. Wer die Geschichte von Klapswil beendet hat und mit der Bahn hinauffährt, findet neben dem Schwingplatz einen Greifarm. Wer schon vor dem Umzug an Bord war, darf immer mitfahren (`S.s.vda`). Für alles, was nur am Boden der Alp gilt, `aufAlp()` benutzen statt `P.z>ALZ`. Darin steckt der Klapsträger, die fliegende Basis der Abklatscher (`quelle/traegr.js` Lage und Boden, `quelle/traeger.js` alles andere).

- **Geschichte:** neun Kapitel bei Käpt’n Klappe (`VKA`), Spielstand `S.vk`, `S.vb`, `S.vm`. Gegner ist Thunos aus Thun, der alles halbieren will.
- **Ereignisse:** Der Gastgeber löst sie aus, sobald jemand an Bord ist (`vev`, 0 bis 5): Schieflage, Triebwerk aus, Halbtax-Kontrolle, Selbstzerstörung, Fischregen, Gewitter.
- **Entenjet:** Modus 55, fliegt durch alle Gebiete. Modus 54 ist der Greifarm.
- **Fähigkeiten:** Ast «Helden». `ziele()` liefert die klapsbaren Leute aller Gebiete, damit Deckelwurf, Klapswut, Heldenlandung und Team überall wirken.
- **Abgleich:** Präsenzfeld `av` mit Zustand (halb, gross, Blitz), Endgegner und Kontrolleuren.
- **Zweite Staffel** (`quelle/staffel.js`): Kapitel 10 bis 16, Ereignisse 6 bis 8 (Krake, Doppelgänger, Sicherheitsübung), Maschinenraum mit Hamsterrad (Modus 56), Dosenanzug (Modus 57), Fernklaps (`vfk`), Heldenkreis (`vkr`) und Finale mit alten Bekannten (`vpor`, Endgegner 3).
- **Oberflächen:** `vtMat()` in `traeger.js` malt Platten, Nieten, Riffelblech, Pfützen, Kacheln, Gitterrost, Holz und abgeblätterte Farbe im Shader; `VMAT` folgt dem Weltort, `VMOV` dem Bauteil. Plakate und Tafeln stehen im gemalten Atlas `MALT`, die bewegten Bildschirme in `SCHI`.

## Pistenleben, Show und Strandküche

- **Leute auf der Piste** (`quelle/piste.js`): Ein Klaps löst eine von neun Reaktionen aus (Schneekugel, kopfüber im Schnee, Schneeballrache, Rakete …). Danach rennen alle an ihren Platz zurück.
- **Ereignisse** laufen alle 125 Sekunden nach der gemeinsamen Uhr: Riesenkugel, Gaudirennen, Fonduewelle, Yeti auf dem Snowboard, Après-Ski.
- **Pistenfahrzeug:** Leute aufladen und an Tal, Hütte oder Gipfel abladen, Kugel schieben, X (oder Shift) schleudert Kugel oder Gäste weg, Leertaste ist Turbo. Start des Bully-GP beim gelben Tor im Tal.
- **Goldener Koch und Kino** (`quelle/show.js`): Der Ablauf der Show steht in `SCHR`, die Filmszenen in `film()`.
- **Essen am Strand** (`quelle/imbiss.js`): Grill, Pommes mit Möwen, Melonen, Kokosnüsse, Picknickkörbe, Wettessen.
- **Zurück-Taste:** `quelle/steuer.js` legt beim Start einen Verlaufseintrag an. Zurück öffnet deshalb das Menü, statt die Seite zu verlassen.

## E-Trottis, Putschautos und Chilbi

- **E-Trottis** (`quelle/trotti.js`): 18 Stück stehen in Klapswil im Weg. Mieten geht erst nach vier Schritten in der App, abgeben nur in der Zone beim Bahnhof (`TZO`). Wer sonst wo absteigt, wird vom Trotti verfolgt, bis es drei Klapse bekommt oder nach 50 Sekunden aufgibt. Dazu fahren fünf Raser durch die Stadt.
- **Putschauto auf der Flucht** (`bandeHau`): Dreimal mit Schwung dieselbe Stelle der Bande rammen, dann bricht das Auto aus und fährt überall.
- **Chilbi-Ereignisse** (`quelle/chilbi.js`): alle 75 Sekunden nach der gemeinsamen Uhr eines von fünf: Säulirennen mit Wette, Ballonjagd, durchdrehendes Riesenrad, goldene Wurst, Feuerwerk. «Klaps den Lukas» steht immer.

## Zusammen spielen

In fünfzehn Gebieten hängt ein **Klapsgong**. Wer ihn klapst, lädt 20 Sekunden lang alle im Raum ein, die das Gebiet schon kennen. Mitmachen geht mit dem Knopf, mit **G** oder am Controller mit Steuerkreuz links. Die Rohrpost bringt einen hin und danach an die alte Stelle zurück. Leere Plätze füllen Leute, darum geht alles auch allein. Kern: `quelle/zusammen.js`, die neueren Spiele stehen in `quelle/zusammen2.js` und `quelle/zusammen3.js`.

| Gong | Spiel |
|---|---|
| Startinsel, Ufer | **Letzter auf der Scholle:** Die Scholle zerbröselt. Wer hineinfällt, wird Robbe und wirft Fische |
| Strand, Volleyballfeld | **Volleyball**, bis drei gegen drei, auf fünf Punkte |
| Klapswil, Brunnenplatz | **Verstecken als Möbel:** Wer sucht, hat acht Klapse. Möbel müssen ab und zu husten |
| Chilbi, Putschautos | **Putschauto-Fussball** mit einem Cervelat, auf fünf Tore |
| Geschenkfabrik, Hof | **Falsch verpackt:** Zwei Teams tragen Spielzeug zum Packtisch. Geklapste Gegner stecken im Papier und zählen doppelt |
| Forschungsstation | **Der Betrüger:** Alle sehen aus wie Forscher. Einer klaut fünf Kaffees, die anderen haben je drei Klapse |
| Polarfuchs, Bug | **Alle ans Steuer:** Jeder hat andere Hebel des echten Schiffs. Dreimal einparken, Falschparker weghupen |
| Atlantis, Kuppel | **Statuenfangis:** Wer gefangen wird, erstarrt. Freunde klapsen ihn frei |
| Skiberg, oben an der Piste | **Seilschaft:** Zu zweit am Seil ins Ziel. Fällt einer, fallen beide |
| Klaps City, Promenade | **Geldkoffer:** Wer ihn trägt, sammelt Punkte. Ein Klaps nimmt ihn weg |
| Klapsalp, Schwingplatz | **Schwingfest:** Turnier im Sägemehl. Jeder Treffer schiebt weiter. Der Preis ist eine Kuh, die einem nachläuft |
| Unartigen-Amt, Halle | **Ausbruch:** Zwei Türen, je zwei Knöpfe, zwei Flossen gleichzeitig. Agenten klapsen einen in die Zelle zurück |
| Klapsträger, Deck | **Entenjet-Staffel:** Fahnen in der Luft fangen und durch den eigenen Ring fliegen. Enten schiessen sie frei |
| Grube Goldbraun, Sohle | **Lorenduell:** Klaps stellt die Weiche hinter einem, sie führt in die Friteuse. Drei Leben |
| Flughafen, Vorfeld | **Zug frisst Zug:** Gepäckschlepper, denen man die Anhänger abklemmt |

Wer gewinnt, trägt die **Wanderglocke**. Sie bimmelt beim Laufen, und wer den Träger klapst, hat sie. Ablegen geht wie bei allem, was man trägt, mit dem Rucksack-Knopf oder **T**. Abgelegte Hüte bleiben am Kleiderhaken im selben Fenster. Gewinne sind Erfahrung und Stäbli, nie Fähigkeitspunkte.

Dazu kommen fünfzehn **Ereignisse** nach der gemeinsamen Uhr (`quelle/anlass.js`, `quelle/anlass2.js`, `quelle/anlass3.js`): **Eierwache** auf der Startinsel, **Badetuchkrieg** am Strand, **Gemeindeversammlung** in Klapswil (Abstimmung über ein sinnloses Gesetz, das danach gilt), **Reise nach Jerusalem** auf dem Karussell der Chilbi, **Inventur** vor der Fabrik (wer sich vor Santa bewegt, wird etikettiert), **Gruppenfoto** auf der Station (das echte Bild hängt danach an der Tafel), **Schlagseite** auf der Polarfuchs, **Glockenchor** in Atlantis, **Yeti-Fangis** unten auf der Piste, **Blitzer-Gala** an der Promenade, **Alpabzug** auf der Klapsalp (fünf Kühe in den Zug treiben), **Denunziantenstunde** im Amt (jeder Klaps ist ein Formular, der Meistgenannte wird abgeholt), **Halbiert** auf dem Klapsträger (einer läuft, einer klapst), **Heisses Schnitzel** in der Grube und **Überbucht** im Terminal (ein Sitz zu wenig, manchmal wechselt das Gate).

Ein Spiel beginnt mit `act('zs','go',spiel,startzeit)`. Alles Weitere steht im Anwesenheitsfeld `zs`. Unter den Mitspielenden rechnet die kleinste Kennung Ball, Figuren und Ende; fällt sie weg, übernimmt die nächste. Die Ereignisse rechnet `NET.host`.

## Stände und bunte Stadt

- **Stände** (`quelle/buden.js`): Vier auf dem Markt, fünf auf der Chilbi, jeder mit eigenem Spiel, Kundschaft und Verkäufer. Ein Klaps auf den Stand räumt ihn für 13 Sekunden ab.
- **Bilder statt Polygone** (`quelle/bunt.js`): Alle Wandbilder, Plakate, Wimpel, Beete und Bodenmarkierungen liegen in einem Atlas, der beim Start gemalt wird. Neues Bild: Feld mit `F('name', breite, höhe, malen)` anlegen, dann mit `bWand`, `bBoden`, `bKreuz` oder `bSchnur` platzieren. Ziegel, Mauersockel und Dielen entstehen im Shader `HAUM` (`quelle/j.js`).
- **Ferne Leute, Bäume und Mais** werden beim Start in Texturen gebacken und ab 28 beziehungsweise rund 45 Metern als Bild gezeichnet.

## Räume

Jedes Stockwerk in Klapswil und auf der Klapsalp ist eingerichtet, verteilt auf `quelle/raum_*.js`: `turm1` und `turm2` (Klapstower), `block` (Block B), `laden`, `amt`, `werk` und `wohn` (Wohnhäuser nach neun Bewohner-Themen, fünf Villen).

- **Gerüst** (`quelle/raum.js`): `raum(haus, stock, y=>{…})` baut Möbel samt Kollision, `raumDing` setzt bewegliche Teile, `raumLeben` bewegt sie nur in der Nähe. Ein Stockwerk wird nur gezeichnet, wenn die Kamera auf ähnlicher Höhe ist.
- **Bilder**: Poster, Teppiche, Schilder und Regalinhalte liegen pro Datei in einem `bildAtlas`. Auf Handys hat er die halbe Auflösung.
- **Rahmen**: rund 6000 Dreiecke pro Stockwerk, in Wohnhäusern 2500. Gänge mindestens 1.2 breit, Tür, Treppe und Lift frei.
- **Ausserhalb der Stadt** (`quelle/ort_*.js`: Fabrik, Turm und Lager, Station, Skiberg, Bunker): gleich, aber mit `ORT.fabrik`, `ORT.kevin` usw. statt eines Hauses und der Fussbodenhöhe in Metern statt des Stockwerks. Aktionen setzt dort `ortDing`. In Fabrik und Station werden Möbel zu Kästen in `FB`, damit Helfer und Forscher ihnen ausweichen.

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
npm run pruefen            # doppelte Namen und Syntax im gebauten Spiel
node test/welt.mjs         # Weltteile laden und abräumen (braucht Playwright)
npm run bild -- 6 560      # Bild aus dem laufenden Spiel (braucht Playwright)
node quelle/bauen.mjs      # nach Änderungen in quelle/ das Spiel neu zusammensetzen
```

## Skilltree

Ein Sternenhimmel mit einem Sternbild pro Gebiet (`quelle/himmel.js`). Wischen, Pfeile, Mausrad oder A/D blättern, W/S wechselt den Stern. Am Controller blättern LB und RB. Solange er offen ist, wird die Spielwelt nicht gezeichnet.

Unter dem Himmel steht, was die gewählte Fähigkeit tut, was man schon hat und was der nächste Punkt bringt. Die Texte liegen in `quelle/sterne.js` (`SKT`). Unentdeckte bleiben ein Fragezeichen.

Ein neues Gebiet in `BR` erscheint von selbst mit einer Notform. Eine eigene Figur bekommt es mit einem Eintrag in `SBI`: Farbton, Zeichnung (100 × 100) und die Plätze der Sterne in der Reihenfolge der Fähigkeiten. Lange Namen brauchen eine Trennstelle (`\u00ad`), sonst passen sie auf dem Handy nicht.

## Attribute

Jede Stufe gibt neben dem Fähigkeitspunkt einen Attributspunkt. Das Messblatt (Taste L, oder «Attribute» im Skilltree) verteilt sie auf acht Werte mit je zehn Plätzen: Watscheltempo, Klapskraft, Fresssack, Speckschicht, Schwimmtempo, Lungenvolumen, Sprungkraft, Rutschbauch. Ab fünf Punkten kommt je eine Sonderkraft dazu. Füsse, Flossen und Bauch wachsen sichtbar mit, auch bei Mitspielern.

Werte und Punkte stehen in `quelle/b.js` (`ATT`, `attr(k)`, `atFrei()`), Messblatt, Körperform und Sonderkräfte in `quelle/attribut.js`. Fünf frühere Sterne (Flinke Füsse, Flossenkraft, Standfest, Torpedo, Tiefe Lunge) rechnet `attrAlt()` beim Laden in gleichwertige Punkte um.

## Laden

`vorbereiten()` in `quelle/schlank.js` übersetzt vor dem Startbild nur die Shader, die die Startkamera sieht. Die übrigen folgen danach mit `vorbereitenRest()` portionsweise im Hintergrund. Beim Messen bis zum Verschwinden des Ladeschirms warten, nicht nur bis der Startknopf frei ist.

Die Seite `public/index.html` enthält nur Startbildschirm und Menüs und lädt das Spiel aus `public/spiel.js`. Weltteile wie Tokoro liegen in `public/welt/` und kommen erst auf der Reise dazu (`quelle/welt.js`). Nach der Abreise gibt das Spiel ihren Speicher wieder frei. Alle Adressen tragen eine Kennung der Fassung. Wer nach einem Update noch ein altes Fenster offen hat, liest beim Abflug «Flug annulliert. Bitte Seite neu laden.»

## Stabilität und Speicherstand

`quelle/stabil.js` hält das Spiel am Laufen:

- **Speicher:** `packen()` verkleinert nach dem Aufbau Normalen und Farben auf 16 Bit. `raeumen()` nimmt lange nicht gesehene Gebiete von der Grafikkarte.
- **Fehler:** `sicher()` fängt Fehler pro Bild ab. Hören sie nicht auf, geht es zurück ans Nest.
- **Grafikverlust:** Nimmt der Browser die Grafik weg, baut das Spiel sie neu auf.
- **Ort:** `ortTick()` speichert alle drei Sekunden Fortschritt und letzten festen Boden (`S.ort`). `ortZurueck()` setzt den Spieler beim Start dorthin.
- **Neue Fassung:** Läuft auf dem Server eine neue Fassung, meldet das Spiel das im Menü. Es lädt sich nie selbst neu.

## Version

Der Startbildschirm zeigt die Version aus `package.json`. Angehoben wird sie mit `npm version minor --no-git-tag-version` (Neues) oder `patch` (Korrekturen), das Spiel wird dabei gleich neu gebaut. Die Regeln für Agents stehen in `AGENTS.md` und `agents/`.

## Grenzen

Das Gerät eines Mitspielers berechnet Robben, Menschen und Schiff. Der Server prüft Grösse und Tempo der Nachrichten, aber nicht, ob jemand schummelt. Einen Filter für Spielernamen gibt es nicht.
