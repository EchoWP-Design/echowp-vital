#!/bin/bash
# Baut die EchoVital-APK ohne Gradle (läuft in GitHub Actions, Android-SDK des Runners).
# Aufruf: android/build.sh <version> <versionCode> <ausgabe.apk>
# Erwartet: dist/web/ (aus tool/build_web.py)
# Signatur: ECHOVITAL_KEYSTORE (Pfad), ECHOVITAL_KEYSTORE_PASSWORD; ohne → Testschlüssel
set -euo pipefail
VER="$1"; VC="$2"; OUT="$(realpath -m "$3")"
cd "$(dirname "$0")"
WEB=../dist/web
test -f "$WEB/index.html" || { echo "dist/web fehlt – zuerst python3 tool/build_web.py"; exit 1; }
SDK="${ANDROID_HOME:-${ANDROID_SDK_ROOT:-}}"
BT="$SDK/build-tools/$(ls "$SDK/build-tools" | sort -V | tail -1)"
# nur stabile Plattformen (android-34, android-35 …), keine Vorab-/Beta-Versionen
PLAT="$(ls -d "$SDK"/platforms/android-* | grep -E '/android-[0-9]+$' | sort -V | tail -1)/android.jar"
echo "build-tools: $BT"; echo "platform: $PLAT"
B=build; rm -rf "$B"; mkdir -p "$B/gen" "$B/classes" "$B/dex"

"$BT/aapt2" compile --dir res -o "$B/res.zip"
"$BT/aapt2" link -I "$PLAT" --manifest AndroidManifest.xml -o "$B/base.apk" "$B/res.zip" --java "$B/gen" \
  -A "$WEB" --min-sdk-version 24 --target-sdk-version 34 --version-code "$VC" --version-name "$VER"
javac -nowarn -encoding UTF-8 -source 8 -target 8 -bootclasspath "$PLAT" -classpath "$PLAT" -d "$B/classes" \
  $(find src "$B/gen" -name '*.java')
"$BT/d8" --release --min-api 24 --lib "$PLAT" --output "$B/dex" $(find "$B/classes" -name '*.class')

cp "$B/base.apk" "$B/unsigned.apk"
(cd "$B/dex" && zip -q -j ../unsigned.apk classes.dex)
unzip -l "$B/unsigned.apk" | grep -q "assets/index.html" || { echo "assets/index.html fehlt in der APK"; exit 1; }
"$BT/zipalign" -p -f 4 "$B/unsigned.apk" "$B/aligned.apk"

KS="${ECHOVITAL_KEYSTORE:-}"; PW="${ECHOVITAL_KEYSTORE_PASSWORD:-}"
if [ -z "$KS" ] || [ ! -s "$KS" ]; then
  echo "::warning::Kein Signierschlüssel (Secret ECHOVITAL_KEYSTORE_B64) – Test-Signatur, Updates nur nach Neuinstallation"
  KS="$B/test.jks"; PW="testtest"
  keytool -genkeypair -keystore "$KS" -storepass "$PW" -keypass "$PW" -alias test -keyalg RSA -keysize 2048 \
    -validity 10000 -dname "CN=EchoVital Test" >/dev/null 2>&1
fi
ALIAS=$(keytool -list -keystore "$KS" -storepass "$PW" 2>/dev/null | grep -m1 -i "PrivateKeyEntry" | cut -d, -f1)
"$BT/apksigner" sign --v4-signing-enabled false --ks "$KS" --ks-pass "pass:$PW" --ks-key-alias "$ALIAS" --out "$OUT" "$B/aligned.apk"
"$BT/apksigner" verify --print-certs "$OUT" | head -3
ls -la "$OUT"
