#!/usr/bin/env python3
"""Apply a content patch to one document and write its audit report.

    python3 tools/apply_patch.py patches/<doc>.json [--batch c1]

Patch file:
  {"doc": "<doc id>",
   "checked": "what was compared with the source (one line for the report)",
   "edit": {"<item id>": {"<field>": <new value>, "_opt": {"2": {fr,en,de}}, "_whyi": {"2": …}, "_why": "reason"}, ...},
                                                                  # fields replaced in place; ids never change
   "add":  [ {item without "id"}, ... ],                          # new items, ids <doc>-0001… continue after the highest
   "errata": [ {erratum}, ... ],                                  # appended to lesson.errata
   "notes": ["free text lines for the report"]}

Answer-key changes (qcm correct/options, tf answer, calc answer, order steps, match pairs) are listed BEFORE → AFTER
in audit/<batch>/<doc>.md. Items are never deleted or renumbered (progress is stored per id).
"""
import json, os, sys, re, copy
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(ROOT, "tools"))
import validate as VI

KEY_FIELDS = {"qcm": ("options", "correct"), "tf": ("statement", "answer"), "calc": ("answer",), "order": ("steps",), "match": ("pairs",)}


def fr(o):
    if isinstance(o, dict) and "fr" in o: return o["fr"]
    if isinstance(o, list): return [fr(x) for x in o]
    if isinstance(o, dict): return {k: fr(v) for k, v in o.items()}
    return o


def key_view(it):
    t = it["type"]
    if t == "qcm": return [("✓ " if i in it["correct"] else "✗ ") + o["fr"] for i, o in enumerate(it["options"])]
    if t == "tf": return f'{it["statement"]["fr"]} → {it["answer"]}'
    if t == "calc": return f'{it["answer"]} {it.get("unit", "")}'
    if t == "order": return [s["fr"] for s in it["steps"]]
    if t == "match": return [f'{p["left"]["fr"]} ↔ {p["right"]["fr"]}' for p in it["pairs"]]
    return None


def main():
    path = sys.argv[1]; batch = sys.argv[sys.argv.index("--batch") + 1] if "--batch" in sys.argv else "c1"
    P = json.load(open(path, encoding="utf-8"))
    dp = os.path.join(ROOT, "content", "docs", P["doc"] + ".json")
    d = json.load(open(dp, encoding="utf-8"))
    by = {it["id"]: it for it in d["items"]}
    rep_keys, rep_edits = [], []
    for iid, fields in (P.get("edit") or {}).items():
        if iid not in by: sys.exit(f"unknown item {iid}")
        it = by[iid]; before = copy.deepcopy(it)
        for k, v in fields.items():
            if k in ("id", "type"): sys.exit(f"{iid}: id/type can't change")
            if k == "_opt":      # {"2": {fr,en,de}}: replace single QCM options
                for i, o in v.items(): it["options"][int(i)] = o
            elif k == "_whyi":   # {"2": {fr,en,de}}: replace single per-option justifications
                for i, o in v.items(): it["why"][int(i)] = o
            elif k.startswith("_"): continue
            elif v is None: it.pop(k, None)
            else: it[k] = v
        if it["type"] in KEY_FIELDS and any(json.dumps(before.get(k), ensure_ascii=False) != json.dumps(it.get(k), ensure_ascii=False) for k in KEY_FIELDS[it["type"]]):
            n_before = len(before.get("correct", [])) if it["type"] == "qcm" else None
            rep_keys.append((iid, it["type"], key_view(before), key_view(it), fields.get("_why") or ""))
        rep_edits.append((iid, sorted(k if not k.startswith("_") else {"_opt": "options", "_whyi": "why"}.get(k, "") for k in fields if k != "_why")))
        it.pop("_why", None)
    # new items
    pat = re.compile(re.escape(P["doc"]) + r"-(\d{4})$")
    n = max([int(m.group(1)) for it in d["items"] if (m := pat.match(it["id"]))] + [0])
    added = []
    chapters = {it["chapter"]["fr"]: it["chapter"] for it in d["items"]}
    for it in P.get("add") or []:
        if isinstance(it.get("chapter"), str):   # an existing chapter, named by its French title
            if it["chapter"] not in chapters: sys.exit(f"unknown chapter {it['chapter']!r}; existing: {sorted(chapters)}")
            it["chapter"] = chapters[it["chapter"]]
        n += 1; it = {"id": f'{P["doc"]}-{n:04d}', **it}; d["items"].append(it); added.append(it)
    for e in P.get("errata") or []:
        d["lesson"].setdefault("errata", []).append(e)
    # validate this document like the build does
    tmp = {"batch": d["id"], "files": [{k: d[k] for k in ("file", "subject", "kind", "title", "keypoints")} | {"coverage": ""}],
           "items": [dict(it, file=d["file"]) for it in d["items"]]}
    errs = VI.check_obj(tmp)
    if errs: print("\n".join(errs[:40])); sys.exit("✗ not written")
    with open(dp, "w", encoding="utf-8") as fh:
        json.dump(d, fh, ensure_ascii=False, indent=1); fh.write("\n")
    # report
    os.makedirs(os.path.join(ROOT, "audit", batch), exist_ok=True)
    L = [f"# {d['id']}", "", f"checked: {P.get('checked', '')}", "", "## Answer-key changes (BEFORE → AFTER)"]
    for iid, t, b, a, why in rep_keys:
        L.append(f"- {iid} ({t}){' — ' + why if why else ''}")
        if isinstance(b, list):
            L.append("  - before: " + " | ".join(b)); L.append("  - after:  " + " | ".join(a))
        else:
            L.append(f"  - before: {b}"); L.append(f"  - after:  {a}")
    if not rep_keys: L.append("- none")
    other = [(i, f) for i, f in rep_edits if i not in {r[0] for r in rep_keys}]
    L += ["", "## Other edits (wording / explanations, key unchanged)"] + ([f"- {i}: {', '.join(f)}" for i, f in other] or ["- none"])
    L += ["", f"## New items ({len(added)})"]
    for it in added:
        extra = f" · {len(it['correct'])}/{len(it['options'])} correct" if it["type"] == "qcm" else ""
        txt = fr(it.get("stem") or it.get("statement") or it.get("prompt") or it.get("front"))
        L.append(f"- {it['id']} ({it['type']}, level {it['level']}{extra}): {txt}")
    if P.get("errata"):
        L += ["", "## New errata"] + [f"- {fr(e.get('claim'))} → {fr(e.get('fix'))}" for e in P["errata"]]
    if P.get("notes"):
        L += ["", "## Notes"] + [f"- {x}" for x in P["notes"]]
    open(os.path.join(ROOT, "audit", batch, d["id"] + ".md"), "w", encoding="utf-8").write("\n".join(L) + "\n")
    print(f"✓ {d['id']}: {len(rep_keys)} key changes, {len(other)} other edits, {len(added)} new items, {len(P.get('errata') or [])} errata")


if __name__ == "__main__":
    main()
