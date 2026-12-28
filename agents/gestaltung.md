# Gestaltung: Geschichte, Figuren, Mechaniken, Ereignisse, Fähigkeiten

**(B)** heisst: vom Benutzer so verlangt. Der Rest hat sich bewährt und wurde nie beanstandet.

## Mechaniken

- **Klapsen ist das Universalverb.** Neues zuerst darüber lösen: abbauen, Weichen stellen, verhandeln, Foto auslösen, Türen öffnen.
- **Mehrere Verwendungen pro Gegenstand (B).** Das geklaute Badetuch konnte anfangs nur kühlen. Kritik: «unausgereift». Heute ist es Peitsche, Segel, Gespenst und Überwurf. Prüffrage: Was sind die drei dümmsten Dinge, die man damit tun kann?
- **Der Spieler wird selbst zum Ding:** Gepäck auf dem Band, Schnitzel in der Friteuse, Kugel auf der Piste.
- **Missgeschick ist lustig und nützlich.** Die Friteuse paniert, die Kruste hält einen Treffer ab. Niemand stirbt, niemand verliert Fortschritt.
- **Nerven ist ein Spiel, keine Wartezeit (B).** Die Trotti-App brauchte drei Anläufe: mehrfach bestätigen war langweilig, ein einzelner Bildschirm auch. Gut wurde sie erst mit zehn Seiten zum Durchklicken und einem Knopf, der springt. Nerviges muss man aktiv durchspielen und dabei lachen.
- **Trick statt Knopf (B).** Besonderes gibt es durch Ausprobieren: dreimal dieselbe Bande rammen, dann bricht das Putschauto aus.
- **Mit Fahrzeugen Unfug treiben (B):** rammen, Leute einsammeln und abladen, Rennen, Turbo. Nur fahren genügt nicht.
- **In Stufen steigern (B).** Die Hungerblase wächst vom Fisch über Mensch und Orka bis zum Planeten.
- **Allein schaffbar, zu zweit schneller.** Mitspielen darf man immer, müssen nie (B). Niemand wartet auf einen Fahrplan, aussteigen geht jederzeit.
- **Essen** gehört in jedes Gebiet, denn Hunger ist immer da (B: der Strand hatte zu wenig).
- Jedes Gebiet braucht mindestens eine Mechanik, die es sonst nirgends gibt. Vorher im README nachsehen, was es schon gibt.

## Figuren

- **Menschen als Regel, Pinguine als Ausnahme (B).** Im Plan die Besetzung ausdrücklich nennen: «Menschen: …, Pinguine: …, weil …». Die Grube mit ihrem Pinguin-Steiger ist älter als diese Regel und in diesem Punkt kein Vorbild.
- **Niemand ist statisch (B).** Leute haben einen Tagesablauf, gehen, reden, reagieren aufeinander und auf den Spieler.
- **Jeder Klaps hat eine Folge (B),** möglichst mehrere zur Auswahl: Rakete ins Meer, kopfüber im Sand, Kettenreaktion, Rache. Danach zurück an den Platz.
- **Kinder** geben High Five statt Klaps.
- **Jede wichtige Figur hat einen Widerspruch:** der Kanarienvogel mit Angst im Dunkeln, die übervorsichtige Sprengmeisterin, die immer zu früh zündet, die Kapitänin, die nicht fliegen kann.
- **Sprechende Namen:** Beat Boarding, Moni Sinkflug, Käpt'n Klappe, Direktor Nimmergnueg.
- **Echte Personen** (Team des Goldenen Kochs, Bruder Simon, grimbi.ch): Aussehen pro Person fest nach den echten Bildern, nie zufällig (B). Es steht in `KRA` in `quelle/stadt.js`. Freundlich und kompetent darstellen, keine Resultate erfinden.

## Geschichte

- **Absurde Grundidee, ernst durchgezogen.** Ein Flöz aus uralter Panade: Daraus folgen Beruf, Lohn, Rüstung, Ereignisse und Rätsel.
- Pro Gebiet eine schrullige Hauptfigur, ein absurder Gegner oder ein Problem, am Schluss eine Wendung und ein **Köder** für das nächste Gebiet (das klopfende Tor, «T … O … K …»).
- **Vier Kapitel** pro Etappe genügen, ein grosses Gebiet hat acht bis elf.
- Ein Kapitel besteht aus: kurzem Dialog (3 bis 5 kurze Absätze), **einer** zählbaren Aufgabe, einem Hinweis, der den Weg nennt, und einer Belohnung. Jedes Kapitel führt eine Mechanik ein.
- Belohnungen: Erfahrung, Stäbli, Fähigkeitspunkte, am Etappenende ein Hut.
- **Alles lässt sich jederzeit ablegen:** Hüte, Verkleidungen, Werkzeuge, Getragenes, auch Scherzpreise wie die Wanderglocke. Ohne Fähigkeit und ohne bestimmten Ort. Dauergeräusche an der Figur nur sparsam. Neues trägt man in `quelle/ruck.js` ein: Hüte mit `ruDef('w…')`, alles andere in `RK` und `ruExtra`.
- Mit Bestehendem verknüpfen: alte Figuren kommen wieder vor, Schmutzli hat die Panade gekauft.
- **Grosses gehört nach hinten (B).** Starke Fahrzeuge und Basen entdeckt man in einem späteren Gebiet, nicht am Anfang. Wer etwas schon hatte, behält es.

## Entdecken

- **Den Eingang findet man selbst (B).** Der Weg zum Strand: Strandgut, dann eine Zeichnung, ein schlaffer Flamingo, ein schlafender Tourist. Ein fertiger Flamingo auf der Startinsel «bricht den Selbstentdeckungsflow», eine herumliegende Schaufel war «auch zu viel».
- Neugier wecken durch Verbote und Seltsames: Stromkasten «Nicht klapsen», Klopfen unter dem Christbaum, eine brummende Wolke.
- Auslöser ist Fortschritt, nicht Wartezeit.
- Im Bericht die besten Pointen nicht verraten, aber den Weg dorthin nennen.

## Ereignisse

- **Viele und spannende (B).** Pro Gebiet vier bis sechs, alle 75 bis 150 Sekunden, 30 bis 60 Sekunden lang, nie zweimal dasselbe hintereinander.
- **Mitmachen statt zuschauen:** wetten, jagen, flüchten, reiten. Gefährliches hat eine Vorwarnung und einen sicheren Ort.
- Für alle im Raum gleich, aus der gemeinsamen Uhr (siehe `technik.md`).
- Eines darf selten und unheimlich sein («Es klopft»).

## Fähigkeiten

- Jedes Gebiet hat einen eigenen Ast und ein Sternbild: zwei pro kleine Etappe, fünf bis acht für ein grosses Gebiet, je ein bis drei Stufen.
- **Sie wirken möglichst überall,** nicht nur im eigenen Gebiet: länger gleiten, Treffer abhalten, Maulwurfsgang.
- Sichtbar erst nach dem ersten Kontakt mit der Sache. Die Bedingung `q` an ein Ereignis hängen, das man **ohne** die Fähigkeit erreicht. Sonst bleibt sie für immer versteckt.
- **Jede Fähigkeit ist beschrieben (B).** Ohne Texte machte der Skilltree zu wenig Spass. In `SKT` (`quelle/sterne.js`): ein Satz, was sie tut, mit trockener Pointe, dazu pro Stufe die wirkliche Wirkung, wo möglich mit Zahl. Unentdeckte verraten nichts.
- **Attribute und Fähigkeiten sind zweierlei (B).** Allgemeines wie Tempo, Kraft und Hunger ist ein Attribut, ausbaubar mit einem Punkt pro Stufe (`quelle/attribut.js`). Der Skilltree lehrt Neues.
- Stufe 1 ist sofort spürbar, die letzte Stufe verändert das Spiel.

## Texte und Humor

- Deutsch, Schweizer Schreibung: ss, «…», Umlaute. Schweizer Alltag: Znüni, Chilbi, Halbtax, Jass, Fondue, Grosi, Kurverwaltung.
- **Kurze, trockene Sätze. Die Pointe zuletzt.** «Leg dich nicht selber drauf. Alle legen sich selber drauf.»
- Bürokratie und Schilder sind eine sichere Quelle: «Hier ist nichts. Gezeichnet, die Direktion.» «Besetzt seit Dienstag.»
- Die Welt nimmt sich selbst nicht ernst: «Klaps Air. Wir können es auch nicht.»
- Witze gehen auf Kosten von Bürokratie, Technik, Reisenden und des Spielers. Nie auf Kosten von Herkunft, Aussehen oder der Leute eines Landes.
- Kinderfreundlich. Parodien (GTA, Avengers) sind willkommen (B), aber mit eigenen Namen, Logos und Tönen.
- Meldungen (`toast`) passen in eine Zeile auf dem Handy. Dazu Sprechblasen mit fünf bis zehn wechselnden Sprüchen pro Gruppe.
