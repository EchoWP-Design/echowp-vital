#!/usr/bin/env node
/*
 * EchoVital-Inhalte: liest alle Textdateien aus inhalte/ und macht daraus die Daten für die App.
 *
 *   node tool/inhalte.js            prüfen und Übersicht zeigen (Fehler auf Deutsch, mit Datei und Zeile)
 *   node tool/inhalte.js --json     prüfen und die Daten als JSON ausgeben (nutzt tool/build_web.py)
 *
 * Das Format ist in inhalte/README.md beschrieben, eine Vorlage liegt in inhalte/VORLAGE.md.
 */
'use strict';
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const DIR = path.join(ROOT, 'inhalte');

/* ---------- Wörterbücher (deutsche Begriffe → interne Namen) ---------- */
const norm = s => String(s).trim().toLowerCase().replace(/[₂]/g, '2').replace(/[\s_]+/g, ' ');
const RHYTHMUS = {
  'sinusrhythmus': 'sr', 'sr': 'sr', 'sinustachykardie': 'stach', 'stach': 'stach',
  'sinusbradykardie': 'sbrady', 'sbrady': 'sbrady', 'av-block i': 'avb1', 'av-block 1': 'avb1', 'avb1': 'avb1',
  'av-block iii': 'avb3', 'av-block 3': 'avb3', 'avb3': 'avb3', 'vorhofflimmern': 'af',
  'kammertachykardie': 'vt', 'vt': 'vt', 'kammerflimmern': 'vf', 'vf': 'vf', 'asystolie': 'asys', 'asys': 'asys',
  'st-hebung': 'stemi', 'stemi': 'stemi', 'muskelzittern': 'tremor', 'tremor': 'tremor'
};
const KAPNO = {
  'normal': 'normal', 'haifisch': 'shark', 'haifischflosse': 'shark', 'shark': 'shark', 'null': 'zero', 'zero': 'zero',
  'reanimation': 'cpr', 'cpr': 'cpr', 'reanimation niedrig': 'cprlow', 'cprlow': 'cprlow',
  'rückatmung': 'rebreath', 'rebreath': 'rebreath', 'curare': 'curare', 'curare-kerbe': 'curare'
};
// Anzeigefelder auf dem Monitor
const FELD = { 'hf': 'hr', 'spo2': 'spo2', 'rr': 'nibp', 'nibp': 'nibp', 'etco2': 'co2', 'co2': 'co2', 'af': 'af', 'temp': 'temp' };
const KURVE = { 'ekg': 'ecg', 'pleth': 'pleth', 'pulskurve': 'pleth', 'co2': 'co2', 'kapno': 'co2', 'kapnografie': 'co2' };
const WERT = { 'hf': 'hr', 'spo2': 'spo2', 'af': 'af', 'etco2': 'etco2', 'temp': 'temp' };
const GRENZE = { 'hf': 'hr', 'spo2': 'spo2', 'rr': 'sys', 'etco2': 'co2', 'af': 'af' };
const PRIO = { 'rot': 'high', 'hoch': 'high', 'gelb': 'med', 'mittel': 'med', 'technisch': 'tech', 'blau': 'tech', 'cyan': 'tech' };
const STUFE = { 'basis': 'basis', 'fortgeschritten': 'fort', 'fort': 'fort', 'experte': 'experte' };
const KOMPETENZ = { 'bedienung': 'bedienung', 'diagnostik': 'diagnostik', 'bewertung': 'bewertung', 'behandlung': 'behandlung' };
const VERDIKT = { 'gut': 'gut', 'richtig': 'gut', 'falsch': 'falsch', 'neutral': 'neutral', 'befund': 'befund', 'info': 'info' };
const BILDER = ['elektroden'];
const JANEIN = { 'ja': true, 'nein': false };
const ABSCHNITTE = { 'frage': 'mc', 'monitor finden': 'find', 'reihenfolge': 'order', 'untersuchung': 'assess', 'alarmgrenzen': 'limits', 'fall': 'treat' };

// erlaubte Schlüssel je Abschnitt
const GERAET = ['monitor', 'monitor-text', 'monitor-titel', 'alarm', 'blinkt', 'kurven', 'felder', 'verdeckt', 'grenzen', 'pulskurve', 'pulslos', 'hf-anzeige',
  'info-titel', 'info', 'bild', 'tabelle', 'bga', 'bga-text', 'fio2'];
const KEYS = {
  mc: ['schwierigkeit', 'frage', 'hinweis', 'tipp', 'erklärung', 'zeit', 'mischen', ...GERAET],
  find: ['schwierigkeit', 'frage', 'ziel', 'erklärung', ...GERAET],
  order: ['schwierigkeit', 'frage', 'hinweis', 'erklärung', ...GERAET],
  assess: ['schwierigkeit', 'frage', 'patient', 'geschichte', 'erklärung', ...GERAET],
  limits: ['schwierigkeit', 'frage', 'hinweis', 'start', 'sinnvoll', 'erklärung', ...GERAET],
  treat: ['schwierigkeit', 'aufgabe', 'patient', 'geschichte', 'ort', 'dauer', 'tempo', 'ende', 'start', 'verdeckt', 'felder', 'verlauf', 'status', 'abbruch', 'start-text', 'leitlinie'],
  aktion: ['gruppe', 'bewertung', 'rückmeldung', 'zeitbedarf', 'wirkung', 'stoppt verlauf', 'zeigt', 'braucht', 'mehrfach', 'abstand', 'status'],
  modul: ['kürzel', 'untertitel', 'level', 'frei', 'zweig'],
  zweig: ['kürzel', 'für', 'beschreibung', 'reihenfolge'],
  level: ['kompetenz', 'beschreibung', 'module', 'frei']
};
const MEHRFACH_OK = ['abbruch']; // Schlüssel, die mehrmals vorkommen dürfen

/* ---------- Fehlersammlung ---------- */
const errors = [], warnings = [];
let CUR = '';
const rel = f => path.relative(ROOT, f).split(path.sep).join('/');
function err(line, msg) { errors.push(`${CUR}${line ? ', Zeile ' + line : ''}: ${msg}`); }
function warn(line, msg) { warnings.push(`${CUR}${line ? ', Zeile ' + line : ''}: ${msg}`); }

/* ---------- Zahlen und Listen ---------- */
const zahl = s => { const t = String(s).trim().replace(',', '.'); return /^[+-]?\d+(\.\d+)?$/.test(t) ? Number(t) : NaN; };
const liste = s => String(s).split(/,\s+|;\s*/).map(x => x.trim()).filter(Boolean);
const bereich = s => { const m = String(s).trim().match(/^(\d+(?:[.,]\d+)?)?\s*[-–]\s*(\d+(?:[.,]\d+)?)?$/); return m ? [m[1] != null ? zahl(m[1]) : null, m[2] != null ? zahl(m[2]) : null] : null; };

/* ---------- Zeilen in Blöcke zerlegen ---------- */
// Ein Block: Überschrift + Zeilen. Eine Zeile "Schlüssel: Wert" nur, wenn der Schlüssel im Abschnitt erlaubt ist.
function readLines(file) {
  return fs.readFileSync(file, 'utf8').replace(/^﻿/, '').split(/\r?\n/);
}
function fields(lines, allowed, ctx) {
  // lines: [{n,text}] → {keys:{k:{v,n}}, multi:{k:[{v,n}]}, plus:[], minus:[], numbered:[], pipes:[], bullets:[]}
  const out = { keys: {}, multi: {}, plus: [], minus: [], numbered: [], pipes: [], bullets: [] };
  let last = null;
  for (const { n, text } of lines) {
    const t = text.trim();
    if (!t || t.startsWith('<!--') || t.startsWith('//')) { if (!t) last = null; continue; }
    let m;
    if ((m = t.match(/^\+\s+(.*)$/))) { out.plus.push({ v: m[1], n, pos: out.plus.length + out.minus.length }); last = null; continue; }
    if ((m = t.match(/^-\s+(.*)$/))) {
      if (ctx === 'bewertung') { out.bullets.push({ v: m[1], n }); last = null; continue; }
      out.minus.push({ v: m[1], n, pos: out.plus.length + out.minus.length }); last = null; continue;
    }
    if ((m = t.match(/^(\d+)[.)]\s+(.*)$/))) { out.numbered.push({ v: m[2], n }); last = null; continue; }
    if ((m = t.match(/^([A-Ex])\s*\|\s*(.*)$/))) { out.pipes.push({ cat: m[1], v: m[2], n }); last = null; continue; }
    if ((m = t.match(/^([A-Za-zÄÖÜäöüß0-9₂ -]+?):\s*(.*)$/)) && allowed.includes(norm(m[1]))) {
      const k = norm(m[1]);
      if (MEHRFACH_OK.includes(k)) { (out.multi[k] = out.multi[k] || []).push({ v: m[2], n }); last = { multi: k }; continue; }
      if (out.keys[k]) err(n, `„${m[1]}“ steht doppelt in diesem Abschnitt.`);
      out.keys[k] = { v: m[2], n }; last = k; continue;
    }
    if ((m = t.match(/^([A-Za-zÄÖÜäöüß0-9₂ -]{2,24}):\s/)) && !last) {
      err(n, `Unbekannter Schlüssel „${m[1]}“. Erlaubt sind hier: ${allowed.map(k => k[0].toUpperCase() + k.slice(1)).join(', ')}.`); continue;
    }
    // Fortsetzungszeile: an den letzten Wert anhängen
    if (last && typeof last === 'string') { out.keys[last].v += (out.keys[last].v ? ' ' : '') + t; continue; }
    if (last && last.multi) { const a = out.multi[last.multi]; a[a.length - 1].v += ' ' + t; continue; }
    err(n, `Diese Zeile kann ich nicht zuordnen: „${t.slice(0, 60)}“. Steht ein Schlüssel davor (z. B. „Frage:“)?`);
  }
  return out;
}
const val = (f, k) => f.keys[k] ? f.keys[k].v.trim() : undefined;
const lineOf = (f, k, d) => f.keys[k] ? f.keys[k].n : d;

/* ---------- Monitorwerte ---------- */
// "HF 112, SpO2 89, RR 86/54, AF 28, etCO2 30, Temp 38,9, Rhythmus Sinustachykardie, Kapno Haifisch"
function monitorWerte(s, n, out) {
  if (norm(s) === 'standard') return out;
  for (const tok of liste(s)) {
    const m = tok.match(/^(\S+)\s+(.+)$/);
    if (!m) { err(n, `„${tok}“: erwartet wird Name und Wert, z. B. „HF 112“.`); continue; }
    const k = norm(m[1]), v = m[2].trim();
    if (k === 'rr') {
      const r = v.match(/^(\d+)\s*\/\s*(\d+)$/);
      if (r) { out.sys = +r[1]; out.dia = +r[2]; } else if (v === '–' || v === '-') { out.sys = null; out.dia = null; } else err(n, `Blutdruck „${v}“ bitte als „RR 120/80“ schreiben.`);
    } else if (k === 'rhythmus') {
      const r = RHYTHMUS[norm(v)]; if (r) out.rhythm = r; else err(n, `Rhythmus „${v}“ kenne ich nicht. Möglich: Sinusrhythmus, Sinustachykardie, Sinusbradykardie, Vorhofflimmern, AV-Block I, AV-Block III, Kammertachykardie, Kammerflimmern, Asystolie, ST-Hebung, Muskelzittern.`);
    } else if (k === 'kapno' || k === 'kapnografie') {
      const c = KAPNO[norm(v)]; if (c) out.capno = c; else err(n, `Kapnografie „${v}“ kenne ich nicht. Möglich: normal, Haifisch, Null, Reanimation, Reanimation niedrig, Rückatmung, Curare.`);
    } else if (WERT[k]) {
      if (v === '–' || v === '-') out[WERT[k]] = null;
      else { const z = zahl(v); if (isNaN(z)) err(n, `„${tok}“: Der Wert ist keine Zahl.`); else out[WERT[k]] = z; }
    } else err(n, `„${m[1]}“ kenne ich nicht. Möglich: HF, SpO2, RR, AF, etCO2, Temp, Rhythmus, Kapno.`);
  }
  return out;
}
function feldListe(s, n, dict, was) {
  return liste(s).map(x => { const k = dict[norm(x)]; if (!k) err(n, `${was} „${x}“ kenne ich nicht. Möglich: ${[...new Set(Object.keys(dict))].join(', ')}.`); return k; }).filter(Boolean);
}

/* ---------- Gerät (Monitor, Info, BGA) ---------- */
function geraet(f, typ) {
  const has = k => f.keys[k] != null;
  const kinds = [];
  if (['monitor', 'monitor-text', 'monitor-titel', 'alarm', 'blinkt', 'kurven', 'felder', 'verdeckt', 'grenzen', 'pulskurve', 'pulslos', 'hf-anzeige'].some(has) || typ === 'find' || typ === 'assess') kinds.push('monitor');
  if (['info', 'info-titel', 'bild', 'tabelle'].some(has)) kinds.push('info');
  if (['bga', 'bga-text', 'fio2'].some(has)) kinds.push('bga');
  if (kinds.length > 1) { err(lineOf(f, 'monitor', 0), `Eine Aufgabe zeigt nur ein Gerät: entweder Monitor, Info oder BGA (gefunden: ${kinds.join(', ')}).`); }
  const kind = kinds[0];
  if (!kind) return undefined;
  if (kind === 'monitor') {
    const o = { type: 'monitor' };
    if (typ === 'find') o.find = true;
    if (has('monitor')) monitorWerte(val(f, 'monitor'), lineOf(f, 'monitor'), o);
    if (has('hf-anzeige')) { const v = val(f, 'hf-anzeige'); o.hrText = isNaN(zahl(v)) ? v : zahl(v); }
    if (has('pulskurve')) { const v = norm(val(f, 'pulskurve')); if (v === 'aus' || v === 'nein') o.pleth = false; else if (!isNaN(zahl(v))) o.plethHr = zahl(v); else err(lineOf(f, 'pulskurve'), 'Pulskurve: „aus“ oder eine Frequenz (z. B. 80) angeben.'); }
    if (has('pulslos')) { if (norm(val(f, 'pulslos')) === 'ja') o.pulseless = true; }
    if (has('kurven')) o.lanes = feldListe(val(f, 'kurven'), lineOf(f, 'kurven'), KURVE, 'Kurve');
    if (has('felder')) o.tiles = feldListe(val(f, 'felder'), lineOf(f, 'felder'), FELD, 'Feld');
    if (has('verdeckt')) o.hidden = feldListe(val(f, 'verdeckt'), lineOf(f, 'verdeckt'), FELD, 'Feld');
    if (typ === 'assess' && !has('verdeckt')) o.hidden = (o.tiles || ['hr', 'spo2', 'nibp', 'co2', 'af', 'temp']).slice();
    if (has('blinkt')) o.flash = feldListe(val(f, 'blinkt'), lineOf(f, 'blinkt'), FELD, 'Feld');
    if (has('alarm')) {
      const [p, ...t] = val(f, 'alarm').split('|'); const prio = PRIO[norm(p)];
      if (!prio || !t.length) err(lineOf(f, 'alarm'), 'Alarm bitte so schreiben: „Alarm: rot | HF niedrig 44“ (rot, gelb oder technisch).');
      else o.alarm = { prio, text: t.join('|').trim() };
    }
    if (has('grenzen')) {
      const lim = {};
      for (const tok of liste(val(f, 'grenzen'))) {
        const m = tok.match(/^(\S+)\s+(.+)$/); const k = m && GRENZE[norm(m[1])]; const b = m && bereich(m[2]);
        if (!k || !b) { err(lineOf(f, 'grenzen'), `Grenze „${tok}“ bitte so schreiben: „SpO2 92-“ oder „HF 50-120“.`); continue; }
        lim[k] = b;
      }
      o.limits = lim;
    }
    if (has('monitor-text')) o.note = val(f, 'monitor-text');
    if (has('monitor-titel')) o.caption = val(f, 'monitor-titel');
    return o;
  }
  if (kind === 'info') {
    const o = { type: 'info' };
    if (has('info-titel')) o.titel = val(f, 'info-titel');
    if (has('info')) o.text = val(f, 'info');
    if (has('bild')) { const b = norm(val(f, 'bild')); if (!BILDER.includes(b)) err(lineOf(f, 'bild'), `Bild „${val(f, 'bild')}“ gibt es nicht. Möglich: ${BILDER.join(', ')}.`); o.bild = b; }
    if (has('tabelle')) {
      o.tabelle = val(f, 'tabelle').split(';').map(x => x.trim()).filter(Boolean).map(r => {
        const i = r.indexOf('='); if (i < 0) { err(lineOf(f, 'tabelle'), `Tabellenzeile „${r}“ braucht ein „=“, z. B. „Atemfrequenz = 18/min“.`); return [r, '']; }
        return [r.slice(0, i).trim(), r.slice(i + 1).trim()];
      });
    }
    return o;
  }
  const o = { type: 'bga', v: {} };
  const MAP = { 'ph': 'pH', 'pco2': 'pCO2', 'po2': 'pO2', 'hco3': 'HCO3', 'be': 'BE', 'lac': 'Lac', 'laktat': 'Lac' };
  if (has('bga')) for (const tok of liste(val(f, 'bga'))) {
    const m = tok.match(/^(\S+)\s+(\S+)$/); const k = m && MAP[norm(m[1]).replace('⁻', '')];
    if (!k || isNaN(zahl(m[2]))) { err(lineOf(f, 'bga'), `BGA-Wert „${tok}“ bitte so: „pH 7,24“ (möglich: pH, pCO2, pO2, HCO3, BE, Lac).`); continue; }
    o.v[k] = zahl(m[2]);
  } else err(lineOf(f, 'bga-text', 0), 'Für eine BGA fehlt die Zeile „BGA: pH 7,40, pCO2 40, …“.');
  if (has('bga-text')) o.note = val(f, 'bga-text');
  if (has('fio2')) o.fio2 = zahl(val(f, 'fio2'));
  return o;
}

/* ---------- Aufgaben ---------- */
function stufe(f, n) {
  const v = val(f, 'schwierigkeit');
  if (!v) { err(n, 'Es fehlt „Schwierigkeit: Basis“ (oder Fortgeschritten, Experte).'); return 'basis'; }
  const d = STUFE[norm(v)]; if (!d) err(lineOf(f, 'schwierigkeit'), `Schwierigkeit „${v}“ gibt es nicht. Möglich: Basis, Fortgeschritten, Experte.`);
  return d || 'basis';
}
function need(f, k, n, label) { const v = val(f, k); if (!v) err(n, `Es fehlt „${label || k[0].toUpperCase() + k.slice(1)}:“.`); return v || ''; }

function aufgabe(typ, block) {
  const n = block.n;
  if (typ === 'treat') return fall(block, { t: typ });
  const f = fields(block.lines, KEYS[typ]);
  const it = { t: typ, d: stufe(f, n) };
  const dev = geraet(f, typ);
  if (dev) it.dev = dev;
  if (typ === 'find') { const z = FELD[norm(need(f, 'ziel', n))]; if (!z) err(lineOf(f, 'ziel', n), 'Ziel muss ein Monitorfeld sein: HF, SpO2, RR, etCO2, AF oder Temp.'); it.target = z; }
  if (typ !== 'assess') it.q = need(f, 'frage', n);
  else { it.q = need(f, 'frage', n); it.patient = need(f, 'patient', n); it.story = need(f, 'geschichte', n); }
  if (val(f, 'hinweis')) it.ctx = val(f, 'hinweis');
  if (typ === 'limits') {
    const st = {}, ok = {};
    const SK = { 'hf unten': 'hrLo', 'hf oben': 'hrHi', 'spo2': 'spo2', 'spo2 unten': 'spo2', 'rr unten': 'sysLo', 'rr oben': 'sysHi' };
    const s = need(f, 'start', n);
    for (const tok of liste(s)) {
      const m = tok.match(/^(\S+)\s+(.+)$/); const k = m && norm(m[1]); const b = m && bereich(m[2]);
      if (k === 'hf' && b) { st.hrLo = b[0]; st.hrHi = b[1]; } else if (k === 'rr' && b) { st.sysLo = b[0]; st.sysHi = b[1]; } else if (k === 'spo2' && !isNaN(zahl(m[2]))) st.spo2 = zahl(m[2]);
      else err(lineOf(f, 'start'), `Startwert „${tok}“ bitte so: „HF 30-200, SpO2 80, RR 60-240“.`);
    }
    for (const tok of liste(need(f, 'sinnvoll', n))) {
      const m = tok.match(/^(.+?)\s+(\d+\s*[-–]\s*\d+)$/); const k = m && SK[norm(m[1])];
      if (!k) { err(lineOf(f, 'sinnvoll'), `„${tok}“ bitte so: „HF unten 40-55“ (HF unten, HF oben, SpO2, RR unten, RR oben).`); continue; }
      ok[k] = bereich(m[2]);
    }
    for (const k of ['hrLo', 'hrHi', 'spo2', 'sysLo', 'sysHi']) if (ok[k] == null) err(lineOf(f, 'sinnvoll', n), `Bei „Sinnvoll:“ fehlt ${k}.`);
    it.start = st; it.ok = ok;
  }
  if (typ === 'order') {
    if (f.numbered.length < 3) err(n, 'Eine Reihenfolge braucht mindestens 3 nummerierte Schritte („1. …“, „2. …“).');
    it.steps = f.numbered.map(x => x.v);
  }
  if (typ === 'assess') {
    const REV = { A: [], B: ['af', 'spo2'], C: ['hr', 'nibp'], D: [], E: ['temp'] };
    if (f.pipes.length < 3) err(n, 'Eine Untersuchung braucht Zeilen wie „B | Atmung prüfen | AF 32/min, Giemen“.');
    it.exams = f.pipes.map(p => {
      const parts = p.v.split('|').map(x => x.trim());
      if (parts.length < 2) err(p.n, 'Untersuchungszeile bitte so: „B | Was untersucht wird | Was man findet“.');
      const e = { cat: p.cat, label: parts[0], find: parts[1] || '' };
      const z = parts[2] && parts[2].match(/^zeigt:\s*(.*)$/i);
      const reveal = z ? feldListe(z[1], p.n, FELD, 'Feld') : REV[p.cat];
      if (reveal && reveal.length) e.reveal = reveal;
      return e;
    });
  }
  if (typ === 'mc' || typ === 'assess') {
    const all = [...f.plus, ...f.minus].sort((a, b) => a.pos - b.pos);
    if (f.plus.length !== 1) err(n, `Genau eine Antwort muss mit „+“ als richtig markiert sein (gefunden: ${f.plus.length}).`);
    if (all.length < 2) err(n, 'Es braucht mindestens zwei Antworten (Zeilen mit „+ “ oder „- “).');
    it.o = all.map(x => x.v); it.a = Math.max(0, all.indexOf(f.plus[0]));
    if (val(f, 'mischen') && norm(val(f, 'mischen')) === 'nein') it.noShuffle = true;
    if (val(f, 'zeit')) { const z = zahl(val(f, 'zeit')); if (isNaN(z) || z < 3) err(lineOf(f, 'zeit'), 'Zeit in Sekunden angeben, mindestens 3.'); else it.timer = z; }
  }
  if (val(f, 'tipp')) it.hint = val(f, 'tipp');
  it.ex = need(f, 'erklärung', n);
  // Schlüsselreihenfolge wie in der App (für Vergleiche)
  return it;
}

/* ---------- Live-Fall ---------- */
const PARAM = { 'hf': 'hr', 'spo2': 'spo2', 'rr': 'sys', 'af': 'af', 'etco2': 'etco2', 'mad': 'map', 'temp': 'temp' };
function wirkung(s, n, erlaubtRhythmus) {
  // "SpO2 +6, RR +20, HF -15, Rhythmus Sinusrhythmus" → {spo2:6, sys:20, dia:12, hr:-15, rhythm:'sr'}
  const o = {};
  for (const tok of liste(s)) {
    const m = tok.match(/^(\S+)\s+(.+)$/);
    if (!m) { err(n, `„${tok}“ bitte so: „SpO2 +5“.`); continue; }
    const k = norm(m[1]), v = m[2].trim();
    if (k === 'rhythmus' && erlaubtRhythmus) { const r = RHYTHMUS[norm(v)]; if (r) o.rhythm = r; else err(n, `Rhythmus „${v}“ kenne ich nicht. Möglich: Sinusrhythmus, Sinustachykardie, Sinusbradykardie, Vorhofflimmern, AV-Block I, AV-Block III, Kammertachykardie, Kammerflimmern, Asystolie, ST-Hebung, Muskelzittern.`); continue; }
    if (k === 'rr') {
      const r = v.match(/^([+-]?\d+(?:[.,]\d+)?)(?:\s*\/\s*([+-]?\d+(?:[.,]\d+)?))?$/);
      if (!r) { err(n, `„${tok}“ bitte so: „RR +20“ oder „RR +20/+10“.`); continue; }
      o.sys = zahl(r[1]); o.dia = r[2] != null ? zahl(r[2]) : Math.round(zahl(r[1]) * 0.6 * 10) / 10; continue;
    }
    const p = { 'hf': 'hr', 'spo2': 'spo2', 'af': 'af', 'etco2': 'etco2' }[k];
    if (!p || isNaN(zahl(v))) { err(n, `„${tok}“: möglich sind HF, SpO2, RR, AF, etCO2${erlaubtRhythmus ? ', Rhythmus' : ''} mit Zahl, z. B. „HF -10“.`); continue; }
    o[p] = zahl(v);
  }
  return o;
}
function bedingung(s, n, ids) {
  // Ausdruck → Baum; "oder" bindet schwächer als "und"
  const ors = s.split(/\s+oder\s+/i).map(part => part.split(/\s+und\s+/i).map(t => term(t.trim())));
  return ors.length === 1 && ors[0].length === 1 ? ors[0][0] : { oder: ors.map(a => a.length === 1 ? a[0] : { und: a }) };
  function ref(id) { if (!ids.includes(id)) err(n, `Bedingung: Maßnahme „${id}“ gibt es in diesem Fall nicht. Vorhanden: ${ids.join(', ')}.`); return id; }
  function term(t) {
    let m;
    if (/^keine fehler$/i.test(t)) return { fehler: 0 };
    if ((m = t.match(/^nicht\s+(\S+)$/i))) return { nicht: ref(m[1]) };
    if ((m = t.match(/^(\S+)\s+vor\s+(\S+)$/i))) return { vor: [ref(m[1]), ref(m[2])] };
    if ((m = t.match(/^(\S+)\s+bis\s+(\d+(?:[.,]\d+)?)(?:\s*min(?:uten?)?)?$/i))) return { bis: [ref(m[1]), zahl(m[2]) * 60] };
    if ((m = t.match(/^(\S+)\s+(\d+)\s*-?\s*mal$/i))) return { mal: [ref(m[1]), +m[2]] };
    if ((m = t.match(/^(\S+)\s+(ab|unter|über)\s+(\d+(?:[.,]\d+)?)$/i)) && PARAM[norm(m[1])]) return { wert: [PARAM[norm(m[1])], m[2].toLowerCase(), zahl(m[3])] };
    if (/^\S+$/.test(t)) return { getan: ref(t) };
    err(n, `Bedingung „${t}“ verstehe ich nicht. Möglich: „kürzel“, „nicht kürzel“, „kürzel bis 5“, „a vor b“, „kürzel 2-mal“, „SpO2 ab 94“, „keine Fehler“, verbunden mit „und“/„oder“.`);
    return { getan: '?' };
  }
}
function fall(block, it) {
  const f = fields(block.lines.filter(l => l.sub == null), KEYS.treat);
  const n = block.n;
  it.d = stufe(f, n);
  it.max = 0;
  it.q = need(f, 'aufgabe', n);
  const F = { patient: need(f, 'patient', n), story: need(f, 'geschichte', n) };
  F.caption = val(f, 'ort') || 'Einsatz';
  F.dauer = val(f, 'dauer') ? zahl(val(f, 'dauer')) : 15;
  if (isNaN(F.dauer) || F.dauer < 2 || F.dauer > 60) err(lineOf(f, 'dauer'), 'Dauer in Minuten angeben (2 bis 60).');
  F.tempo = val(f, 'tempo') ? zahl(val(f, 'tempo')) : 4;
  if (isNaN(F.tempo) || F.tempo < 1 || F.tempo > 10) err(lineOf(f, 'tempo'), 'Tempo zwischen 1 und 10 angeben (4 heißt: 1 Sekunde echt = 4 Sekunden im Fall).');
  F.ende = val(f, 'ende') || 'Übergabe, Fall beenden';
  F.start = monitorWerte(need(f, 'start', n), lineOf(f, 'start', n), {});
  for (const k of ['hr', 'spo2', 'sys', 'af']) if (F.start[k] === undefined) err(lineOf(f, 'start', n), `Bei „Start:“ fehlt ${({ hr: 'HF', spo2: 'SpO2', sys: 'RR', af: 'AF' })[k]}.`);
  const vd = val(f, 'verdeckt');
  F.verdeckt = !vd || norm(vd) === 'keine' ? [] : norm(vd) === 'alle' ? ['hr', 'spo2', 'nibp', 'co2', 'af', 'temp'] : feldListe(vd, lineOf(f, 'verdeckt'), FELD, 'Feld');
  if (val(f, 'felder')) F.tiles = feldListe(val(f, 'felder'), lineOf(f, 'felder'), FELD, 'Feld');
  F.verlauf = val(f, 'verlauf') ? wirkung(val(f, 'verlauf').replace(/\s*pro minute\s*$/i, ''), lineOf(f, 'verlauf'), false) : {};
  if (val(f, 'status')) F.status = val(f, 'status');
  if (val(f, 'start-text')) F.startText = val(f, 'start-text');
  if (val(f, 'leitlinie')) F.debrief = val(f, 'leitlinie'); else warn(n, 'Fall ohne „Leitlinie:“ (Text für das Debriefing).');
  F.abbruch = (f.multi.abbruch || []).map(a => {
    const [c, ...t] = a.v.split('|'); const m = c.trim().match(/^(\S+)\s+(unter|über)\s+(\d+(?:[.,]\d+)?)$/i);
    if (!m || !PARAM[norm(m[1])] || !t.length) { err(a.n, 'Abbruch bitte so: „Abbruch: SpO2 unter 75 | Was passiert“.'); return null; }
    return { p: PARAM[norm(m[1])], op: m[2].toLowerCase(), w: zahl(m[3]), text: t.join('|').trim() };
  }).filter(Boolean);

  // Maßnahmen
  F.aktionen = [];
  const subs = [];
  for (const l of block.lines) if (l.sub != null) { if (!subs[l.sub]) subs[l.sub] = { head: block.subs[l.sub], lines: [] }; subs[l.sub].lines.push(l); }
  block.subs.forEach((h, i) => { if (!subs[i]) subs[i] = { head: h, lines: [] }; });
  const bewertung = [];
  for (const s of subs) {
    const h = s.head;
    if (/^bewertung$/i.test(h.text)) { bewertung.push(s); continue; }
    const m = h.text.match(/^Maßnahme\s+([a-z0-9-]+)\s*:\s*(.+)$/i);
    if (!m) { err(h.n, 'Unterabschnitt bitte „### Maßnahme kürzel: Beschriftung“ oder „### Bewertung“ nennen.'); continue; }
    const af = fields(s.lines, KEYS.aktion);
    const a = { id: m[1], label: m[2].trim(), cat: val(af, 'gruppe') || 'Maßnahmen' };
    if (F.aktionen.some(x => x.id === a.id)) err(h.n, `Kürzel „${a.id}“ gibt es in diesem Fall schon.`);
    const b = val(af, 'bewertung'); if (b) { a.v = VERDIKT[norm(b)]; if (!a.v) err(lineOf(af, 'bewertung'), 'Bewertung: gut, falsch, neutral, befund oder info.'); }
    if (val(af, 'rückmeldung')) a.fb = val(af, 'rückmeldung');
    if (val(af, 'zeitbedarf')) { a.cost = zahl(val(af, 'zeitbedarf')); if (isNaN(a.cost)) err(lineOf(af, 'zeitbedarf'), 'Zeitbedarf in Sekunden als Zahl.'); }
    if (val(af, 'wirkung')) a.wirkung = wirkung(val(af, 'wirkung'), lineOf(af, 'wirkung'), true);
    if (val(af, 'stoppt verlauf')) a.stopp = norm(val(af, 'stoppt verlauf')) === 'ja';
    if (val(af, 'zeigt')) a.zeigt = feldListe(val(af, 'zeigt'), lineOf(af, 'zeigt'), FELD, 'Feld');
    if (val(af, 'braucht')) a.req = liste(val(af, 'braucht'));
    if (val(af, 'mehrfach')) { const v = norm(val(af, 'mehrfach')); a.mehrfach = v === 'ja' ? 99 : zahl(v); if (isNaN(a.mehrfach)) err(lineOf(af, 'mehrfach'), 'Mehrfach: „ja“ oder eine Höchstzahl, z. B. 2.'); }
    if (val(af, 'abstand')) { a.abstand = zahl(val(af, 'abstand')) * 60; if (isNaN(a.abstand)) err(lineOf(af, 'abstand'), 'Abstand in Minuten.'); }
    if (val(af, 'status')) a.status = val(af, 'status');
    a._n = h.n;
    F.aktionen.push(a);
  }
  const ids = F.aktionen.map(a => a.id);
  for (const a of F.aktionen) { for (const r of a.req || []) if (!ids.includes(r)) err(a._n, `„Braucht: ${r}“: Diese Maßnahme gibt es nicht.`); delete a._n; }
  if (F.aktionen.length < 3) err(n, 'Ein Fall braucht mindestens 3 Maßnahmen („### Maßnahme kürzel: Beschriftung“).');
  if (F.verdeckt.length && !F.aktionen.some(a => a.zeigt)) err(n, 'Werte sind verdeckt, aber keine Maßnahme zeigt sie („Zeigt: HF, SpO2, RR“).');
  if (bewertung.length !== 1) err(n, 'Ein Fall braucht genau einen Abschnitt „### Bewertung“.');
  F.checks = [];
  if (bewertung[0]) {
    const bf = fields(bewertung[0].lines, [], 'bewertung');
    for (const b of bf.bullets) {
      const parts = b.v.split('|').map(x => x.trim());
      const p = zahl(parts[0]);
      if (parts.length < 3 || isNaN(p)) { err(b.n, 'Bewertungszeile bitte so: „- 3 | Was bewertet wird | Bedingung | Warum (optional)“.'); continue; }
      const c = { l: parts[1], p, test: bedingung(parts[2], b.n, ids) };
      if (parts[3]) c.why = parts[3].replace(/^warum:\s*/i, '');
      F.checks.push(c); it.max += p;
    }
    if (!F.checks.length) err(bewertung[0].head.n, 'Die Bewertung ist leer.');
  }
  it.fall = F;
  return it;
}

/* ---------- Dateien ---------- */
// Blöcke: "# Titel", "## Abschnitt", "### Unterabschnitt"
function blocks(lines) {
  const res = { title: null, head: [], parts: [] };
  let cur = null;
  lines.forEach((text, i) => {
    const n = i + 1; let m;
    if ((m = text.match(/^#\s+(.+)$/))) { if (res.title) err(n, 'Nur eine Überschrift mit einem „#“ pro Datei.'); res.title = { text: m[1].trim(), n }; return; }
    if ((m = text.match(/^##\s+(.+)$/))) { cur = { text: m[1].trim(), n, lines: [], subs: [] }; res.parts.push(cur); return; }
    if ((m = text.match(/^###\s+(.+)$/))) {
      if (!cur) { err(n, '„###“ steht vor dem ersten „##“-Abschnitt.'); return; }
      cur.subs.push({ text: m[1].trim(), n }); return;
    }
    if (cur) cur.lines.push({ n, text, sub: cur.subs.length ? cur.subs.length - 1 : null });
    else res.head.push({ n, text });
  });
  return res;
}

function modulDatei(file, zweig) {
  CUR = rel(file);
  const b = blocks(readLines(file));
  if (!b.title) { err(1, 'Die Datei braucht oben eine Überschrift: „# Name des Moduls“.'); return null; }
  const h = fields(b.head, KEYS.modul);
  const id = val(h, 'kürzel');
  if (!id) err(b.title.n, 'Es fehlt „Kürzel: …“ (eindeutiger Kurzname, nur Kleinbuchstaben, Ziffern und Bindestrich).');
  else if (!/^[a-z0-9-]+$/.test(id)) err(lineOf(h, 'kürzel'), 'Kürzel nur aus Kleinbuchstaben, Ziffern und Bindestrich (keine Umlaute, keine Leerzeichen).');
  const lv = zahl(val(h, 'level') || '');
  if (isNaN(lv)) err(lineOf(h, 'level', b.title.n), 'Es fehlt „Level: 1“ (in welchem Level des Zweigs das Modul steht).');
  // Gratisversion: „Frei: ja“ = in der Gratisversion spielbar, „Frei: nein“ = nur in der Vollversion
  const fr = val(h, 'frei');
  let frei = false;
  if (fr == null) err(lineOf(h, 'level', b.title.n), 'Es fehlt „Frei: ja“ oder „Frei: nein“ (ob das Modul in der Gratisversion spielbar ist).');
  else if (!JANEIN.hasOwnProperty(norm(fr))) err(lineOf(h, 'frei'), `„Frei: ${fr}“ verstehe ich nicht. Bitte „Frei: ja“ (Gratisversion) oder „Frei: nein“ (nur Vollversion).`);
  else frei = JANEIN[norm(fr)];
  const m = { id, name: b.title.text, sub: val(h, 'untertitel') || '', frei, items: [], _level: lv, _file: CUR };
  for (const p of b.parts) {
    const typ = ABSCHNITTE[norm(p.text)];
    if (!typ) { err(p.n, `Abschnitt „## ${p.text}“ kenne ich nicht. Möglich: ${Object.keys(ABSCHNITTE).map(x => x[0].toUpperCase() + x.slice(1)).join(', ')}.`); continue; }
    if (typ !== 'treat' && p.subs.length) err(p.subs[0].n, '„###“-Unterabschnitte gibt es nur in einem „## Fall“.');
    m.items.push(aufgabe(typ, p));
  }
  if (!m.items.length) err(b.title.n, 'Das Modul hat noch keine Aufgabe („## Frage“, „## Fall“ …).');
  return m;
}

function zweigDatei(file) {
  CUR = rel(file);
  const b = blocks(readLines(file));
  if (!b.title) { err(1, 'Die Datei braucht oben eine Überschrift: „# Name des Zweigs“.'); return null; }
  const h = fields(b.head, KEYS.zweig);
  const z = { id: val(h, 'kürzel'), name: b.title.text, fuer: val(h, 'für') || '', desc: val(h, 'beschreibung') || '', pos: zahl(val(h, 'reihenfolge') || '99'), levels: [] };
  if (!z.id || !/^[a-z0-9-]+$/.test(z.id)) err(b.title.n, 'Es fehlt „Kürzel: …“ (nur Kleinbuchstaben, Ziffern, Bindestrich).');
  for (const p of b.parts) {
    const m = p.text.match(/^Level\s+(\d+)\s*:\s*(.+)$/i);
    if (!m) { err(p.n, 'Level-Abschnitte bitte „## Level 1: Name“ nennen.'); continue; }
    const f = fields(p.lines, KEYS.level);
    const comp = KOMPETENZ[norm(val(f, 'kompetenz') || 'behandlung')];
    if (!comp) err(lineOf(f, 'kompetenz', p.n), 'Kompetenz: Bedienung, Diagnostik, Bewertung oder Behandlung.');
    z.levels.push({ nr: +m[1], name: m[2].trim(), comp: comp || 'behandlung', desc: val(f, 'beschreibung') || '', order: val(f, 'module') ? liste(val(f, 'module')) : [],
      frei: val(f, 'frei') ? liste(val(f, 'frei')) : [], _n: p.n, _nf: lineOf(f, 'frei', p.n) });
  }
  z.levels.sort((a, b) => a.nr - b.nr);
  z.levels.forEach((l, i) => { if (l.nr !== i + 1) err(l._n, `Level sind fortlaufend zu nummerieren (erwartet Level ${i + 1}).`); });
  return z;
}

// Module, die (noch) als Programmcode in web/index.html stehen (Live-Fälle mit eigener Logik, Beatmungsgerät)
function codeModule() {
  const src = fs.readFileSync(path.join(ROOT, 'web', 'index.html'), 'utf8');
  const a = src.indexOf('const CODE_MODULES='); if (a < 0) return [];
  const b = src.indexOf('/* ENDE CODE_MODULES */', a);
  return [...src.slice(a, b).matchAll(/^ {1,2}'?([a-z0-9-]+)'?:\{id:'([a-z0-9-]+)'/gm)].map(m => m[2]);
}

function laden() {
  const code = codeModule();
  const zweige = [];
  const ordner = fs.readdirSync(DIR, { withFileTypes: true }).filter(d => d.isDirectory()).map(d => d.name).sort();
  const alleIds = new Map(code.map(c => [c, 'web/index.html (Programmcode)']));
  for (const o of ordner) {
    const zf = path.join(DIR, o, 'zweig.md');
    if (!fs.existsSync(zf)) { CUR = `inhalte/${o}`; err(0, 'Im Ordner fehlt die Datei zweig.md (Name, Beschreibung, Level).'); continue; }
    const z = zweigDatei(zf); if (!z) continue;
    const mods = fs.readdirSync(path.join(DIR, o)).filter(f => f.endsWith('.md') && f !== 'zweig.md' && !/^(README|VORLAGE)/i.test(f)).sort()
      .map(f => modulDatei(path.join(DIR, o, f), z)).filter(Boolean);
    for (const m of mods) {
      CUR = m._file;
      if (m.id && alleIds.has(m.id)) err(0, `Kürzel „${m.id}“ gibt es schon (${alleIds.get(m.id)}). Jedes Modul braucht ein eigenes Kürzel, sonst mischt sich der Fortschritt.`);
      if (m.id) alleIds.set(m.id, m._file);
      if (!z.levels.some(l => l.nr === m._level)) err(0, `Level ${m._level} gibt es im Zweig „${z.name}“ nicht (siehe zweig.md).`);
    }
    CUR = rel(zf);
    for (const l of z.levels) {
      const here = mods.filter(m => m._level === l.nr);
      const list = [];
      for (const id of l.order) {
        const m = mods.find(x => x.id === id);
        if (m) { if (m._level !== l.nr) err(l._n, `Modul „${id}“ steht in Level ${m._level}, ist aber bei Level ${l.nr} aufgeführt.`); list.push(m); }
        else if (code.includes(id)) list.push({ code: id, frei: l.frei.includes(id) });
        else err(l._n, `Modul „${id}“ gibt es nicht (weder als Datei noch als Programmcode).`);
      }
      // „Frei:“ im Level gilt nur für Module aus dem Programmcode, Textdateien tragen „Frei:“ selbst
      for (const id of l.frei) {
        if (mods.some(x => x.id === id)) err(l._nf, `„Frei: ${id}“: Dieses Modul ist eine Textdatei. Trage dort „Frei: ja“ ein und streiche es hier.`);
        else if (!code.includes(id) || !l.order.includes(id)) err(l._nf, `„Frei: ${id}“: Im Level ${l.nr} gibt es kein Modul aus dem Programmcode mit diesem Kürzel.`);
      }
      for (const m of here) if (!list.includes(m)) list.push(m);
      if (!list.length) err(l._n, `Level ${l.nr} hat noch keine Module.`);
      l.mods = list.map(m => { if (m.code) return m; const { _level, _file, ...r } = m; return r; });
      delete l.order; delete l._n; delete l._nf; delete l.frei;
    }
    // Gratisversion: freies Modul hinter einem Level mit gesperrten Modulen ist ohne Vollversion nicht erreichbar
    z.levels.forEach((l, i) => {
      const zu = z.levels.slice(0, i).some(v => v.mods.some(m => !m.frei));
      if (zu) for (const m of l.mods.filter(m => m.frei)) warn(0, `„${m.id || m.code}“ ist frei, liegt aber hinter einem Level mit gesperrten Modulen. In der Gratisversion ist es so nicht erreichbar.`);
    });
    zweige.push({ ...z, ordner: o });
  }
  zweige.sort((a, b) => a.pos - b.pos || a.name.localeCompare(b.name));
  if (!zweige.some(z => z.id === 'grundlagen')) { CUR = 'inhalte'; err(0, 'Der Zweig „grundlagen“ fehlt.'); }
  return { zweige: zweige.map(({ pos, ordner, ...z }) => z) };
}

if (require.main === module) {
  let data;
  try { data = laden(); } catch (e) { errors.push('Unerwarteter Fehler: ' + e.message); }
  const json = process.argv.includes('--json');
  if (errors.length) {
    console.error(`\n✗ ${errors.length} Fehler in den Inhalten:\n`);
    errors.forEach(e => console.error('  • ' + e));
    console.error('\nAnleitung: inhalte/README.md\n');
    process.exit(1);
  }
  if (json) { process.stdout.write(JSON.stringify(data)); }
  else {
    for (const z of data.zweige) {
      console.log(`${z.name} (${z.id})`);
      for (const l of z.levels) console.log(`  Level ${l.nr} · ${l.name}: ${l.mods.map(m => (m.code ? m.code + ' (Code)' : `${m.id} (${m.items.length})`) + (m.frei ? ' frei' : '')).join(', ')}`);
    }
    const alle = data.zweige.flatMap(z => z.levels.flatMap(l => l.mods));
    const frei = alle.filter(m => m.frei);
    const faelle = frei.filter(m => m.items && m.items.some(it => it.t === 'treat')).length;
    console.log(`Gratisversion: ${frei.length} von ${alle.length} Modulen frei, davon ${faelle} ${faelle === 1 ? 'Live-Fall' : 'Live-Fälle'}. Der Rest nur in der Vollversion.`);
    console.log('✓ Inhalte in Ordnung');
  }
  warnings.forEach(w => console.error('  Hinweis: ' + w));
}
module.exports = { laden, errors };
