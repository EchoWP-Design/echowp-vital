# Play-Store-Unterlagen

Alles für den ersten Eintrag von EchoVital im Google Play Store. Noch nichts davon ist in der Play Console eingetragen.

| Datei | Inhalt |
|---|---|
| `eintrag.md` | App-Name, Kurz- und Langbeschreibung, Haftungshinweis, Versionshinweis, Felder |
| `datenschutz.md` | Datenschutzerklärung (Quelle; die Webseite `docs/datenschutz.html` erzeugt `python3 tool/make_datenschutz_html.py`) |
| `play-console-antworten.md` | Inhaltsfreigabe (IARC), Zielgruppe, Gesundheits-Apps, Datensicherheit, Werbung |
| `grafiken/` | App-Symbol 512, Feature-Grafik 1024 × 500, 8 Screenshots 1080 × 1920 |

Grafiken neu erzeugen: `python3 tool/build_web.py && node tool/make_store_graphics.js`

## App-Bundle (AAB)

Ab Version 1.0.1 baut die CI bei jedem Push auf `main` zusätzlich das App-Bundle für Google Play (`android/build.sh` mit 4. Argument, ohne Gradle: `aapt2 --proto-format` + `bundletool`). Es ist mit demselben Schlüssel wie die APK signiert, Ziel-API 36. Es liegt **nicht** im öffentlichen Release, sondern als Artefakt `echovital-play-aab` im jeweiligen Actions-Lauf (*Actions → Lauf öffnen → Artifacts*). Diese Datei lädst du in der Play Console hoch.

Die CI prüft: Bundle gültig (`bundletool validate`), Signatur, Pflichtdateien, `targetSdkVersion` 36, und dass eine daraus gebaute APK die App-Seite enthält.

Seit Ziel-API 35/36 berücksichtigt die Android-Hülle die randlose Darstellung (Innenabstand zu Status- und Navigationsleiste ab Android 15) und die Zurück-Geste von Android 16 (`OnBackInvokedCallback`). **Auf einem echten Gerät mit Android 15 oder 16 testen** (interner Test in der Play Console oder die APK aus dem Release).

**Play App Signing:** Beim Einrichten „Schlüssel aus Java-Keystore exportieren und hochladen“ wählen und den vorhandenen Schlüssel `echovital.jks` (PEPK-Tool) als App-Signaturschlüssel hinterlegen. Dann nehmen sich GitHub-APK und Play-Version gegenseitig als Update an. Sonst erzeugt Google einen eigenen Schlüssel, und wer von der GitHub-APK auf Play wechselt, muss vorher deinstallieren (Fortschritt weg).

Unverändert: Paketname `de.echowp.echovital` (nach dem ersten Upload nicht mehr änderbar), `versionCode` = Build-Nummer der CI (steigt nur), keine Berechtigungen.

## Weitere Lücken vor dem Start

- **Entwicklerkonto** (25 $, Identitätsprüfung). Bei einem neuen privaten Konto muss vor der Produktion ein geschlossener Test mit mindestens 12 Testern laufen, die 14 Tage am Stück dabei sind.
- **Datenschutzerklärung** (GitHub Pages aus `docs/`, eingeschaltet am 12.12.2026): https://echowp-design.github.io/echowp-vital/datenschutz.html (Startseite: https://echowp-design.github.io/echowp-vital/). Nach jeder Änderung an `store/datenschutz.md` die Seite mit `python3 tool/make_datenschutz_html.py` neu erzeugen.
- **ERC 2025.** Die App nennt noch ERC 2021 (Fußzeile, Debriefing). Nach dem Abgleich die Grafiken neu erzeugen, weil Screenshot 8 den Leitlinienbezug zeigt.
- **Lizenz** des Repos ist noch offen. Für den Store nicht nötig, aber wichtig, wenn der Code öffentlich bleibt.
