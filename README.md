# Mitternachtswahl 🎉

Ein Mehrspieler-Browserspiel für 2–10 Personen. Ein Gastgeber erstellt einen Raum und teilt den Link. Alle geben anonym je eine Frage pro Runde ab. Jede Frage wird einzeln mit geheimer Abstimmung und sofortiger Auswertung gespielt. Bei Gleichstand gibt es eine Stichwahl (4+ Personen) oder live beobachtbares Stein-Schere-Papier (2–3 Personen).

## Starten

Node.js 20+ installieren, dann im Projektordner:

```bash
npm install
npm start
```

Im Browser `http://localhost:3000` öffnen. Für mehrere Handys muss der Server öffentlich über HTTPS erreichbar sein, z. B. über einen Node.js-fähigen Hostinganbieter. **Ein Online-Link ist noch nicht eingerichtet.**

## Hinweise

- Einstellbare Abstimmungszeit: 15/30/45/60/90 Sekunden.
- Raumcodes, laufende Partien und Tokens liegen nur im Arbeitsspeicher. Bei Serverneustart gehen sie verloren.
- Beitritt während laufender Runde ist möglich, Teilnahme ab nächster Runde.
- Nach einem Browserabbruch kann dasselbe Gerät über seine gespeicherte Kennung wieder beitreten.
- Fragen werden anonym ohne sichtbare Autorenzuordnung angezeigt.
- Noch kein produktiver Last-, Sicherheits- oder geräteübergreifender Praxistest durchgeführt.
- Bei einer Stichwahl mit 4+ Gleichplatzierten kann es wieder zum Gleichstand kommen; der Ablauf lässt weitere Stichwahlen zu.
- Bei Stein-Schere-Papier mit 3 Personen kann die Entscheidung mehrere Durchgänge benötigen.
- Trinken ist immer freiwillig und kann durch alkoholfreie Alternativen ersetzt werden.
