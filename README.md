# Mitternachtswahl – Version 1.4 🎉

Ein Browserspiel für 2–10 Spieler, gemeinsam über einen Link und Raumcode.

## Neu: Einstellbarer Countdown für Stein, Schere, Papier

- Der Gastgeber stellt die Duellzeit unabhängig von der Abstimmungszeit auf **10, 15, 20 oder 30 Sekunden** ein.
- Standard für Stein, Schere, Papier: **20 Sekunden**.
- Die Auswahl ist sowohl vor dem Spiel in der Lobby als auch später über **☰ Menü** verfügbar.
- Änderungen wirken erst beim nächsten Duell. Eine bereits laufende Runde wird nicht unterbrochen.
- Haben alle Duellteilnehmer vorzeitig gewählt, wird wie bisher sofort aufgedeckt. Fehlende Zeichen werden nach Zeitablauf automatisch zugelost.
- Verlierer und Gewinner bleiben in Rot beziehungsweise Grün hervorgehoben.

## Weiterhin: Endlos weiterlaufende Spielrunden

- **Nur einmal den Raum starten.** Nach der letzten Auswertung einer Runde wird mit „Neue Fragen – Runde 2“ direkt die anonyme Frageneingabe für die nächste Runde geöffnet – nicht die Lobby.
- Die Rundennummer zählt hoch (Runde 1, 2, 3 …).
- Alle aktuell verbundenen Spieler spielen in der nächsten Runde mit; später beigetretene Zuschauer rücken dann automatisch nach.
- Ist nur noch eine Person online, erscheint ein Wartebildschirm. Sobald mindestens zwei wieder verbunden sind, beginnt die neue Frageneingabe automatisch.
- Der Gastgeber kann die Abstimmungszeit weiterhin jederzeit **im Menü** ändern, auch während laufender Runden. Sie gilt ab der nächsten Abstimmung.
- Spieler können jederzeit über das Menü den Raum verlassen; der Gastgeber kann den Raum vollständig schließen.

## Bestehende Funktionen

- Anonyme Fragen, eine pro aktivem Spieler und Runde.
- Geheime Abstimmung, zeitgesteuerte Auswertung unmittelbar nach jeder Frage.
- Stein, Schere, Papier als Stichentscheid mit Live-Countdown. **Verlierer rot, Gewinner grün.**
- QR-Code zum Beitreten, Wiederverbinden nach Unterbrechung und Gastgeberwechsel.
- Die Trinkaufgabe bleibt freiwillig; alkoholfreie Alternativen sind möglich.

## Online stellen (GitHub + Render)

Die vier Dateien `index.html`, `server.js`, `package.json` und `README.md` auf GitHub im Hauptverzeichnis der bestehenden Repository ersetzen. Es ist **kein neuer Render-Service** notwendig. Render stellt nach dem Commit die neue Version bereit.

**Hinweis:** Die Räume werden derzeit nur im Arbeitsspeicher gespeichert. Nach einem Neustart des Servers sind sie weg. Vor dem Spielen bitte mit zwei Browsern kurz testen.
