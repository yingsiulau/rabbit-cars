#!/usr/bin/env python3
"""Erzeugt aus einer AutoScout24-Detailseite (serverseitig gerendert, kein Browser nötig) einen fertigen
TS-Eintrag für src/data/vehicles.ts.

  python3 tools/fetch_listing.py <id>            # Eintrag auf stdout ausgeben
  python3 tools/fetch_listing.py <id> --insert   # zusätzlich oben in rawVehicles einfügen

Beschreibung/Highlights werden von GROSSBUCHSTABEN in Titel-Schreibweise gebracht (Kürzel bleiben).
Das Ergebnis immer kurz gegenlesen (Schreibweise, Highlights ≤ 5-6 Stück, Marken-/Modellnamen).
Nur Autos (autoscout24.ch). Motorräder/Camper: siehe .claude/skills/inventory-sync/SKILL.md.
"""
import html, json, re, subprocess, sys, pathlib

ROOT = pathlib.Path(__file__).resolve().parent.parent
UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/126 Safari/537.36"
KEEP = set("""ABS ESP ASR DAB DAB+ PDC LED MFK DSG AMG BMW VW SUV USB GPS TDI TSI HDI CDI FSI TFSI PS KM RS GT GTS
GTI GTD AWD ACC UVM AHK TV HD DVD CD EU CH AG CHF ISOFIX MMI BOSE CO2 SRT HEMI HUD NAV VIP ABT MTM OZ BBS
RDKS TPMS CarPlay KW CH""".split())
SMALL = set("und oder mit ohne für von vom zum zur im in am an auf aus ab bei nach der die das den dem des ein eine einer".split())

def word(w):
    if "-" in w and not re.search(r"\d", w):
        return "-".join(word(x) for x in w.split("-"))
    core = re.sub(r"[^\wÄÖÜäöü+]", "", w)
    if core.upper() in KEEP or re.search(r"\d", core):
        return w
    if core.lower() in SMALL:
        return w.lower()
    return re.sub(r"[A-Za-zÄÖÜäöüß]+", lambda m: m.group(0)[:1].upper() + m.group(0)[1:].lower(), w)

def norm_line(line):
    if re.search(r"[a-zäöüß]", line):  # schon gemischt geschrieben -> nicht anfassen
        return line
    line = re.sub(r"(\d+)(MONATE|JAHRE|MONAT)", lambda m: m.group(1) + " " + m.group(2).capitalize(), line)
    out = " ".join(word(w) for w in line.split(" "))
    out = re.sub(r"^(\W*)([a-zäöü])", lambda m: m.group(1) + m.group(2).upper(), out)
    return re.sub(r"(?<=[/\-])([a-zäöüß])", lambda m: m.group(1).upper(), out)

def get(url):
    r = subprocess.run(["curl", "-s", "-L", "-m", "30", "-A", UA, "-w", "\n%{http_code}", url], capture_output=True, text=True)
    body, _, code = r.stdout.rpartition("\n")
    return code, body

def build(vid):
    code, page = get(f"https://www.autoscout24.ch/de/hci/v2/2428/detail/{vid}")
    if code != "200":
        sys.exit(f"HTTP {code} für {vid} (verkauft oder blockiert)")
    text = re.sub(r"<script.*?</script>|<style.*?</style>", "", page, flags=re.S)
    lines = [html.unescape(l).strip() for l in re.sub(r"<[^>]+>", "\n", text).split("\n") if l.strip()]
    k = next(i for i, l in enumerate(lines) if re.fullmatch(r"\+\d+ Bilder", l))
    name = lines[k + 1]
    first, _, rest = name.partition(" ")  # Marke in GROSSBUCHSTABEN -> Titel-Schreibweise (BMW/VW bleiben)
    if first.isupper() and first not in KEEP and first not in ("BMW", "VW"):
        name = word(first) + " " + rest
    sub = lines[k + 2]
    price = next(l for l in lines if l.startswith("CHF")).replace(".-", ".–")
    spec = {}
    start = lines.index("Fahrzeugdaten")
    for i in range(start, start + 30):
        if lines[i].endswith(" icon") and i + 1 < len(lines):
            spec[lines[i][:-5]] = lines[i + 1]
    # Beschreibung aus der RSC-Payload
    payload = "".join(json.loads('"' + m + '"') for m in re.findall(r'self\.__next_f\.push\(\[1,"((?:[^"\\]|\\.)*)"\]\)', page))
    descs = [json.loads('"' + m + '"') for m in re.findall(r'"description":"((?:[^"\\]|\\.)*)"', payload)]
    desc = max((d for d in descs if "\n" in d or len(d) > 60), key=len, default="")
    desc = "\n".join(norm_line(l.rstrip()) for l in desc.replace("\r", "").split("\n")).strip()
    parts = [p.strip() for p in re.split(r"\*{2,}|·|\|", sub) if p.strip()]
    highlights = " · ".join(norm_line(p) for p in parts[:6])
    bases = []
    for m in re.finditer(r"images\.autoscout24\.ch/public/listing/(\d+/%s/[^\"\\?\s]+)" % vid, page):
        if m.group(1) not in bases:
            bases.append(m.group(1))
    gallery = [f'      "https://images.autoscout24.ch/public/listing/{b}?w=1920",' for b in bases[1:8]]
    e = lambda s: s.replace("\\", "\\\\").replace("`", "\\`").replace("${", "\\${")
    out = [
        "  {",
        f'    id: "{vid}",',
        f'    name: "{name}",',
        f'    highlights: "{highlights}",',
        f"    description: `{e(desc)}`," if desc else None,
        f'    price: "{price}",',
        f'    firstRegistration: "{spec.get("Calendar", "")}",',
        f'    fuel: "{spec.get("Gas station", "")}",',
        f'    km: "{spec.get("Road", "")}",',
        f'    power: "{spec.get("Vehicle power", "")}",',
        f'    transmission: "{spec.get("Transmission", "")}",',
        f'    consumption: "{spec["Consumption"]}",' if "Consumption" in spec else None,
        f'    image: IMG("{bases[0]}"),',
        "    images: [", *gallery, "    ],",
        f"    detailUrl: `${{BASE}}/{vid}`,",
        "  },",
    ]
    return "\n".join(l for l in out if l is not None) + "\n"

if __name__ == "__main__":
    vid = sys.argv[1]
    entry = build(vid)
    print(entry)
    if "--insert" in sys.argv:
        p = ROOT / "src/data/vehicles.ts"
        src = p.read_text()
        assert f'id: "{vid}"' not in src, "ID existiert schon"
        src, n = re.subn(r"(const rawVehicles[^\n]*= \[\n)", lambda m: m.group(1) + entry, src, count=1)
        assert n == 1
        p.write_text(src)
        print(f"-> in vehicles.ts eingefügt", file=sys.stderr)
