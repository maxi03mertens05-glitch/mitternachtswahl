# Mitternachtswahl – Version 1.9

Silvester-Partyspiel für **2 bis 10 Handys** im selben Raum. Die Webseite wird auf einem Node.js-Server mit Socket.IO betrieben. Es gibt fünf Spielmodi:

1. **Wer würde eher?** – Jeder schreibt eine anonyme Frage. Alle stimmen für eine Person ab, danach folgen die Ergebnisplatzierungen. Bei Gleichstand gibt es Stichwahl bzw. Stein-Schere-Papier.
2. **Mehrheit oder Minderheit** – Jeder reicht zwei Auswahlmöglichkeiten A/B ein; anonyme Abstimmung, danach namentliche Auswertung: Mehrheit grün, Minderheit rot, bei Gleichstand niemand verloren.
3. **Countdown-Chaos** – Jeder reicht eine freiwillige Challenge ein. Die Dauer wird vorher angekündigt, danach läuft ein unsichtbarer Countdown. Der aktuelle Spieler gibt den Zug weiter; nach dem Ende dreht sich für alle dasselbe animierte Glücksrad.
4. **Risiko-Roulette** – Sechs verdeckte Felder mit genau einer zufälligen Niete. Die Spieler decken reihum ein Feld auf. Wer die Niete erwischt, wird rot angezeigt und erhält eine zufällige Challenge über das synchron laufende Glücksrad. Sichere Felder bleiben sichtbar; eine fehlende Eingabe wird nach 15 Sekunden automatisch ersetzt. Verbrauchte Challenges werden nicht wiederverwendet.

5. **Schicksalsrad (NEU)** – Ein eigenständiges, animiertes Glücksrad ohne Frage oder Challenge-Eingabe. Sechs Felder: „Du bist dran“, „Alle außer dir“, „Freilos“, „Wähle einen Mitspieler“, „Mini-Challenge“ und „Noch mal drehen“. Der Gastgeber startet jeden Dreh; der Server wählt das Feld und alle Handys sehen dieselbe Animation (5,2 Sekunden). Bei „Wähle einen Mitspieler“ darf die drehende Person oder der Gastgeber einen anderen aktiven Spieler bestimmen. Mini-Challenges kommen aus einem kleinen integrierten Pool und sind freiwillig. Nach jedem Ergebnis geht es auf Knopfdruck zur nächsten Person; nach jedem Spieler eine neue Runde, ohne Lobby.

## Neu in Version 1.9: Schicksalsrad pur

- **Direkter Start:** Der Gastgeber wählt in der Lobby „Schicksalsrad“ und startet den Raum. Es sind keine Fragen oder Aufgaben nötig.
- **Alle sehen dasselbe Rad:** Der Server bestimmt das Feld. Browser zeigen denselben Dreh; kleine Verzögerungen durch Netzverbindungen sind möglich.
- **Sechs feste Felder:** Bei „Noch mal drehen“ darf dieselbe Person erneut drehen; bei „Wähle einen Mitspieler“ wird ein Name ausgewählt.
- **Bestehende Sounds:** Sounds für die Drehung, das Ergebnis und alle Buttons. Auf jedem Handy vollständig stummschaltbar.
- **Freiwilligkeit:** Spielaktionen, auch Trinkaktionen, sind freiwillig und können alkoholfrei oder mit einer harmlosen Aufgabe ersetzt werden.

## Seit Version 1.8: Sounds überall

- **Kurzer Tastenton für jede Schaltfläche** (auch im Menü).
- Eigene Effekte für Raumbeitritt, neue Spieler, Fragen-/Challenge-Eingabe, Stimmen, Rundenstart, Ergebnisse, Gleichstände und Stein-Schere-Papier.
- Weitere Effekte für Countdown, Weitergeben, Roulette-Felder, Niete, Glücksrad und ausgewählte Challenge.
- **Alle Sounds an/aus** ist auf der Startseite, auf jeder Spielseite und im Raum-Menü verfügbar. Die Stummschaltung schaltet **auch Klicks und Timer-Töne** aus. Die Auswahl gilt **nur für das jeweilige Handy**.
- **iPhone-Hinweis:** Jeder muss den Sound einmal per Tap einschalten; Browser erlauben Hintergrundton nicht ohne diese Interaktion. Auch bei aktiven Sounds sind kleine Timing-Unterschiede zwischen Handys möglich.

## Spielprinzip

Nach jeder Frage folgt sofort eine Auswertung, und der Gastgeber startet die nächste Frage. Am Rundenende reicht jede Person wieder eine neue Frage oder Challenge ein; niemand muss den Raum neu erstellen. Moduswechsel gelten ab der nächsten Runde. Raumcodes, QR-Beitritt, Wiederverbindung und Raum verlassen/schließen bleiben erhalten. Alle Aufgaben sind freiwillig; eine alkoholfreie Alternative ist möglich.

## Update am iPhone über GitHub

1. `mitternachtswahl-update-1-9.zip` entpacken.
2. Im **bestehenden** GitHub-Repository **mitternachtswahl** diese Dateien im **Hauptordner** ersetzen: `index.html`, `server.js`, `package.json`, `README.md`.
3. Mit **Commit changes** bestätigen. Die automatische Veröffentlichung auf Render prüfen.
4. Vorhandener Spiellink: https://mitternachtswahl.onrender.com

Das ZIP enthält keine zusätzliche `public`-Ebene. Das Repository **nicht löschen**. `server.js` muss HTML aus dem Repository-Hauptordner bereitstellen.

## Lokal ausführen / Tests

Node.js 18+, `npm install`, `npm start`; danach `http://localhost:3000` öffnen.

Die Serverlogik und HTML-Funktionen wurden automatisiert in simulierten Spielsituationen getestet (Spielmodi, Roulette-Auswahl, Niete, Challenge-Rad, Audio-/Mute-Schalter). Vor der Party mindestens zwei reale Handys inklusive Browser-Sound testen. Ein Serverneustart entfernt laufende Räume, da diese derzeit nur im Arbeitsspeicher gespeichert sind.
