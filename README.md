# Mitternachtswahl 3.1

Entwickelt von Maximilian Mertens

## Neu in 3.1

Farbchaos zeigt auf der Ablage die gültige Farbe mit Symbol und Farbnamen, auch nach Farbwahl, +4, Schild und Spiegel. Wählt eine helle Karte, gegebenenfalls die gewünschte Farbe oder Person und bestätigt den Zug. Die abgedunkelten Karten sind gerade gesperrt. Bei Arschloch wird auch die benötigte Anzahl gleichwertiger Karten geprüft. Busfahrer zeigt an, wer aufdeckt oder ablegen kann.

Vor jedem Duell und Bonusduell erscheinen drei Schritte. Online bestätigen die beiden Personen einzeln, am gemeinsamen Handy gibt es eine gemeinsame Bestätigung. Solange beide online sind, läuft beim Lesen kein Zugtimer. Bei einer getrennten Verbindung kann die eingestellte Automatik das Duell überspringen. Der Gastgeber kann es auch manuell überspringen.

## Vor dem Spieleabend

1. ZIP entpacken und alle 15 Dateien gemeinsam im Hauptverzeichnis des GitHub-Projekts ersetzen. Keine laufende Partie aktualisieren.
2. Auf Render eine Instanz mit „npm install“ und „npm start“ betreiben. Den erfolgreichen Deploy prüfen.
3. Hauptadresse öffnen, bei Bedarf „Nach Updates suchen“ und „Neue Version laden“ wählen. Vor dem Beitritt auf allen Handys Version 3.1 prüfen. Eine installierte App ebenfalls einmal online öffnen.
4. Eine Einladung mit zwei Handys testen. Über „Offline bereit“ erkennt ihr, ob die Ein-Handy-Spiele für einen Netzausfall bereit sind. Ein Online-Raum kann nicht in ein Offline-Spiel umgewandelt werden.

## Wenn es hakt

- Dasselbe Handy und denselben Browser verwenden. Ein zweiter Tab übernimmt die Sitzung. Bei einem Abbruch zuerst auf die Wiederverbindung warten. Beim Ausfall aller Teilnehmer pausiert die Partie. Anschließend unter „Spielleitung“ fortsetzen.
- Nach 60 Sekunden ohne Gastgeber übernimmt ein verbundener Mitspieler. Der ursprüngliche Gastgeber bekommt die Leitung bei Rückkehr mit seiner Sitzung zurück. Eine bewusste Übergabe ist dauerhaft.
- Unter „Spielleitung“ zuerst „Spiel reparieren“ versuchen. Das gleicht den Stand ab und prüft Timer. Bei Bedarf fortsetzen, einen Zug automatisch ausführen oder überspringen. Erst danach eine neue Runde beginnen oder zur Lobby wechseln. Beim Entfernen eines aktiven Kartenspielers endet die Kartenpartie.
- Unter „Spieloptionen“ den automatischen Zug ausschalten oder 15, 30, 45 oder 60 Sekunden einstellen. Standard sind 45 Sekunden. Zeitspiele, Abstimmungen und Stein, Schere, Papier haben eigene Fristen. Die Spielleitung bestätigt weiterhin die Ergebnisse.
- Unter „Anzeige & Hinweise“ lassen sich Erinnerungen, Warnung vor dem Neuladen und je nach Gerät Vollbild und Wachhalten einstellen.

## Busfahrer

Zwei bis zehn Personen spielen mit je vier Handkarten. Die Spielleitung deckt 15 Pyramidenkarten auf. Wer denselben Wert hält, kann ablegen und je nach Reihe ein bis fünf Punkte zuweisen oder passen. Nach der Pyramide fährt die Person mit den meisten übrigen Karten. Bei Gleichstand entscheidet die niedrigste gezogene Stichkarte.

Nur der Fahrer tippt höher oder tiefer. Die anderen schauen zu. Gleichstand wiederholt den Tipp, ein Fehler setzt die Strecke zurück. Fünf richtige Stationen in Folge gewinnen, der fünfte Fehler beendet die Fahrt. Keine Einstiegsfragen und kein Rad.

## Wertung und Rollen

Siege und Niederlagen stehen nebeneinander. Bei neutralen Aktionen oder Gleichstand gibt es keinen künstlichen Verlierer aus dem Spielablauf. Die Zwischenstände lassen sich ausschalten oder nach einer, drei oder fünf Wertungen anzeigen. Online gelten sie für den Raum. Am gemeinsamen Handy zählen entschiedene Abstimmungen, Duelle, Roulette und Countdown.

Zufallsrollen sind online optional. Die Spielleitung wählt Häufigkeit, mögliche Rollen und Anzeige. Glückspilz und Pechvogel beeinflussen Startkarten und haben eine Chance von einem Viertel, die Abendwertung zu verändern. Unantastbar und Verlierer bestimmen die persönliche Abendwertung. Bei Kartenspielen kann die Verteilung beeinflusst werden. Die ausgespielten Ergebnisse, Handlungen und abgegebenen Stimmen bleiben eigenständig. Aufgaben und Trinkaktionen sind freiwillig.

## Betrieb und Datenschutz

Der Server sichert geänderte Räume in kurzen Abständen im Verzeichnis MW_DATA_DIR, sonst im Arbeitsverzeichnis unter .mw-private. Die Dateien enthalten unter anderem Spieltexte, Sitzungsdaten und Karten im Klartext und müssen privat bleiben. Keine dieser Dateien ins Repository hochladen. Bei regulärem Schließen wird der Raum gelöscht, leere Räume verfallen nach etwa zwölf Stunden. Bei abruptem Abbruch können letzte Änderungen fehlen.

Bei einem Neustart mit demselben Speicher laden laufende Partien pausiert. Render verwendet standardmäßig flüchtigen Speicher. Für Wiederherstellung über Neustarts und Deployments hinweg eine persistente Disk einrichten und MW_DATA_DIR auf ein Verzeichnis darauf setzen, etwa /var/data/mitternachtswahl bei Mount /var/data. Siehe https://render.com/docs/disks. Der Server funktioniert auch ohne Disk, dann können Räume beim Neustart verloren gehen.

## Online-Kartenspiele
Die Lobby bietet drei separate Spiele außerhalb des Party-Mix. Alle erhalten ihre Hand über ihre eigene Verbindung. Farbchaos hat die Auswahl Standard, Alle Karten und Eigene Auswahl. Der Gastgeber wählt vor dem Austeilen 5, 7 (Standard), 10 oder 15 Startkarten pro Person. Bei Bedarf werden weitere vollständige Kartensätze hinzugemischt. Bei Farbchaos darf pro Zug nur eine Karte abgelegt werden. Arschloch nutzt automatisch 32 Karten bis vier oder 52 ab fünf Personen. Das Blatt lässt sich auch manuell wählen. Rangfolge und Tausch gelten ab der zweiten Partie in gleicher Besetzung. Bei Zeitüberschreitung kann der Server den Zug übernehmen. Verlässt jemand am Tisch absichtlich den Raum, geht es zur Lobby zurück. Der Gastgeber kann eine Partie über Spiel wechseln abbrechen.

## Wiedereinstieg
Bei Online-Ergebnissen öffnet „QR-Code zum Beitreten“ die Einladung. Neue Gäste spielen ab dem nächsten Rundenwechsel mit. Ein Durchgang oder eine einzelne Frage kann Teil einer längeren Runde sein. Für den Wiedereinstieg braucht ihr dieselbe Browsersitzung und einen offenen Raum.

## Einladungen
QR-Code und Link mit ?room= führen direkt zu Name und Figur. Über das Zahnrad und „Zurück zum Hauptmenü“ lässt sich die Einladung nach Bestätigung verlassen.

## Startseite
2.078 Spielkarten ergeben sich aus 1.395 unterschiedlichen Texten im allgemeinen Katalog (Decks.catalog in deck.js, inklusive Aussagen, Aufgaben und Radfeldern) und 683 unterschiedlichen Ratebegriffen in tabu.html (633 CARDS und 50 WARM26). Mehrfach verwendete Texte, private Eingaben und verbotene Hinweiswörter zählen nicht zusätzlich.

## Web-App installieren

1. Alle 15 Dateien aus der ZIP gemeinsam im Hauptverzeichnis hochladen. Der Server muss auch die fünf neuen Dateien app.webmanifest, pwa.js, icon-180.png, icon-192.png und icon-512.png ausliefern. Auf Render wie bisher npm install und npm start verwenden.
2. Nach dem Deployment die Hauptadresse in Safari öffnen. Unten muss Version 3.1 stehen. Bei alter Anzeige alle offenen Spieltabs schließen und online neu öffnen.
3. Am iPhone in Safari „Teilen“ und „Zu Home-Bildschirm hinzufügen“ wählen. Falls angeboten „Als Web-App öffnen“ aktivieren. Dann „Hinzufügen“ antippen. Unter Android in Chrome die Installation über das Menü starten.
4. Über das neue Symbol einmal mit Internet öffnen. Auf „Offline bereit“ warten, dann im Flugmodus „Ein Handy / Offline“ testen. Online-Räume brauchen eine Verbindung. Die Web-App nutzt den eigenständigen Anzeigemodus. Systemleisten können sichtbar bleiben.
5. Die Startseite und die App-Info melden Updates. Mit „Neue Version laden“ lässt sich ein bereitstehendes Update übernehmen. Die App lädt laufende Spiele nicht von selbst neu. Ein Server-Neustart beim Deployment kann laufende Online-Räume beenden.

Nur die öffentliche Oberfläche wird vorab gespeichert. Der Browser kann Speicher freigeben. Private Sammlung und Spielstände sind an den jeweiligen Browserspeicher gebunden. Beim Installieren kann ein separater Speicher entstehen. Vorhandene Browserdaten nicht löschen.

Für neue Releases auch die Version in sw.js erhöhen. Installation erfordert HTTPS oder localhost.

Anleitungen von Apple und Google

- https://support.apple.com/de-de/guide/iphone/iphea86e5236/ios
- https://support.google.com/chrome/answer/9658361?hl=de&co=GENIE.Platform%3DAndroid


## Einsteiger · 16+

Für den Einstieg gibt es 500 Karten in zehn Stapeln. Die 450 neuen Fragen und Aufgaben findet ihr unter „Allgemeine Sammlung“ im Bereich 16+ mit dem Filter „Einsteiger“. Die 50 zusätzlichen Begriffskarten stehen direkt bei „Sag’s anders!“ bereit.

- Wer würde eher, Mehrheit oder Minderheit und Ich hab noch nie haben je 50 Karten. Wählt „Zufällig ziehen“ oder „Eigene + Vorschläge“ und anschließend „Einsteiger“.
- Wahrheit oder Pflicht hat 50 Fragen und 50 Aufgaben unter „Altersgruppe“. Dort findet ihr auch im Party-Mix die Auswahl für alle enthaltenen Spiele. Das Trinkrad bleibt im Einsteiger-Mix ausgeschaltet.
- Countdown-Chaos und Risiko-Roulette haben je 50 eigene Aufgaben. Wählt das Aufgabenrad, danach „Zufällig ziehen“ und „Einsteiger“.
- Schicksalsrad und Duell haben je 50 eigene Einsteigerfelder unter „Rad auswählen“ bzw. „Duell · Rad“.
- Bei Sag’s anders unter „Allgemein“ die Schwierigkeit „Einsteiger“ wählen. Finger-Auswahl hat keine Karten und bleibt unverändert.

Unter den Aufgaben sind 30 Sportduelle. Bei einer solchen Karte zeigt das Spiel die ausgeloste Paarung. Bei einem bereits laufenden Duell treten dieselben beiden Personen zur Revanche an. Online lost der Server aus den aktiven, verbundenen Mitspielenden aus. Ihr entscheidet selbst über das Ergebnis. Die App misst keine Körperbewegungen. Jede Aufgabe ist freiwillig.

Die Einsteigerstapel sind separat. Eigene Eingaben bleiben eure Verantwortung. Es gibt keine zusätzlichen Übungsrunden.


## Neu in 2.33

- „Ich hab noch nie“ hat 25 lockere und 25 Flirt-Aussagen ab 16 sowie 50 Aussagen ab 18. Eigene Eingaben und Vorschläge funktionieren wie bei „Wer würde eher?“. Eine Person gibt jeweils eine Aussage ein, freie Plätze werden aufgefüllt. Ihr könnt passen. Die Auswertung zeigt Namen oder nur Anzahlen. Bei kleinen Gruppen kann man Antworten trotzdem erschließen. Wer „Schon gemacht“ wählt, kann einen Schluck nehmen oder die gemeinsame Aufgabe machen.
- Unter „Spieloptionen“ lassen sich Überraschungen und Bonusduelle einzeln aktivieren. Beide sind anfangs aus. Pro geeignetem Zug gilt für jeden Schalter eine eigene Chance von 15 %. Alle sehen die ausgeloste Person und die Regel. Bei „Wer würde eher?“ zählt ihre Stimme doppelt oder eine Stimme gegen sie verfällt. Die übrigen Spiele nutzen freiwillige Sonderregeln, die ihr selbst umsetzt.
- Das Duell gibt es als Spiel und als Bonus. Reaktion, Zeitgefühl und fünf Sekunden Tippen werden auf dem jeweiligen Gerät gemessen. Beim Gedächtnis zählt jede richtige Position der sieben Farben. Bei Stein, Schere, Papier gewinnt, wer zuerst zwei Siege hat. Bei gleichem Endstand entfällt das Rad. Die Gruppe vertraut den Geräten der Mitspielenden. Das Duell kann übersprungen werden.
- Im Party-Mix wählt ihr zwei bis acht Spiele und unter „Durchgänge je Spiel“ jeweils 1 bis 20 Züge. Spielblöcke laufen am Stück. Einzelzüge werden gemischt. Bei Abstimmung wählt ihr den nächsten Block aus den verbleibenden Spielen. Online habt ihr 20 Sekunden. Bei Gleichstand entscheidet das Los. Bleibt ein Spiel übrig, startet es direkt. Danach beginnt ein neuer Mix. Tabu und Finger-Auswahl bleiben separat.
- Eine gespielte öffentliche Karte hat bei der nächsten Kartenauswahl für 24 Stunden das halbe Gewicht. Favoriten werden vorher aufgewertet. Das ist keine feste Trefferquote. Beim Drehen selbst bleiben die Felder gleich wahrscheinlich. Der Browser merkt sich Kennung und Zeitpunkt, im Online-Spiel übermittelt der Gastgeber diese Angaben für die gemeinsame Auswahl an den Spielserver. Die Mitspieler erhalten die Liste nicht. Das Speichern betrifft keine privaten Kartentexte oder Antworten. Beim Löschen der Browserdaten verschwindet auch die Liste.


„18+ · Alles-Mix“ kombiniert die 16+ und 18+ Karten des gewählten Spiels. Nur für Erwachsene. Bei „Zufällig ziehen“ und „Eigene + Vorschläge“ unter Kategorie auswählen. Bei Wahrheit oder Pflicht und im Party-Mix unter Altersgruppe auswählen. Die Intensitätsauswahl für Wahrheit oder Pflicht gilt weiterhin. Für alle Karten „Alle Stufen“ wählen. Bei Countdown-Chaos und Risiko-Roulette gilt der Mix für das Aufgabenrad. Schicksalsrad und Trinkrad behalten ihre eigenen Felder. Die Karten werden aus einem gemeinsamen Stapel gezogen, ohne feste Quote.

Für einzelne Spiele wählt ihr 10 (Standard), 12, 15 oder 20 Durchgänge pro Runde. Danach geht es weiter, im Party-Mix mit dem nächsten Spiel. Bei Tabu gilt die Auswahl pro Team. Bei der Finger-Auswahl zählt nur eine abgeschlossene Ziehung.

Risiko-Roulette hat eine Niete pro Durchgang. Bei 2 / 3–4 / 5–6 / 7–8 / 9–10 Personen gibt es 9 / 12 / 16 / 20 / 25 Felder. Das anschließende Aufgabenrad behält zwölf Segmente.

Aufgabenrad für Roulette und Countdown-Chaos ab 18 Jahren. Der Hardcore-Mix enthält 100 Gruppenaufgaben, 57 Solo-Aufgaben und 3 weitere Karten mit Gruppenbezug. Beide Filter sind Teilmengen des Mixes. In Version 2.22 enthielt Hardcore alle 100 Gruppenaufgaben und 50 weitere Karten.

Bei Countdown-Chaos und Risiko-Roulette bietet „Rad nach dem Spiel“ das bisherige Aufgabenrad, das bearbeitbare Schicksalsrad oder das Trinkrad für Erwachsene. Die letzten beiden überspringen die Aufgabeneingabe. Die Wahl gilt auch im Party-Mix für diese beiden Spiele.

Das Trinkrad ist auch einzeln unter Schicksalsrad verfügbar. Jeder Dreh zeigt 12 aus 30 Feldern. Die Positionen gelten vom Platz der Person am Rad aus. Trinken ist freiwillig. Das normale Schicksalsrad behält seine eigenen Felder. Über „12 aus 79 mischen“ stellt ihr es neu zusammen.

Online einmal Namen eingeben und die vorgeschlagene Figur übernehmen, würfeln oder anpassen. Der Gastgeber tippt in jedem Spiel auf „Spiel wechseln“ und bestätigt. Die laufende Runde endet für alle. Raum, Namen, Figuren, Spielzeiten und bisherige Statistik bleiben erhalten. Dann in der Lobby das nächste Spiel wählen und starten. „Raum schließen“ beendet die gemeinsame Sitzung. Ein Serverneustart löscht aktive Räume.

Countdown-Chaos zieht für jeden Durchgang eine neue, geheime Dauer von 3.100 bis 12.000 Millisekunden. Auch beim Weitergeben bleibt dieselbe Uhr aktiv. Online kennt nur der Server das Ende. Offline steht der Endzeitpunkt im lokalen Spielstand, damit Neuladen keine neue Dauer auslöst. Die kurze Online-Ankündigung kommt davor. Ton direkt im Spiel oder über das Zahnrad einschalten. Online wird nach 1,8 Sekunden automatisch weitergegeben, wenn niemand tippt. Im Vordergrund wechseln die Pieptöne zwischen 500, 300 und 150 Millisekunden Abstand. Der Rhythmus enthält Fehlalarme und ist von der geheimen Dauer unabhängig. Dazu pulsiert ein schmaler roter Bildschirmrand. Bei deaktivierten Animationen bleibt er ruhig. Auf unterstützten Geräten gibt es kurze Vibrationsimpulse. Ton, Animationen und Vibration lassen sich einzeln über das Zahnrad steuern. Ton und Lautstärke gelten auf diesem Gerät. Online gibt es bei Ergebnissen fünf Live-Reaktionen, abschaltbar im Zahnrad.

## Online-Figuren und Siegertreppe

Beim Beitritt ist schon eine Figur ausgewählt. Über den Würfel bekommt ihr eine neue. Anpassen öffnet den Editor. Auch in der Lobby könnt ihr eure eigene Figur bis zum Spielstart ändern. Die Figur gehört zum Raum. Der bisherige Sitzungsschlüssel ermöglicht den Wiedereinstieg, solange die Sitzung besteht. Es gibt keine lokale Avatar-Sammlung.

Bei „Wer würde eher?“ zeigt die Treppe, wer die meisten Stimmen hat. Diese Person ist für die Aufgabe ausgewählt. Bei Gleichstand folgt die bisherige Entscheidung. Über den Pokal könnt ihr die Wertung der ganzen Partie auswählen. Gleiche Werte teilen sich eine Stufe. Nullwerte bleiben außerhalb der Treppe. Der Offline-Modus ist unverändert.

## Neu in 2.17

- Party-Mix mit 2 bis 8 Spielen, online in der Lobby oder offline in der Spielauswahl. Jede Runde wird zu Ende gespielt. Bei Spielblöcken zeigt die Vorschau den nächsten Block, sofern schon bekannt. Das Schicksalsrad nutzt die eingestellten Felder. Wer online ein einzelnes Spiel auswählt, verlässt den Mix.
- Wahrheit oder Pflicht mit zufälliger oder fester Reihenfolge und drei redaktionell eingeteilten Intensitäten je Altersgruppe. Standard ist reihum mit allen Stufen. Die Auswahl gilt auch im Mix.
- Der Pokal zeigt den Stand beim Öffnen, inklusive Gleichständen. Bestätigte Karten, abgeschlossene Drehungen und Abstimmungen zählen. Ein neuer Raum oder eine neue Offline-Partie startet bei null.
- Effekte und Vibration lassen sich pro Browser in den Einstellungen schalten. Herzschläge bei der Radentscheidung folgen dem Tonschalter. Die verdeckte Countdown-Zeit bleibt geheim.
- Finger-Auswahl und Sag’s anders bleiben eigenständige Offline-Spiele mit eigenen Spielabläufen.

## Update auf dem Handy

1. ZIP in der Dateien-App antippen. Den entpackten Ordner öffnen.
2. Alle 15 Dateien zusammen im Hauptverzeichnis des bisherigen GitHub-Projekts hochladen. Gleichnamige Dateien ersetzen. Keine ZIP und keinen Unterordner hochladen.
3. Änderungen auf main speichern. Auf Render die Bereitstellung prüfen, bei Bedarf Manual Deploy → Deploy latest commit. Build mit npm install, Start mit npm start. Eine Serverinstanz verwenden. Laufende Online-Räume gehen bei einem Neustart verloren.
4. Die bisherige Adresse mit Internet aufrufen und nach dem Laden erneut öffnen. Die Sammlung zeigt 3.1 an. Vor der Party die Offline-Seite im Flugmodus testen. Browserdaten behalten.

## Wahrheit oder Pflicht

Offline mindestens zwei Namen eingeben, online wie gewohnt den Raum starten. Pro Altersstufe gibt es 80 Fragen und 40 Aufgaben. Von den 240 Karten stammen 144 aus den Gruppenstapeln. Pro Altersgruppe enthält Locker 26 Fragen und 13 Aufgaben, Persönlich 29 und 14, Mutig 25 und 13. Gemeinsame Karten haben denselben Favoritenstern. Der Modus nutzt vorgegebene Karten.

Wer dran ist, tippt auf Wahrheit oder Pflicht. Antworten werden laut gegeben und nicht aufgezeichnet. Online sehen alle dieselbe Karte. Die aktive Person kann bei Zeitaufgaben den Countdown starten. Er wechselt nicht automatisch den Zug. Die aktive Person kann die Karte abschließen oder passen. Der Gastgeber kann einen Zug überspringen, auch bei einer unterbrochenen Verbindung. Nach der letzten Person startet die nächste Runde.

Bei jeder Aufgabe gilt ein Nein sofort. Fragt vor jedem Körperkontakt und macht nur weiter, solange alle Beteiligten einverstanden sind. 18+ ist ausschließlich für volljährige Gruppen.

## Allgemeine Sammlung

Unter ⚙️ → Allgemeine Sammlung stehen 1.395 verschiedene vorgegebene Karten. Die Reiter 16+ und 18+ zeigen getrennte Listen ohne PIN. „Rad“ enthält 79 Schicksalsfelder und 30 Trinkfelder. Spiel, Kategorie, Suchfeld und Sternfilter lassen sich kombinieren. Die Anzeige nennt alle zugehörigen Spiele. Die Gruppenstapel sind Teil von Flirt bzw. Hardcore und werden in der Summe einmal gezählt.

Sterne sind im selben Browser für alle sichtbar, die dieses Gerät benutzen. In der Sammlung unter „Favoriten“ lässt sich die Gewichtung ändern. Bei +50 % hat eine markierte Karte 150 Lose gegenüber 100 für eine gewöhnliche Karte. Bei +30 % sind es 130, bei +90 % sind es 190 und bei +100 % sind es 200. Neue Geräte starten mit +100 %. Gespeicherte Einstellungen bleiben erhalten. Der tatsächliche Anteil hängt von der Auswahl und der Zahl der Sterne ab. Bei gemischter Gewichtung können Karten in späteren Ziehungen wiederkommen. Innerhalb einer Ziehung gibt es keine doppelten Einträge. Ohne Bonus oder bei gleichen Gewichten wird der Stapel wie bisher durchgemischt.

Gemeinsame Online-Ziehungen verwenden die Sterne des Gastgebers. Der Server erhält die Kennungen der markierten allgemeinen Karten und den Bonus für den Raum. Die Liste wird nicht an Mitspieler verteilt. Lokale Vorschläge und „12 aus 79 mischen“ nutzen die Sterne auf dem jeweiligen Gerät. Der Bonus gilt für die Kartenauswahl. Bereits belegte Glücksradfelder bleiben beim Drehen gleich wahrscheinlich. Eigene Eingaben und die private Sammlung nehmen an der Gewichtung nicht teil.

## Eigene Ideen aufheben

Unter ⚙️ → Meine Sammlung mindestens sechs Ziffern festlegen und wiederholen. Keine leicht zu erratende PIN wählen. Die Sammlung gehört zu diesem Browser und dieser Webadresse. Auf einem neuen Handy oder in einem anderen Browser entsteht eine eigene Sammlung.

Bei der Eingabe entscheidet das Häkchen, ob ein Beitrag dauerhaft in die Sammlung kommt. Wer das Handy weitergibt, sollte das vorher allen sagen. Die Sammlung erfasst keine Namen und Stimmen. Online werden nur eigene Beiträge dieses Geräts gesammelt. Im Ein-Handy-Spiel können das Beiträge aller Anwesenden sein. Vorgegebene Karten werden beim automatischen Ziehen nicht gesammelt.

Über ⚙️ → Meine Sammlung Einträge prüfen, mit ★ markieren, bearbeiten oder löschen. Ein lokal gespeichertes Rad aus Version 2.7 lässt sich hier übernehmen. Beim Eingeben oder im Rad-Editor mit „Aus Sammlung wählen“ und PIN einen passenden Beitrag einsetzen. Erst beim Einreichen oder Rad-Speichern wird der Beitrag Teil der Partie. Ein eingesetztes Rad ersetzt den Entwurf.

Über „★ exportieren“ eine Auswahl oder über „Alle exportieren“ die angezeigte Liste als lesbare JSON-Datei sichern. Zum gemeinsamen Überarbeiten diese Datei bewusst im Chat anhängen. Die Datei enthält Klartext. Kein automatischer Versand, kein Import, keine Serverkopie der Sammlung.

## Grenzen der Privatsphäre

Die Sammlung verwendet Web Crypto über HTTPS oder localhost. Der Browser verschlüsselt jeden Beitrag mit AES-GCM und verpackt den jeweiligen Schlüssel mit RSA-OAEP. Der private Schlüssel ist mit einem aus der PIN abgeleiteten Schlüssel geschützt. Die Sammlung sperrt sich beim Verlassen der Seite und nach 90 Sekunden ohne Eingabe. Vor dem Weitergeben „Sperren“ drücken. Ohne PIN gibt es keine Wiederherstellung. Eine kurze PIN schützt nur begrenzt gegen Personen mit Zugriff auf die Browserdaten.

Der fortsetzbare Offline-Spielstand enthält aktuelle Spieltexte im Klartext bis zum Beenden über „⌂ Beenden“. Gelöschte Sammlungseinträge können weiterhin im Spielstand oder in früheren Exporten stehen. Das alte Rad aus 2.7 bleibt bis zur Übernahme separat gespeichert. Online erhält der Spielserver die eingereichten Texte für die Runde. Die Gruppe sieht die gespielten Karten und das aktive Rad. Der Zugang zur Sammlung wird durch einen Gastgeberwechsel nicht übertragen.

## Spielen

Offline ein Spiel wählen, bei Bedarf Namen übernehmen und starten. Online Raum erstellen und Link oder QR-Code teilen. In der Lobby stellt der Gastgeber die Inhalte ein. Die Kurzanleitung erscheint beim ersten Start auf dem startenden Gerät. Über „So geht’s“ lässt sie sich wiederholen.

Für Wer würde eher, Mehrheit oder Minderheit, Countdown-Chaos und Risiko-Roulette stehen eigene Eingaben, automatisches Ziehen oder eigene Eingaben mit Vorschlägen zur Wahl. Bei eigenen Fragen schreibt jede Person eine Karte. Freie Plätze werden aus „16+ · Party“ oder bei Vorschlägen aus der gewählten Kategorie ergänzt. 162 Fragen, 188 A/B-Paare und 290 gemeinsame Aufgaben. Die 18+-Kategorie bleibt separat. Online ist die Bestätigung eine Gruppenabsprache durch den Gastgeber. Enthalten ist erlaubt. Aufgaben und Trinken sind freiwillig.

Im Schicksalsrad eigene Felder bearbeiten oder 12 aus 79 mischen und das Rad speichern. Finger-Auswahl und Sag’s anders haben eigene Regeln und laufen auf einem Handy.


## Gruppenaufgaben und Räder in Version 2.17

Countdown-Chaos oder Risiko-Roulette wählen. Unter „Zufällig ziehen“ oder „Eigene + Vorschläge“ gibt es „Nur Gruppenflirts“ und „18+ · Nur Gruppenaufgaben“. 100 Gruppenflirts und 100 Gruppenaufgaben ab 18. Die erste Auswahl steckt auch in Flirt und im normalen Mix, die zweite nur im Hardcore-Stapel und in der eigenen Erwachsenen-Kategorie. Alle Beteiligten können ohne Konsequenzen passen.

Pro Durchgang gibt es zwölf verschiedene Felder. Eigene Aufgaben bleiben auf dem Rad, bis sie gezogen werden oder die Runde endet. Gleiche Texte zählen nur einmal. Im Modus „Selbst schreiben“ füllen Karten aus „Locker“ das Rad auf. Bei Zufall und Vorschlägen kommen die Ergänzungen aus der gewählten Kategorie. Die Länge ist unabhängig von der Personenzahl. Dadurch wird nicht zwangsläufig jede eigene Aufgabe gezogen.

Beim separaten Schicksalsrad werden weniger als zehn Felder für die Partie auf zwölf ergänzt. Eigene Sets mit zehn bis zwölf Feldern bleiben unverändert. Die private Sammlung behält die ursprüngliche Eingabe.

Die Kategorien sind mit 16+ und 18+ beschriftet. Der Gastgeber bestätigt für die Gruppe, dass alle für eine 18+-Kategorie volljährig sind. Dies ist eine Selbstauskunft. Eigene Texte werden nicht altersbezogen gefiltert.

Version 2.12 ergänzte 70 Gruppenflirts und 53 Gruppenaufgaben ab 18. Beide Gruppenstapel sind in den 290 Aufgaben bereits enthalten. Die Mini-Challenges ziehen aus „Locker“. Eine bereits laufende Offline-Runde kann noch zuvor gezogene Karten enthalten. Für die neue Auswahl eine neue Partie starten. Eigene Inhalte und die Sammlung bleiben erhalten.
