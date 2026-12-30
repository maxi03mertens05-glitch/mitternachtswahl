# Mitternachtswahl – Version 2.0

Partyspiel mit **zwei Spielwegen**:

## 🌐 Online – jeder mit eigenem Handy

Die bisherige Mehrspieler-Version bleibt erhalten: Raumcode/QR-Code, zwei bis zehn Personen, anonyme Fragen, A/B-Abstimmungen, Countdown-Chaos, Risiko-Roulette und Schicksalsrad. Benötigt einen laufenden Node.js-Server (Render).

## 📱 Ein Handy – Offline-Edition (neu)

- **Eine bis zehn Personen auf einem einzigen Handy.** Jeder gibt seinen Spielernamen ein. Bei anonymen Fragen oder Abstimmungen erscheint ein neutraler „Handy weiterreichen“-Bildschirm; erst die betreffende Person öffnet ihren Eingabebildschirm.
- **Alle fünf Spielmodi lokal:** „Wer würde eher?“ mit Auswertung und Stein-Schere-Papier bei Gleichstand, „Mehrheit oder Minderheit“ mit namentlicher A/B-Auswertung, „Countdown-Chaos“ mit verborgenem Countdown und Challenge-Rad, „Risiko-Roulette“ mit sechs Feldern und Niete sowie „Schicksalsrad“ mit animiertem Rad.
- **Auch allein möglich:** Ein Name reicht aus, um z. B. das Schicksalsrad oder Risiko-Roulette zu nutzen. Gruppenmodi sind besonders ab zwei Personen sinnvoll.
- **Keine Verbindung zum Spielserver:** Fragen, Stimmen, Namen und Spielstand werden ausschließlich auf diesem Handy gespeichert (`localStorage`). Ein Serverabsturz unterbricht diese Offline-Partie nicht.
- **Frei wählbare Zeiten:** Abstimmung 15/30/45/60/90 Sekunden **pro Person**, Stein-Schere-Papier 10/15/20/30 Sekunden **pro Person**, verdeckter Countdown 20/30/45/60/90 Sekunden. Anders als beim Online-Modus bekommt beim Weiterreichen jede Person ihre eigene Abstimmungszeit.
- **Runden ohne Lobby-Rückkehr:** Nach jeder Frage kommt sofort die Auswertung; „Nächste Frage“ bzw. „Nächste Runde“ setzt die Partie fort.
- **Sounds:** Ein/Aus auf dem Handy, mit synthetisch erzeugten Klängen ohne externe Audiodateien.

### Offline einrichten (iPhone)

1. Die aktualisierte Webseite **einmal mit Internet öffnen**: `https://mitternachtswahl.onrender.com/offline.html` oder auf der Startseite **„Ein Handy / Offline“** wählen.
2. Nach dem Laden die Seite nochmals öffnen, damit der Service Worker vollständig aktiv ist. Optional über Safari → Teilen → **Zum Home-Bildschirm** hinzufügen.
3. **Test:** Flugmodus anschalten, Seite erneut öffnen und ein Ein-Handy-Spiel starten. Der Offline-Spielstand bleibt auf demselben Gerät gespeichert, solange die Websitedaten nicht gelöscht werden.

**Einschränkungen:** Der Offline-Modus ist eine **eigene Partie**; er übernimmt einen laufenden Online-Raum nicht automatisch. Bei erstmaligem Öffnen, leerem Browsercache oder gelöschten Websitedaten ist Internet zum Laden nötig. Geräusche und Timer im Hintergrund können je nach Browser eingeschränkt sein. Speicherdaten gehen beim Löschen der Browserdaten verloren; die Offline-Seite ist keine dauerhafte Datenbanksicherung. Nur der Ein-Handy-Modus funktioniert ohne Server, **nicht** das Mehrspieler-Synchronisieren.

## Deployment (GitHub und Render)

Das ZIP enthält **sechs Dateien direkt im Hauptverzeichnis**:

- `index.html` – ursprüngliche Online-Oberfläche mit Offline-Modus-Link
- `offline.html` – vollständige unabhängige Ein-Handy-Spieloberfläche
- `sw.js` – Offline-Zwischenspeicher für die HTML-Seiten
- `server.js` – bisheriger Online-Server plus Routen für Offline-Seite und Service Worker
- `package.json` – Version 2.0, gleiche Node-Abhängigkeiten
- `README.md` – Dokumentation

Ersetze `index.html`, `server.js`, `package.json`, `README.md` im bestehenden GitHub-Repository und lade **zusätzlich** `offline.html` und `sw.js` hoch. Nach dem **Commit** auf Render **Manual Deploy → Deploy latest commit** ausführen, falls Auto-Deploy deaktiviert ist. Niemals „Rollback“ auswählen, wenn die neue Version veröffentlicht werden soll.

Bestehende URL: `https://mitternachtswahl.onrender.com`

## Tests

- `node --check server.js` und JavaScript-Syntaxprüfung der HTML-Skripte.
- Node.js-Simulation für Offline-Spielabläufe: Wer/Mehrheit, Stein-Schere-Papier, Countdown-Chaos, Roulette, Glücksrad, Solomodus, lokaler Spielstand.
- Service-Worker-Simulation für das Zwischenspeichern und Offline-Ausliefern der Seite.
- **Noch offen:** End-to-End-Test in Safari/iOS, Browser-Cache-Verhalten unter echten Flugmodusbedingungen, Online/Offline-Wechsel unter realen Netzproblemen. Der Server konnte in dieser Umgebung nicht mit `npm install` ausgeführt werden, da die Node-Abhängigkeiten hier nicht aus dem Internet installiert werden konnten.

Alle Challenge- oder Trinkaktionen sind freiwillig; eine alkoholfreie Alternative oder Überspringen ist jederzeit möglich.
