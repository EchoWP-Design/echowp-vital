# Hypoglykämie
Kürzel: pk-fall-hypo
Untertitel: Nicht ansprechbar im Wohnzimmer
Level: 2
Frei: ja

## Fall
Schwierigkeit: Fortgeschritten
Aufgabe: Versorge den Patienten bis zur Übergabe.
Patient: Herr D., 62 J., Wohnzimmer
Geschichte: Die Ehefrau hat ihn schwer erweckbar auf dem Sofa gefunden. Er ist insulinpflichtiger Diabetiker. Er schnarcht, ist kaltschweißig und reagiert nur auf Schmerzreiz.
Ort: Einsatz · Wohnung
Dauer: 12
Tempo: 4
Ende: Übergabe in der Notaufnahme
Start: HF 104, SpO2 93, RR 148/88, AF 18, etCO2 36, Temp 36,4, Rhythmus Sinustachykardie
Verdeckt: alle
Verlauf: SpO2 -1, HF +1 pro Minute
Status: Patient nicht ansprechbar
Abbruch: SpO2 unter 80 | Die Atmung wird flach, der Patient aspiriert. Ohne Behandlung der Ursache dekompensiert er.
Leitlinie: Bei jeder Bewusstseinsstörung gehört der Blutzucker zu D. Hypoglykämie unter 70 mg/dl (3,9 mmol/l) mit Bewusstseinsstörung: Glukose i.v. titriert (z. B. 8–10 g), bis der Patient wach ist, danach Kontroll-BZ. Ohne Zugang Glukagon 1 mg i.m. oder nasal. Orale Gabe nur bei erhaltenem Schluckreflex. Bei langwirksamem Insulin oder Sulfonylharnstoffen droht eine erneute Hypoglykämie, deshalb Transport und Überwachung.

### Maßnahme monitor: Monitoring anlegen (EKG, SpO₂, NIBP)
Gruppe: Untersuchen
Zeigt: HF, SpO2, RR, AF
Zeitbedarf: 20

### Maßnahme abcde: ABCDE-Untersuchung
Gruppe: Untersuchen
Bewertung: befund
Rückmeldung: A: schnarchende Atmung, mit Esmarch frei. B: AF 18, seitengleich belüftet. C: Puls kräftig, Haut kaltschweißig, Rekap 2 s. D: GCS 7 (Augen 2, Sprache 2, Motorik 3), Pupillen isokor, keine Seitenzeichen. E: Insulinpen auf dem Tisch, 36,4 °C.
Zeigt: Temp
Zeitbedarf: 30

### Maßnahme anamnese: Fremdanamnese mit der Ehefrau
Gruppe: Untersuchen
Bewertung: befund
Rückmeldung: Hat abends wie immer Langzeitinsulin gespritzt, aber wegen Übelkeit kaum gegessen. Keine Medikamente oder Drogen sonst.
Zeitbedarf: 30

### Maßnahme bz: Blutzucker messen
Gruppe: Untersuchen
Bewertung: befund
Rückmeldung: BZ 32 mg/dl (1,8 mmol/l).
Zeitbedarf: 15

### Maßnahme atemweg: Atemweg freimachen (Esmarch, Seitenlage)
Gruppe: Atmung und Kreislauf
Wirkung: SpO2 +3
Rückmeldung: Das Schnarchen hört auf.
Zeitbedarf: 10

### Maßnahme o2: Sauerstoff über Maske nach SpO₂
Gruppe: Atmung und Kreislauf
Wirkung: SpO2 +4
Zeitbedarf: 10

### Maßnahme zugang: i.v.-Zugang legen
Gruppe: Atmung und Kreislauf
Zeitbedarf: 60

### Maßnahme glukose: Glukose i.v. titriert (8–10 g)
Gruppe: Medikamente
Braucht: zugang
Wirkung: HF -16, SpO2 +3
Stoppt Verlauf: ja
Status: Patient wird wach
Rückmeldung: Nach zwei Minuten öffnet der Patient die Augen und fragt, was los ist.
Zeitbedarf: 20

### Maßnahme glukagon: Glukagon 1 mg i.m.
Gruppe: Medikamente
Bewertung: neutral
Rückmeldung: Gute Alternative ohne Zugang. Wirkt langsamer und schlechter bei leeren Glykogenspeichern, z. B. nach Alkohol.
Wirkung: HF -6
Zeitbedarf: 20

### Maßnahme traubenzucker: Traubenzucker in den Mund geben
Gruppe: Medikamente
Bewertung: falsch
Rückmeldung: Bei Bewusstseinsstörung droht Aspiration. Orale Gabe nur bei wachen Patienten mit sicherem Schluckreflex.
Wirkung: SpO2 -3

### Maßnahme naloxon: Naloxon i.v.
Gruppe: Medikamente
Braucht: zugang
Bewertung: falsch
Rückmeldung: Kein Hinweis auf Opioide, enge Pupillen fehlen. Zuerst die häufige, leicht behandelbare Ursache prüfen.

### Maßnahme bz2: Kontroll-BZ nach Glukosegabe
Gruppe: Untersuchen
Braucht: glukose
Bewertung: befund
Rückmeldung: BZ 126 mg/dl. Der Patient ist orientiert und kann jetzt etwas essen.
Zeitbedarf: 15

### Bewertung
- 2 | Monitoring angelegt | monitor
- 8 | Blutzucker innerhalb von 3 Minuten gemessen | bz bis 3 | Bei jeder Bewusstseinsstörung gehört der BZ zu D, bevor andere Ursachen verfolgt werden.
- 8 | Glukose i.v. gegeben | glukose | Die Hypoglykämie ist die Ursache und in Minuten behandelbar.
- 3 | Atemweg gesichert | atemweg
- 3 | Kontroll-BZ nach der Gabe | bz2
- 3 | Fremdanamnese erhoben | anamnese | Langzeitinsulin bedeutet Risiko einer erneuten Hypoglykämie.
- 3 | Nichts in den Mund des bewusstlosen Patienten | nicht traubenzucker
