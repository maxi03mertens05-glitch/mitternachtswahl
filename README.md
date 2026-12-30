# Mitternachtswahl 2.9

## Update auf dem Handy

1. ZIP in der Dateien-App antippen. Den entpackten Ordner öffnen.
2. Alle zehn Dateien zusammen im Hauptverzeichnis des bisherigen GitHub-Projekts hochladen. Gleichnamige Dateien ersetzen. Keine ZIP und keinen Unterordner hochladen.
3. Änderungen auf main speichern. Auf Render die Bereitstellung prüfen, bei Bedarf Manual Deploy → Deploy latest commit. Build mit npm install, Start mit npm start. Eine Serverinstanz verwenden. Laufende Online-Räume gehen bei einem Neustart verloren.
4. Die bisherige Adresse mit Internet aufrufen und nach dem Laden erneut öffnen. Die Sammlung zeigt 2.9 an. Vor der Party die Offline-Seite im Flugmodus testen. Browserdaten behalten.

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

Für Wer würde eher, Mehrheit oder Minderheit, Countdown-Chaos und Risiko-Roulette stehen eigene Eingaben, automatisches Ziehen oder eigene Eingaben mit Vorschlägen zur Wahl. Pro Runde gibt es eine Karte je aktiver Person. 290 Fragen, 290 A/B-Paare und 290 gemeinsame Aufgaben, davon je 100 in der separat zu bestätigenden 18+-Kategorie. Online ist die Bestätigung eine Gruppenabsprache durch den Gastgeber. Enthalten ist erlaubt. Aufgaben und Trinken sind freiwillig.

Im Schicksalsrad eigene Felder bearbeiten oder 10 aus 70 mischen und das Rad speichern. Finger-Auswahl und Sag’s anders haben eigene Regeln und laufen auf einem Handy.

## Prüfprotokoll der Basisversion 2.8

Lokaler Node-Server mit zwei Socket.IO-Clients. Alle fünf Online-Modi gestartet, A/B einschließlich Enthaltung, je einer Auswertung und Wechsel in Runde zwei geprüft. Chromium mit 390 × 844 Pixeln. Geprüft wurden PIN-Einrichtung, falsche PIN, Speicherung und Abwahl, Favoritenexport, Rad wieder einsetzen, Offline-Neuladen, Spielstarts und zwei getrennte Online-Sitzungen mit Wiedereinstieg. Kein Test auf einem physischen iPhone oder auf der produktiven Render-Seite.

## Neue Karten in 2.9

Je Stapel 65 lustige, 65 Party-, 60 Flirt- und 100 Hardcore-Karten. Der normale Mix umfasst jeweils 190 Karten. Die 18+-Kategorie ist separat. Das Rad zieht zehn Felder aus 70. Eigene Radsets bleiben bei maximal zwölf Feldern. Die PIN-Sammlung behält ihr bisheriges Format.
