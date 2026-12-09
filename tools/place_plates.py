#!/usr/bin/env python3
"""Copy the anatomy plates into assets/plates/ and insert `plate` blocks into their chapters.

    python3 tools/place_plates.py <path to the bioicons repo's static/icons folder>

The drawings come from the Bioicons collection (https://github.com/duerrsimon/bioicons), which
mirrors openly licensed scientific art; licence and author of each plate are in tools/plates_spec.py
and are shown under every plate in the app (and listed in assets/plates/CREDITS.md).
Drawings are size-optimised with SVGO when it is available (npx svgo), otherwise copied as is.
Re-running is harmless: a section that already has the plate is left alone (its block is refreshed).
"""
import json, os, re, shutil, subprocess, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(ROOT, "tools"))
from plates_spec import PLATES

SRC = sys.argv[1] if len(sys.argv) > 1 else "/tmp/ext/bioicons/static/icons"
OUT = os.path.join(ROOT, "assets", "plates")
SVGO = os.environ.get("SVGO", "/tmp/svgo/node_modules/.bin/svgo")
L = lambda t: {"fr": t[0], "en": t[1], "de": t[2]}


def viewbox(svg):
    m = re.search(r'viewBox="([-\d.eE ,]+)"', svg)
    if m:
        return [float(v) for v in re.split(r"[ ,]+", m.group(1).strip())]
    w = float(re.search(r'\bwidth="([\d.]+)', svg).group(1)); h = float(re.search(r'\bheight="([\d.]+)', svg).group(1))
    return [0, 0, w, h]


def copy_plate(pl):
    src = os.path.join(SRC, pl["src"]); dst = os.path.join(OUT, pl["id"] + ".svg")
    raw = open(src, encoding="utf-8").read()
    vb = viewbox(raw)
    if os.path.exists(SVGO):
        subprocess.run([SVGO, "--quiet", "-i", src, "-o", dst, "--multipass"], check=True)
    else:
        shutil.copy(src, dst)
    s = open(dst, encoding="utf-8").read()
    if "viewBox" not in s:          # keep a viewBox so the drawing scales inside <image>
        s = s.replace("<svg", f'<svg viewBox="{vb[0]:g} {vb[1]:g} {vb[2]:g} {vb[3]:g}"', 1)
    # Illustrator exports wrap the drawing in <switch><foreignObject …/>: drop the (empty) foreignObject
    s = re.sub(r"<foreignObject\b[^>]*/>|<foreignObject\b.*?</foreignObject>", "", s, flags=re.S | re.I)
    if re.search(r"<script|on\w+\s*=|<foreignObject", s, re.I):
        sys.exit(f"{pl['id']}: unexpected active content in the drawing")
    open(dst, "w", encoding="utf-8").write(s)
    return vb, os.path.getsize(src), os.path.getsize(dst)


def block(pl, vb):
    labels, pins = {}, []
    for k, x, y, fr, en, de in pl["pins"]:
        labels[k] = {"fr": fr, "en": en, "de": de}; pins.append([k, x, y])
    b = {"t": "plate", "plate": pl["id"], "src": f"assets/plates/{pl['id']}.svg", "size": [round(vb[2], 3), round(vb[3], 3)],
         "vb": pl.get("crop") or [0, 0, round(vb[2], 3), round(vb[3], 3)], "title": L(pl["title"]),
         "labels": labels, "pins": pins, "credit": pl["credit"]}
    if pl.get("r"):
        b["r"] = pl["r"]
    return b


def main():
    os.makedirs(OUT, exist_ok=True)
    credits = ["# Anatomy plates — credits\n", "Drawings from the [Bioicons](https://bioicons.com) collection. Numbers and labels were added by LASO; drawings were size-optimised (SVGO). The licence of each drawing applies to it.\n",
               "| File | Drawing | Author | Licence |", "|---|---|---|---|"]
    added = 0
    for pl in PLATES:
        vb, a, b_ = copy_plate(pl)
        if vb[0] or vb[1]:
            sys.exit(f"{pl['id']}: drawings with a non-zero viewBox origin are not supported")
        print(f"  {pl['id']}.svg  {a // 1024} KB → {b_ // 1024} KB")
        c = pl["credit"]
        credits.append(f"| assets/plates/{pl['id']}.svg | {pl['src'].split('/')[-1]} | {c['author']} ({c['source']}) | [{c['license']}]({c['license_url']}) |")
        blk = block(pl, vb)
        for doc, si in pl["places"]:
            path = os.path.join(ROOT, "content", "docs", doc + ".json")
            d = json.load(open(path, encoding="utf-8"))
            blocks = d["lesson"]["sections"][si]["blocks"]
            have = [j for j, x in enumerate(blocks) if x.get("t") == "plate" and x.get("plate") == pl["id"]]
            if have:
                blocks[have[0]] = blk
            else:
                # after the first paragraph of the section (or at its top)
                at = next((j for j, x in enumerate(blocks) if x.get("t") == "p"), -1)
                blocks.insert(at + 1, blk); added += 1
                print(f"+ {doc} §{si} «{d['lesson']['sections'][si]['title']['fr'][:50]}» → plate {pl['id']}")
            open(path, "w", encoding="utf-8").write(json.dumps(d, ensure_ascii=False, indent=1))
    open(os.path.join(OUT, "CREDITS.md"), "w", encoding="utf-8").write("\n".join(credits) + "\n")
    print(f"{added} plate(s) added")


if __name__ == "__main__":
    main()
