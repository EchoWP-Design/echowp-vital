# Verwundeter Kollege
Kürzel: tm-fall-schuss
Untertitel: Schussverletzung am Oberschenkel
Level: 2
Frei: nein

## Fall
Schwierigkeit: Experte
Aufgabe: Versorge den Verwundeten von der Gefahrenzone bis zur Evakuierung.
Patient: Kollege L., 31 J., Einsatzkraft
Geschichte: Bei einem Einsatz wird dein Kollege am rechten Oberschenkel getroffen. Die Bedrohung ist noch nicht beendet. Er liegt ohne Deckung in einer Einfahrt, das Hosenbein ist voller Blut, er ruft um Hilfe.
Ort: Einsatz · Gefahrenzone
Dauer: 12
Tempo: 4
Ende: Übergabe an den Rettungsdienst am Übergabepunkt
Start: HF 126, SpO2 96, RR 104/62, AF 24, etCO2 32, Temp 36,4, Rhythmus Sinustachykardie
Verdeckt: alle
Verlauf: RR -6/-4, HF +4 pro Minute
Status: Bedrohung besteht, starke Blutung
Start-Text: Die Lage beginnt. Die Bedrohung ist nicht beendet.
Abbruch: RR unter 60 | Der Verwundete verblutet aus der Oberschenkelwunde.
Leitlinie: TCCC-Leitlinien (CoTCCC) und TREMA-Empfehlungen: Unter Bedrohung (Care Under Fire) zuerst Eigenschutz und Deckung, als einzige medizinische Maßnahme das Tourniquet hoch und fest bei lebensbedrohlicher Extremitätenblutung. In Deckung (Tactical Field Care) nach MARCH vorgehen: Blutung kontrollieren und Uhrzeit dokumentieren, Atemweg, Atmung, Kreislauf (Tranexamsäure innerhalb von 3 Stunden, Vollblut bevorzugt), Hypothermie verhindern, Schmerztherapie (im Schock Ketamin), Evakuierung mit strukturierter Meldung anfordern.

### Maßnahme deckung: Verwundeten in Deckung bringen (Eigenschutz)
Gruppe: Care Under Fire
Rückmeldung: Ihr zieht ihn hinter eine Mauer. Die Bedrohung ist abgeschirmt.
Status: In Deckung, Blutung läuft
Zeitbedarf: 20

### Maßnahme tq: Tourniquet hoch und fest über der Kleidung
Gruppe: Care Under Fire
Stoppt Verlauf: ja
Rückmeldung: Nach festem Zuziehen steht die Blutung.
Status: Blutung gestoppt
Zeitbedarf: 30

### Maßnahme abcde: Vollständige ABCDE-Untersuchung im Freien
Gruppe: Care Under Fire
Bewertung: falsch
Rückmeldung: Unter Bedrohung bringt eine vollständige Untersuchung Helfer und Verwundeten in Lebensgefahr. Erst Deckung, dann MARCH.

### Maßnahme packing: Wundpacking statt Tourniquet unter Bedrohung
Gruppe: Care Under Fire
Bewertung: falsch
Rückmeldung: Wundpacking dauert Minuten und braucht freie Sicht auf die Wunde. Unter Bedrohung ist das Tourniquet die Maßnahme der Wahl.
Zeitbedarf: 60

### Maßnahme march: MARCH-Check in Deckung
Gruppe: Tactical Field Care
Braucht: deckung, tq
Bewertung: befund
Rückmeldung: M: Tourniquet hält, keine weitere Blutung. A: spricht. R: AF 24, Thorax unverletzt. C: Radialispuls schwach. H: friert, Kopf unverletzt.
Zeitbedarf: 40

### Maßnahme zeit: Uhrzeit des Tourniquets dokumentieren
Gruppe: Tactical Field Care
Braucht: deckung, tq
Zeitbedarf: 10

### Maßnahme puls: Pulsoxymeter und Blutdruck messen
Gruppe: Tactical Field Care
Braucht: deckung
Zeigt: HF, SpO2, RR, AF
Zeitbedarf: 30

### Maßnahme io: Intraossären Zugang legen
Gruppe: Tactical Field Care
Braucht: deckung
Zeitbedarf: 40

### Maßnahme txa: Tranexamsäure 2 g langsam i.o.
Gruppe: Tactical Field Care
Braucht: io
Zeitbedarf: 30

### Maßnahme infusion: Kristalloide 500 ml i.o.
Gruppe: Tactical Field Care
Braucht: io
Bewertung: neutral
Wirkung: RR +6/+4
Rückmeldung: TCCC bevorzugt Vollblut oder Plasma. Kristalloide nur, wenn nichts anderes verfügbar ist, in kleinen Mengen bis zum tastbaren Radialispuls.
Zeitbedarf: 30

### Maßnahme waerme: Wärmeschutz (Rettungsdecke, Wärmepack)
Gruppe: Tactical Field Care
Braucht: deckung
Zeitbedarf: 30

### Maßnahme ketamin: Ketamin zur Schmerztherapie
Gruppe: Tactical Field Care
Braucht: deckung
Wirkung: HF -6
Status: Schmerzen gelindert
Zeitbedarf: 20

### Maßnahme morphin: Morphin 10 mg i.m.
Gruppe: Tactical Field Care
Braucht: deckung
Bewertung: falsch
Rückmeldung: Im Schock senken Opioide Blutdruck und Atemantrieb. TCCC empfiehlt hier Ketamin.
Wirkung: RR -10, SpO2 -3

### Maßnahme evak: Evakuierung anfordern (strukturierte Meldung)
Gruppe: Evakuierung
Braucht: deckung
Rückmeldung: Meldung mit Verletzungsmuster, Maßnahmen, Tourniquet-Uhrzeit und Übergabepunkt ist abgesetzt.
Status: Evakuierung kommt
Zeitbedarf: 30

### Bewertung
- 6 | Zuerst Deckung und Eigenschutz | deckung bis 1 und nicht abcde | Ein verletzter Helfer kann niemandem helfen.
- 8 | Tourniquet innerhalb von 2 Minuten | tq bis 2 | Eine Oberschenkelarterie kann in wenigen Minuten zum Verbluten führen.
- 3 | Kein Wundpacking unter Bedrohung | nicht packing
- 3 | MARCH in Deckung | march
- 3 | Tourniquet-Uhrzeit dokumentiert | zeit
- 3 | Wärmeschutz | waerme | Unterkühlung verschlechtert die Gerinnung.
- 3 | Tranexamsäure | txa
- 3 | Schmerztherapie mit Ketamin, kein Morphin im Schock | ketamin und nicht morphin
- 3 | Evakuierung angefordert | evak
