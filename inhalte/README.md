# Inhalte von EchoVital selbst schreiben

Alle Fragen, Untersuchungen und Live-Fälle der App stehen hier als einfache Textdateien. Du brauchst nur einen Browser und dein GitHub-Konto. Programmieren musst du nicht.

## So ist es aufgebaut

```
inhalte/
  grundlagen/        Zweig „Grundlagen“ (Level 1–5)
  praeklinik/        Zweig „Präklinik“
  pflege/            Zweig „(Intensiv-)Pflege“
  taktisch/          Zweig „Taktische Medizin“
    zweig.md         Name, Beschreibung und Level des Zweigs
    1-01-....md      ein Modul = eine Datei
  VORLAGE.md         Vorlage mit allen Aufgabenarten zum Kopieren
```

- Ein **Zweig** ist ein Werdegang (Reiter in der App). Jeder Ordner ist ein Zweig.
- Ein **Level** fasst Module zusammen. Ein Level öffnet sich, wenn jedes Modul im Level davor mindestens einen Stern hat.
- Ein **Modul** ist eine Datei mit mehreren Aufgaben. Der Dateiname bestimmt die Reihenfolge (`1-01-…`, `1-02-…`). Die erste Zahl ist nur eine Gedächtnisstütze, welches Level gilt, steht in der Datei.

## Eine neue Datei anlegen (im Browser)

1. Auf GitHub ins Repo `echowp-vital` gehen, Ordner `inhalte/`, dann den Zweig öffnen, z. B. `praeklinik/`.
2. **Add file → Create new file**. Namen eingeben, z. B. `1-05-vergiftung.md`.
3. Inhalt aus `VORLAGE.md` kopieren und anpassen.
4. Unten **Commit changes** → „Create a new branch … and start a pull request“ wählen → **Propose changes** → **Create pull request**.
5. Nach etwa einer Minute erscheint im Pull Request die Prüfung „Inhalte prüfen“:
   - grüner Haken: alles in Ordnung. Unter **Details → Summary** steht eine Übersicht, unter **Artifacts** liegt `echovital-vorschau` zum Ausprobieren (entpacken, `index.html` im Browser öffnen).
   - rotes Kreuz: Unter **Details** steht auf Deutsch, in welcher Datei und Zeile etwas nicht stimmt. Datei korrigieren und erneut speichern, die Prüfung läuft dann neu.
6. Passt alles: **Merge pull request**. Danach baut GitHub die neue App-Version (APK, App-Bundle, iOS) automatisch.

Eine bestehende Datei änderst du genauso: Datei öffnen, Stift-Symbol (Edit), ändern, Commit wie in Schritt 4.

## Die Regeln in Kurzform

- Oben in jeder Moduldatei: `# Name des Moduls`, darunter `Kürzel:`, `Untertitel:`, `Level:` und `Frei:`.
- `Frei: ja` heißt: Das Modul ist in der Gratisversion spielbar. `Frei: nein` heißt: nur in der Vollversion (siehe unten).
- Das **Kürzel** ist der feste Name des Moduls (klein, ohne Umlaute, z. B. `pk-vergiftung`). Daran hängt der Fortschritt der Spieler. **Nie nachträglich ändern**, sonst sind deren Sterne weg. Jedes Kürzel gibt es nur einmal.
- Jede Aufgabe beginnt mit `## …`: `## Frage`, `## Reihenfolge`, `## Untersuchung`, `## Monitor finden`, `## Alarmgrenzen` oder `## Fall`.
- Jede Zeile hat die Form `Schlüssel: Text`. Ein langer Text darf in der nächsten Zeile weitergehen.
- Antworten: `+ richtige Antwort` und `- falsche Antwort`. Genau eine mit `+`. Die App mischt die Reihenfolge.
- Schwierigkeit: `Basis`, `Fortgeschritten` oder `Experte`.
- Kommazahlen mit Komma schreiben (`Temp 38,9`). Mehrere Werte mit Komma und Leerzeichen trennen (`HF 112, SpO2 89`).
- Zeilen mit `<!--` am Anfang sind Notizen und erscheinen nicht in der App.

## Was links neben der Aufgabe angezeigt wird

Eine Aufgabe zeigt entweder einen **Monitor**, eine **Infotafel** oder eine **BGA**.

| Zeile | Bedeutung | Beispiel |
|---|---|---|
| `Monitor:` | Werte auf dem Monitor. Was fehlt, steht auf Normalwerten. `Standard` = alles normal | `HF 124, SpO2 89, RR 86/54, AF 28, etCO2 30, Temp 38,9, Rhythmus Sinustachykardie, Kapno Haifisch` |
| `Monitor-Text:` | kurzer Hinweis unter dem Monitor | `Patient ist wach und zittert.` |
| `Monitor-Titel:` | Überschrift im Monitor | `Beatmet · VC-CMV` |
| `Alarm:` | Alarmmeldung: rot, gelb oder technisch | `rot \| SpO₂ niedrig` |
| `Blinkt:` | Felder, die blinken | `SpO2, RR` |
| `Kurven:` / `Felder:` | nur diese Kurven bzw. Felder zeigen | `EKG, Pleth` / `HF, SpO2` |
| `Verdeckt:` | Felder zunächst verdeckt | `HF, RR` |
| `Grenzen:` | Alarmgrenzen | `SpO2 92-, HF 50-120` |
| `Pulskurve:` | `aus` oder eine eigene Frequenz | `aus` |
| `Info-Titel:` + `Info:` | Infotafel mit Text | |
| `Tabelle:` | Infotafel mit Tabelle, Zeilen mit `;` trennen | `Atemfrequenz = 18/min; Puls = 88/min` |
| `Bild:` | fertiges Bild | `elektroden` |
| `BGA:` + `BGA-Text:` | Blutgasanalyse | `pH 7,24, pCO2 61, pO2 68, HCO3 25, BE 0, Lac 1,4` |

Rhythmen: Sinusrhythmus, Sinustachykardie, Sinusbradykardie, Vorhofflimmern, AV-Block I, AV-Block III, Kammertachykardie, Kammerflimmern, Asystolie, ST-Hebung, Muskelzittern.
Kapnografie: normal, Haifisch, Null, Reanimation, Reanimation niedrig, Rückatmung, Curare.

## Live-Fälle

Ein `## Fall` ist ein Einsatz, in dem der Patient auf die Maßnahmen reagiert. So denkt die App:

1. Der Patient startet mit den Werten aus `Start:`.
2. Ohne Behandlung ändern sich die Werte pro Minute um `Verlauf:` (z. B. `RR -3, HF +2 pro Minute`).
3. Jede Maßnahme kann den Zustand verbessern oder verschlechtern (`Wirkung: SpO2 +5, RR +10`). Die Werte gleiten langsam dorthin, wie bei einem echten Patienten.
4. `Stoppt Verlauf: ja` hält die Verschlechterung an (z. B. Tourniquet, Antibiotikum).
5. Unterschreitet ein Wert eine `Abbruch:`-Grenze, endet der Fall mit Punktabzug.
6. Am Ende werden die Punkte aus `### Bewertung` vergeben. Jede Maßnahme mit `Bewertung: falsch` kostet 3 Punkte.

Jede Maßnahme beginnt mit `### Maßnahme kürzel: Beschriftung auf dem Knopf`. Das Kürzel (kurz, ohne Leerzeichen) brauchst du für `Braucht:` und die Bewertung.

| Zeile in der Maßnahme | Bedeutung |
|---|---|
| `Gruppe:` | Überschrift, unter der der Knopf steht |
| `Bewertung:` | `gut` (Standard), `falsch`, `neutral`, `befund` (zeigt einen Befund) oder `info` |
| `Rückmeldung:` | Text im Verlauf, z. B. der Befund oder warum es falsch war |
| `Zeitbedarf:` | Sekunden, die die Maßnahme im Fall kostet (Standard 10) |
| `Wirkung:` | Änderung der Werte, auch `Rhythmus Sinusrhythmus` |
| `Zeigt:` | deckt Monitorwerte auf, z. B. nach „Monitoring anlegen“ |
| `Braucht:` | geht erst nach diesen Maßnahmen, z. B. `zugang` |
| `Mehrfach:` | Maßnahme darf mehrmals, Zahl = wie oft sie wirkt (z. B. `3`) |
| `Abstand:` | Minuten bis zur nächsten erlaubten Wiederholung |
| `Status:` | Text in der Statuszeile, z. B. `Adrenalin wirkt` |

Bewertungszeilen: `- Punkte | Was bewertet wird | Bedingung | Warum (optional, erscheint, wenn es fehlt)`.

| Bedingung | heißt |
|---|---|
| `adrenalin` | Maßnahme wurde gemacht |
| `nicht nitro` | Maßnahme wurde nicht gemacht |
| `bz bis 3` | Maßnahme innerhalb der ersten 3 Minuten |
| `bk vor abx` | bk wurde vor abx gemacht |
| `volumen 2-mal` | mindestens zweimal |
| `SpO2 ab 94`, `MAD ab 65`, `HF unter 110` | Wert am Ende des Falls |
| `keine Fehler` | keine falsche Maßnahme |
| `a und b`, `a oder b` | verknüpfen |

## Gratisversion und Vollversion

EchoVital ist kostenlos. Ein Teil der Module ist frei, der Rest wird mit einem Einmalkauf im App Store bzw. bei Google Play freigeschaltet („Vollversion“). Gesperrte Module sind in der App sichtbar, tragen ein Schloss und öffnen beim Antippen die Seite zur Vollversion.

- Was frei ist, bestimmst du in jeder Moduldatei mit `Frei: ja` oder `Frei: nein`. Die Zeile ist Pflicht, damit nichts versehentlich frei oder gesperrt ist.
- Module aus dem Programmcode (siehe unten) gibst du in `zweig.md` frei, mit einer Zeile `Frei:` im jeweiligen Level, z. B. `Frei: vent`.
- Die Prüfung zeigt am Ende, wie viele Module frei sind.
- Stand 14.12.2026 frei: Grundlagen Level 1 und 2, Level 1 jedes Zweigs und als Kostprobe der Live-Fall „Hypoglykämie“ (Präklinik Level 2).

Wichtig: Ein Level öffnet sich weiterhin erst, wenn jedes Modul im Level davor einen Stern hat. Gibst du ein Modul in einem höheren Level frei, erreichen Spieler der Gratisversion es nur, wenn alle Module der Level davor ebenfalls frei sind.

## Was die Prüfung kontrolliert

`node tool/inhalte.js` (läuft automatisch auf GitHub) meldet unter anderem: unbekannte Schlüssel, fehlende Erklärungen, nicht genau eine richtige Antwort, doppelte Kürzel, unbekannte Rhythmen, Maßnahmen-Kürzel in der Bewertung, die es nicht gibt, und Level ohne Module.

Medizinisch prüft das Skript nichts. Inhalte bitte gegen aktuelle Leitlinien abgleichen und die Quelle in der Erklärung oder bei `Leitlinie:` nennen.

## Was (noch) im Programmcode steht

Einige Grundlagen-Module haben eigene Rechenlogik (Beatmungsgerät, die fünf Fälle in Level 5, zwei Fälle in Level 4). Sie stehen in `web/index.html` unter `CODE_MODULES` und werden in `grundlagen/zweig.md` mit ihrem Kürzel in die Level eingereiht. Ihre Texte ändert bitte Claude.
