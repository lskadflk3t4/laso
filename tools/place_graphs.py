#!/usr/bin/env python3
"""Insert interactive graph blocks ({"t": "graph", "model": …}) into the chapters that teach each curve.

    python3 tools/place_graphs.py        # idempotent: a section that already has the graph is left alone

Each graph goes right after the first block of the section that talks about the curve
(after the following block if that first match is a sub-heading). Models live in assets/graphs.js.
"""
import json, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
HINT = {
    "mm": r"Michaelis|Km", "lb": r"Lineweaver|double inverse", "o2": r"P50|saturation|dissociation|Bohr",
    "starling": r"Starling|précharge|télédiastolique", "pv": r"pression[- ]volume|boucle", "decay": r"période|décroissance",
    "att": r"atténuation|CDA|μ", "titr": r"tampon|titrage|pKa", "ion": r"ionis|pKa", "pk": r"Cmax|concentration plasmatique|biodisponibilité|demi-vie",
    "dr": r"agoniste|CE50|EC50", "ghk": r"potentiel de repos|Goldman|Nernst",
    "ap": r"seuil|tout ou rien|réfractaire|phases", "ecg": r"onde|intervalle|QRS|kali", "wig": r"valve|pression|isovolum",
    "spiro": r"spirom|capacité|volume courant", "vems": r"VEMS|Tiffeneau|forcée|obstruct", "dav": r"Davenport|isobare|compensation|PCO",
}
# (document id, section index, model, init)
PLACES = [
    ("biochimie-weinman-05", 3, "mm", None),
    ("pr-poly-de-cours", 12, "mm", None),
    ("paces-qcm-03", 4, "mm", None),
    ("biochimie-weinman-07", 1, "mm", {"inh": "comp"}),
    ("diapo-pr-cours-4", 7, "lb", None),
    ("biochimie-weinman-05", 4, "lb", None),
    ("biochimie-weinman-07", 3, "lb", {"inh": "unc"}),
    ("pr-poly-de-cours", 16, "lb", {"inh": "comp"}),
    ("biochimie-weinman-21", 7, "o2", None),
    ("physio-25", 5, "o2", None),
    ("physio-49", 4, "o2", {"hb": "F"}),
    ("physio-28", 10, "starling", None),
    ("physio-08", 17, "starling", None),
    ("physio-28", 5, "pv", None),
    ("paces-qcm-16", 2, "pv", None),
    ("fiche-2-radioactivite", 9, "decay", None),
    ("biophysique-14", 2, "decay", None),
    ("paces-qcm-13", 3, "decay", None),
    ("fiche-3-interactions-avec-la-matiere", 7, "att", None),
    ("biophysique-15", 5, "att", None),
    ("paces-qcm-13", 1, "att", None),
    ("biophysique-03", 2, "titr", None),
    ("physio-41", 4, "titr", None),
    ("paces-qcm-01", 11, "titr", None),
    ("paces-qcm-05", 4, "titr", None),
    ("paces-qcm-42", 12, "ion", None),
    ("physio-44", 9, "ion", None),
    ("paces-qcm-43", 8, "pk", None),
    ("paces-qcm-42", 16, "pk", {"mode": "rep"}),
    ("paces-qcm-42", 7, "dr", None),
    ("fiche-2-cibles-et-mecanismes-d-action", 2, "dr", None),
    ("paces-qcm-43", 9, "dr", None),
    ("fiche-3-signalisation-1", 5, "dr", None),
    ("biophysique-07", 2, "ghk", None),
    ("physio-05", 8, "ghk", None),
    ("paces-qcm-18", 0, "ghk", None),
    # phase 4: physiology
    ("biophysique-07", 9, "ap", None),
    ("physio-07", 2, "ap", None),
    ("paces-qcm-18", 3, "ap", {"isi": 4}),
    ("physio-29", 2, "ecg", None),
    ("biophysique-08", 10, "ecg", None),
    ("paces-qcm-18", 6, "ecg", None),
    ("physio-29", 8, "ecg", {"ion": "hk"}),
    ("physio-28", 3, "wig", None),
    ("physio-28", 2, "wig", {"view": "v"}),
    ("paces-qcm-16", 0, "wig", None),
    ("physio-33", 1, "spiro", None),
    ("physio-36", 3, "spiro", {"pat": "o"}),
    ("physio-33", 9, "vems", None),
    ("physio-36", 2, "vems", {"tau": 1.4}),
    ("biophysique-03", 10, "dav", None),
    ("physio-41", 8, "dav", {"pco2": 30, "be": -12}),
    ("paces-qcm-19", 6, "dav", None),
]


def main():
    by_doc = {}
    for doc, si, model, init in PLACES:
        by_doc.setdefault(doc, []).append((si, model, init))
    added = 0
    for doc, places in by_doc.items():
        path = os.path.join(ROOT, "content", "docs", doc + ".json")
        d = json.load(open(path, encoding="utf-8"))
        secs = d["lesson"]["sections"]
        changed = False
        for si, model, init in places:
            blocks = secs[si]["blocks"]
            if any(b.get("t") == "graph" and b.get("model") == model for b in blocks):
                continue
            rx = re.compile(HINT[model], re.I)
            at = next((j for j, b in enumerate(blocks) if rx.search(json.dumps(b, ensure_ascii=False))), None)
            if at is None:
                at = next((j for j, b in enumerate(blocks) if b.get("t") == "p"), 0)
            if blocks[at].get("t") == "h" and at + 1 < len(blocks):
                at += 1
            blk = {"t": "graph", "model": model}
            if init:
                blk["init"] = init
            blocks.insert(at + 1, blk)
            print(f"+ {doc} §{si} «{secs[si]['title']['fr'][:50]}» → {model} after block {at} ({blocks[at]['t']})")
            changed = True; added += 1
        if changed:
            open(path, "w", encoding="utf-8").write(json.dumps(d, ensure_ascii=False, indent=1))
    print(f"{added} graph(s) added")


if __name__ == "__main__":
    main()
