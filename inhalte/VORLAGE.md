# Name des Moduls
Kürzel: zweig-thema
Untertitel: Kurzbeschreibung in wenigen Worten
Level: 1
Frei: nein

<!-- Frei: ja = in der Gratisversion spielbar, Frei: nein = nur in der Vollversion -->
<!-- Diese Vorlage zeigt jede Aufgabenart einmal. Nicht benötigte Abschnitte einfach löschen. -->
<!-- Kopiere sie in den Ordner eines Zweigs, z. B. praeklinik/1-05-thema.md -->

## Frage
Schwierigkeit: Basis
Monitor: HF 112, SpO2 94, RR 102/64, AF 22, Temp 38,4, Rhythmus Sinustachykardie
Monitor-Text: Kurzer Hinweis, der unter dem Monitor erscheint.
Frage: Wie lautet die Frage?
+ Die richtige Antwort
- Eine falsche Antwort
- Noch eine falsche Antwort
- Und noch eine
Erklärung: Warum die richtige Antwort stimmt. Am besten mit Leitlinie und Zahlen.

## Frage
Schwierigkeit: Fortgeschritten
Info-Titel: Überschrift der Infotafel
Info: Text auf der Infotafel, z. B. die Situation.
Frage: Kritisch oder stabil?
+ Kritisch: sofort handeln
- Stabil: weiter beobachten
Zeit: 10
Mischen: nein
Tipp: Hilfe, die man für 3 Punkte Abzug aufdecken kann.
Erklärung: Mit „Zeit“ läuft ein Countdown in Sekunden, mit „Mischen: nein“ bleibt die Reihenfolge der Antworten fest.

## Frage
Schwierigkeit: Experte
BGA: pH 7,27, pCO2 25, pO2 96, HCO3 11, BE -15, Lac 6,2
BGA-Text: Septischer Schock, AF 30/min.
Frage: Wie lautet die Störung?
+ Metabolische Azidose mit respiratorischer Kompensation
- Respiratorische Azidose
Erklärung: …

## Reihenfolge
Schwierigkeit: Basis
Info-Titel: Thema
Info: Kurze Einleitung.
Frage: Bringe die Schritte in die richtige Reihenfolge.
1. Erster Schritt
2. Zweiter Schritt
3. Dritter Schritt
Erklärung: …

## Untersuchung
Schwierigkeit: Basis
Patient: Herr X., 60 J.
Geschichte: Was der Patient oder die Angehörigen berichten.
Frage: Untersuche nach ABCDE. Wo liegt das führende Problem?
Monitor: HF 124, SpO2 89, RR 138/82, AF 32, Temp 37,1, Rhythmus Sinustachykardie
A | Atemweg prüfen | Was man bei A findet
B | Atmung: AF, Auskultation, SpO₂ | Was man bei B findet
C | Kreislauf: Puls, Rekap, RR | Was man bei C findet
D | Neurologie: GCS, Pupillen, BZ | Was man bei D findet
E | Exposure: Haut, Temperatur | Was man bei E findet
+ B · Das richtige führende Problem
- A · Falsch
- C · Falsch
Erklärung: Die Monitorwerte sind zuerst verdeckt. B deckt AF und SpO₂ auf, C deckt HF und RR auf, E die Temperatur.

## Monitor finden
Schwierigkeit: Basis
Frage: Tippe auf das Feld, in dem du die Sauerstoffsättigung abliest.
Ziel: SpO2
Erklärung: …

## Fall
Schwierigkeit: Fortgeschritten
Aufgabe: Versorge den Patienten bis zur Übergabe.
Patient: Frau Y., 70 J., Wohnung
Geschichte: Was bei Eintreffen los ist.
Ort: Einsatz · Wohnung
Dauer: 15
Tempo: 4
Ende: Übergabe in der Notaufnahme
Start: HF 118, SpO2 90, RR 96/58, AF 26, etCO2 30, Temp 38,9, Rhythmus Sinustachykardie
Verdeckt: alle
Verlauf: RR -2, SpO2 -1 pro Minute
Status: Zustand verschlechtert sich
Abbruch: SpO2 unter 80 | Was passiert, wenn der Patient dekompensiert.
Leitlinie: Text für das Debriefing mit Leitlinienbezug.

### Maßnahme monitor: Monitoring anlegen (EKG, SpO₂, NIBP)
Gruppe: Untersuchen
Zeigt: HF, SpO2, RR, AF
Zeitbedarf: 20

### Maßnahme abcde: ABCDE-Untersuchung
Gruppe: Untersuchen
Bewertung: befund
Rückmeldung: A: … B: … C: … D: … E: …
Zeitbedarf: 30

### Maßnahme o2: Sauerstoff über Maske
Gruppe: Behandeln
Wirkung: SpO2 +6
Zeitbedarf: 10

### Maßnahme zugang: i.v.-Zugang legen
Gruppe: Behandeln
Zeitbedarf: 60

### Maßnahme volumen: Kristalloide 500 ml
Gruppe: Behandeln
Braucht: zugang
Mehrfach: 2
Wirkung: RR +10, HF -6
Stoppt Verlauf: ja
Zeitbedarf: 30

### Maßnahme falsch: Eine typische falsche Maßnahme
Gruppe: Behandeln
Bewertung: falsch
Rückmeldung: Warum das falsch ist.
Wirkung: RR -10

### Bewertung
- 3 | Monitoring angelegt | monitor
- 6 | Sauerstoff in den ersten 3 Minuten | o2 bis 3 | Warum das wichtig ist.
- 5 | Volumen gegeben | volumen
- 3 | Keine falsche Maßnahme | nicht falsch
