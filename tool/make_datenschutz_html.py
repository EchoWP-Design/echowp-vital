#!/usr/bin/env python3
"""Erzeugt docs/datenschutz.html (GitHub Pages) aus store/datenschutz.md.
Aufruf: python3 tool/make_datenschutz_html.py   (Ergebnis wird eingecheckt)
Kann nur das einfache Markdown dieser Datei: Überschriften, Absätze, Listen, **fett**, `code`, Links, Zeilenumbruch mit zwei Leerzeichen."""
import html, os, re

R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
md = open(os.path.join(R, "store", "datenschutz.md"), encoding="utf-8").read()


def inline(t):
    t = html.escape(t, quote=False)
    t = re.sub(r"\*\*(.+?)\*\*", r"<strong>\1</strong>", t)
    t = re.sub(r"`(.+?)`", r"<code>\1</code>", t)
    t = re.sub(r"(https?://[^\s<]+[^\s<.,;:)])", r'<a href="\1">\1</a>', t)
    t = re.sub(r"([\w.+-]+@[\w-]+\.[\w.]+)", r'<a href="mailto:\1">\1</a>', t)
    return t


out, para, items = [], [], []


def flush():
    global para, items
    if para:
        out.append("<p>" + "".join(inline(l.rstrip()) + ("<br>" if l.endswith("  ") else " ") for l in para).strip() + "</p>")
    if items:
        out.append("<ul>" + "".join(f"<li>{inline(i)}</li>" for i in items) + "</ul>")
    para, items = [], []


title = ""
for line in md.splitlines():
    if line.startswith("# "):
        flush(); title = line[2:].strip(); out.append(f"<h1>{inline(title)}</h1>")
    elif line.startswith("## "):
        flush(); out.append(f"<h2>{inline(line[3:].strip())}</h2>")
    elif line.startswith("- "):
        if para: flush()
        items.append(line[2:].strip())
    elif not line.strip():
        flush()
    else:
        if items: flush()
        para.append(line)
flush()

page = f"""<!DOCTYPE html>
<html lang="de">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{html.escape(title)}</title>
<style>
:root{{--y:#FFD400;--k:#0A0A0A;--bg:#F5F5F0;--fg:#1a1a17;--card:#fff;--muted:#55554d}}
@media (prefers-color-scheme: dark){{:root{{--bg:#0A0A0A;--fg:#eeeee6;--card:#151513;--muted:#b5b5aa}}
 a{{color:var(--y)}} h2{{color:var(--y)}}}}
*{{box-sizing:border-box}}
body{{margin:0;background:var(--bg);color:var(--fg);font:17px/1.6 -apple-system,Segoe UI,Roboto,Inter,sans-serif}}
header{{background:var(--k);color:var(--y);padding:18px 20px}}
header b{{font-size:26px;font-weight:900;letter-spacing:-.02em}}
header span{{background:var(--y);color:var(--k);border-radius:6px;padding:0 7px 2px;margin-left:3px}}
main{{max-width:760px;margin:0 auto;padding:12px 20px 48px}}
h1{{font-size:28px;line-height:1.2;margin:24px 0 8px}}
h2{{font-size:20px;margin:28px 0 6px}}
a{{color:var(--fg)}}
code{{font-size:.9em;background:rgba(127,127,127,.15);padding:1px 5px;border-radius:4px}}
</style>
</head>
<body>
<header><b>Echo<span>Vital</span></b></header>
<main>
{chr(10).join(out)}
</main>
</body>
</html>
"""
os.makedirs(os.path.join(R, "docs"), exist_ok=True)
open(os.path.join(R, "docs", "datenschutz.html"), "w", encoding="utf-8").write(page)
print("docs/datenschutz.html geschrieben")
