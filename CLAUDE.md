# Hinweise für Claude

## Sitzungsübergabe
- Liegt im Repo eine `HANDOFF.md`, lies sie zu Beginn jeder Sitzung zuerst und arbeite beim Abschnitt „Offen / nächster Schritt“ weiter. Prüfe kurz mit `git log -3`, ob der dort genannte Zustand noch stimmt.
- Wird eine Sitzung lang (viele Build-/Testläufe, große Logs, Themenwechsel), schlage Jan `/handoff` vor, statt weiterzuarbeiten.
- `HANDOFF.md` ist ein Arbeitszettel, keine Dokumentation: Dauerhaftes gehört in README.md.
- Code-Commit **allein** pushen und erst danach den `[skip ci]`-Übergabe-Commit.

## Version
- Neue Version: `const APP_VERSION` in `web/index.html` **und** die Zeile `**Aktuelle Version: X.Y.Z**` in README.md plus Eintrag im Versionsverlauf. Build-Nummer (= versionCode) setzt die CI, sie steigt nur.

## Regeln
- Alles auf Deutsch. Inhalte fachlich korrekt nach aktuellen Leitlinien (ERC, S3); Monitorbilder müssen zu den Falltexten passen.
- App-Logik nur in `web/index.html`, keine Netzverweise (App läuft offline; `tool/check.sh` prüft das). Android/iOS sind nur Hüllen.
- Corporate Design: hell = schwarze Akzente, Kopfleiste Schwarz mit Gelb; dunkel = Gelb auf Schwarz; nie Gelb auf Weiß.
- Fortschritt liegt im localStorage unter `vitalpfad-v1`: Schlüssel nicht ändern, sonst ist der Fortschritt weg.
- Tests: `bash tool/check.sh`; Oberfläche mit Playwright-Screenshots (hell, dunkel, 390 px) und Durchspielen aller Module prüfen.
