#!/bin/bash
# Baut die EchoVital-APK und optional das App-Bundle (AAB) mit Gradle (läuft in GitHub Actions, Android-SDK des Runners).
# Gradle ist nötig, seit die App die Google-Play-Billing-Bibliothek (Vollversion) mitbringt.
# Aufruf: android/build.sh <version> <versionCode> <ausgabe.apk> [<ausgabe.aab>]
# Erwartet: dist/web/ (aus tool/build_web.py)
# Signatur: ECHOVITAL_KEYSTORE (Pfad), ECHOVITAL_KEYSTORE_PASSWORD; ohne → Testschlüssel
# App-Bundle prüfen (nur mit 4. Argument): BUNDLETOOL_JAR (Pfad zu bundletool-all.jar)
set -euo pipefail
VER="$1"; VC="$2"; OUT="$(realpath -m "$3")"; AAB="${4:+$(realpath -m "$4")}"
TARGET=36   # Google Play: neue Apps und Updates mit Ziel-API 36 (seit 31.08.2026), steht auch in build.gradle
cd "$(dirname "$0")"
test -f ../dist/web/index.html || { echo "dist/web fehlt – zuerst python3 tool/build_web.py"; exit 1; }
SDK="${ANDROID_HOME:-${ANDROID_SDK_ROOT:-}}"
test -d "$SDK" || { echo "Android-SDK fehlt (ANDROID_HOME)"; exit 1; }
BT="$SDK/build-tools/$(ls "$SDK/build-tools" | sort -V | tail -1)"
T="$(mktemp -d)"; trap 'rm -rf "$T"' EXIT

KS="${ECHOVITAL_KEYSTORE:-}"; PW="${ECHOVITAL_KEYSTORE_PASSWORD:-}"
if [ -z "$KS" ] || [ ! -s "$KS" ]; then
  echo "::warning::Kein Signierschlüssel (Secret ECHOVITAL_KEYSTORE_B64) – Test-Signatur, Updates nur nach Neuinstallation"
  KS="$T/test.jks"; PW="testtest"
  keytool -genkeypair -keystore "$KS" -storepass "$PW" -keypass "$PW" -alias test -keyalg RSA -keysize 2048 \
    -validity 10000 -dname "CN=EchoVital Test" >/dev/null 2>&1
fi
ALIAS=$(keytool -list -keystore "$KS" -storepass "$PW" 2>/dev/null | grep -m1 -i "PrivateKeyEntry" | cut -d, -f1)

# Schlüssel und Version als Gradle-Eigenschaften über die Umgebung (nicht auf der Kommandozeile sichtbar)
export ORG_GRADLE_PROJECT_ver="$VER" ORG_GRADLE_PROJECT_vc="$VC"
export ORG_GRADLE_PROJECT_ks="$(realpath "$KS")" ORG_GRADLE_PROJECT_ksPass="$PW" ORG_GRADLE_PROJECT_ksAlias="$ALIAS"
TASKS=(assembleRelease); [ -n "$AAB" ] && TASKS+=(bundleRelease)
./gradlew --no-daemon --console=plain "${TASKS[@]}"

APK=$(ls build/outputs/apk/release/*-release.apk | head -1)
cp "$APK" "$OUT"
"$BT/apksigner" verify --print-certs "$OUT" | head -3
unzip -l "$OUT" | grep -q "assets/index.html" || { echo "assets/index.html fehlt in der APK"; exit 1; }
"$BT/aapt2" dump badging "$OUT" > "$T/badging.txt"
grep -q "targetSdkVersion:'$TARGET'" "$T/badging.txt" || { echo "targetSdkVersion der APK ist nicht $TARGET"; exit 1; }
grep -q "com.android.vending.BILLING" "$T/badging.txt" || { echo "Berechtigung com.android.vending.BILLING fehlt (Billing-Bibliothek)"; exit 1; }
grep -E "^(package|sdkVersion|targetSdkVersion|uses-permission)" "$T/badging.txt"
ls -la "$OUT"

[ -n "$AAB" ] || exit 0
# ---------- App-Bundle (AAB) für Google Play ----------
cp "$(ls build/outputs/bundle/release/*-release.aab | head -1)" "$AAB"
jarsigner -verify "$AAB" | grep -q "jar verified" || { echo "AAB-Signatur ungültig"; exit 1; }
BTJ="${BUNDLETOOL_JAR:-}"
if [ -s "$BTJ" ]; then
  java -jar "$BTJ" validate --bundle="$AAB" >/dev/null
  java -jar "$BTJ" dump manifest --bundle="$AAB" --xpath=/manifest/uses-sdk/@android:targetSdkVersion | grep -qx "$TARGET" \
    || { echo "targetSdkVersion im AAB ist nicht $TARGET"; exit 1; }
  # Gegenprobe: universelle APK aus dem Bundle muss die App-Seite enthalten
  java -jar "$BTJ" build-apks --bundle="$AAB" --output="$T/test.apks" --mode=universal \
    --ks="$KS" --ks-pass="pass:$PW" --ks-key-alias="$ALIAS" >/dev/null
  (cd "$T" && unzip -o -q test.apks universal.apk && unzip -l universal.apk | grep -q "assets/index.html") \
    || { echo "assets/index.html fehlt in der APK aus dem Bundle"; exit 1; }
fi
echo "AAB ok: signiert, targetSdk $TARGET"
ls -la "$AAB"
