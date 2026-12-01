# Die kleine Weihnachts-Stromwerkstatt

Interaktive Lern-App zu Strom und Energie für die Grundschule (Klasse 1–4), gedacht für die gemeinsame Arbeit am Smartboard.

**Online:** https://demo-testing123.github.io/weihnachts-stromwerkstatt/

## Sechs Lernwelten

1. **Ohne Strom** – Was im Haus braucht Strom?
2. **Stromkreis-Labor** – Schalter, LED, Widerstand, Leiter und Nichtleiter
3. **Woher kommt unser Strom?** – sieben Kraftwerke, erneuerbar oder nicht
4. **Reise des Stroms** – vom Kraftwerk bis zur Lampe
5. **Stadt der Zukunft** – Sonne, Wind, Speicher und Energiebilanz
6. **Bring Weihnachten zum Leuchten** – LED-Weihnachtskarte mit Bastelanleitung

Zwei Lernstufen („Kleine Stromforscher“ Kl. 1–2, „Große Stromforscher“ Kl. 3–4), Forscherfragen (erst vermuten, dann ausprobieren), Leuchtsterne als Belohnung, Vorlesen und Vollbild.

## Technik

- Eine einzige Datei `index.html`, ohne externe Dienste, Schriften oder Bibliotheken. Funktioniert auch offline, wenn die Datei lokal geöffnet wird.
- Leuchtsterne werden nur im Browser des Geräts gespeichert (localStorage). „Sterne zurücksetzen (neue Gruppe)“ im Hauptmenü löscht sie.
- Das Vorlesen nutzt die Stimmen des Geräts (Web Speech API).
