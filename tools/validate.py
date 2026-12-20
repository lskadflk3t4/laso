#!/usr/bin/env python3
"""Validate a batch JSON file against SCHEMA.md. Usage: validate.py data/b01.json [more...]"""
import json, sys, collections, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import calcgen

SUBJECTS = {"chimie", "physique", "biostat", "biochimie", "biocell", "genetique", "microbio", "anatomie", "histologie", "embryologie", "physiologie", "pharma", "shs", "methodo"}
KINDS = {"fiche", "diapo", "poly-cours", "qcm", "exercices", "ed", "mindmap", "schema", "livre"}
TYPES = {"qcm", "tf", "card", "order", "calc", "match"}
LANGS = ("fr", "en", "de")


def check(path):
    try:
        d = json.load(open(path, encoding="utf-8"))
    except Exception as e:
        return [f"JSON parse error: {e}"], None
    return check_obj(d, True)


def check_obj(d, with_stats=False):
    errs = []

    def L(obj, where):
        if not isinstance(obj, dict):
            errs.append(f"{where}: expected {{fr,en,de}} object, got {type(obj).__name__}")
            return
        for k in LANGS:
            v = obj.get(k)
            if not isinstance(v, str) or not v.strip():
                errs.append(f"{where}: missing/empty '{k}'")

    if not isinstance(d.get("batch"), str):
        errs.append("top: missing 'batch'")
    files = d.get("files") or []
    items = d.get("items") or []
    names = set()
    for i, f in enumerate(files):
        w = f"files[{i}]"
        if not isinstance(f.get("file"), str):
            errs.append(f"{w}: missing file"); continue
        names.add(f["file"])
        if f.get("subject") not in SUBJECTS: errs.append(f"{w}: bad subject {f.get('subject')!r}")
        if f.get("kind") not in KINDS: errs.append(f"{w}: bad kind {f.get('kind')!r}")
        L(f.get("title"), w + ".title")
        kp = f.get("keypoints") or []
        if len(kp) < 4: errs.append(f"{w}: only {len(kp)} keypoints")
        for j, k in enumerate(kp): L(k, f"{w}.keypoints[{j}]")
    ids = set()
    per_file = collections.Counter()
    for i, it in enumerate(items):
        w = f"items[{i}] ({it.get('id')})"
        if it.get("id") in ids: errs.append(f"{w}: duplicate id")
        ids.add(it.get("id"))
        if it.get("file") not in names: errs.append(f"{w}: file {it.get('file')!r} not in files[]")
        per_file[it.get("file")] += 1
        t = it.get("type")
        if t not in TYPES: errs.append(f"{w}: bad type {t!r}"); continue
        if it.get("level") not in (1, 2, 3): errs.append(f"{w}: level must be 1/2/3")
        if it.get("source") not in ("poly", "gen"): errs.append(f"{w}: source must be poly/gen")
        L(it.get("chapter"), w + ".chapter")
        L(it.get("explain"), w + ".explain")
        if t == "qcm":
            L(it.get("stem"), w + ".stem")
            opts = it.get("options") or []
            if not 2 <= len(opts) <= 6: errs.append(f"{w}: {len(opts)} options")
            for j, o in enumerate(opts): L(o, f"{w}.options[{j}]")
            c = it.get("correct")
            if not isinstance(c, list) or any((not isinstance(x, int)) or x < 0 or x >= len(opts) for x in c):
                errs.append(f"{w}: bad correct {c!r}")
            why = it.get("why")
            if not isinstance(why, list) or len(why) != len(opts): errs.append(f"{w}: why must match options length")
            else:
                for j, o in enumerate(why): L(o, f"{w}.why[{j}]")
        elif t == "tf":
            L(it.get("statement"), w + ".statement")
            if not isinstance(it.get("answer"), bool): errs.append(f"{w}: answer must be true/false")
        elif t == "card":
            L(it.get("front"), w + ".front"); L(it.get("back"), w + ".back")
        elif t == "order":
            L(it.get("prompt"), w + ".prompt")
            st = it.get("steps") or []
            if not 3 <= len(st) <= 8: errs.append(f"{w}: {len(st)} steps")
            for j, s in enumerate(st): L(s, f"{w}.steps[{j}]")
        elif t == "calc":
            L(it.get("prompt"), w + ".prompt"); L(it.get("steps"), w + ".steps")
            if not isinstance(it.get("answer"), (int, float)) or isinstance(it.get("answer"), bool): errs.append(f"{w}: answer must be a number")
            if not isinstance(it.get("unit"), str): errs.append(f"{w}: unit must be a string")
            if not isinstance(it.get("tol"), (int, float)): errs.append(f"{w}: tol must be a number")
            if "gen" in it:
                errs += calcgen.check(it, w)
        elif t == "match":
            L(it.get("prompt"), w + ".prompt")
            pr = it.get("pairs") or []
            if not 3 <= len(pr) <= 6: errs.append(f"{w}: {len(pr)} pairs")
            for j, p in enumerate(pr):
                L((p or {}).get("left"), f"{w}.pairs[{j}].left"); L((p or {}).get("right"), f"{w}.pairs[{j}].right")
    for n in names:
        if per_file[n] == 0: errs.append(f"file {n!r} has no items")
    if not with_stats:
        return errs
    return errs, (len(files), len(items), per_file, collections.Counter(i.get("type") for i in items))


if __name__ == "__main__":
    bad = 0
    for p in sys.argv[1:]:
        errs, stats = check(p)
        if errs:
            bad += 1
            print(f"✗ {p}: {len(errs)} errors")
            for e in errs[:60]: print("   ", e)
            if len(errs) > 60: print(f"    ... {len(errs) - 60} more")
        else:
            nf, ni, pf, ty = stats
            print(f"✓ {p}: {nf} files, {ni} items {dict(ty)}")
            for f, c in sorted(pf.items()): print(f"    {c:4d}  {f}")
    sys.exit(1 if bad else 0)
