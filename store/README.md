# Play-Store-Unterlagen

Alles für den ersten Eintrag von EchoVital im Google Play Store. Noch nichts davon ist in der Play Console eingetragen.

| Datei | Inhalt |
|---|---|
| `eintrag.md` | App-Name, Kurz- und Langbeschreibung, Haftungshinweis, Versionshinweis, Felder |
| `datenschutz.md` | Datenschutzerklärung (Quelle; die Webseite `docs/datenschutz.html` erzeugt `python3 tool/make_datenschutz_html.py`) |
| `play-console-antworten.md` | Inhaltsfreigabe (IARC), Zielgruppe, Gesundheits-Apps, Datensicherheit, Werbung |
| `grafiken/` | App-Symbol 512, Feature-Grafik 1024 × 500, 8 Screenshots 1080 × 1920 |

Grafiken neu erzeugen: `python3 tool/build_web.py && node tool/make_store_graphics.js`

## Kann der Build ein App-Bundle (AAB)?

Nein, noch nicht. `android/build.sh` erzeugt nur eine signierte APK. Google Play nimmt für neue Apps ausschließlich AAB an. Ohne Gradle geht das trotzdem, es fehlen diese Punkte:

1. **AAB-Bauweg.** `aapt2 link` zusätzlich mit `--proto-format` aufrufen, daraus das Basismodul als ZIP zusammensetzen (`manifest/AndroidManifest.xml`, `dex/classes.dex`, `res/`, `resources.pb`, `assets/`) und mit `bundletool build-bundle` das AAB bauen. `bundletool` ist ein einzelnes JAR von GitHub, das die CI mit festgelegter Version und Prüfsumme lädt. Das AAB wird mit `jarsigner` signiert (nicht `apksigner`). Prüfen lässt es sich mit `bundletool build-apks` und `validate`.
2. **Ziel-API 36.** Neue Apps und Updates müssen seit 31.08.2026 Android 16 (API 36) als Ziel haben. `build.sh` setzt `--target-sdk-version 34` und nimmt die neueste Plattform des Runners; dort muss `android-36` vorhanden sein.
3. **Randlose Darstellung ab Android 15.** Ab Ziel-API 35 zeichnet Android die App unter Statusleiste und Navigationsleiste, `statusBarColor` wirkt nicht mehr. Die Kopfleiste von EchoVital rutscht dann unter die Statusleiste. `MainActivity` muss die System-Insets als Innenabstand setzen (oder sie an die Seite weitergeben). Das muss auf einem echten Gerät mit Android 15/16 getestet werden.
4. **Play App Signing.** Google signiert die ausgelieferte App mit dem App-Signaturschlüssel. Damit die APK von GitHub und die Play-Version gegenseitig Updates annehmen, beim Einrichten „Schlüssel aus Java-Keystore exportieren und hochladen“ wählen und den vorhandenen Schlüssel `echovital.jks` (PEPK-Tool) als App-Signaturschlüssel hinterlegen. Sonst erzeugt Google einen eigenen Schlüssel, und wer von der GitHub-APK auf Play wechseln will, muss vorher deinstallieren (Fortschritt weg).
5. **CI.** Den Build um das AAB als Artefakt ergänzen. Es gehört nicht ins öffentliche GitHub-Release, sondern wird von Hand in der Play Console hochgeladen.

Unverändert gut: Paketname `de.echowp.echovital` (dauerhaft, nach dem ersten Upload nicht mehr änderbar), `versionCode` = Build-Nummer der CI (steigt nur), keine Berechtigungen.

## Weitere Lücken vor dem Start

- **Entwicklerkonto** (25 $, Identitätsprüfung). Bei einem neuen privaten Konto muss vor der Produktion ein geschlossener Test mit mindestens 12 Testern laufen, die 14 Tage am Stück dabei sind.
- **GitHub Pages einschalten.** Die Datenschutzerklärung liegt als Webseite in `docs/`. Einmalig unter *Settings → Pages* „Deploy from a branch“, Branch `main`, Ordner `/docs` wählen. Danach ist sie unter https://echowp-design.github.io/echowp-vital/datenschutz.html erreichbar (Startseite: https://echowp-design.github.io/echowp-vital/). Nach jeder Änderung an `store/datenschutz.md` die Seite mit `python3 tool/make_datenschutz_html.py` neu erzeugen.
- **ERC 2025.** Die App nennt noch ERC 2021 (Fußzeile, Debriefing). Nach dem Abgleich die Grafiken neu erzeugen, weil Screenshot 8 den Leitlinienbezug zeigt.
- **Lizenz** des Repos ist noch offen. Für den Store nicht nötig, aber wichtig, wenn der Code öffentlich bleibt.
- **Test auf echtem Gerät** mit dem AAB (über den internen Test in der Play Console).
