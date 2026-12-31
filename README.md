# Mitternachtswahl 4.3

Entwickelt von Maximilian Mertens

## Änderungen in 4.3

Die App schließt das Rollenfenster erst nach Bestätigung durch den Server. Bei einem Fehler bleibt die Auswahl erhalten. Bei „Wer würde eher?“ schützt die eigene private Rolle der Spielleitung vor allen Stimmen (Unantastbar) oder einer Stimme (Glückspilz). Diese Stimmen entfallen bei der Auswertung. Wer erst nach dem Abstimmen eine Rolle setzt, ändert keine abgeschlossene Auswertung. Bei anderen Spielen gelten weiterhin die jeweiligen Effekte auf Abendwertung und Startkarten.

## Inhalte ab 18

„18+ Only“ wählt ausschließlich vorgegebene Karten ab 18. „Alles-Mix 18+“ enthält auch Karten ab 16 und Einsteigerkarten. Eigene Eingaben bewertet die App nicht. Bei „Eigene + Mix“ gilt die Altersauswahl für die automatisch ergänzten Karten. Im Party-Mix mit „18+ Only“ verwenden die Räder die 18+-Aufgaben. Neutrale Spielregeln und Geschicklichkeitsduelle bleiben gleich. Beim einzelnen Schicksalsrad unter „Rad auswählen“ und bei Duellen unter „Spieloptionen“ das Rad „18+ Only“ wählen.

## Neu in 4.2

Alle acht Partyspiele und der Party-Mix zeigen eigene Illustrationen und Beispiele in den Spielregeln. Die Animationen lassen sich über die Einstellungen abschalten. Die Finger-Auswahl nutzt das gesamte Browserfenster. Legt je einen Finger auf und kontrolliert die erkannte Anzahl. Bei zu wenigen Kontakten alle Finger vor Ablauf anheben und mit kleineren Gruppen spielen. Zum Verlassen alle Finger anheben und „Spiele“ wählen.

## Neu in 4.1

Sag’s anders! und Finger-Auswahl zeigen vor dem Start ein Beispiel. Die Figuren und Sterne reagieren auf die Einstellung „Animationen“. Die Spiellogik ist unverändert.

## Auswahl und Einstellungen

- In der Lobby öffnet „Ändern“ die Spielauswahl. „Spielregeln“ zeigt die Anleitung erneut. Unter „Spieloptionen“ findet ihr die zusätzlichen Einstellungen. Auf kleinen Displays könnt ihr unter dem festen Startknopf weiterscrollen.
- Für „Wer würde eher?“, „Mehrheit oder Minderheit“ und „Ich hab noch nie“ wählt ihr zwischen „Zufällig“, „Eigene + Mix“ und „Eigene“. Bei „Eigene + Mix“ ergeben sieben eigene Fragen und 13 Ergänzungen zusammen 20 Durchgänge. Auch bei „Eigene“ ergänzt das Spiel fehlende Plätze mit Karten aus dem Party-Stapel.
- „16+ Mix“ enthält die Einsteigerkarten. „Alles-Mix 18+“ mischt die passenden Inhalte für das jeweilige Spiel über beide Altersgruppen. „Mehr Auswahl“ zeigt weitere Stapel. Unter „Alle Gruppen 18+“ findet ihr beim Aufgabenrad in Risiko-Roulette und Countdown-Chaos 200 Gruppenaufgaben aus beiden Altersgruppen.
- „Nur Favoriten“ verwendet in diesen fünf Spielen die Auswahl auf dem Gerät der Spielleitung. Wählt „Zufällig“ und dann „Mehr Auswahl“. Ihr braucht mindestens eine passende Markierung pro Durchgang, für die beiden Aufgabenräder jeweils zwölf. Auch die Favoritenauswahl kann 18+-Inhalte enthalten.
- Der Party-Mix verbindet bis zu acht Partyspiele. Ihr könnt die Reihenfolge mischen oder über das nächste Spiel abstimmen. Kartenspiele, Finger-Auswahl und Sag’s anders! bleiben separat.
- Die Vollbildtaste erscheint nur bei Browsern mit entsprechender Unterstützung. Die normale Browseransicht kann eigene Leisten einblenden.

## Karten und Duelle

Farbchaos zeigt auf der Ablage die gültige Farbe mit Symbol und Farbnamen, auch nach Farbwahl, +4, Schild und Spiegel. Wählt eine helle Karte, gegebenenfalls die gewünschte Farbe oder Person und bestätigt den Zug. Die abgedunkelten Karten sind gerade gesperrt. Bei Arschloch wird auch die benötigte Anzahl gleichwertiger Karten geprüft. Busfahrer zeigt an, wer aufdeckt oder ablegen kann.

Vor jedem Duell und Bonusduell erscheinen drei Schritte. Online bestätigen die beiden Personen einzeln, am gemeinsamen Handy gibt es eine gemeinsame Bestätigung. Solange beide online sind, läuft beim Lesen kein Zugtimer. Bei einer getrennten Verbindung kann die eingestellte Automatik das Duell überspringen. Der Gastgeber kann es auch manuell überspringen.

## Vor dem Spieleabend

1. ZIP entpacken und alle 15 Dateien gemeinsam im Hauptverzeichnis des GitHub-Projekts ersetzen. Keine laufende Partie aktualisieren.
2. Auf Render eine Instanz mit „npm install“ und „npm start“ betreiben. Den erfolgreichen Deploy prüfen.
3. Hauptadresse öffnen, bei Bedarf „Nach Updates suchen“ und „Neue Version laden“ wählen. Vor dem Beitritt auf allen Handys Version 4.3 prüfen. Eine installierte App ebenfalls einmal online öffnen.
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
2. Nach dem Deployment die Hauptadresse in Safari öffnen. Unten muss Version 4.3 stehen. Bei alter Anzeige alle offenen Spieltabs schließen und online neu öffnen.
3. Am iPhone in Safari „Teilen“ und „Zu Home-Bildschirm hinzufügen“ wählen. Falls angeboten „Als Web-App öffnen“ aktivieren. Dann „Hinzufügen“ antippen. Unter Android in Chrome die Installation über das Menü starten.
4. Über das neue Symbol einmal mit Internet öffnen. Auf „Offline bereit“ warten, dann im Flugmodus „Ein Handy / Offline“ testen. Online-Räume brauchen eine Verbindung. Die Web-App nutzt den eigenständigen Anzeigemodus. Systemleisten können sichtbar bleiben.
5. Die Startseite und die App-Info melden Updates. Mit „Neue Version laden“ lässt sich ein bereitstehendes Update übernehmen. Die App lädt laufende Spiele nicht von selbst neu. Ein Server-Neustart beim Deployment kann laufende Online-Räume beenden.

Nur die öffentliche Oberfläche wird vorab gespeichert. Der Browser kann Speicher freigeben. Private Sammlung und Spielstände sind an den jeweiligen Browserspeicher gebunden. Beim Installieren kann ein separater Speicher entstehen. Vorhandene Browserdaten nicht löschen.

Für neue Releases auch die Version in sw.js erhöhen. Installation erfordert HTTPS oder localhost.

Anleitungen von Apple und Google

- https://support.apple.com/de-de/guide/iphone/iphea86e5236/ios
- https://support.google.com/chrome/answer/9658361?hl=de&co=GENIE.Platform%3DAndroid


