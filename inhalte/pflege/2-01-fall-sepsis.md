# Sepsis auf Station
Kürzel: pf-fall-sepsis
Untertitel: Nachtdienst, Patientin wird verwirrt
Level: 2
Frei: nein

## Fall
Schwierigkeit: Fortgeschritten
Aufgabe: Erkenne die Verschlechterung und handle, bis das Intensivteam übernimmt.
Patient: Frau M., 78 J., Innere Station, Zimmer 12
Geschichte: Aufgenommen mit Harnwegsinfekt. Beim Nachtrundgang ist sie neu verwirrt, zittert und atmet schnell. Am Nachmittag war sie noch orientiert.
Ort: Station · Nachtdienst
Dauer: 15
Tempo: 4
Ende: Übergabe an das Intensivteam
Start: HF 118, SpO2 91, RR 94/54, AF 26, etCO2 30, Temp 39,1, Rhythmus Sinustachykardie
Verdeckt: alle
Verlauf: RR -2, HF +1 pro Minute
Status: Patientin verschlechtert sich
Abbruch: MAD unter 50 | Die Patientin entwickelt einen septischen Schock und wird bewusstlos. Das Reanimationsteam wird gerufen.
Leitlinie: Sepsis früh erkennen: NEWS2 ab 5 dringende ärztliche Bewertung, ab 7 Notfallreaktion. Surviving Sepsis Campaign 2021 und S3-Leitlinie Sepsis: Blutkulturen vor Antibiotikagabe, Antibiotikum bei septischem Schock innerhalb der ersten Stunde, Laktat bestimmen, bei Hypotonie oder Laktat ab 4 mmol/l zügig Kristalloide (bis etwa 30 ml/kg), Ziel MAD ab 65 mmHg, frühzeitig Intensivteam. Pflege: Vitalwerte vollständig erheben, SBAR-Übergabe, Maßnahmen nach ärztlicher Anordnung.

### Maßnahme vitals: Vitalwerte vollständig messen
Gruppe: Einschätzen
Zeigt: HF, SpO2, RR, AF, Temp
Zeitbedarf: 40

### Maßnahme news: NEWS2 berechnen
Gruppe: Einschätzen
Braucht: vitals
Bewertung: befund
Rückmeldung: AF 26 (3) + SpO₂ 91 (3) + RR 94 (2) + HF 118 (2) + neu verwirrt (3) + 39,1 °C (2) = 15 Punkte: Notfallreaktion.
Zeitbedarf: 20

### Maßnahme arzt: Arzt sofort informieren (SBAR)
Gruppe: Informieren
Rückmeldung: Der Dienstarzt kommt sofort und ordnet Blutkulturen, Antibiotikum und Volumen an.
Status: Arzt ist da
Zeitbedarf: 30

### Maßnahme warten: Bis zur Morgenvisite beobachten
Gruppe: Informieren
Bewertung: falsch
Rückmeldung: Neue Verwirrtheit mit Fieber und Hypotonie ist ein Notfall. Jede Stunde Verzögerung der Antibiotikagabe erhöht die Sterblichkeit.

### Maßnahme its: Intensivteam (Rapid Response) rufen
Gruppe: Informieren
Rückmeldung: Das Intensivteam kommt und übernimmt die Weiterversorgung.
Zeitbedarf: 10

### Maßnahme o2: Sauerstoff über Nasenbrille, Ziel SpO₂ 94–98 %
Gruppe: Maßnahmen
Wirkung: SpO2 +5
Zeitbedarf: 10

### Maßnahme oberkoerper: Oberkörper hoch lagern
Gruppe: Maßnahmen
Bewertung: neutral
Rückmeldung: Erleichtert die Atmung. Bei weiter fallendem Blutdruck flacher lagern.
Zeitbedarf: 10

### Maßnahme zugang: Zweiten peripheren Zugang legen (lassen)
Gruppe: Maßnahmen
Zeitbedarf: 60

### Maßnahme bk: Blutkulturen abnehmen (2 Pärchen)
Gruppe: Nach Anordnung
Braucht: arzt
Zeitbedarf: 60

### Maßnahme laktat: Laktat bestimmen (BGA)
Gruppe: Nach Anordnung
Braucht: arzt
Bewertung: befund
Rückmeldung: Laktat 4,3 mmol/l: Gewebsminderdurchblutung.
Zeitbedarf: 30

### Maßnahme abx: Antibiotikum anhängen
Gruppe: Nach Anordnung
Braucht: arzt, zugang
Wirkung: HF -6
Stoppt Verlauf: ja
Status: Antibiotikum läuft
Zeitbedarf: 20

### Maßnahme volumen: Kristalloide 500 ml als Bolus
Gruppe: Nach Anordnung
Braucht: arzt, zugang
Mehrfach: 3
Wirkung: RR +9/+5, HF -5
Rückmeldung: Nach jedem Bolus Kreislauf und Lunge neu beurteilen.
Zeitbedarf: 30

### Maßnahme sedativ: Beruhigungsmittel gegen die Verwirrtheit
Gruppe: Nach Anordnung
Bewertung: falsch
Rückmeldung: Die Verwirrtheit ist ein Sepsiszeichen (Organdysfunktion). Ein Sedativum verschleiert sie und dämpft die Atmung.
Wirkung: SpO2 -4, RR -6

### Bewertung
- 3 | Vitalwerte vollständig gemessen | vitals
- 3 | NEWS2 bestimmt | news
- 6 | Arzt innerhalb von 3 Minuten informiert | arzt bis 3 | Bei NEWS2 ab 7 sofort ärztliche Beurteilung und Notfallreaktion.
- 3 | Sauerstoff nach Zielbereich | o2
- 4 | Blutkulturen vor dem Antibiotikum | bk und bk vor abx | Nach der ersten Antibiotikagabe sinkt die Chance, den Erreger nachzuweisen.
- 5 | Antibiotikum gegeben | abx
- 4 | Volumen bei Hypotonie | volumen
- 2 | Laktat bestimmt | laktat
- 2 | Intensivteam gerufen | its
- 3 | Kein Abwarten, keine Sedierung | nicht warten und nicht sedativ
