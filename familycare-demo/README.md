# FamilyCare Fernhilfe-Demo v0.6

Eine kleine, lokal laufende und Android-taugliche Web-App zur Demonstration eines transparenten Zustimmungsablaufs. Sie kann in einem mobilen Browser geöffnet und zum Startbildschirm hinzugefügt werden.

## Start

`index.html` in einem aktuellen Browser öffnen. Für lokale Tests:

```sh
node --test tests/session.test.js
```

## Sicherheitsgrenzen

- Die App simuliert eine Anfrage, Zustimmung, Ablehnung und das Beenden einer Sitzung.
- Es gibt keine WebSocket-Verbindung, keinen Server und keine Kommunikation mit einem anderen Gerät.
- Bildschirm, Standort, Kamera, Mikrofon und Eingaben werden nicht erfasst oder übertragen.
- Es gibt keine Fernsteuerung und keine Hintergrundfunktionen.
- Nur die ausdrücklich aufgelisteten Demo-Funktionen können angefragt werden.

Das Paket enthält Web-App-Quellcode, keine installierbare Android-APK. Für eine APK wären ein separates Android-Projekt, Android SDK und eine native Implementierung erforderlich.
