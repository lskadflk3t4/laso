#!/usr/bin/env python3
"""Validate textbook chapter JSON files. Usage: validate_lesson.py lessons/b01/*.json"""
import json, sys, re, os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

LANGS = ("fr", "en", "de")
CALLOUTS = {"key", "trap", "tip", "mnemonic", "exam", "erratum"}
VISUAL = {"table", "formula", "flow", "cycle", "tree", "timeline", "scale", "svg", "graph", "plate", "mol", "map", "stages", "mol3d"}
# metabolic maps defined in content/metamap.json (tools/metamap_spec.py)
_ST = os.path.join(ROOT, "content", "stages.json")
STAGES = {k: [st["id"] for st in v["stages"]] for k, v in json.load(open(_ST, encoding="utf-8"))["sets"].items()} if os.path.exists(_ST) else {}
_M3 = os.path.join(ROOT, "content", "mol3d.json")
M3D = set(json.load(open(_M3, encoding="utf-8"))["models"]) if os.path.exists(_M3) else set()
MAPS = set(json.load(open(os.path.join(ROOT, "content", "metamap.json"), encoding="utf-8"))["maps"]) if os.path.exists(os.path.join(ROOT, "content", "metamap.json")) else set()
# interactive graph models implemented in assets/graphs.js (keep in sync)
GRAPH_MODELS = {"mm", "lb", "o2", "starling", "pv", "decay", "att", "titr", "ion", "pk", "dr", "ghk", "aaph", "ap", "ecg", "wig", "spiro", "vems", "dav"}
BAD_SVG = re.compile(r"<\s*(script|image|foreignObject|iframe|a\b)|on\w+\s*=|href\s*=|url\(", re.I)


def check(path):
    try:
        d = json.load(open(path, encoding="utf-8"))
    except Exception as e:
        return [f"parse error: {e}"], None
    return check_obj(d)


def check_obj(d):
    errs = []

    def L(o, w):
        if not isinstance(o, dict):
            errs.append(f"{w}: expected lang object"); return
        for k in LANGS:
            if not isinstance(o.get(k), str) or not o[k].strip():
                errs.append(f"{w}: missing '{k}'")

    if not isinstance(d.get("file"), str): errs.append("missing file")
    L(d.get("title"), "title"); L(d.get("intro"), "intro")
    # optional plain-language introduction: 1-4 short paragraphs, everyday words, shown before the chapter
    sp = d.get("simple")
    if sp is not None:
        if not isinstance(sp, list) or not 1 <= len(sp) <= 4: errs.append("simple: expected 1-4 paragraphs")
        else:
            for i, x in enumerate(sp):
                L(x, f"simple[{i}]")
                if isinstance(x, dict) and any(len(x.get(k) or "") > 520 for k in LANGS): errs.append(f"simple[{i}]: too long (max 520 characters)")
    secs = d.get("sections") or []
    if not secs: errs.append("no sections")
    nvis = 0
    for i, s in enumerate(secs):
        w = f"sections[{i}]"
        L(s.get("title"), w + ".title")
        bl = s.get("blocks") or []
        if not bl: errs.append(f"{w}: no blocks")
        for j, b in enumerate(bl):
            bw = f"{w}.blocks[{j}]"; t = b.get("t")
            if t in VISUAL: nvis += 1
            if t in ("h", "p"): L(b.get("text"), bw)
            elif t == "list":
                its = b.get("items") or []
                if not its: errs.append(f"{bw}: empty list")
                for k, x in enumerate(its): L(x, f"{bw}.items[{k}]")
            elif t == "table":
                head = b.get("head") or []; rows = b.get("rows") or []
                for k, x in enumerate(head): L(x, f"{bw}.head[{k}]")
                if not rows: errs.append(f"{bw}: no rows")
                for r, row in enumerate(rows):
                    if head and len(row) != len(head): errs.append(f"{bw}.rows[{r}]: {len(row)} cells vs {len(head)} head")
                    for k, x in enumerate(row): L(x, f"{bw}.rows[{r}][{k}]")
            elif t == "callout":
                if b.get("kind") not in CALLOUTS: errs.append(f"{bw}: bad callout kind {b.get('kind')!r}")
                L(b.get("text"), bw)
            elif t == "formula":
                if not isinstance(b.get("expr"), str) or not b["expr"].strip(): errs.append(f"{bw}: missing expr")
                for k, x in enumerate(b.get("where") or []):
                    if not isinstance(x.get("sym"), str): errs.append(f"{bw}.where[{k}]: sym")
                    L(x.get("text"), f"{bw}.where[{k}].text")
                if b.get("note") is not None: L(b["note"], bw + ".note")
            elif t in ("flow", "cycle"):
                L(b.get("title"), bw + ".title")
                st = b.get("steps") or []
                lo, hi = (2, 10) if t == "flow" else (3, 8)
                if not lo <= len(st) <= hi: errs.append(f"{bw}: {len(st)} steps")
                for k, x in enumerate(st): L(x, f"{bw}.steps[{k}]")
            elif t == "tree":
                L(b.get("title"), bw + ".title"); L(b.get("root"), bw + ".root")
                def walk(ch, ww, depth):
                    if depth > 3: errs.append(f"{ww}: too deep"); return
                    for k, c in enumerate(ch or []):
                        L(c.get("label"), f"{ww}[{k}].label"); walk(c.get("children"), f"{ww}[{k}].children", depth + 1)
                if not b.get("children"): errs.append(f"{bw}: no children")
                walk(b.get("children"), bw + ".children", 1)
            elif t == "timeline":
                L(b.get("title"), bw + ".title")
                ev = b.get("events") or []
                if len(ev) < 2: errs.append(f"{bw}: <2 events")
                for k, e in enumerate(ev):
                    if not isinstance(e.get("date"), str): errs.append(f"{bw}.events[{k}]: date must be a string")
                    L(e.get("text"), f"{bw}.events[{k}].text")
            elif t == "scale":
                L(b.get("title"), bw + ".title")
                it = b.get("items") or []
                if len(it) < 2: errs.append(f"{bw}: <2 items")
                for k, e in enumerate(it):
                    L(e.get("label"), f"{bw}.items[{k}].label")
                    if not isinstance(e.get("value"), (int, float)) or isinstance(e.get("value"), bool): errs.append(f"{bw}.items[{k}]: value")
                    if b.get("log") and isinstance(e.get("value"), (int, float)) and e["value"] <= 0: errs.append(f"{bw}.items[{k}]: log scale needs >0")
            elif t == "svg":
                L(b.get("title"), bw + ".title")
                sv = b.get("svg")
                if not isinstance(sv, str) or not sv.strip().startswith("<svg") or "viewBox" not in sv: errs.append(f"{bw}: svg must start with <svg and have viewBox")
                elif BAD_SVG.search(sv): errs.append(f"{bw}: forbidden content in svg")
                labels = b.get("labels") or {}
                for k, x in labels.items(): L(x, f"{bw}.labels.{k}")
                for k in re.findall(r'data-k="([^"]+)"', sv or ""):
                    if k not in labels: errs.append(f"{bw}: data-k {k!r} has no label")
                if b.get("caption") is not None: L(b["caption"], bw + ".caption")
            elif t == "mol":
                L(b.get("title"), bw + ".title")
                gs = b.get("groups") or []
                if not gs: errs.append(f"{bw}: no groups")
                for gi, g in enumerate(gs):
                    if g.get("label") is not None: L(g["label"], f"{bw}.groups[{gi}].label")
                    for mi, m in enumerate(g.get("mols") or []):
                        L(m.get("name"), f"{bw}.groups[{gi}].mols[{mi}].name")
                        kinds = [k for k in ("smiles", "fischer", "haworth") if k in m]
                        if len(kinds) != 1: errs.append(f"{bw}.groups[{gi}].mols[{mi}]: needs exactly one of smiles/fischer/haworth")
            elif t == "plate":
                L(b.get("title"), bw + ".title")
                src = b.get("src") or ""
                if not re.fullmatch(r"assets/plates/[a-z0-9-]+\.svg", src): errs.append(f"{bw}: bad plate src {src!r}")
                elif not os.path.exists(os.path.join(ROOT, src)): errs.append(f"{bw}: missing file {src}")
                for f in ("size", "vb"):
                    v = b.get(f)
                    if not (isinstance(v, list) and all(isinstance(x, (int, float)) for x in v) and len(v) == (2 if f == "size" else 4)): errs.append(f"{bw}: bad {f}")
                labels = b.get("labels") or {}
                for k, x in labels.items(): L(x, f"{bw}.labels.{k}")
                pins = b.get("pins") or []
                if len(pins) < 3: errs.append(f"{bw}: <3 pins")
                for p in pins:
                    if not (isinstance(p, list) and len(p) == 3 and p[0] in labels): errs.append(f"{bw}: bad pin {p!r}")
                c = b.get("credit") or {}
                if not (c.get("author") and c.get("license")): errs.append(f"{bw}: plate needs credit.author and credit.license")
            elif t == "graph":
                if b.get("model") not in GRAPH_MODELS: errs.append(f"{bw}: unknown graph model {b.get('model')!r}")
                for k in ("title", "caption"):
                    if b.get(k) is not None: L(b[k], f"{bw}.{k}")
                if b.get("init") is not None and not isinstance(b["init"], dict): errs.append(f"{bw}: init must be an object")
            elif t == "map":
                if b.get("path") not in MAPS: errs.append(f"{bw}: unknown metabolic map {b.get('path')!r}")
            elif t == "mol3d":
                if b.get("m") not in M3D: errs.append(f"{bw}: unknown 3D model {b.get('m')!r}")
            elif t == "stages":
                ids = STAGES.get(b.get("set"))
                if ids is None: errs.append(f"{bw}: unknown stage set {b.get('set')!r}")
                else:
                    for k in ("init", "from", "to"):
                        if b.get(k) is not None and b[k] not in ids: errs.append(f"{bw}: {k} {b[k]!r} is not a stage of {b['set']}")
                    if b.get("from") and b.get("to") and ids.index(b["from"]) > ids.index(b["to"]): errs.append(f"{bw}: from after to")
            else:
                errs.append(f"{bw}: unknown block type {t!r}")
    if nvis < min(6, 2 * len(secs)): errs.append(f"only {nvis} visual blocks (need ≥ 6, or ≥ 2 per section for short chapters)")
    sm = d.get("summary") or []
    if len(sm) < 4: errs.append(f"summary has {len(sm)} lines")
    for k, x in enumerate(sm): L(x, f"summary[{k}]")
    for k, e in enumerate(d.get("errata") or []):
        if not isinstance(e.get("where"), str): errs.append(f"errata[{k}]: where")
        if e.get("kind") not in ("error", "key", "imprecise", "inconsistency"): errs.append(f"errata[{k}]: kind")
        L(e.get("claim"), f"errata[{k}].claim"); L(e.get("fix"), f"errata[{k}].fix")
    return errs, (len(secs), nvis, len(d.get("errata") or []))


if __name__ == "__main__":
    bad = 0
    for p in sys.argv[1:]:
        errs, st = check(p)
        if errs:
            bad += 1; print(f"✗ {p}: {len(errs)} errors")
            for e in errs[:40]: print("   ", e)
        else:
            print(f"✓ {p}: {st[0]} sections, {st[1]} visuals, {st[2]} errata")
    sys.exit(1 if bad else 0)
