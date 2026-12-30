# Mitternachtswahl 🎉

Ein Browserspiel für 2–10 Personen, mit Raumcode, anonymen Fragen, Abstimmungen, Auswertungen und Stein–Schere–Papier bei Gleichstand.

## Version mit Raum-Menü

- **Raum verlassen:** Jeder Spieler kann jederzeit über „☰ Menü“ wieder auf den Startbildschirm zurückkehren. Die Teilnahme wird aus der Spielerliste entfernt.
- **Raum für alle schließen:** Nur der Gastgeber sieht diesen Button. Nach Bestätigung gelangen alle zum Startbildschirm.
- **Gastgeberwechsel:** Verlässt der Gastgeber den Raum, bekommt automatisch eine andere verbundene Person die Gastgeberrolle.
- **Laufende Runden:** Beim Austritt werden ausstehende Stimmen und Fragen angepasst. Bei weniger als zwei verbleibenden aktiven Spielern kehrt das Spiel in die Lobby zurück.
- **Wiederverbinden:** Bei einem kurzzeitigen Verbindungsabbruch kann der Spieler mit dem bisherigen Sitzungscode zurückkommen.
- **Sicherheit:** Serverdateien werden nicht als öffentliche Webdateien ausgeliefert.

## Render / GitHub

`index.html`, `server.js` und `package.json` liegen **im Hauptverzeichnis** des GitHub-Repositories. `README.md` ist optional.

Render Web Service:
- Language: Node
- Build Command: `npm install`
- Start Command: `npm start`
- Root directory: leer
- Free-Plan auswählen, soweit angeboten

Nach Änderungen auf GitHub übernimmt Render den neuen Code, wenn Auto-Deploy aktiviert ist. Bereits bestehende Spielräume gehen bei einem Neustart des Servers verloren; neue Räume funktionieren mit dem aktualisierten Code.

## Lokal starten

`npm install`
`npm start`

Dann `http://localhost:3000` öffnen.

**Hinweis:** Die Dateien wurden auf JavaScript-Syntax geprüft und die zentralen Raum-Abläufe mit einem simulierten Mehrspieler-Test überprüft. Ein echter Mehrgeräte-Test ist zusätzlich nötig.
