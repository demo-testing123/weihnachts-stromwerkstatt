# Die kleine Weihnachts-Stromwerkstatt 2.0

Interaktive Lern-App zu Strom und Energie für die Grundschule (Klasse 1–4). Gedacht ist sie für die gemeinsame Arbeit am Smartboard, die Workshopleitung steuert. Auch Kinder ohne Lesekenntnisse können mitmachen: Die Bilder sind antippbar, und alles wird vorgelesen.

**Online:** https://demo-testing123.github.io/weihnachts-stromwerkstatt/

## Sieben Lernwelten

1. **Eine Welt ohne Strom:** Was im Haus braucht Strom?
2. **Woher kommt der Strom?:** sieben Anlagen und ihre Funktionsketten
3. **Die Reise des Stroms:** vom Kraftwerk bis zur Lampe
4. **Die Stadt der Zukunft:** Sonne, Wind, Speicher und Energiesparen
5. **Strom kann gefährlich sein!:** acht Gefahren erkennen, sicher experimentieren, vier Regeln für den Notfall
6. **Das Stromkreis-Labor:** Schalter, LED, Widerstand, Leiter und Nichtleiter
7. **Bring Weihnachten zum Leuchten:** LED-Weihnachtskarte mit Bastelanleitung (Modell)

Die Lichterkette auf der Startseite zeigt, welche Kapitel besucht wurden. „Neue Gruppe“ setzt alles zurück.

## Technik

- Die App ist eine einzige Datei, `index.html`. Sie kommt ohne externe Dienste, Schriften oder Bibliotheken aus und funktioniert offline, wenn man die Datei lokal öffnet.
- Gespeichert werden nur die besuchten Kapitel und die Ton-Einstellung, im Browser des Geräts (localStorage). Es gibt keine Konten und keine Datenerhebung.
- Das Vorlesen nutzt die Stimmen des Geräts (Web Speech API).
- Was geändert wurde, wie getestet wurde und was offen ist, steht in `LIEFERUNG.md`. Das Testskript liegt in `tests/gesamttest.js`.
