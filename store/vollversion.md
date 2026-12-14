# Vollversion einrichten (Google Play und App Store)

Ab Version 1.2.0 ist EchoVital kostenlos mit einer Vollversion zum Einmalkauf. Die App ist dafür fertig, in den Stores fehlt nur noch das Produkt. Solange es nicht angelegt ist, zeigt die App beim Kaufen „Die Vollversion ist … gerade nicht verfügbar“.

## Das Produkt

| Feld | Wert |
|---|---|
| Produkt-ID (beide Stores gleich) | `echovital_vollversion` |
| Art | Einmalkauf, nicht verbrauchbar (Google: „In-App-Produkt“ bzw. „Einmaliges Produkt“, Apple: „Nicht-verbrauchbar“ / Non-Consumable) |
| Name | EchoVital Vollversion |
| Beschreibung | Schaltet alle Level, Zweige und Live-Fälle frei. Einmalkauf, kein Abo. |
| Preis | entscheidest du. Die App zeigt den Preis aus dem Store an, in der Landeswährung des Nutzers. |

**Die Produkt-ID nie ändern.** Sie steht fest im Code (`android/src/de/echowp/echovital/Kauf.java`, `ios/EchoVital/Kauf.swift`). Eine neue ID wäre ein neues Produkt, frühere Käufer hätten die Vollversion dann nicht mehr.

Was frei ist, steuerst du über die Zeile `Frei: ja/nein` in den Inhaltsdateien (siehe `inhalte/README.md`). Dafür musst du im Store nichts ändern.

## Google Play Console

Voraussetzung: bestätigtes Entwicklerkonto und ein **Zahlungsprofil** (Google Payments-Händlerkonto). Ohne Zahlungsprofil lassen sich keine kostenpflichtigen Produkte anlegen.

1. *Einstellungen → Zahlungsprofil*: Händlerkonto anlegen (Name, Adresse, Bankverbindung, Steuerangaben). Als Privatperson mit Verkäufen bist du in der Regel gewerblich tätig, Steuerfragen bitte mit dem Steuerbüro klären.
2. Eine Version mit Billing hochladen, mindestens in den **internen Test** (App-Bundle ab 1.2.0, Artefakt `echovital-play-aab`). Erst dann bietet die Console In-App-Produkte an.
3. *Monetarisieren → Produkte → In-App-Produkte* (je nach Console-Stand „Einmalige Produkte“) → **Produkt erstellen**: Produkt-ID `echovital_vollversion`, Name, Beschreibung, Preis. Speichern und **aktivieren**.
4. **Testkäufe ohne Geld:** *Einstellungen → Lizenztests*: deine Google-Konten (und die der Tester) eintragen, Lizenzantwort `RESPOND_NORMALLY`. Diese Konten kaufen mit einer Testkarte, es wird nichts abgebucht. Am zuverlässigsten klappt das mit der App aus dem Play Store (Test-Track), nicht mit der GitHub-APK.
5. **Gratis-Zugänge** für Schulen, Kurse oder Praxisanleiter: *Monetarisieren → Promocodes* (bis zu 500 Codes pro Quartal). Der Code wird im Play Store eingelöst und schaltet die Vollversion frei.
6. *App-Inhalte → Datensicherheit* und Einstufung anpassen (siehe `play-console-antworten.md`: Kaufverlauf, „Digitale Käufe: Ja“).

Die App bestätigt jeden Kauf selbst (acknowledge). Unbestätigte Käufe erstattet Google nach drei Tagen automatisch, das ist also abgedeckt.

## App Store Connect (iOS)

Voraussetzung: **Apple Developer Program** (99 €/Jahr). Mit der kostenlosen Apple-ID und der Sideloadly-IPA sind keine Käufe möglich.

1. *Geschäftliches* (Business): **Vereinbarung für kostenpflichtige Apps** (Paid Apps Agreement) akzeptieren, Bank- und Steuerdaten eintragen. Ohne sie bleiben In-App-Käufe gesperrt.
2. App anlegen mit Bundle-ID `de.echowp.echovital`.
3. *Monetarisierung → In-App-Käufe* → **Erstellen**: Typ **Nicht-verbrauchbar**, Referenzname „Vollversion“, Produkt-ID `echovital_vollversion`. Preis, deutsche Lokalisierung (Name, Beschreibung) und für die Prüfung einen Screenshot des Fensters „Vollversion“ hinzufügen.
4. Den In-App-Kauf beim ersten Einreichen **zusammen mit der App-Version** zur Prüfung geben (Apple prüft beides zusammen).
5. **Testkäufe:** mit TestFlight oder einem Sandbox-Konto (*Benutzer und Zugriff → Sandbox*). Es wird nichts abgebucht.
6. **Gratis-Zugänge:** In-App-Kauf-Angebotscodes (*In-App-Käufe → Angebotscodes*) oder Promo-Codes.

Apple verlangt einen Knopf „Käufe wiederherstellen“. Er steht im Fenster „Vollversion“.

## Was die App macht

- **Start:** Die App zeigt sofort den gespeicherten Stand (auch offline) und fragt dann beim Store nach, ob ein Kauf vorliegt. Wurde ein Kauf erstattet, wird die Vollversion wieder gesperrt.
- **Kaufen:** Kauffenster des Stores, danach sind alle Schlösser weg. Ausstehende Zahlungen (z. B. Barzahlung, Kaufanfrage in der Familie) schalten frei, sobald der Store sie bestätigt.
- **Käufe wiederherstellen:** holt einen früheren Kauf mit demselben Google-Konto bzw. derselben Apple-ID zurück, z. B. nach Neuinstallation oder auf einem Tablet.
- **„Fortschritt zurücksetzen“** löscht nur den Lernstand, nie die Vollversion.
- **Kein Server:** Der Kauf wird auf dem Gerät gespeichert und beim Store geprüft. Auf einem gerooteten bzw. manipulierten Gerät ließe sich das umgehen; ein eigener Prüfserver lohnt sich dafür nicht.
- **Browser-Vorschau** (`dist/web/index.html`, CI-Artefakt `echovital-vorschau`): Hier gibt es keinen Store. Im Fenster „Vollversion“ schaltet der Schalter „Vollversion testen (nur Vorschau)“ alles frei.
- **APK/IPA aus den GitHub-Releases:** zeigen ebenfalls die Gratisversion. Kaufen geht dort praktisch nicht: Die IPA ist unsigniert, und Google Play wickelt Käufe nur für Versionen ab, die in der Play Console liegen.
