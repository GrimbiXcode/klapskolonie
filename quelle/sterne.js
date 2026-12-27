// ═════════ Skilltree: Was jede Fähigkeit tut ═════════
// SKT[Kürzel]=[Beschreibung, Stufe 1, Stufe 2, …]. Die Zahlen stammen aus dem Code (rk('kürzel')): Wer dort etwas ändert, ändert es auch hier.
// Beschreibung höchstens 100 Zeichen, Stufe höchstens 62, sonst reicht der Platz auf dem Handy nicht. test/sterne.mjs prüft das.
const SKT={
 // Eis
 bau:['Baut Rutschen aus Eis. Eine Baubewilligung hat noch nie jemand verlangt.','Eine Rutsche, 25 Meter lang','Zwei Rutschen, je 50 Meter','Drei Rutschen, je 80 Meter'],
 dieb:['Steine aus fremden Nestern holen. Du nennst es Ausleihen.','Schneller klauen, 5 Steine tragen','Kaum ist er da, ist er weg. 7 Steine tragen'],
 schnee:['Klapst du ins Leere, fliegt ein Schneeball. Das Leere hat angefangen.','Schneebälle werfen','Schneebälle fliegen weiter und treffen härter'],
 schleich:['Auf Zehenspitzen. Pinguine haben welche, man muss nur suchen.','Wachen sehen dich 2 Meter später','Wachen sehen dich 4 Meter später'],
 // Wasser
 fed:['Du kannst schwimmen. Für einen Pinguin war es langsam Zeit.','Das Meer gehört dir'],
 spurt:['Klapsen unter Wasser gibt einen Schub. Der Orka hasst das.','Schub alle 1,9 Sekunden','Schub alle 1,2 Sekunden, und er hält länger'],
 sonar:['Beim Schwimmen siehst du Fische und Orka auf der Karte. Der Orka sieht dich auch ohne Karte.','Echolot auf der Karte, zeigt auch Versunkenes'],
 welle:['Höher aus dem Wasser springen. Die Landung ist Privatsache.','Höhere Sprünge','Noch höher. Möwen beschweren sich'],
 orkaf:['Ein beschenkter Orka bleibt länger dein Freund. Danach hat er wieder Hunger.','Freundschaft für 105 Sekunden','Freundschaft für 135 Sekunden'],
 // Familie
 akro:['Saltos und Schrauben. Wichtig ist, was zuletzt unten ist.','Schneller drehen, 20 % mehr Punkte','Noch schneller, 40 % mehr Punkte','Fast doppelt so schnell, 60 % mehr Punkte'],
 schna:['Mehr Fisch im Schnabel. Reden geht dann nicht mehr. Das ist beiden recht.','4 Fische tragen','6 Fische tragen'],
 charm:['Zehn Steine, ein Fisch, ein Balzruf. So romantisch wird es nie wieder.','Mit Fisch einen Partner ins Nest rufen'],
 sorge:['Das Ei schlüpft früher, und die Küken schreien später nach Essen.','Ei in 40 statt 50 Sekunden, weniger Hunger','Ei in 30 Sekunden, nur halb so viel Hunger'],
 ausflug:['Die Küken watscheln dir hinterher. «Sind wir schon da?»','Die ganze Familie kommt mit'],
 wache:['Wer deine Steine klaut, bekommt es mit deinem Partner zu tun.','Jeder dritte Dieb fliegt','Zwei von drei Dieben fliegen'],
 // Forschung
 promi:['Forscher kommen von weither, um dich zu fotografieren. Bitte die linke Seite.','Fans ab 18 Metern, mehr Erfahrung pro Foto','Fans ab 22 Metern, noch mehr Erfahrung','Fans ab 26 Metern. Autogramme nur mit Fuss'],
 kaffee:['In der Station Kaffee kochen. Ein Schluck, und du rennst wie gestochen.','42 Sekunden lang zittrig und schnell','64 Sekunden. Das Auge zuckt','86 Sekunden. Du hörst Farben'],
 foto:['Mit der Kamera um den Hals knipst du selber. Die Forscher sind verwirrt.','Fotos machen','Mit Zoom auf alles, was weit weg ist'],
 drohne:['Flieg die Drohne der Forscher. Sie suchen noch die Anleitung.','55 Sekunden Akku','80 Sekunden Akku'],
 entf:['Geschenkband, Seile, Sand, Abwasch: Du kommst überall schneller heraus.','10 statt 14 Mal strampeln','6 Mal strampeln. Das Band schämt sich'],
 // Tiefe
 leucht:['Du leuchtest in der Tiefe. Schlafen kann daneben niemand mehr.','Ein Nachtlicht mit Schnabel','Eine Stehlampe mit Schnabel'],
 strom:['In der Meeresströmung mitreisen. Kein Billett, keine Kontrolle.','Strömungen tragen dich schneller','Noch schneller','So schnell, dass die Fische hupen'],
 blase:['Unter Wasser baust du mit der Bautaste eine Luftblase zum Atmen.','Blase für 23 Sekunden','Grössere Blase für 32 Sekunden','Riesenblase für 41 Sekunden, fast ohne Pause'],
 perle:['Mehr Perlen tragen. Die Muscheln wissen von nichts.','5 Perlen tragen','7 Perlen tragen'],
 reiter:['Seepferde hören auf dich. Sie tun jedenfalls so.','14 % schneller reiten','29 % schneller reiten','43 % schneller. Das Pferd fragt nach Lohn'],
 stein:['Wer versteinert ist, sprengt sich schneller frei. Statuen macht das neidisch.','11 statt 15 Mal rütteln','7 Mal rütteln'],
 // Berg
 kante:['Skier haben Kanten. Ab jetzt weisst du, wofür.','Engere Kurven, besser bremsen','Noch engere Kurven','Du fährst wie auf Schienen. Ohne Schienen'],
 hocke:['Klein machen, Bauch einziehen, schneller werden. Bremsen ist ein anderer Kurs.','14 % weniger Luftwiderstand','28 % weniger Luftwiderstand','42 % weniger. Der Wind gibt auf'],
 luft:['Auf Skiern höher abspringen. Oben ist die Aussicht besser.','Höhere Sprünge','Noch höhere Sprünge','Flugsicherung bitte vorher anrufen'],
 tabl:['Mehr Essen aus der Berghütte balancieren. Bezahlt ist davon nichts.','3 Speisen tragen','5 Speisen tragen'],
 schleu:['Essen fliegt weiter. Das Fondue auch.','Ein Viertel mehr Wurfkraft','Halb so viel Wurfkraft obendrauf'],
 raupe:['Mit der Pistenraupe schneller fahren. Die Piste ist nachher schlechter.','Ein Viertel schneller, wendiger','Um die Hälfte schneller, noch wendiger'],
 lawi:['Reite auf der Lawine. Alle anderen rennen in die Gegenrichtung.','Mitreiten für 100 Punkte pro Sekunde','140 Punkte pro Sekunde'],
 gross:['Die Kugel der Pistenraupe wächst und sammelt Leute ein. Sie wollten sowieso runter.','Grössere Kugel, Platz für 10 Leute','Noch grösser, Platz für 13 Leute','Platz für 16 Leute. Sie singen'],
 // Strand
 creme:['Faktor Frack. Du wirst in der Sonne langsamer heiss.','22 % länger kühl','44 % weniger Hitze','66 % weniger Hitze. Du glänzt wie ein Aal'],
 tuch:['Badetücher unter Schlafenden wegziehen. Beim Segeln fliegst du damit auch schneller.','In einer Sekunde weg','In zwei Dritteln einer Sekunde weg','Weg, bevor der Traum zu Ende ist'],
 burg:['Sandburgen schneller bauen und mehr Muscheln tragen. Die Flut bleibt unbeeindruckt.','Schneller bauen, 10 Muscheln','Noch schneller, 12 Muscheln','Mehr als doppelt so schnell, 14 Muscheln'],
 roll:['Rollschuhe unter Kontrolle. Die Leute auf der Promenade weniger.','Schneller, wendiger, höhere Sprünge','Noch etwas mehr von allem','Noch mehr. Knieschoner gibt es keine'],
 surf:['Länger auf der Welle bleiben, auch wenn sie dich nicht mehr will.','Wendiger, der Schaum verzeiht mehr','Noch wendiger, noch mehr Geduld','Die Welle fragt, ob sie absteigen darf'],
 schme:['Beim Volleyball fliegt dein Ball schneller. Der Gegner schaut ihm nach.','Bälle 9 % schneller drüben','Bälle 18 % schneller drüben'],
 jet:['Mehr Tempo auf dem Jetski. Die Badezone ist eine Empfehlung.','15 % schneller','30 % schneller'],
 hai:['Im Haifischkostüm schwimmst du schneller, und die Panik hält länger. Alles nur Stoff.','27 Sekunden Haialarm','32 Sekunden Haialarm'],
 // Stadt
 mant:['In Herrn Müllers Mantel grüssen dich die Leute. Herr Müller wird selten gegrüsst.','Sie grüssen von weiter weg, mehr Erfahrung','Sie grüssen über die halbe Strasse'],
 fede:['Betten, Markisen, Heuhaufen: Alles wirft dich höher.','9 % mehr Schwung','18 % mehr Schwung','27 % mehr. Die Hausverwaltung schreibt dir'],
 rohr:['WC-Reisen mit Ziel. Bisher hat die Spülung entschieden.','Du kommst dort heraus, wo du hinschaust'],
 laib:['Käselaib reiten, mit Lenkung. Der Käse ist einverstanden.','Schneller und besser zu lenken','Noch schneller, noch besser','25 Meter pro Sekunde. Auf Käse'],
 zwer:['Gartenzwerge folgen dir und klapsen Passanten. Sie haben lange gewartet.','9 Zwerge folgen, und sie klapsen mit','12 Zwerge. Es ist jetzt ein Verein'],
 kueh:['In der Kochshow bleibt mehr Zeit, und die Flamme verzeiht mehr. Die Jury nicht.','20 Sekunden mehr Zeit','40 Sekunden mehr Zeit'],
 // Rucksack
 ruck:['Endlich Taschen. Ein Frack hat nur welche zur Zierde.','4 Fächer','7 Fächer','10 Fächer. Etwas darin bewegt sich'],
 pack:['Alles passt rein, wenn man sich draufsetzt.','Mehr pro Fach, ein voller Rucksack bremst weniger','Noch mehr pro Fach, bremst fast nicht mehr'],
 kuehl:['Glace schmilzt nicht mehr. Bei grossem Hunger frisst du von selbst einen Fisch.','Kühl, dunkel, riecht nach Fisch'],
 werk:['Schaufel und Saugglocke im Griff. Ein Diplom gab es nicht.','Schneller graben, Saugglocke fliegt 28 Meter','Noch schneller, Saugglocke fliegt 36 Meter'],
 kipp:['Rucksack auskippen, und alle ringsum fliegen um. Aufräumen musst du selber.','Alles raus, alle um','Noch weiter raus, noch mehr Leute um'],
 // Alp
 geis:['Geissen reiten. Lenken ist ein Gespräch.','15 % schneller, höhere Sprünge','30 % schneller, noch höhere Sprünge','45 % schneller. Die Geiss jodelt'],
 murm:['Die Murmeltiere haben dir den Plan gezeigt. Er war verkehrt herum.','Du kommst aus dem Bau, wo du hinschaust'],
 schw:['Beim Schwingen stehst du fester und schiebst härter. Sägemehl inbegriffen.','14 % weniger Rückstoss, mehr Kraft','28 % weniger Rückstoss, noch mehr Kraft','42 % weniger. Der Muni nickt dir zu'],
 kufe:['Der Hornschlitten wird schneller. Bremsen hatte er nie.','Bis 27 Meter pro Sekunde','Bis 30 Meter pro Sekunde','Bis 33 Meter pro Sekunde. Gute Reise'],
 urkl:['Klapse hoch in der Luft: Du sausest hinunter, und unten bebt die Erde.','Beben im Umkreis von 6 Metern','Beben im Umkreis von 8 Metern','Beben im Umkreis von 10 Metern'],
 // Amt
 tarn:['Agenten erkennen dich später. Auf dem Foto ist ein Dachs.','Sie erkennen dich ab 7 Metern','Sie erkennen dich ab 5,5 Metern','Erst ab 4 Metern. Dachs müsste man sein'],
 lore:['Loren fahren schneller. Geprüft hat sie zuletzt niemand.','Bis 20 Meter pro Sekunde','Bis 23 Meter pro Sekunde, höhere Sprünge','Bis 26 Meter pro Sekunde. Köpfe einziehen'],
 papp:['Verhaftet wird manchmal nur dein Pappkamerad. Er sagt nichts aus.','Bei jeder vierten Verhaftung','Bei jeder zweiten Verhaftung','Bei vier von fünf Verhaftungen'],
 russ:['Dein Klaps staubt und trifft auch die daneben. Sie standen halt daneben.','Trifft bis zu 2 Leute','Trifft bis zu 3 Leute','Trifft bis zu 4 Leute, auch weiter weg'],
 leic:['Du fällst langsamer. Die Schwerkraft hat deinen Antrag bewilligt.','11 % weniger Schwerkraft','22 % weniger Schwerkraft','34 % weniger. Bitte festhalten'],
 // Klaps City
 lenk:['Gekaperte Wagen fahren schneller. Der Sitz ist zu tief, die Musik zu laut.','7 % schneller','14 % schneller','21 % schneller. Rückspiegel überflüssig'],
 blech:['Dein Wagen hält mehr aus. Schön war er vorher schon nicht.','20 % weniger Schaden','40 % weniger Schaden','60 % weniger Schaden'],
 lack:['Die Seesterne verlieren dich schneller. Du bist nur ein Pinguin in einem Sportwagen.','Sterne verblassen ein Drittel schneller','Sterne verblassen zwei Drittel schneller','Sterne verblassen fast doppelt so schnell'],
 waff:['Die Bordwaffen laden schneller. Hupe, Glace und Golfbälle zählen auch.','16 % schneller geladen','32 % schneller geladen','Fast doppelt so schnell geladen'],
 gesch:['Deine Geschäfte werfen mehr ab. Womit, fragt niemand.','25 % mehr Einnahmen','50 % mehr Einnahmen','75 % mehr. Das Steueramt grüsst'],
 // Helden
 schub:['In der Luft nochmals springen. Der Schub kommt aus der Dose, nicht vom Fondue.','Ein Luftsprung','Zwei Luftsprünge','Drei Luftsprünge'],
 deck:['Klapse in die Ferne, und dein Deckel fliegt. Er springt von Kopf zu Kopf und kommt zurück.','Trifft bis zu 3 Leute','Trifft bis zu 4 Leute','Trifft bis zu 5 Leute. Pling'],
 wut:['Nach sieben Klapsen in einer Kette wirst du wütend. Dann trifft jeder Klaps alle ringsum.','8 Sekunden Klapswut','10 Sekunden Klapswut','12 Sekunden Klapswut'],
 held:['Aus grosser Höhe auf ein Knie landen. Alle ringsum fallen um, dein Knie später.','Druckwelle wirft bis zu 5 Leute um','Grössere Druckwelle für 7 Leute','Noch grösser, für 9 Leute'],
 team:['Fünf Klapse in einer Kette, und die Abklatscher eilen herbei. Sie waren gerade beim Znüni.','Kommen frühestens alle 63 Sekunden','Kommen frühestens alle 51 Sekunden','Kommen frühestens alle 39 Sekunden'],
 ruf:['Hoch in der Luft den Dosenanzug rufen. Er kommt in Einzelteilen.','Etwas über halb geladen, alle 75 Sekunden','Drei Viertel geladen, alle 50 Sekunden'],
 port:['Klapst du ins Leere, trifft es irgendwo jemanden. Der weiss bis heute nicht, warum.','Alle 13 Sekunden','Alle 10 Sekunden','Alle 7 Sekunden'],
 // Grube
 spitz:['Panade abbauen wie die Grossen. Zahnarzt braucht ein Schnabel keinen.','Zwei Klapse pro Brocken statt drei','Zwei Brocken auf einmal tragen','Öfter goldene Brocken'],
 panz:['Die Panade am Leib hält Treffer ab. Du riechst nach Mittagessen.','Kruste hält 30 Sekunden länger','Eine Minute länger, hält zwei Treffer ab'],
 grubl:['Dein Helmlicht reicht länger. Im Dunkeln kaut etwas.','60 Sekunden Licht, etwas heller','82 Sekunden, und die Adern glühen im Fels','104 Sekunden, die Adern glühen stärker'],
 sprengm:['Ducken und springen: Unter den Füssen geht eine Ladung los. Leute ringsum auch.','Alle 11 Sekunden in die Luft','Höher hinauf, alle 8 Sekunden'],
 weich:['Weichen aus der Lore umklapsen, früher als alle anderen. Abbiegen ist Charaktersache.','Auf 42 statt 26 Meter','Auf 58 Meter'],
 maulw:['Bauchtaste halten: Du gräbst dich durch den Boden. Wo du auftauchst, fällt jemand um.','Kurz unter der Erde','Länger und schneller unter der Erde'],
 // Reisen
 vielf:['Du sinkst langsamer, ob mit oder ohne Badetuch. Meilen gibt es keine.','Etwas länger in der Luft','Noch länger in der Luft','Die Möwen fragen nach dem Weg'],
 handg:['Schneller auf dem Gepäckband, und Zöllner Zumstein lässt deine Fische in Ruhe.','25 % schneller auf dem Band, Fische sicher','50 % schneller. Umgeklapst verlierst du keine Steine'],
 // Tokoro
 quell:['Essen macht dich kurz gross. Das stand auf der Packung, aber auf Japanisch.','Ein Drittel grösser, 11 Sekunden','Um die Hälfte grösser, 16 Sekunden','Noch grösser, 21 Sekunden. Klaps trifft ringsum'],
 puenk:['Etwas verpasst? Dann rennst du 6 Sekunden lang wie der Teufel hinterher.','60 % schneller hinterher','Dazu einmal in der Luft nachspringen'],
 kauto:['Ein Taschenautomat. Er brummt nachts und wirft ab und zu etwas Essbares aus.','Alle 90 Sekunden ein Imbiss','Alle 60 Sekunden ein Imbiss'],
 klapz:['Nach einem Treffer die letzten Sekunden zurückspulen. Es ist nie passiert.','Alle 20 Sekunden nochmals von vorn','Alle 12 Sekunden, und jetzt fällt der andere'],
 stapf:['Lande aus der Höhe, und alle ringsum hüpfen. Du wiegst fünf Kilo.','Ab dreieinhalb Metern Höhe','Schon ab zwei Metern, für mehr Leute'],
 einge:['Bauchplatscher ins kalte Wasser, und du gehst ein. Wie der gute Pullover.','15 Sekunden winzig','25 Sekunden winzig','40 Sekunden, und ein Mitspieler geht mit ein'],
 kitzk:['Manchmal kitzelt dein Klaps. Dann klapst sich das Opfer selber.','Jeder zehnte Klaps kitzelt','Jeder fünfte Klaps kitzelt'],
 // Drunten
 bumer:['Klapst du ins Leere, fliegt ein Bumerang. Er kommt zurück. Schau hin.','Fliegt 10 Meter weit','Fliegt 16 Meter weit, und du fängst ihn von selbst'],
 beute:['Ein Beutel wie beim Känguru. Das Känguru hat nachgefragt.','2 Steine und 2 Fische mehr tragen','4 Steine und 4 Fische mehr tragen'],
 kopfu:['Bauchtaste in der Luft: Du fällst nach oben. Unten kommt später.','1,2 Sekunden nach oben fallen','2 Sekunden nach oben fallen'],
 emuru:['Wer dich umwirft, den überrennt ein Emu. Es fragt nicht nach dem Grund.','Höchstens alle 40 Sekunden','Höchstens alle 20 Sekunden'],
 wellr:['Bäuchlings übers Wasser flitzen, solange du schnell bist. Nicht nachdenken.','Mit viel Anlauf','Schon mit wenig Anlauf'],
 // Fliegen
 flug:['Du kannst alles. Also fast. In der Luft Springen halten, dann fliegst du.','Du fliegst. Kurz','Jede Stufe trägt dich etwas länger']};
