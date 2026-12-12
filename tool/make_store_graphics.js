// Erzeugt die Grafiken für den Play-Store-Eintrag (Headless-Chromium über Playwright).
// Aufruf: python3 tool/build_web.py && node tool/make_store_graphics.js   (lokal, Ergebnis wird eingecheckt)
// Ergebnis in store/grafiken/: 8 Screenshots 1080×1920, Feature-Grafik 1024×500, App-Symbol 512×512.
// Braucht Python mit Pillow (für das RGBA-Symbol).
// Nach Inhaltsänderungen (z. B. ERC-2025-Abgleich) neu ausführen, damit die Bilder zur App passen.
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const R = path.join(__dirname, '..');
const OUT = path.join(R, 'store', 'grafiken');
const URL = 'file://' + path.join(R, 'dist', 'web', 'index.html');
const FD = path.join(R, 'web', 'fonts');
const DSF = 960 / 390; // App bei 390 px Breite, im Rahmen 960 px breit

const TITEL = [
  ['Vom Gerät zum Fall', '5 Level für NotSan-Azubis, Pflege und Praxis'],
  ['Monitor bedienen', 'Kurven, Vitalwerte und Alarmgrenzen verstehen'],
  ['EKG-Rhythmen erkennen', 'Vom Sinusrhythmus bis zum AV-Block III°'],
  ['Blutgasanalyse lesen', 'Säure-Basen-Haushalt in vier Schritten'],
  ['Beatmung einstellen', 'Lungenprotektiv nach Idealgewicht'],
  ['Live-Fälle', 'Der Patient reagiert auf jede Maßnahme'],
  ['Trainer-Steuerung', 'Pause, Tempo und Vorspulen für Praxisanleiter'],
  ['Debriefing', 'Punkte, Verlauf und Leitlinienbezug'],
];
const DATEI = ['01-uebersicht', '02-monitor', '03-ekg', '04-bga', '05-beatmung', '06-live-fall', '07-trainer', '08-debriefing'];

const css = fs.readFileSync(path.join(FD, 'fonts.css'), 'utf8')
  .replace(/url\(["']?([^"')]+)["']?\)/g, (m, u) => `url(file://${FD}/${u.replace(/^.*\//, '')})`);

(async () => {
  if (!fs.existsSync(URL.slice(7))) throw new Error('dist/web fehlt – zuerst python3 tool/build_web.py');
  fs.mkdirSync(OUT, { recursive: true });
  const b = await chromium.launch();
  const roh = [];

  async function seite(dunkel) {
    const c = await b.newContext({ viewport: { width: 390, height: 640 }, deviceScaleFactor: DSF, colorScheme: dunkel ? 'dark' : 'light' });
    const p = await c.newPage();
    await p.goto(URL);
    await p.waitForTimeout(300);
    await p.check('input[type=checkbox]'); // alle Level freischalten
    await p.evaluate(() => scrollTo(0, 0));
    return p;
  }
  const unterKopf = p => p.evaluate(() => scrollTo(0, document.querySelector('.band').offsetHeight));
  const modul = async (p, name, warten = 500) => { await p.click(`button.mod:has-text("${name}")`); await p.waitForTimeout(warten); };
  const foto = async p => roh.push(await p.screenshot());

  let p = await seite(false); await foto(p);
  p = await seite(true); await modul(p, 'Monitor kennenlernen', 4000); await unterKopf(p); await foto(p);
  p = await seite(false); await modul(p, 'EKG-Rhythmen', 4000); await unterKopf(p); await foto(p);
  p = await seite(false); await modul(p, 'Blutgasanalyse'); await unterKopf(p); await foto(p);
  p = await seite(true); await modul(p, 'Beatmung einstellen');
  await p.click('button.opt:has-text("6–8 ml pro kg Idealgewicht")'); await p.waitForTimeout(400);
  await p.click('button:has-text("Weiter")'); await p.waitForTimeout(4000); await unterKopf(p); await foto(p);
  p = await seite(false); await modul(p, 'Anaphylaxie');
  for (const a of ['Monitoring anlegen', 'ABCDE-Untersuchung', 'Adrenalin 0,5 mg i.m.', 'O₂ 15 l/min', 'i.v.-Zugang', 'Kristalloide 1000']) {
    await p.click(`button.act:has-text("${a}")`); await p.waitForTimeout(1200);
  }
  await p.waitForTimeout(3000); await unterKopf(p); await foto(p);
  await p.click('#trainer summary'); await p.waitForTimeout(300);
  await p.evaluate(() => { const e = document.querySelector('#trainer'); scrollTo(0, e.getBoundingClientRect().top + scrollY - 260); });
  await foto(p);
  await p.click('button.act:has-text("Notarzt nachfordern")'); await p.waitForTimeout(800);
  await p.click('button:has-text("Übergabe an den Notarzt")'); await p.waitForTimeout(800);
  await p.evaluate(() => { const e = document.querySelector('#out'); scrollTo(0, e.getBoundingClientRect().top + scrollY - 20); });
  await foto(p);

  const q = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  for (let i = 0; i < roh.length; i++) {
    const img = 'data:image/png;base64,' + roh[i].toString('base64');
    await q.setContent(`<style>${css}*{margin:0;box-sizing:border-box}
body{width:1080px;height:1920px;background:#0A0A0A;font-family:Inter,sans-serif;position:relative;overflow:hidden}
.h{position:absolute;left:60px;right:60px;top:70px}
.k{display:inline-block;background:#FFD400;color:#0A0A0A;font-weight:900;font-size:30px;padding:4px 16px 6px;border-radius:10px;letter-spacing:.02em;margin-bottom:22px}
h1{color:#FFD400;font-weight:900;font-size:76px;letter-spacing:-.03em;line-height:1.02}
p{color:#e8e8de;font-weight:500;font-size:36px;margin-top:16px}
.ph{position:absolute;left:44px;top:370px;width:992px;height:1600px;border-radius:44px;background:#26261f;padding:16px}
.ph img{display:block;width:960px;height:1575px;border-radius:30px}</style>
<div class="h"><span class="k">EchoVital</span><h1>${TITEL[i][0]}</h1><p>${TITEL[i][1]}</p></div><div class="ph"><img src="${img}"></div>`);
    await q.waitForTimeout(200);
    await q.screenshot({ path: path.join(OUT, `screenshot-${DATEI[i]}.png`) });
  }

  // Feature-Grafik 1024×500
  const sym = 'data:image/png;base64,' + fs.readFileSync(path.join(R, 'branding/symbol/echo-vital-symbol-1024.png')).toString('base64');
  await q.setViewportSize({ width: 1024, height: 500 });
  await q.setContent(`<style>${css}*{margin:0;box-sizing:border-box}
body{width:1024px;height:500px;background:#0A0A0A;font-family:Inter,sans-serif;position:relative;overflow:hidden}
img{position:absolute;left:40px;top:70px;width:360px;height:360px}
.t{position:absolute;left:420px;top:120px}
h1{font-size:96px;font-weight:900;letter-spacing:-.03em;color:#FFD400;display:flex;align-items:center;gap:8px}
h1 span{background:#FFD400;color:#0A0A0A;border-radius:16px;padding:0 18px 6px;line-height:1.1}
p{color:#e8e8de;font-size:32px;font-weight:600;margin-top:18px;line-height:1.25}
svg{position:absolute;left:0;bottom:36px}</style>
<img src="${sym}"><div class="t"><h1>Echo<span>Vital</span></h1><p>Notfall- und Intensivversorgung<br>trainieren. Schritt für Schritt.</p></div>
<svg width="1024" height="70" viewBox="0 0 1024 70"><polyline fill="none" stroke="#FFD400" stroke-opacity=".35" stroke-width="4" stroke-linejoin="round" points="0,45 440,45 452,30 464,45 500,45 512,52 524,5 538,62 550,45 590,45 610,36 630,45 1024,45"/></svg>`);
  await q.waitForTimeout(200);
  await q.screenshot({ path: path.join(OUT, 'feature-grafik-1024x500.png') });

  // App-Symbol 512×512, 32 Bit mit Alphakanal (Play-Vorgabe)
  const s512 = 'data:image/png;base64,' + fs.readFileSync(path.join(R, 'branding/symbol/echo-vital-store-512.png')).toString('base64');
  await q.setViewportSize({ width: 512, height: 512 });
  await q.setContent(`<body style="margin:0"><img src="${s512}" width="512" height="512" style="display:block">`);
  await q.waitForTimeout(100);
  await q.screenshot({ path: path.join(OUT, 'app-symbol-512.png'), omitBackground: true });

  // Playwright speichert deckende Bilder als RGB; Play verlangt 32 Bit (RGBA)
  require('child_process').execFileSync('python3', ['-c',
    'import sys;from PIL import Image;Image.open(sys.argv[1]).convert("RGBA").save(sys.argv[1])',
    path.join(OUT, 'app-symbol-512.png')]);

  await b.close();
  console.log('Store-Grafiken in', OUT);
})();
