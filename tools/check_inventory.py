#!/usr/bin/env python3
"""Prüft alle Inserate in src/data/{vehicles,campers,motorcycles}.ts gegen AutoScout24/MotoScout24.

Ohne Browser: Die Detailseiten sind serverseitig gerendert.
  - HTTP 404            -> Inserat ist verkauft/offline  (SOLD)
  - Preis weicht ab     -> PRICE  (alt -> neu)
  - sonst               -> OK
Ausgabe: je eine Zeile pro Auffälligkeit, am Ende "SUMMARY ...".
Mit --apply werden SOLD-Einträge gelöscht und PRICE-Änderungen übernommen (nur AS24-Dateien).
MotoScout24 liefert per curl 403 -> Motorräder werden als BROWSER gemeldet und müssen im Browser
geprüft werden.
Exit-Code 0 = alles aktuell, 1 = Änderungen nötig, 2 = Netzwerk/Blockade (nichts ableiten!).
Neue Inserate findet dieses Skript NICHT (Händlerseite braucht echten Browser) - siehe
.claude/skills/inventory-sync/SKILL.md.
"""
import html, re, subprocess, sys, pathlib

ROOT = pathlib.Path(__file__).resolve().parent.parent
UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/126 Safari/537.36"
FILES = {
    "src/data/vehicles.ts": "https://www.autoscout24.ch/de/hci/v2/2428/detail/",
    "src/data/campers.ts": "https://www.autoscout24.ch/de/hci/v2/2428/detail/",
    "src/data/motorcycles.ts": "https://www.motoscout24.ch/de/hci/v2/2428/detail/",
}

def entries(path):
    """(id, price) je Eintrag; Preis steht im Feld price direkt nach der id."""
    src = (ROOT / path).read_text()
    return re.findall(r'id:\s*"(\d+)".*?price:\s*"([^"]+)"', src, flags=re.S)

def norm(p):
    return re.sub(r"\D", "", p.split(".")[0] if "'" not in p else p.replace("'", "").split(".")[0])

def fetch(url):
    r = subprocess.run(["curl", "-s", "-L", "-m", "30", "-A", UA, "-o", "-", "-w", "\n%{http_code}", url],
                       capture_output=True, text=True)
    body, _, code = r.stdout.rpartition("\n")
    return code, body

def live_price(body):
    m = re.search(r"CHF\s*([\d&#x27;'’.,\-]+?)(?:\.-|\.–|<)", body)
    if not m:
        return None
    return re.sub(r"\D", "", html.unescape(m.group(1)).replace("'", ""))

apply = "--apply" in sys.argv
changes = errors = total = browser = 0
for path, base in FILES.items():
    sold, newprice = [], {}
    for vid, price in entries(path):
        total += 1
        code, body = fetch(base + vid)
        if code == "404":
            print(f"SOLD   {vid}  ({path}, {price})"); changes += 1; sold.append(vid)
        elif code == "403" and "motoscout" in base:
            print(f"BROWSER {vid}  ({path}) per curl nicht prüfbar"); browser += 1
        elif code != "200":
            print(f"ERROR  {vid}  HTTP {code}"); errors += 1
        else:
            lp = live_price(body)
            if lp is None:
                print(f"ERROR  {vid}  Preis nicht lesbar"); errors += 1
            elif lp != norm(price):
                new = "CHF " + f"{int(lp):,}".replace(",", "'") + ".–"
                print(f"PRICE  {vid}  {price} -> {new}"); changes += 1; newprice[vid] = new
    if apply and errors == 0 and (sold or newprice) and "motoscout" not in base:
        src = (ROOT / path).read_text()
        for vid in sold:  # kompletter Objekt-Block "  {\n    id: "<vid>" ... \n  },\n"
            src, n = re.subn(r'  \{\n    id: "%s",.*?\n  \},\n' % vid, "", src, count=1, flags=re.S)
            assert n == 1, f"Block {vid} nicht gefunden"
        for vid, new in newprice.items():
            src, n = re.subn(r'(id: "%s",.*?price: ")[^"]+(")' % vid, lambda m: m.group(1) + new + m.group(2), src, count=1, flags=re.S)
            assert n == 1, f"Preis {vid} nicht gefunden"
        (ROOT / path).write_text(src)
        print(f"APPLIED {path}: {len(sold)} entfernt, {len(newprice)} Preise")
print(f"SUMMARY total={total} changes={changes} errors={errors} browser_check={browser}")
sys.exit(2 if errors else (1 if changes else 0))
