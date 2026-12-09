#!/usr/bin/env python3
"""Check every molecule with RDKit, then insert `mol` blocks into their chapters.

    python3 tools/place_molecules.py          # needs: pip install rdkit

Checks per SMILES: it parses, its molecular formula matches the spec, and (when given) the CIP labels
and the number of stereocentres match. Aromatic rings are written in Kekulé form (alternating double
bonds, as drawn in the courses). Nothing is written if any check fails. Re-running refreshes the blocks.
"""
import json, os, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(ROOT, "tools"))
from molecules_spec import SETS
from rdkit import Chem
from rdkit.Chem.rdMolDescriptors import CalcMolFormula


def check(m):
    mol = Chem.MolFromSmiles(m["smiles"])
    if mol is None:
        return None, "does not parse"
    f = CalcMolFormula(mol)
    if f != m["formula"] and f.rstrip("+-0123456789") + f[len(f.rstrip("+-0123456789")):] != m["formula"]:
        return None, f"formula {f} ≠ {m['formula']}"
    cs = Chem.FindMolChiralCenters(mol, includeUnassigned=True, useLegacyImplementation=False)
    if m.get("cip") is not None and sorted(c for _, c in cs if c in "RS") != sorted(m["cip"]):
        return None, f"CIP {[c for _, c in cs]} ≠ {m['cip']}"
    if m.get("stereo") is not None and len(cs) != m["stereo"]:
        return None, f"{len(cs)} stereocentres ≠ {m['stereo']}"
    Chem.Kekulize(mol, clearAromaticFlags=True)
    return Chem.MolToSmiles(mol, kekuleSmiles=True, canonical=False), None


def main():
    problems, blocks = [], {}
    for st in SETS:
        groups = []
        for g in st["groups"]:
            mols = []
            for m in g["mols"]:
                out = {"name": m["name"]}
                if "smiles" in m:
                    smi, err = check(m)
                    if err:
                        problems.append(f"{st['id']} / {m['name']['fr']}: {err}"); continue
                    out["smiles"] = smi
                else:
                    out.update({k: m[k] for k in ("fischer", "haworth") if k in m})
                mols.append(out)
            groups.append({"label": g["label"] if g["label"]["fr"] else None, "mols": mols})
        blocks[st["id"]] = {"t": "mol", "set": st["id"], "title": st["title"], "groups": [dict((k, v) for k, v in g.items() if v is not None) for g in groups]}
    if problems:
        print("✗ not written:"); [print("   ", p) for p in problems]; sys.exit(1)
    n = 0
    for st in SETS:
        for doc, si in st["places"]:
            path = os.path.join(ROOT, "content", "docs", doc + ".json")
            d = json.load(open(path, encoding="utf-8"))
            bl = d["lesson"]["sections"][si]["blocks"]
            have = [j for j, x in enumerate(bl) if x.get("t") == "mol" and x.get("set") == st["id"]]
            if have:
                bl[have[0]] = blocks[st["id"]]
            else:
                at = next((j for j, x in enumerate(bl) if x.get("t") == "p"), -1)
                bl.insert(at + 1, blocks[st["id"]]); n += 1
                print(f"+ {doc} §{si} «{d['lesson']['sections'][si]['title']['fr'][:50]}» → {st['id']}")
            open(path, "w", encoding="utf-8").write(json.dumps(d, ensure_ascii=False, indent=1))
    total = sum(len(g["mols"]) for b in blocks.values() for g in b["groups"])
    print(f"✓ {total} molecules checked · {n} block(s) added")


if __name__ == "__main__":
    main()
