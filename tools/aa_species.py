#!/usr/bin/env python3
"""Build assets/aaph.js: the 'aaph' graph model (net charge of an amino acid against pH, with the
dominant ionic form drawn under the graph).

    python3 tools/aa_species.py            # needs: pip install rdkit

For each amino acid, every dominant form along the pH axis (one per pKa crossed) is built from a template
and checked with RDKit: it parses, its total formal charge is the expected one, and its stereocentres
carry the same CIP labels as the neutral structure in molecules_spec.py. Nothing is written if a check fails.

pK values: glycine, aspartate and arginine as given in the course (extra-poly-de-qcm-aa); the others are
the usual textbook values (Lehninger), rounded to one decimal.
"""
import json, os, sys, itertools
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(ROOT, "tools"))
from molecules_spec import AMINO

A = ("[NH3+]", "N")          # α-amine: protonated, neutral
C = ("C(=O)O", "C(=O)[O-]")  # α-carboxyl written after Cα
SIDE = {
    "acid_cooh": ("C(=O)O", "C(=O)[O-]"), "thiol": ("S", "[S-]"), "phenol": ("O", "[O-]"),
    "amine": ("[NH3+]", "N"), "guan": ("NC(=[NH2+])N", "NC(=N)N"), "imid": ("c1c[nH]c[nH+]1", "c1c[nH]cn1"),
}
# code: (template, pK α-COOH, pK α-NH3+, side (kind, pK, acid?) or None)
AA = {
 "Gly": ("{a}C{c}", 2.3, 9.6, None), "Ala": ("{a}[C@@H](C){c}", 2.3, 9.7, None), "Val": ("{a}[C@@H](C(C)C){c}", 2.3, 9.6, None),
 "Leu": ("{a}[C@@H](CC(C)C){c}", 2.4, 9.6, None), "Ile": ("{a}[C@@H]([C@@H](C)CC){c}", 2.4, 9.7, None),
 "Pro": ("{cr}[C@@H]1CCC{p}1", 2.0, 11.0, None), "Met": ("{a}[C@@H](CCSC){c}", 2.3, 9.2, None),
 "Phe": ("{a}[C@@H](Cc1ccccc1){c}", 1.8, 9.1, None), "Tyr": ("{a}[C@@H](Cc1ccc({r})cc1){c}", 2.2, 9.1, ("phenol", 10.1, True)),
 "Trp": ("{a}[C@@H](Cc1c[nH]c2ccccc12){c}", 2.4, 9.4, None), "Ser": ("{a}[C@@H](CO){c}", 2.2, 9.2, None),
 "Thr": ("{a}[C@@H]([C@@H](C)O){c}", 2.1, 9.6, None), "Cys": ("{a}[C@@H](C{r}){c}", 2.0, 10.3, ("thiol", 8.2, True)),
 "Asn": ("{a}[C@@H](CC(N)=O){c}", 2.0, 8.8, None), "Gln": ("{a}[C@@H](CCC(N)=O){c}", 2.2, 9.1, None),
 "Asp": ("{a}[C@@H](C{r}){c}", 2.0, 9.9, ("acid_cooh", 3.9, True)), "Glu": ("{a}[C@@H](CC{r}){c}", 2.2, 9.7, ("acid_cooh", 4.3, True)),
 "Lys": ("{r}CCCC[C@H]({a}){c}", 2.2, 9.0, ("amine", 10.5, False)), "Arg": ("{r}CCC[C@H]({a}){c}", 2.2, 9.0, ("guan", 12.5, False)),
 "His": ("{a}[C@@H](C{r}){c}", 1.8, 9.2, ("imid", 6.0, False)),
}
COURSE = {"Gly", "Asp", "Arg"}
SIDE_LABEL = {
    "acid_cooh": {"fr": "COOH latéral", "en": "side-chain COOH", "de": "Seitenketten-COOH"},
    "thiol": {"fr": "thiol (SH)", "en": "thiol (SH)", "de": "Thiol (SH)"}, "phenol": {"fr": "phénol (OH)", "en": "phenol (OH)", "de": "Phenol (OH)"},
    "amine": {"fr": "amine ε (NH₃⁺)", "en": "ε-amine (NH₃⁺)", "de": "ε-Amin (NH₃⁺)"}, "guan": {"fr": "guanidinium", "en": "guanidinium", "de": "Guanidinium"},
    "imid": {"fr": "imidazole", "en": "imidazole", "de": "Imidazol"},
}


def smiles_for(tpl, st):
    """st: dict group -> 0 protonated / 1 deprotonated."""
    s = tpl.replace("{a}", A[st["a"]]).replace("{c}", C[st["c"]])
    s = s.replace("{p}", ("[NH2+]", "N")[st["a"]]).replace("{cr}", ("OC(=O)", "[O-]C(=O)")[st["c"]])
    return s


def main():
    from rdkit import Chem
    names = {}
    for g in AMINO["groups"]:
        for m in g["mols"]:
            code = m["name"]["en"].split("(")[1][:3]
            names[code] = (m["name"], m.get("cip"), g["label"])
    problems, data = [], []
    for code, (tpl, pc, pa, side) in AA.items():
        name, cip, cls = names[code]
        groups = [{"g": "c", "pk": pc, "acid": True}, {"g": "a", "pk": pa, "acid": False}]
        if side: groups.append({"g": "r", "pk": side[1], "acid": side[2], "kind": side[0]})
        order = sorted(groups, key=lambda x: x["pk"])
        forms = []
        for n in range(len(order) + 1):      # n groups deprotonated (the n lowest pK)
            st = {x["g"]: (1 if i < n else 0) for i, x in enumerate(order)}
            s = smiles_for(tpl, st)
            if side:
                s = s.replace("{r}", SIDE[side[0]][st["r"]])
            mol = Chem.MolFromSmiles(s)
            if mol is None:
                problems.append(f"{code} form {n}: does not parse: {s}"); continue
            want = sum((1 if not x["acid"] else 0) if st[x["g"]] == 0 else (0 if not x["acid"] else -1) for x in groups)
            got = sum(a.GetFormalCharge() for a in mol.GetAtoms())
            if got != want:
                problems.append(f"{code} form {n}: charge {got} ≠ {want}")
            cs = sorted(c for _, c in Chem.FindMolChiralCenters(mol, includeUnassigned=True, useLegacyImplementation=False) if c in "RS")
            if cip is not None and cs != sorted(cip):
                problems.append(f"{code} form {n}: CIP {cs} ≠ {cip}")
            forms.append({"smiles": s, "q": want})
        data.append({"code": code, "name": name, "cls": cls, "course": code in COURSE,
                     "groups": [{**{k: x[k] for k in ("g", "pk", "acid")}, **({"label": SIDE_LABEL[x["kind"]]} if x["g"] == "r" else {})} for x in order],
                     "forms": forms})
    if problems:
        print("✗ not written:"); [print("   ", p) for p in problems]; sys.exit(1)
    src = open(os.path.join(ROOT, "tools", "aaph.template.js"), encoding="utf-8").read()
    out = src.replace("/*DATA*/null", json.dumps(data, ensure_ascii=False, separators=(",", ":")))
    open(os.path.join(ROOT, "assets", "aaph.js"), "w", encoding="utf-8").write(out)
    print(f"✓ {len(data)} amino acids · {sum(len(d['forms']) for d in data)} ionic forms checked → assets/aaph.js")


if __name__ == "__main__":
    main()
