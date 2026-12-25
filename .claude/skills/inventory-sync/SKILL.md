---
name: inventory-sync
description: Gleicht den Bestand von rabbit-cars.ch (Autos, Camper, Motorräder) mit dem AutoScout24/MotoScout24-Händlerprofil seller-63793 ab (verkauft, Preise, neue Inserate), baut, committet, pusht und prüft das Deployment. Für den täglichen Lauf und für "Store/Inserate aktualisieren".
---

# Bestand abgleichen (Rabbit-Cars)

AutoScout24 / MotoScout24 ist **massgebend**, die Website wird angepasst, nie umgekehrt. Vollständig selbständig arbeiten, auf Deutsch berichten.
Repo: `/Users/ylau/Documents/projects/rabbit-cars`, Branch `main`, Push auf `main` deployt per GitHub Actions auf rabbit-cars.ch.
**Keine History umschreiben** (kein Force-Push/Amend/Rebase; Lovable-Sync). Nur Dateien unter `src/data/` ändern (und ggf. Kommentar-Datum).

## 0. Umgebung
`source ~/.nvm/nvm.sh; nvm use 22.12` (Node). Python3 vorhanden.

## 1. Bestehende Inserate prüfen (ohne Browser)
```
python3 tools/check_inventory.py            # nur melden
python3 tools/check_inventory.py --apply    # SOLD löschen + Preise übernehmen (Autos/Camper)
```
- `SOLD` = Detailseite 404 -> Inserat verkauft/offline, Eintrag wird entfernt.
- `PRICE` = Preis geändert -> wird übernommen.
- `BROWSER` = Motorräder (MotoScout24 blockt curl): im Browser prüfen (Schritt 3).
- Exit 2 / `ERROR` (Netzwerk, Blockade, Preis nicht lesbar): **nichts anwenden**, nichts committen, kurz berichten. Nie aus einem Fehler auf "verkauft" schliessen.
- Plausibilitäts-Check vor `--apply`: werden auf einmal >50 % des Bestands als SOLD gemeldet, ist wahrscheinlich AS24 gestört -> abbrechen und berichten.

## 2. Neue Inserate finden (echter Browser nötig, Cloudflare)
Built-in Browser (`mcp__Claude_Browser__*`), `https://www.autoscout24.ch/de/s/seller-63793`:
- Tabs: Personenwagen / Wohnmobile / Motorräder (Motorräder-Tab führt auf `https://www.motoscout24.ch/de/s/seller-63793`).
- Inserat-IDs aus den Karten lesen: `a[href^="/de/d/"]`, ID = Zahl am Ende des Links (`/de/d/<slug>-<id>`). Erst ~4 s warten, dann langsam durchscrollen (Karten laden lazy); Seite 1 hat 20 Autos. Seite 2 über den Pager-Button "2" (die URL zeigt dann `?pagination[page]=1`, das ist normal) und wieder scrollen. **Nicht** auf einer `?pagination…`-URL starten, dort sind teils nur 4 Karten im DOM; immer von `https://www.autoscout24.ch/de/s/seller-63793` ausgehen. Die Summe muss der Zahl im Tab ("Personenwagen (24)") entsprechen, sonst nochmals laden.
- Das Cookie-Banner muss nicht bedient werden (nicht akzeptieren).
- Motorräder: `https://www.motoscout24.ch/de/s/seller-63793`, Karten sind `article`-Elemente mit Link `/de/d/<slug>-<id>`, Preis steht im Kartentext.
- Vergleiche die ID-Liste mit `id:`-Einträgen in `src/data/vehicles.ts`, `campers.ts`, `motorcycles.ts`. IDs, die auf der Seite stehen, aber nicht in den Daten -> **neu**. IDs in den Daten, die auf der Seite fehlen -> verkauft (sollte schon Schritt 1 gemeldet haben; bei Widerspruch Seite erneut laden, nicht raten).
- Zeigt die Seite einen Cloudflare-Check oder weniger Inserate als erwartet: abbrechen, nichts verändern, berichten.

## 3. Neue Autos übernehmen
```
python3 tools/fetch_listing.py <id> --insert    # fügt den Eintrag oben in rawVehicles ein
```
Danach den Eintrag in `vehicles.ts` kurz lesen und von Hand korrigieren: Schreibweise (Marken wie "VW", "BMW", "Jeep", "MFK"), Highlights = 4–6 kurze Stichworte mit " · ", sinnvolle Beschreibung (Leerzeilen/Reste wie "UVM!!!" sind ok). Bilder: Hero + 7 weitere, immer `?w=1920` (andere Breiten drosselt das AS24-CDN massiv).
- **Camper** (`campers.ts`) und **Motorräder** (`motorcycles.ts`, `BASE https://www.motoscout24.ch/de/d`, Bilder `listing-images.motoscout24.ch`): gleiches Datenformat wie ein bestehender Eintrag in der jeweiligen Datei kopieren. Detailseite im Browser öffnen (Autos: `https://www.autoscout24.ch/de/hci/v2/2428/detail/<id>`, Motorräder: `https://www.motoscout24.ch/de/hci/v2/2428/detail/<id>`), per JS alle "Mehr anzeigen"-Elemente 3x klicken (je 250 ms warten), dann `document.body.innerText` (Text zwischen "Fahrzeugbeschreibung" und "Weniger anzeigen") und die Bild-URLs lesen. Preise und Daten der bestehenden Motorräder im Browser gegen die Detailseite prüfen und anpassen.
- Kommentar in der ersten Zeile der Datei ("Stand: Scrape … <Datum>") auf das heutige Datum setzen.

## 4. Prüfen
```
./node_modules/.bin/tsc --noEmit -p tsconfig.json
npm run build:static          # erzeugt .output/public inkl. sitemap.xml
```
- Build muss grün sein; Seitenzahl im Log = Anzahl Inserate (+ Startseite + /occasionen). Verkaufte IDs dürfen keine Seite mehr haben, neue schon.
- Stichprobe im Browser: `.claude/launch.json` temporär (python3 -m http.server 4173 im Ordner `.output/public`), `preview_start`, `/occasionen` (Kopfzeile "Occasionspark · N Autos · … Motorräder" stimmt), eine neue Detailseite (Bilder laden, Preis/Specs). Danach Server stoppen und `.claude/launch.json` wieder löschen.
- `git status`: nur `src/data/*` geändert (kein `launch.json`, kein `.output`).

## 5. Veröffentlichen
Nur wenn sich wirklich etwas geändert hat. Commit-Nachricht auf Deutsch, z. B. `Bestand aktualisiert (TT.MM.JJJJ): 2 neu, 1 verkauft, 1 Preis`, mit der Attribution-Zeile aus der Session-Anweisung. `git pull --ff-only` vor dem Push, dann `git push origin main`. Danach `gh run list --branch main --limit 1` bis der Lauf `completed/success` ist (bei Fehler: Log lesen, beheben, neuer Commit - nie History umschreiben). Zum Schluss `curl -sI https://rabbit-cars.ch/occasionen/<neue-id>` -> 200.

## 6. Bericht (kurz, deutsch)
Neu (mit Preis), verkauft, Preisänderungen, neuer Bestand (N Autos · N Camper · N Motorräder), Deployment-Status. Gab es keine Änderungen: eine Zeile "Bestand ist aktuell, keine Änderungen" und nichts committen.
