# Antworten für die Play Console (Bereich „App-Inhalte“)

Vorschläge zum Ausfüllen unter *Richtlinien und Programme → App-Inhalte*. Grundlage ist der Code von EchoVital 1.0.0. Geprüft: Der Fortschritt liegt nur in `localStorage` (Schlüssel `vitalpfad-v1`, Inhalt: Bestwerte und Sterne je Modul, Abzeichen, Schalter „alle Level freischalten“). Das Android-Manifest fordert keine Berechtigung an, auch nicht `INTERNET`. Die gebaute App enthält keinen Netzverweis (`tool/check.sh`). Es gibt keine SDKs von Drittanbietern.

## Datenschutzerklärung

https://echowp-design.github.io/echowp-vital/datenschutz.html

Die Seite wird aus `store/datenschutz.md` erzeugt und über GitHub Pages veröffentlicht (einmalig einschalten, siehe `store/README.md`).

## Werbung

**Enthält deine App Werbung?** Nein.

## App-Zugriff

**Sind alle Funktionen ohne besondere Zugriffsrechte verfügbar?** Ja, alle Funktionen sind ohne Anmeldung verfügbar.

## Einstufung des Inhalts (IARC-Fragebogen)

- **Kategorie:** Referenz, Nachrichten oder Bildung
- **Gewalt:** Nein. Es gibt Notfallszenarien (z. B. Motorradunfall, Reanimation) nur als sachliche Fallbeschreibung, ohne Darstellung von Verletzungen oder Blut.
- **Sexuelle Inhalte, Nacktheit:** Nein
- **Vulgäre Sprache, derber Humor:** Nein
- **Drogen, Alkohol, Tabak:** Hier ehrlich mit Ja antworten, falls nach *Verweisen* gefragt wird. Ein Fall beschreibt eine Opioid-Überdosis („Spritzbesteck neben ihm“) und deren Behandlung mit Naloxon. Das ist ein sachlicher, medizinischer Bezug ohne Verharmlosung oder Konsumdarstellung. Fragt der Bogen nur nach *Darstellung oder Verherrlichung von Konsum*: Nein.
- **Glücksspiel, simuliertes Glücksspiel:** Nein
- **Interaktion zwischen Nutzern, Teilen von Inhalten, Standort teilen:** Nein
- **Digitale Käufe:** Nein
- **Uneingeschränkter Internetzugang:** Nein

Erwartete Einstufung: USK ab 0 oder ab 12, je nachdem, wie der Drogenbezug gewertet wird. Beides schadet nicht, weil die Zielgruppe ab 16 ist.

## Zielgruppe und Inhalte

- **Altersgruppen:** 16–17 und 18 und älter (Auszubildende in der Pflege können 16 sein; Rettungsdienst-Azubis sind meist 18+). Keine Gruppe unter 13 wählen, sonst gilt die Familienrichtlinie.
- **Könnte die App Kinder ansprechen?** Nein.

## Nachrichten-Apps

Nein.

## Gesundheits-Apps (Erklärung zu Gesundheits-Apps)

- **Kategorie:** Medizin → *Medizinische Referenz und Ausbildung* (Medical reference and education). Keine weiteren Kategorien.
- EchoVital ist kein Medizinprodukt (keine Diagnose, keine Therapieempfehlung für echte Patienten, keine Patientendaten).
- Google erwartet bei Gesundheitsbezug einen deutlichen Hinweis in der App. Er steht in der Fußzeile der Übersicht und in der Store-Beschreibung (Abschnitt „Wichtiger Hinweis“).

## Datensicherheit

- **Erhebt oder teilt deine App erforderliche Nutzerdatentypen?** **Nein.**
  - Begründung: Google zählt nur Daten als „erhoben“, die das Gerät verlassen. Der Fortschritt bleibt im lokalen App-Speicher, die App hat nicht einmal die Internet-Berechtigung.
  - Die Android-Sicherung (`allowBackup`) läuft über das Betriebssystem und das Google-Konto des Nutzers, verschlüsselt und von ihm gesteuert, nicht über einen Server der App. Nach meiner Einschätzung ist das keine Erhebung durch die App. In der Datenschutzerklärung ist es trotzdem erwähnt (Abschnitt 5).
- Damit entfallen die Fragen zu Verschlüsselung bei der Übertragung und zu Löschanfragen. Die Datenschutzerklärung ist trotzdem Pflicht.

Ergebnis im Store: „Keine Daten werden mit Drittanbietern geteilt“ und „Keine Daten erhoben“.

## Behördliche Apps, Finanzfunktionen, Covid-19

Jeweils Nein bzw. trifft nicht zu.

## Werbe-ID

**Verwendet deine App eine Werbe-ID?** Nein.
