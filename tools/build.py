#!/usr/bin/env python3
"""Build the app data from content/docs/*.json.

    python3 tools/build.py          # validate + write data/ and sw.js

Each content/docs/<slug>.json is one source document:
  {id, file, driveId, subject, kind, title, keypoints, lesson|null, items:[...]}
Outputs:
  data/catalog.json           list of documents (metadata, item ids, section titles)
  data/items/<subject>.json   drill items per subject (item.fi = document index)
  data/lessons/<slug>.json    textbook chapter per document
  data/errata.json            every erratum, with its document index
  sw.js                       service worker with the full precache list (offline)
"""
import json, glob, os, re, sys, hashlib, collections, subprocess

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(ROOT, "tools"))
import validate as VI            # drill item checks
import validate_lesson as VL     # chapter checks

ORDER = ["chimie", "physique", "biostat", "biochimie", "biocell", "histologie", "embryologie", "anatomie", "physiologie", "pharma", "shs", "methodo"]
KIND = {"fiche": 0, "poly-cours": 1, "diapo": 2, "mindmap": 3, "schema": 3, "qcm": 4, "ed": 5, "exercices": 6, "livre": 7}


def natkey(s):
    return [int(t) if t.isdigit() else t.lower() for t in re.split(r"(\d+)", s)]


def _strings(o, lang, out):
    if isinstance(o, dict):
        if isinstance(o.get("fr"), str):
            out.append(o.get(lang) or o["fr"]); return out
        for k, v in o.items():
            if k != "svg": _strings(v, lang, out)
    elif isinstance(o, list):
        for v in o: _strings(v, lang, out)
    return out


def map_terms(d, lang):
    """Sorted distinct words (accents stripped, lower case, 3+ letters) of a chapter, for the map search."""
    import unicodedata
    txt = " ".join(_strings([d["title"], d.get("keypoints"), d.get("lesson"), d["items"]], lang, []))
    txt = "".join(c for c in unicodedata.normalize("NFD", txt.lower()) if not ("\u0300" <= c <= "\u036f"))
    return " ".join(sorted(w for w in set(re.findall(r"[^\W_]{3,}", txt)) if re.search(r"[^\W\d_]", w)))


def main():
    docs = []
    problems = 0
    for p in sorted(glob.glob(os.path.join(ROOT, "content", "docs", "*.json"))):
        d = json.load(open(p, encoding="utf-8"))
        slug = os.path.basename(p)[:-5]
        if d.get("id") != slug:
            print(f"✗ {p}: id must equal file name ({slug})"); problems += 1
        # validate items with the batch validator (wrap as a one-file batch)
        tmp = {"batch": slug, "files": [{k: d[k] for k in ("file", "subject", "kind", "title", "keypoints")} | {"coverage": ""}],
               "items": [dict(it, file=d["file"]) for it in d["items"]]}
        errs = VI.check_obj(tmp)
        if d.get("lesson"):
            lerrs, _ = VL.check_obj(dict(d["lesson"], file=d["file"]))
            errs += ["lesson: " + e for e in lerrs]
        if errs:
            problems += 1
            print(f"✗ {slug}: {len(errs)} problems"); [print("   ", e) for e in errs[:15]]
        docs.append(d)
    if problems:
        print(f"\n{problems} document(s) with problems — fix them before publishing."); sys.exit(1)

    docs.sort(key=lambda d: (d.get("collection", "cours") == "livres", ORDER.index(d["subject"]) if d.get("collection", "cours") != "livres" else 0,
                            (d.get("book") or {}).get("id", ""), (d.get("book") or {}).get("n", 0), KIND.get(d["kind"], 9), natkey(d["file"])))
    seen = set()
    for d in docs:
        for it in d["items"]:
            if it["id"] in seen: sys.exit(f"duplicate item id {it['id']}")
            seen.add(it["id"])

    out = os.path.join(ROOT, "data")
    for sub in ("items", "lessons"):
        os.makedirs(os.path.join(out, sub), exist_ok=True)
        for old in glob.glob(os.path.join(out, sub, "*.json")): os.remove(old)

    by_sub = collections.defaultdict(list)
    errata = []
    catalog_docs = []
    for i, d in enumerate(docs):
        for it in d["items"]:
            by_sub[d["subject"]].append(dict(it, fi=i))
        L = d.get("lesson")
        if L:
            json.dump(L, open(os.path.join(out, "lessons", d["id"] + ".json"), "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
            for e in L.get("errata") or []:
                errata.append(dict(e, fi=i))
        catalog_docs.append({
            "i": i, "id": d["id"], "file": d["file"], "subject": d["subject"], "kind": d["kind"],
            "title": d["title"], "keypoints": d["keypoints"], "n": len(d["items"]),
            "ids": [it["id"] for it in d["items"]],
            "lesson": bool(L), "nErr": len((L or {}).get("errata") or []),
            "sections": [s["title"] for s in L["sections"]] if L else [],
            "collection": d.get("collection", "cours"),
            **({"book": d["book"]} if d.get("book") else {}),
        })
    subjects = [s for s in ORDER if any(d["subject"] == s for d in docs)]
    for s in subjects:
        arr = by_sub[s]
        with open(os.path.join(out, "items", s + ".json"), "w", encoding="utf-8") as fh:
            fh.write("[\n" + ",\n".join(json.dumps(it, ensure_ascii=False, separators=(",", ":")) for it in arr) + "\n]\n")
    json.dump(errata, open(os.path.join(out, "errata.json"), "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
    books_meta = json.load(open(os.path.join(ROOT, "content", "books.json"), encoding="utf-8")) if os.path.exists(os.path.join(ROOT, "content", "books.json")) else []
    have = {(d.get("book") or {}).get("id") for d in docs}
    books_meta = [b for b in books_meta if b["id"] in have]
    cat = {"subjects": subjects, "nItems": sum(d["n"] for d in catalog_docs), "nErrata": len(errata), "docs": catalog_docs, "books": books_meta}
    json.dump(cat, open(os.path.join(out, "catalog.json"), "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
    # home-page neural map (layout + concept links between chapters)
    sys.path.insert(0, os.path.join(ROOT, "tools"))
    import netmap
    nm = netmap.build(cat, {d["id"]: d for d in docs})
    json.dump(nm, open(os.path.join(out, "netmap.json"), "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
    # map search index: every word of each chapter (lesson, key points, questions), one file per language
    for lang in ("fr", "en", "de"):
        json.dump([map_terms(d, lang) for d in docs], open(os.path.join(out, f"mapterms-{lang}.json"), "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))

    # service worker: precache everything the app needs offline
    files = ["./", "index.html", "manifest.webmanifest", "assets/app.css", "assets/app.js"]
    files += sorted(os.path.relpath(p, ROOT) for p in glob.glob(os.path.join(ROOT, "assets", "fonts", "*.woff2")))
    files += sorted(os.path.relpath(p, ROOT) for p in glob.glob(os.path.join(ROOT, "assets", "icons", "*.png")))
    files += ["data/catalog.json", "data/errata.json", "data/netmap.json"] + [f"data/mapterms-{l}.json" for l in ("fr", "en", "de")]
    files += sorted(os.path.relpath(p, ROOT) for p in glob.glob(os.path.join(out, "items", "*.json")))
    files += sorted(os.path.relpath(p, ROOT) for p in glob.glob(os.path.join(out, "lessons", "*.json")))
    h = hashlib.sha256()
    for f in files:
        fp = os.path.join(ROOT, "index.html" if f == "./" else f)
        h.update(f.encode()); h.update(open(fp, "rb").read())
    version = h.hexdigest()[:12]
    tpl = open(os.path.join(ROOT, "tools", "sw.template.js"), encoding="utf-8").read()
    sw = tpl.replace("__VERSION__", version).replace("__FILES__", json.dumps(files, ensure_ascii=False, indent=1))
    open(os.path.join(ROOT, "sw.js"), "w", encoding="utf-8").write(sw)

    size = sum(os.path.getsize(os.path.join(ROOT, "index.html" if f == "./" else f)) for f in files)
    print(f"✓ {len(docs)} documents · {cat['nItems']} questions · {sum(1 for d in catalog_docs if d['lesson'])} chapters · {len(errata)} errata")
    print(f"✓ offline bundle: {len(files)} files, {size/1e6:.1f} MB · sw version {version}")


if __name__ == "__main__":
    main()
