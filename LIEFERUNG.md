# Lieferung: Weihnachts-Stromwerkstatt 2.0

Stand 09.12.2026. Umsetzung nach dem „Design- und Funktionshandbuch 2.0“ und dem „Arbeitsauftrag Stromsicherheit (mit Notfall)“ vom 09.12.2026.

- **Online:** https://demo-testing123.github.io/weihnachts-stromwerkstatt/
- **App:** eine einzige lauffähige Datei, `index.html`.

Frühere Versionen sind gesichert:

- vor dem Handbuch 2.0: `Downloads\Sicherungen\*_vor_Handbuch_2-0_2026-12-07.html`
- vor dem Kapitel Stromsicherheit: `Downloads\Sicherungen\*_vor_Stromsicherheit_2026-12-09.html` und das Git-Tag `vor-stromsicherheit` (Commit d506fa9)

## Änderungen pro Kapitel

### Gemeinsam (Etappe 1)
- **Kopf:** einheitlich für alle Kapitel. Er enthält Haus-Symbol (Menü), Kapitelnummer und Titel, Vorlesen, Ton an/aus, Pause, Vollbild und das Original-Logo START IT SMART. Ein Pfeil führt zum nächsten Kapitel, wie auf den Layout-Bildern.
- **Aufbau jeder Ansicht:**
  - Das Bild nimmt den größten Teil ein.
  - Darunter steht ein Hinweis mit höchstens zwei Sätzen.
  - Es gibt höchstens drei Aktionsknöpfe, dazu „Zurücksetzen“ als kleines Symbol.
- **Detailfenster:** zeigt Bild, Erklärung, „Anhören“ und Schließen. Mehrere Teile blättert man mit „Weiter“ durch.
- **Bedienung:**
  - Alles im Bild ist per Maus, Touch und Tastatur bedienbar: Enter oder Leertaste löst aus, Esc schließt.
  - Der Fokus ist sichtbar.
  - Es gibt keine Zeitlimits.
  - Die Pause hält alle Animationen an, und „reduzierte Bewegung“ wird beachtet.
- **Entfernt:** Klassenwahl, Sterne und Punkte, Quiz, „Mehr wissen“, Gesprächsimpuls-Listen und Seitenkonsolen.

### 0 Startseite
- Sieben Bildkacheln in der Reihenfolge 1–7: oben vier, unten drei in der Mitte.
- Die Lichterkette hat sieben Lampen und zeigt, welche Kapitel besucht wurden.
- „Neue Gruppe“ setzt alles zurück und fragt vorher nach.
- Neue Kachel 5: die Weihnachtsglühbirne neben einer Steckdose mit rotem Stoppsymbol.
- Die Kachel 7 zeigt die aufgeklappte Karte im neuen Stil: vorne der Weihnachtsbaum mit leuchtendem Stern, innen Kupferband, LED und Batteriegehäuse.

### 1 Eine Welt ohne Strom
- Ein Haus mit vier Räumen und einem Sicherungskasten.
- Im Kasten sitzen der Hauptschalter und vier Raumschalter.
- Die Geräte im Bild sind antippbar.
- Die Kerze bleibt immer an. Das Tablet läuft mit Akku weiter.
- Optional gibt es „Leitungen zeigen“.

### 2 Woher kommt der Strom?
- Sieben Anlagen in der Landschaft sind antippbar.
- Jedes Detail zeigt eine animierte Funktionskette, dann Vorteil und Grenze über „Weiter“.
- Die Begriffe Turbine und Generator sind in der Kette antippbar.
- Dazu gibt es „Energie am Weihnachtsmarkt“ und die Aktion „Übersicht“.

### 3 Die Reise des Stroms
- Sieben nummerierte Stationen im Bild.
- „Starte die Reise!“ wechselt zu Pause bzw. Fortsetzen. „Weiter“ geht ohne Zeitlimit zur nächsten Station.
- Eine leuchtende Strecke zeigt den Weg, das Erdkabel ist sichtbar, und am Ende leuchtet die Lampe.
- Das Detail „Spannung“ hat fünf Schritte.

### 4 Die Stadt der Zukunft
- Die Stadt mit Sonne, Windrädern, Speicher (10 Segmente), Stromnetz und Biogas.
- Drei Kacheln: Tag/Nacht, Wind und Energiesparen. Dazu „Nächster Schritt“ als Zeitschritt.
- Die Solardächer speisen sichtbar ins eigene Haus, in die Stadt und in den Speicher.
- Die Energiepunkte sind als Beispielwerte gekennzeichnet.

### 5 Strom kann gefährlich sein! (neu, Arbeitsauftrag Stromsicherheit)
Untertitel im Bild: „So wirst du ein sicherer Stromforscher“. Das Kapitel hat zwei Ansichten, beide ohne neues Hauptmenü.

- **Gefahren:**
  - Eine freundliche Weihnachtsglühbirne mit Mütze und Schal steht neben acht großen Bildern mit roten Stoppsymbolen.
  - Die acht Bilder: Steckdose und Finger, Steckdose und Gegenstände, Föhn und Wasser, kaputte Kabel, Hochspannung, Bahngleise mit Oberleitung, Drachen, Umspannwerk.
  - Antippen spricht die Gefahr mit dem Text aus dem Auftrag. Das Detail zeigt das sichere Verhalten als Bild mit grünem Haken („So ist es richtig“), zum Beispiel ein Kind, das am geschlossenen Bahnübergang wartet.
  - Gesehene Bilder bekommen einen grünen Haken. Nach allen acht wird „Im Notfall“ hervorgehoben.
  - Die Glühbirne erklärt in drei Bildern, warum Strom gefährlich ist: Körper, Herz und Muskeln; man sieht und hört die Gefahr nicht; Wasser mit gelösten Stoffen leitet.
  - „Sicher experimentieren“ zeigt drei Karten: 3-Volt-Batterie mit grünem Haken, 230-Volt-Steckdose und Hochspannung mit rotem Stopp.
- **Im Notfall:**
  - Vier große Merksymbole: Stopphand (STOPP), Abstand, Erwachsener (HILFE), Telefon mit 112 (NOTRUF).
  - Jedes Symbol spricht seine Regel. Die Glühbirne führt mit „Nächste Regel“ der Reihe nach durch die vier Regeln.
  - Die Symbole bleiben die ganze Zeit sichtbar.
  - „Für Erwachsene“ öffnet den Hinweis aus dem Auftrag. Er wird nur auf Wunsch vorgelesen.
  - Es gibt keinen echten Notruf aus der App und keine Unfallbilder.

### 6 Das Stromkreis-Labor
- Ein Papierstromkreis auf dem Tisch mit Batterie, Kupferband, Schalter, LED und Widerstand.
- Antippbar sind:
  - Schalter (Aus/An)
  - LED („LED drehen“)
  - Widerstand (klein/mittel/groß)
  - Prüfstelle (Kupfer, Alufolie, Büroklammer, Papier, Kunststoff)
- Das Batterie-Detail zeigt Spannung und das Kurzschluss-Bild.

### 7 Bring Weihnachten zum Leuchten
Das Kapitel hat drei Ansichten.

- **Motivwahl:** vier Motive, nämlich Rudolph, Weihnachtsbaum, Weihnachtsdorf und Schneemann.
- **Aufgeklappte Karte:** „Bauen“ in vier Teilen (Plus-Bahn, Minus-Bahn, LED, Batteriegehäuse), dazu „Testen“.
- **Bastelanleitung:**
  - Sechs Bildschritte.
  - Badge „Für Erwachsene“.
  - Hinweis „MODELL · Druckmotive folgen“.
  - Von überall direkt erreichbar.

## Abweichungen vom Handbuch

Seit dem 09.12. ist das Sicherheitskapitel Kapitel 5. Das Stromkreis-Labor ist jetzt Kapitel 6, die Karte Kapitel 7. Die Nummern unten folgen der neuen Zählung.

1. **Kapitel 7, Schaltung:** Auf Entscheidung der Workshopleitung vom 08.12. hat die Karte **keinen Widerstand**. Sie besteht aus Kupferband, LED und einer Batterie in einem Gehäuse mit Schalter. Deshalb wurden diese Texte angepasst:
   - Material: Batterie „im Gehäuse mit Schalter“.
   - Testen: „Schaltet den Schalter am Batteriegehäuse ein.“
   - die Hinweise für Erwachsene.

   Das Handbuch (S. 17) sah einen Vorwiderstand, einen Halter und einen Schalter „nach Probebau“ vor.
2. **Kapitel 7, Motive:** Es gibt **vier Motive** statt drei, nach der Bildvorlage „Winterzauber“ der Workshopleitung. Neu ist das Weihnachtsdorf mit leuchtendem Fenster. Die Motive sind vereinfachte Nachzeichnungen, keine Druckdateien.
3. **Kapitel 7, Text zum Verzieren:** Der Text „Sterne, Kugeln oder Rentierohren“ ist wörtlich aus dem Handbuch übernommen. Er passt nur zu Rudolph ganz.
4. **Kapitel 6:** Das Labor behält den Widerstand, wie im Handbuch. Sein Hinweis sagt jetzt, dass die echte Karte ohne extra Widerstand gebaut wird.
5. **Kapitel 4:** Dass Solarstrom sichtbar ins Haus, in die Stadt und in den Speicher fließt, ist auf Wunsch der Workshopleitung ergänzt. Das Modell selbst ist unverändert.
6. **Bildanteil:** Gemessen wurden 84–86 % (1366 × 768) und 88–89 % (1920 × 1080), im Kapitel 5 86 % bzw. 89 %. Der Anteil ist auf die Fläche unter dem Kopf bezogen und liegt damit etwas über den angegebenen „ca. 75–80 %“.

7. **Kapitel 5, Umsetzung des Auftrags:**
   - Die Notfallregeln stehen in einer eigenen Ansicht „Im Notfall“ am Ende des Kapitels. Dort bleiben die vier Merksymbole immer sichtbar. In der Gefahren-Ansicht sind sie nicht dauerhaft zu sehen, weil die acht Bilder den Platz brauchen.
   - Die Kacheln tragen kurze Bildunterschriften, zum Beispiel „Gleise nur am Übergang queren!“. Gesprochen wird der vollständige Text aus dem Auftrag.
   - Die Sprechblase zeigt einen Satz statt drei, wegen der Regel „höchstens zwei sichtbare Sätze“. Gesprochen wird der ganze Text.
   - „112“ wird als „eins eins zwei“ gesprochen.
   - Das Logo im Kopf ist das Original-Logo START IT SMART wie in allen Kapiteln. Die Visualisierung ist nachgezeichnet, kein Hintergrundbild.

## Dokumentierte Tests

Das automatische Testskript `tests/gesamttest.js` läuft im Browser auf der App-Seite. Ergebnis vom 09.12.2026 in Chrome 156 (App-Browser):

| Ansicht | Prüfungen | bestanden |
|---|---|---|
| 1366 × 768 | 220 | 220 |
| 1920 × 1080 | 220 | 220 |

Geprüft wurden:

- **Pflichttests (S. 18)**, für jedes Kapitel:
  - Kapitel öffnen und zurück zum Menü; der Pfeil → führt zum nächsten Kapitel (Navigation durch alle sieben).
  - Titel nicht abgeschnitten.
  - Kernaktionen ohne Scrollen.
  - Keine Klassenwahl, keine doppelten Schalter.
  - Knöpfe und Bildziele mindestens 44 × 44 px.
  - Jedes Bildziel der Startansicht reagiert per Klick und per Enter (K1: 22, K2: 8, K3: 7, K4: 6, K5: 9, K6: 5, K7: 4 Ziele).
  - Detailfenster ohne Scrollen.
  - Vorlesen wiederholbar; ein Kapitelwechsel stoppt die Stimme.
  - Zurücksetzen stellt den Ausgangszustand her.
  - Höchstens 3 Aktionsknöpfe und 2 Sätze.
- **Lichterkette:**
  - Sie zählt besuchte Kapitel und bleibt beim Wechsel erhalten.
  - „Neue Gruppe“ fragt nach; „Abbrechen“ lässt die Kette an, „Bestätigen“ setzt sie auf 0.
- **Fachliche Abnahmen:**
  - **K1:** Die Kerze bleibt an, das Tablet läuft mit Akku weiter, Netzgeräte gehen aus. Jeder Raumschalter wirkt nur auf seinen Raum.
  - **K2:** Sieben Anlagen, jede öffnet ihr Detail. Die Solarzelle hat keinen Generator, alle anderen Anlagen haben einen.
  - **K3:** Am Ende leuchtet die Lampe, das Erdkabel ist im Bild.
  - **K4:** Ein Überschuss füllt den Speicher, nachts ohne Wind leert er sich. Ein leerer Speicher liefert nichts. Sparen senkt den Bedarf sichtbar.
  - **K5 Gefahren:**
    - Acht Bilder mit rotem Stoppsymbol.
    - Jedes spricht seinen Text aus dem Auftrag, auch die korrigierte Bahnregel und die Oberleitung.
    - Jedes zeigt das sichere Verhalten mit grünem Haken, ohne Scrollen, und ist mit „Anhören“ wiederholbar.
    - Die Glühbirne erklärt Körper, Herz, Muskeln, Verbrennungen, „nicht sehen, nicht hören“ und Wasser mit gelösten Stoffen.
    - „Sicher experimentieren“ nennt 3 V, 230 V und Hochspannung mit den Regeln aus dem Auftrag.
  - **K5 Notfall:**
    - Vier große Merksymbole, im selben Kapitel.
    - Jedes spricht seine Regel.
    - Die Glühbirne führt der Reihe nach durch alle vier.
    - Die Symbole bleiben sichtbar.
    - Kein `tel:`-Link.
    - Der Hinweis für Erwachsene ist vollständig und wird nicht automatisch gesprochen.
  - **K6:** In diesen Fällen bleibt die LED dunkel: Schalter offen, LED falsch herum, Papier oder Kunststoff in der Prüfstelle. Kupfer, Alufolie und Büroklammer leuchten. Ein größerer Widerstand macht die LED dunkler.
  - **K7:** Bei allen vier Motiven leuchtet die Karte nur, wenn alle vier Teile eingebaut sind und der Schalter auf EIN steht. Die Anleitung ist erreichbar.
- **Bisherige Kapitel:** Alle Pflichttests und fachlichen Abnahmen von K1–K4, K6 und K7 laufen unverändert weiter.
- **Konsole:** keine Fehler.

Zusätzlich wurde jede Ansicht während der Umsetzung im Browser angesehen, mit Screenshots bei 1366 × 768 und 1920 × 1080.

## Nicht getestet

- **Echte Hardware:** Weder die LED-Karte noch Kupferband, LED oder Batteriegehäuse wurden real aufgebaut oder getestet. Ob die LED ohne Widerstand zur Batterie passt, muss der Probebau zeigen.
- **Test mit Kindern:** Niemand hat beobachtet, wie Kinder die App bedienen.
- **Sprachausgabe:** Im Test wurde sie nur gezählt, nicht angehört. Klang und Aussprache der Gerätestimme sind ungeprüft, auch „eins eins zwei“ und die Länge der Notruf-Regel.
- **Smartboard:** Echte Touch-Bedienung auf dem Smartboard ist nicht geprüft. Getestet wurden Klick-Ereignisse, die Touch im Browser auslöst.
- **Andere Browser:** Andere Browser als Chrome und Bildschirmleser wurden nicht geprüft.
- **Ansichten ohne Schleifentest:** Die Schleife über alle Bildziele lief nur in der Startansicht jedes Kapitels. Die Karten- und Anleitungsansicht von Kapitel 7 und die Notfall-Ansicht von Kapitel 5 wurden über die fachlichen Tests und von Hand geprüft.
- **Fachliche Prüfung:** Die Sicherheitstexte stammen wörtlich aus dem Auftrag. Eine Fachperson (z. B. Elektrofachkraft, Erste-Hilfe-Ausbilder) hat die Bilder nicht geprüft.

## Verbleibende Punkte

- **Kapitel 7:**
  - Die endgültigen Druckvorlagen und die LED-Farbe sind noch offen. Die App kennzeichnet die Anleitung deshalb als Modell.
  - Das Batteriegehäuse ist noch nicht im Probebau geprüft.
