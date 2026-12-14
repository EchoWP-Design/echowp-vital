# Schlaganfall
Kürzel: pk-fall-stroke
Untertitel: Sprachstörung beim Frühstück
Level: 2
Frei: nein

## Fall
Schwierigkeit: Fortgeschritten
Aufgabe: Versorge die Patientin und bring sie in die richtige Klinik.
Patient: Frau H., 74 J., Küche
Geschichte: Der Ehemann hat angerufen: Seine Frau spricht plötzlich verwaschen und kann die Tasse nicht mehr halten. Sie sitzt wach am Tisch und wirkt verängstigt.
Ort: Einsatz · Wohnung
Dauer: 15
Tempo: 4
Ende: Übergabe an das Stroke-Team
Start: HF 96, SpO2 96, RR 188/102, AF 16, etCO2 37, Temp 36,7, Rhythmus Vorhofflimmern
Verdeckt: alle
Status: Jede Minute zählt
Start-Text: Der Einsatz beginnt. Für die Schlaganfalltherapie zählt die Zeit bis zur Klinik.
Leitlinie: S2e-Leitlinie Akuttherapie des ischämischen Schlaganfalls (DGN) und ESO: Präklinisch BE-FAST, Zeitpunkt „zuletzt gesund gesehen“, BZ, Medikamente (Antikoagulation) erfassen, kurze Zeit vor Ort. Blutdruck bis 220/120 mmHg tolerieren, Sauerstoff nur bei SpO₂ unter 95 %, nichts zu essen oder trinken (Schluckstörung). Voranmeldung in einer Stroke Unit, bei Verdacht auf großen Gefäßverschluss in einer Klinik mit Thrombektomie nach regionalem Konzept.

### Maßnahme monitor: Monitoring anlegen (EKG, SpO₂, NIBP)
Gruppe: Untersuchen
Zeigt: HF, SpO2, RR, AF
Zeitbedarf: 20

### Maßnahme befast: BE-FAST-Test
Gruppe: Untersuchen
Bewertung: befund
Rückmeldung: Gleichgewicht nicht prüfbar (sitzt). Augen: Blickwendung nach links. Gesicht: rechter Mundwinkel hängt. Arm: rechter Arm sinkt sofort ab. Sprache: findet Worte nicht.
Zeitbedarf: 40

### Maßnahme zeit: Symptombeginn erfragen (zuletzt gesund)
Gruppe: Untersuchen
Bewertung: befund
Rückmeldung: Um 7:40 Uhr hat sie beim Frühstück noch normal erzählt. Jetzt ist es 8:05 Uhr.
Zeitbedarf: 20

### Maßnahme bz: Blutzucker messen
Gruppe: Untersuchen
Bewertung: befund
Rückmeldung: BZ 124 mg/dl. Keine Hypoglykämie.
Zeitbedarf: 15

### Maßnahme medis: Medikamente erfragen
Gruppe: Untersuchen
Bewertung: befund
Rückmeldung: Apixaban wegen Vorhofflimmern, letzte Einnahme gestern Abend um 19 Uhr. Wichtig für die Entscheidung über eine Lyse.
Zeitbedarf: 30

### Maßnahme ekg12: 12-Kanal-EKG
Gruppe: Untersuchen
Bewertung: neutral
Rückmeldung: Vorhofflimmern um 96/min, keine ST-Hebungen. Sinnvoll, darf den Transport aber nicht verzögern.
Zeitbedarf: 90

### Maßnahme o2: Sauerstoff 15 l/min über Maske
Gruppe: Atmung und Kreislauf
Bewertung: falsch
Rückmeldung: Bei SpO₂ ab 95 % bringt Sauerstoff beim Schlaganfall keinen Nutzen.
Wirkung: SpO2 +3

### Maßnahme rrsenken: Blutdruck mit Urapidil senken
Gruppe: Atmung und Kreislauf
Braucht: zugang
Bewertung: falsch
Rückmeldung: Bis 220/120 mmHg wird der Blutdruck toleriert. Eine Senkung verschlechtert die Durchblutung im gefährdeten Randgebiet.
Wirkung: RR -35/-18

### Maßnahme zugang: i.v.-Zugang am nicht gelähmten Arm
Gruppe: Atmung und Kreislauf
Rückmeldung: Am linken Arm, während der Vorbereitung zum Transport.
Zeitbedarf: 60

### Maßnahme nuechtern: Nichts essen oder trinken lassen
Gruppe: Atmung und Kreislauf
Rückmeldung: Die Patientin wollte gerade Wasser trinken. Mit Schluckstörung droht Aspiration.
Zeitbedarf: 5

### Maßnahme voranmeldung: Voranmeldung Klinik mit Thrombektomie
Gruppe: Organisation
Rückmeldung: Das Stroke-Team erwartet euch, CT und Angiografie werden vorbereitet.
Status: Klinik ist vorbereitet
Zeitbedarf: 30

### Maßnahme naechstes: Ins nächste Krankenhaus ohne Stroke Unit
Gruppe: Organisation
Bewertung: falsch
Rückmeldung: Dort ist weder Lyse noch Thrombektomie möglich. Eine spätere Verlegung kostet oft mehr als eine Stunde.

### Bewertung
- 2 | Monitoring angelegt | monitor
- 5 | BE-FAST erhoben | befast
- 5 | Symptombeginn erfragt | zeit | Ohne Zeitpunkt kann die Klinik nicht über Lyse oder Thrombektomie entscheiden.
- 4 | Blutzucker gemessen | bz | Eine Hypoglykämie kann jeden Schlaganfall nachahmen.
- 4 | Gerinnungshemmer erfragt | medis | Eine Antikoagulation beeinflusst die Lyse-Entscheidung.
- 6 | Voranmeldung innerhalb von 10 Minuten | voranmeldung bis 10 | Time is brain: Pro Minute gehen beim großen Gefäßverschluss fast zwei Millionen Nervenzellen verloren.
- 3 | Blutdruck toleriert | nicht rrsenken
- 3 | Kein Sauerstoff ohne Hypoxie | nicht o2
- 3 | Richtige Zielklinik | nicht naechstes
