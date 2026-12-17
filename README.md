![EchoWP](branding/echowp-banner.png)

# EchoVital

Lernspiel für Notfall- und Intensivversorgung. Für Auszubildende im Rettungsdienst (NotSan), Pflegeschülerinnen und Pflegeschüler und interessiertes medizinisches Personal. Fünf Level führen mit steigendem Schwierigkeitsgrad von der Bedienung von Monitor und Beatmungsgerät über Diagnostik und Patientenbewertung bis zur Behandlung kompletter Fälle mit Debriefing.

**Aktuelle Version: 1.1.1 (Update-Hinweis in der Android-App)**

## Herunterladen

Neueste Version: [Releases → Latest](../../releases/latest)

| Gerät | Datei | Installation |
|---|---|---|
| Android-Handy oder -Tablet (ab Android 7) | `EchoVital.apk` | Datei auf dem Gerät öffnen, Installation aus dieser Quelle erlauben, bei Play Protect „Trotzdem installieren“ |
| iPhone / iPad (ab iOS 15) | `EchoVital-iOS.ipa` | unsigniert: mit [Sideloadly](https://sideloadly.io) (Windows) und eigener Apple-ID installieren, danach unter Einstellungen → Allgemein → VPN & Geräteverwaltung dem Entwickler vertrauen. Mit kostenloser Apple-ID läuft die App 7 Tage, dann erneut aufspielen; dauerhaft nur mit Apple-Developer-Konto (99 €/Jahr, TestFlight) |

Die App läuft komplett offline. Die Android-App von GitHub meldet sich höchstens einmal am Tag mit einem Hinweis, wenn eine neue Version bereitsteht. Der Fortschritt (Punkte, Sterne, Abzeichen) bleibt auf dem Gerät gespeichert, bis die App gelöscht wird.

## Inhalte

| Level | Thema | Module |
|---|---|---|
| 1 | Bedienung | Monitor kennenlernen, Alarmgrenzen einstellen, Alarme deuten, Beatmung einstellen, Beatmungsalarme |
| 2 | Diagnostik | Vitalwerte bewerten, EKG-Rhythmen, Blutgasanalyse, Kapnografie lesen |
| 3 | Patientenbewertung | ABCDE-Schema, Patient untersuchen, Kritisch oder stabil?, NEWS2 und Übergabe |
| 4 | Behandlung | Sauerstoff und Atemweg, Medikamente und Dosierung, Beatmung anpassen |
| 5 | Fälle | Anaphylaxie, Lungenödem, Spannungspneumothorax, Reanimation, ARDS (live reagierender Patient, Trainer-Steuerung, Debriefing) |

Nach den Grundlagen wählt man seinen Werdegang (Zweig):

| Zweig | Level 1 | Level 2 (Live-Fälle) |
|---|---|---|
| Präklinik | Schlaganfall, Brustschmerz und ACS, Trauma, Kindernotfall | Hypoglykämie, Schlaganfall, STEMI |
| (Intensiv-)Pflege | Perfusoren und Katecholamine, Arterielle Druckmessung, Analgesie/Sedierung/Delir, Pflege beatmeter Patienten | Sepsis auf Station, Nachblutung nach OP |
| Taktische Medizin | Phasen und MARCH, Blutungskontrolle, Atmung und Schmerz | Verwundeter Kollege |

## Inhalte selbst schreiben

Alle Fragen und Fälle stehen als Textdateien in [`inhalte/`](inhalte/). Wie man sie im Browser anlegt und ändert, steht in [`inhalte/README.md`](inhalte/README.md), eine Vorlage in [`inhalte/VORLAGE.md`](inhalte/VORLAGE.md). Jeder Pull Request prüft die Inhalte automatisch und stellt eine Browser-Vorschau bereit.

Inhalte orientieren sich an den ERC-Leitlinien, S3-Leitlinien (Invasive Beatmung, Polytrauma), S2k-Leitlinie Anaphylaxie, ESC-Leitlinie Herzinsuffizienz und NEWS2. Alarmgrenzen und Zielbereiche können sich nach Hausstandard unterscheiden. **EchoVital ist ein Lernspiel, kein Medizinprodukt.**

## Aufbau

| Pfad | Inhalt |
|---|---|
| `inhalte/` | alle Fragen, Untersuchungen und Live-Fälle als Textdateien, je Zweig ein Ordner |
| `web/index.html` | die App (HTML, CSS, JavaScript in einer Datei), dazu Module mit eigener Rechenlogik (`CODE_MODULES`) |
| `tool/inhalte.js` | prüft `inhalte/` (Fehler auf Deutsch) und liefert die Daten für den Bau |
| `web/fonts/` | Schriften lokal (Inter, Barlow Condensed, JetBrains Mono) |
| `tool/build_web.py` | baut daraus `dist/web/` für die Apps und setzt die Inhalte ein (zum Ausprobieren `dist/web/index.html` öffnen) |
| `tool/check.sh` | Prüfungen vor dem Bauen |
| `tool/make_icons.js` | erzeugt alle App-Symbole aus `branding/symbol/echo-vital-symbol.svg` |
| `tool/make_store_graphics.js` | erzeugt Screenshots, Feature-Grafik und Store-Symbol für Google Play |
| `docs/` | Webseite für GitHub Pages: Startseite und Datenschutzerklärung |
| `store/` | Unterlagen für den Play-Store-Eintrag (Texte, Datenschutzerklärung, Console-Antworten, Grafiken) |
| `android/` | Android-Hülle (Java, WebView, ohne Gradle), `build.sh` |
| `ios/` | iOS-Hülle (Swift, WKWebView, XcodeGen), `build.sh` |

Jeder Push auf `main` prüft, baut die APK und das App-Bundle für Google Play (Artefakt `echovital-play-aab` im Actions-Lauf, nicht im Release), legt ein Release `v<Version>-build-<Nr>` an und hängt danach die iOS-IPA an.

## Signatur (Android)

Damit Updates über eine installierte Version gehen, braucht die APK immer denselben Schlüssel. Ohne Secrets baut die CI mit einem Testschlüssel (Warnung im Build), dann muss vor jedem Update deinstalliert werden.

Secrets unter *Settings → Secrets and variables → Actions*: `ECHOVITAL_KEYSTORE_B64` (Keystore als Base64) und `ECHOVITAL_KEYSTORE_PASSWORD`.

## Versionsverlauf

- **1.1.1**: Update-Hinweis in der Android-App von GitHub: prüft höchstens einmal am Tag die GitHub-Releases und bietet die neue APK zum Herunterladen an (Fortschritt bleibt erhalten). Nur die GitHub-APK bekommt dafür den Internetzugriff; die Play-Store-Version bleibt ohne Berechtigung. Datenschutzerklärung ergänzt.
- **1.1.0**: Werdegang wählbar: neue Zweige Präklinik, (Intensiv-)Pflege und Taktische Medizin mit 10 Modulen und 6 Live-Fällen. Alle Inhalte als Textdateien in `inhalte/` mit Prüfskript, Anleitung und Vorlage, Grundlagen unverändert überführt. Drei neue Abzeichen.
- **1.0.1**: Android für Google Play: App-Bundle (AAB), Ziel-API 36, Abstände zu Status- und Navigationsleiste ab Android 15, Zurück-Taste für Android 16.
- **1.0.0**: erste App-Version für Android und iOS, Corporate Design EchoWP, 21 Module in 5 Leveln, 11 Abzeichen.
