# STEMI
Kürzel: pk-fall-stemi
Untertitel: Brustschmerz am Abend
Level: 2
Frei: nein

## Fall
Schwierigkeit: Experte
Aufgabe: Versorge den Patienten bis zur Übergabe im Herzkatheterlabor.
Patient: Herr K., 58 J., 80 kg, Schlafzimmer
Geschichte: Seit 40 Minuten drückender Brustschmerz, der in den linken Arm ausstrahlt. Er ist blass, kaltschweißig und hat Angst.
Ort: Einsatz · Wohnung
Dauer: 15
Tempo: 4
Ende: Übergabe im Herzkatheterlabor
Start: HF 92, SpO2 96, RR 148/92, AF 20, etCO2 35, Temp 36,6, Rhythmus ST-Hebung
Verdeckt: alle
Status: Starke Schmerzen (8 von 10)
Abbruch: RR unter 80 | Nach Nitro trotz Sildenafil fällt der Blutdruck massiv ab. Der Patient wird bewusstlos.
Leitlinie: ESC-Leitlinie akutes Koronarsyndrom (2023): 12-Kanal-EKG innerhalb von 10 Minuten. ASS 150–300 mg oral oder 75–250 mg i.v., unfraktioniertes Heparin 70–100 IE/kg i.v. Sauerstoff nur bei SpO₂ unter 90 %. Opioide bei starken Schmerzen erwägen. Kein Nitro bei Hypotonie, Rechtsherzinfarkt oder PDE-5-Hemmern. Defibrillator bereithalten. Primäre PCI, wenn die Wiedereröffnung innerhalb von 120 Minuten nach Diagnose möglich ist, mit Voranmeldung direkt ins Katheterlabor.

### Maßnahme monitor: Monitoring anlegen (EKG, SpO₂, NIBP)
Gruppe: Untersuchen
Zeigt: HF, SpO2, RR, AF
Zeitbedarf: 20

### Maßnahme ekg12: 12-Kanal-EKG schreiben
Gruppe: Untersuchen
Bewertung: befund
Rückmeldung: ST-Hebungen in V1–V4 und I, aVL, spiegelbildliche Senkungen in II, III, aVF: Vorderwand-STEMI.
Zeitbedarf: 60

### Maßnahme anamnese: Anamnese mit Medikamenten (SAMPLER)
Gruppe: Untersuchen
Bewertung: befund
Rückmeldung: Schmerz 8 von 10, drückend, seit 40 Minuten. Bluthochdruck, Raucher. Hat gestern Abend um 22 Uhr Sildenafil genommen.
Zeitbedarf: 40

### Maßnahme pads: Defibrillator-Pads kleben
Gruppe: Atmung und Kreislauf
Rückmeldung: Kammerflimmern droht vor allem in der ersten Stunde des Infarkts.
Zeitbedarf: 20

### Maßnahme zugang: i.v.-Zugang legen
Gruppe: Atmung und Kreislauf
Zeitbedarf: 60

### Maßnahme o2: Sauerstoff 15 l/min über Maske
Gruppe: Atmung und Kreislauf
Bewertung: falsch
Rückmeldung: Bei SpO₂ ab 90 % bringt Sauerstoff beim Infarkt keinen Nutzen (ESC 2023).
Wirkung: SpO2 +3

### Maßnahme ass: ASS 250 mg i.v.
Gruppe: Medikamente
Braucht: zugang
Zeitbedarf: 15

### Maßnahme heparin: Heparin 70–100 IE/kg i.v.
Gruppe: Medikamente
Braucht: zugang
Rückmeldung: Bei 80 kg etwa 5.600–8.000 IE, nach SOP oder Notarzt.
Zeitbedarf: 15

### Maßnahme nitro: Nitro 0,4 mg sublingual
Gruppe: Medikamente
Bewertung: falsch
Rückmeldung: Sildenafil in den letzten 24 Stunden: Nitro kann einen schweren Blutdruckabfall auslösen.
Wirkung: RR -75/-45, HF +18
Zeitbedarf: 10

### Maßnahme opioid: Morphin 3 mg i.v., titriert
Gruppe: Medikamente
Braucht: zugang
Mehrfach: 2
Wirkung: HF -6, RR -6
Status: Schmerz lässt nach
Rückmeldung: Schmerz und Angst lassen nach, das senkt den Sauerstoffbedarf des Herzens.
Zeitbedarf: 15

### Maßnahme notarzt: Notarzt nachfordern
Gruppe: Organisation
Zeitbedarf: 5

### Maßnahme voranmeldung: Herzkatheterlabor voranmelden
Gruppe: Organisation
Rückmeldung: Das Katheterteam wird alarmiert, ihr fahrt direkt ins Labor ohne Umweg über die Notaufnahme.
Status: Katheterlabor ist bereit
Zeitbedarf: 30

### Maßnahme naechstes: Ins nächste Krankenhaus ohne Katheterlabor
Gruppe: Organisation
Bewertung: falsch
Rückmeldung: Eine Verlegung kostet wertvolle Zeit. Der STEMI gehört direkt in ein PCI-Zentrum.

### Bewertung
- 2 | Monitoring angelegt | monitor
- 6 | 12-Kanal-EKG innerhalb von 10 Minuten | ekg12 bis 10 | Ohne 12-Kanal-EKG keine STEMI-Diagnose und keine gezielte Voranmeldung.
- 3 | Anamnese mit Medikamenten | anamnese
- 5 | Kein Nitro nach Sildenafil | nicht nitro | PDE-5-Hemmer und Nitrate zusammen können einen lebensbedrohlichen Blutdruckabfall auslösen. Immer vorher fragen.
- 3 | Defibrillator-Pads geklebt | pads
- 4 | ASS gegeben | ass
- 3 | Heparin gegeben | heparin
- 2 | Schmerztherapie | opioid
- 5 | Direkt ins PCI-Zentrum angemeldet | voranmeldung und nicht naechstes
- 2 | Kein Sauerstoff ohne Hypoxie | nicht o2
