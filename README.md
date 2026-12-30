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


## Version 2.2 – Übersichtliches Menü

- Startseite zeigt zuerst **Online spielen** oder **Ein Handy / Offline**.
- Auf Online-Spiel klicken, um Raum erstellen oder beitreten aufzurufen. Ein vorhandener Einladungslink öffnet weiterhin direkt die Online-Beitrittsseite.
- ⚙️ Zahnrad oben rechts öffnet die Geräuschsteuerung. Im Online-Raum kann der Gastgeber dort zusätzlich Spielmodus, Abstimmungszeit, Stein-Schere-Papier-Zeit und Countdown-Zeit einstellen.
- Das Raum-Menü enthält weiterhin Einladungslink, QR-Code (aufklappbar), Verlassen und Schließen.
- In der Offline-Version sind die Zeiten ebenfalls hinter ⚙️ und auf der Spielvorbereitung über einen Einstellungsbutton erreichbar.
- Der Service Worker wurde auf v2.2.0 aktualisiert, damit die neue Version offline zwischengespeichert werden kann.
- Das ist weiterhin **eine getrennte Offline-Partie**; ein Online-Spiel wird bei Ausfall nicht automatisch übernommen.

### Auf GitHub aktualisieren
`index.html`, `offline.html`, `sw.js`, `server.js`, `package.json` und `README.md` in das Stammverzeichnis des bestehenden Repositorys hochladen; bestehende gleichnamige Dateien ersetzen. Auf Render anschließend `Manual Deploy → Deploy latest commit` (falls Auto-Deploy deaktiviert ist).


## Version 2.2 – Schicksalsrad selbst gestalten

- **Online:** Nur der Gastgeber öffnet ⚙️ → „Schicksalsrad: Felder“ → „Rad-Felder bearbeiten“. Die 2–12 selbst geschriebenen Texte werden auf allen verbundenen Geräten synchron angezeigt. Bearbeiten ist nicht während eines laufenden Rad-Drehs oder dessen Ergebnis möglich.
- **Offline:** ⚙️ → „Schicksalsrad: Felder“ oder im Schicksalsrad auf „Rad-Felder bearbeiten“. Die Auswahl wird auf dem Handy gespeichert, auch für spätere lokale Partien.
- Die sechs bisherigen Felder sind eine Vorlage und können per Knopf wieder eingesetzt werden. Längere Texte erscheinen nach dem Dreh vollständig.
- Die exakten Standardtexte „Noch mal drehen“, „Wähle einen Mitspieler“ und „Mini-Challenge“ behalten ihre bisherige Spezialfunktion. Eigene Texte sind normale freiwillige Aktionen.
- Das Challenge-Rad bei Countdown-Chaos/Risiko-Roulette verwendet weiterhin die von allen Spielern anonym eingereichten Challenges.

Die Glücksrad-Felder werden auf demselben Gerät auch zwischen Online- und Offline-Modus übernommen, sofern der Online-Raum von dort aus erstellt wird. Bei Online-Räumen gelten die Rad-Felder für alle Mitspieler, solange der Raum besteht.


## Version 2.3: Finger-Auswahl (offline)
Unter „Offline spielen“ ist „🎯 Finger-Auswahl“ als sechster Modus verfügbar. Mehrere Finger gleichzeitig auflegen; 5, 7 oder 10 Sekunden wählen; die leuchtende Markierung springt zwischen den Fingern, bevor ein Finger zufällig ausgewählt wird. Der Modus benötigt keine Spielernamen. `finger.html` ist eine zusätzliche Datei und wird durch `sw.js` offline zwischengespeichert.


## Version 2.4: Offline-Party-Awards und UI-Feinschliff
In einer laufenden Offline-Partie öffnet 🏆 eine Statistikübersicht. Sie zeigt abgeschlossene Abstimmungen, Glücksrad-Drehungen, Roulette-Nieten, Countdown-Verlierer und Spieler-Awards. Die Daten bleiben lokal im Spielstand; sie werden beim Beenden der Partie gelöscht. Bestehende Sound-Einstellung und die fünf Spielmodi plus Finger-Auswahl bleiben erhalten. Die Oberfläche respektiert die Systemeinstellung „Bewegung reduzieren“. Online-Statistiken und umfassende Geräte-/Soundtests sind **nicht** Bestandteil dieser Version.


## Version 2.5 – Sag’s anders! (Tabu) integriert

Unter **Offline spielen** ist jetzt **🗣️ Sag’s anders! (Tabu)** auswählbar.
Der Modus startet ohne Spielernamen in der Offline-Lobby. Er enthält das vollständig
übernommene Tabu-Spiel aus dem hochgeladenen v4-Paket mit 633 Karten, 7 Kategorien,
2–6 Teams, Countdown, Pausenfunktion, Punkten und Siegeranzeige.
Der Zurück-Link führt zum Offline-Menü von Mitternachtswahl. Die Einstellungen
des Tabu-Spiels bleiben in dessen eigenem lokalen Speicher erhalten.

**Wichtig:** `tabu.html` ist eine neue Datei und muss zusammen mit allen
anderen Dateien in das GitHub-Repository hochgeladen werden. Der bestehende
Service Worker cached `/tabu.html` für Offline-Betrieb; kein separater Tabu-Service-Worker
wird installiert. Nach dem Deployment online öffnen, vollständig laden lassen,
dann im Flugmodus erneut öffnen und testen.

Die Statistik der Haupt-App zählt Tabu-Runden nicht mit, da es ein eigenständiges
Spielmodul ist.
