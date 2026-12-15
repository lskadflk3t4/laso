#!/usr/bin/env python3
"""Optional "3D molecules" pack: 3D proteins (PDB entries) and small molecules (3D conformers made with RDKit).

    python3 tools/mol3d_spec.py --src DIR   # DIR holds 1gzx.pdb 1ubq.cif 2por.pdb 1YCR.pdb 2ADY.cif 3Dmol-min.js LICENSE-3Dmol
    python3 tools/mol3d_spec.py             # texts and block placement only (pack files already in packs/mol3d/)

Writes packs/mol3d/ (the viewer 3Dmol.js, BSD-3, and the structures; waters removed), content/mol3d.json (titles,
captions, views) and inserts {"t": "mol3d", "m": id} blocks. Nothing here is precached: the pack is fetched the first
time a 3D model is opened, or all at once from the "Packs" panel, then kept offline (see sw.template.js).
PDB entries are public domain (wwPDB); small-molecule geometries are computed here (RDKit ETKDG + MMFF).
"""
import json, os, re, shutil, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PACK = os.path.join(ROOT, "packs", "mol3d")
L = lambda fr, en, de: {"fr": fr, "en": en, "de": de}

# selection / style shorthands (3Dmol.js specs)
CART_CHAIN = {"cartoon": {"colorscheme": "chain"}}
SS = {"cartoon": {"colorscheme": "ssJmol"}}
HEME = {"resn": "HEM"}
STICK = {"stick": {"radius": 0.2}}
GREY = {"cartoon": {"color": "lightgrey", "opacity": 0.6}}

MODELS = {
 "hb": {"file": "1gzx.pdb", "fmt": "pdb", "src": "PDB 1GZX — Paoli et al., 1996",
   "t": L("Hémoglobine humaine oxygénée (α₂β₂)", "Human oxyhaemoglobin (α₂β₂)", "Menschliches Oxyhämoglobin (α₂β₂)"),
   "cap": L("Tétramère de deux chaînes α (141 acides aminés) et deux chaînes β (146). Chaque chaîne, surtout faite d’hélices α, porte un hème dont le Fe²⁺ fixe une molécule d’O₂ ; l’histidine proximale (F8) lie le fer par en dessous.",
            "Tetramer of two α chains (141 amino acids) and two β chains (146). Each chain, mostly α-helices, holds a haem whose Fe²⁺ binds one O₂; the proximal histidine (F8) binds the iron from below.",
            "Tetramer aus zwei α-Ketten (141 Aminosäuren) und zwei β-Ketten (146). Jede Kette, überwiegend α-Helices, trägt ein Häm, dessen Fe²⁺ ein O₂ bindet; das proximale Histidin (F8) bindet das Eisen von unten."),
   "views": [
     {"l": L("4 chaînes", "4 chains", "4 Ketten"), "st": [[{}, CART_CHAIN], [HEME, STICK], [{"resn": "OXY"}, {"sphere": {"scale": 0.4, "color": "red"}}]],
      "lab": [[{"chain": "A", "atom": "CA", "resi": 20}, L("α₁", "α₁", "α₁")], [{"chain": "B", "atom": "CA", "resi": 163}, L("β₁", "β₁", "β₁")], [{"chain": "C", "atom": "CA", "resi": 420}, L("α₂", "α₂", "α₂")], [{"chain": "D", "atom": "CA", "resi": 563}, L("β₂", "β₂", "β₂")]]},
     {"l": L("Les 4 hèmes", "The 4 haems", "Die 4 Häme"), "st": [[{}, GREY], [HEME, {"stick": {"radius": 0.25, "colorscheme": "orangeCarbon"}}], [{"elem": "FE"}, {"sphere": {"scale": 0.6}}], [{"resn": "OXY"}, {"sphere": {"scale": 0.45, "color": "red"}}]]},
     {"l": L("His proximale (α)", "Proximal His (α)", "Proximales His (α)"), "st": [[{}, GREY], [{"chain": "A", "resn": "HEM"}, STICK], [{"chain": "A", "resi": [58, 87]}, {"stick": {"radius": 0.25, "colorscheme": "greenCarbon"}}], [{"chain": "A", "resn": "OXY"}, {"sphere": {"scale": 0.45, "color": "red"}}], [{"chain": "A", "elem": "FE"}, {"sphere": {"scale": 0.6}}]],
      "zoom": {"chain": "A", "resn": "HEM"}, "lab": [[{"chain": "A", "resi": 87, "atom": "NE2"}, L("His F8 (proximale)", "His F8 (proximal)", "His F8 (proximal)")], [{"chain": "A", "resi": 58, "atom": "NE2"}, L("His E7 (distale)", "His E7 (distal)", "His E7 (distal)")], [{"chain": "A", "resn": "OXY"}, L("O₂", "O₂", "O₂")]]},
     {"l": L("Surface", "Surface", "Oberfläche"), "st": [[{}, CART_CHAIN], [HEME, STICK]], "surf": {"opacity": 0.75, "colorscheme": "chain"}},
   ]},
 "ubq": {"file": "1ubq.cif", "fmt": "cif", "src": "PDB 1UBQ — Vijay-Kumar et al., 1987",
   "t": L("Ubiquitine : hélice α et feuillet β", "Ubiquitin: α-helix and β-sheet", "Ubiquitin: α-Helix und β-Faltblatt"),
   "cap": L("Petite protéine de 76 acides aminés : une hélice α (rose) posée sur un feuillet β mixte (jaune). La lysine 48 sert à accrocher d’autres ubiquitines (signal d’adressage au protéasome).",
            "A small 76-residue protein: one α-helix (pink) lying on a mixed β-sheet (yellow). Lysine 48 is where further ubiquitins attach (the signal for the proteasome).",
            "Kleines Protein mit 76 Aminosäuren: eine α-Helix (rosa) auf einem gemischten β-Faltblatt (gelb). An Lysin 48 werden weitere Ubiquitine angehängt (Signal für das Proteasom)."),
   "views": [
     {"l": L("Structure secondaire", "Secondary structure", "Sekundärstruktur"), "st": [[{}, SS]]},
     {"l": L("Squelette (liaisons H)", "Backbone (H-bonds)", "Rückgrat (H-Brücken)"), "st": [[{"atom": ["N", "CA", "C", "O"]}, {"stick": {"radius": 0.15}}], [{}, {"cartoon": {"colorscheme": "ssJmol", "opacity": 0.35}}]], "hb": True},
     {"l": L("Lys48 et Gly76", "Lys48 and Gly76", "Lys48 und Gly76"), "st": [[{}, SS], [{"resi": [48, 76]}, {"stick": {"radius": 0.25, "colorscheme": "greenCarbon"}}]],
      "lab": [[{"resi": 48, "atom": "NZ"}, L("Lys48", "Lys48", "Lys48")], [{"resi": 76, "atom": "C"}, L("Gly76 (C-ter)", "Gly76 (C-term)", "Gly76 (C-Term.)")]]},
     {"l": L("Hydrophobes", "Hydrophobic", "Hydrophob"), "st": [[{}, {"cartoon": {"color": "lightgrey"}}], [{"resn": ["ALA", "VAL", "LEU", "ILE", "PHE", "MET", "TRP", "PRO"]}, {"stick": {"radius": 0.2, "colorscheme": "orangeCarbon"}}]], "surf": {"opacity": 0.6, "hydro": True}},
   ]},
 "por": {"file": "2por.pdb", "fmt": "pdb", "src": "PDB 2POR — Weiss & Schulz, 1992",
   "t": L("Porine : un tonneau β membranaire", "Porin: a membrane β-barrel", "Porin: ein β-Fass in der Membran"),
   "cap": L("Porine bactérienne (membrane externe) : 16 brins β antiparallèles referment un tonneau traversé par un canal aqueux. Les acides aminés tournés vers les lipides sont hydrophobes. Même principe pour les porines de la membrane externe mitochondriale (VDAC).",
            "Bacterial porin (outer membrane): 16 antiparallel β-strands close into a barrel around a water-filled channel. Residues facing the lipids are hydrophobic. Same principle as the porins of the outer mitochondrial membrane (VDAC).",
            "Bakterielles Porin (äußere Membran): 16 antiparallele β-Stränge schließen sich zu einem Fass um einen wassergefüllten Kanal. Zu den Lipiden gerichtete Reste sind hydrophob. Gleiches Prinzip wie die Porine der äußeren Mitochondrienmembran (VDAC)."),
   "views": [
     {"l": L("Tonneau β", "β-barrel", "β-Fass"), "st": [[{"hetflag": False}, {"cartoon": {"color": "spectrum"}}]]},
     {"l": L("Surface (canal)", "Surface (channel)", "Oberfläche (Kanal)"), "st": [[{"hetflag": False}, {"cartoon": {"color": "spectrum"}}]], "surf": {"opacity": 0.5, "color": "white"}},
     {"l": L("Hydrophobes", "Hydrophobic", "Hydrophob"), "st": [[{"hetflag": False}, {"cartoon": {"color": "lightgrey"}}], [{"resn": ["ALA", "VAL", "LEU", "ILE", "PHE", "MET", "TRP", "TYR"]}, {"stick": {"radius": 0.2, "colorscheme": "orangeCarbon"}}]]},
   ]},
 "p53": {"file": "2ADY.cif", "fmt": "cif", "src": "PDB 2ADY — Kitayner et al., 2006",
   "t": L("p53 fixé sur l’ADN", "p53 bound to DNA", "p53 an DNA gebunden"),
   "cap": L("Deux domaines de liaison à l’ADN de p53 sur un fragment d’ADN B (12 paires de bases). Chaque domaine glisse une boucle et une hélice dans le grand sillon ; un ion Zn²⁺ stabilise la structure. La plupart des mutations de p53 dans les cancers touchent ces acides aminés de contact.",
            "Two p53 DNA-binding domains on a piece of B-DNA (12 base pairs). Each domain slips a loop and a helix into the major groove; a Zn²⁺ ion holds the fold together. Most cancer mutations of p53 hit these contact residues.",
            "Zwei DNA-Bindungsdomänen von p53 auf einem B-DNA-Stück (12 Basenpaare). Jede Domäne schiebt eine Schleife und eine Helix in die große Furche; ein Zn²⁺-Ion stabilisiert die Faltung. Die meisten Krebsmutationen von p53 betreffen diese Kontaktreste."),
   "views": [
     {"l": L("Complexe", "Complex", "Komplex"), "st": [[{"chain": ["A", "B"]}, CART_CHAIN], [{"chain": ["E", "F"]}, {"stick": {"radius": 0.2, "colorscheme": "nucleic"}}], [{"elem": "ZN"}, {"sphere": {"scale": 0.8}}]]},
     {"l": L("Double hélice seule", "Double helix only", "Nur Doppelhelix"), "st": [[{"chain": ["E", "F"]}, {"stick": {"radius": 0.22, "colorscheme": "nucleic"}}], [{"chain": ["E", "F"]}, {"cartoon": {"color": "spectrum", "opacity": 0.5}}]], "zoom": {"chain": ["E", "F"]}},
     {"l": L("Contacts (Arg248, Arg273)", "Contacts (Arg248, Arg273)", "Kontakte (Arg248, Arg273)"), "st": [[{"chain": ["A", "B"]}, {"cartoon": {"color": "lightgrey", "opacity": 0.7}}], [{"chain": ["E", "F"]}, {"stick": {"radius": 0.18, "colorscheme": "nucleic"}}], [{"chain": ["A", "B"], "resi": [248, 273]}, {"stick": {"radius": 0.3, "colorscheme": "greenCarbon"}}]],
      "lab": [[{"chain": "A", "resi": 248, "atom": "CZ"}, L("Arg248", "Arg248", "Arg248")], [{"chain": "A", "resi": 273, "atom": "CZ"}, L("Arg273", "Arg273", "Arg273")]]},
   ]},
 "mdm2": {"file": "1YCR.pdb", "fmt": "pdb", "src": "PDB 1YCR — Kussie et al., 1996",
   "t": L("MDM2 et le peptide de p53", "MDM2 and the p53 peptide", "MDM2 und das p53-Peptid"),
   "cap": L("MDM2 (gris) capte l’hélice de transactivation de p53 (vert) : Phe19, Trp23 et Leu26 plongent dans une poche hydrophobe. MDM2 bloque ainsi p53 et l’envoie à la dégradation ; quand l’ADN est lésé, p53 est phosphorylé et se libère.",
            "MDM2 (grey) grabs the transactivation helix of p53 (green): Phe19, Trp23 and Leu26 dip into a hydrophobic pocket. MDM2 thereby blocks p53 and sends it for degradation; after DNA damage, p53 is phosphorylated and released.",
            "MDM2 (grau) fängt die Transaktivierungshelix von p53 (grün): Phe19, Trp23 und Leu26 tauchen in eine hydrophobe Tasche. So blockiert MDM2 p53 und schickt es zum Abbau; nach DNA-Schaden wird p53 phosphoryliert und freigesetzt."),
   "views": [
     {"l": L("Complexe", "Complex", "Komplex"), "st": [[{"chain": "A"}, {"cartoon": {"color": "lightgrey"}}], [{"chain": "B"}, {"cartoon": {"color": "green"}}], [{"chain": "B", "resi": [19, 23, 26]}, {"stick": {"radius": 0.3, "colorscheme": "greenCarbon"}}]],
      "lab": [[{"chain": "B", "resi": 19, "atom": "CZ"}, L("Phe19", "Phe19", "Phe19")], [{"chain": "B", "resi": 23, "atom": "CZ2"}, L("Trp23", "Trp23", "Trp23")], [{"chain": "B", "resi": 26, "atom": "CD1"}, L("Leu26", "Leu26", "Leu26")]]},
     {"l": L("Poche de MDM2", "MDM2 pocket", "MDM2-Tasche"), "st": [[{"chain": "B"}, {"cartoon": {"color": "green"}}], [{"chain": "B", "resi": [19, 23, 26]}, {"stick": {"radius": 0.3, "colorscheme": "greenCarbon"}}]], "surf": {"sel": {"chain": "A"}, "opacity": 0.85, "hydro": True}},
   ]},
 # small molecules (RDKit conformers)
 "glc": {"file": "glc.sdf", "fmt": "sdf", "src": L("géométrie calculée (RDKit, MMFF)", "computed geometry (RDKit, MMFF)", "berechnete Geometrie (RDKit, MMFF)"),
   "t": L("α- et β-D-glucopyranose en chaise", "α- and β-D-glucopyranose chairs", "α- und β-D-Glucopyranose in Sesselform"),
   "cap": L("Le cycle pyranose n’est pas plan : conformation chaise. Dans le β-D-glucose, tous les OH (et le CH₂OH) sont équatoriaux, d’où sa stabilité ; dans l’α, l’OH anomérique (C1) est axial.",
            "The pyranose ring is not flat: chair conformation. In β-D-glucose every OH (and the CH₂OH) is equatorial, hence its stability; in α the anomeric OH (C1) is axial.",
            "Der Pyranosering ist nicht eben: Sesselkonformation. In β-D-Glucose sind alle OH (und CH₂OH) äquatorial, daher ihre Stabilität; in α steht das anomere OH (C1) axial."),
   "views": [{"l": L("Boules et bâtons", "Ball and stick", "Kugel-Stab"), "st": [[{}, {"stick": {"radius": 0.15}, "sphere": {"scale": 0.25}}]], "molab": True},
             {"l": L("Sans H", "No H", "Ohne H"), "st": [[{"elem": "H", "invert": True}, {"stick": {"radius": 0.2}}]], "molab": True}]},
 "ala": {"file": "ala.sdf", "fmt": "sdf", "src": L("géométrie calculée (RDKit, MMFF)", "computed geometry (RDKit, MMFF)", "berechnete Geometrie (RDKit, MMFF)"),
   "t": L("L- et D-alanine : deux énantiomères", "L- and D-alanine: two enantiomers", "L- und D-Alanin: zwei Enantiomere"),
   "cap": L("Images l’une de l’autre dans un miroir, non superposables : fais-les tourner pour t’en convaincre. Les protéines n’utilisent que des acides aminés L. Forme zwitterion (pH 7).",
            "Mirror images that cannot be superimposed: rotate them to convince yourself. Proteins use only L amino acids. Zwitterion form (pH 7).",
            "Spiegelbilder, die sich nicht zur Deckung bringen lassen: Dreh sie, um dich zu überzeugen. Proteine verwenden nur L-Aminosäuren. Zwitterion (pH 7)."),
   "views": [{"l": L("Boules et bâtons", "Ball and stick", "Kugel-Stab"), "st": [[{}, {"stick": {"radius": 0.15}, "sphere": {"scale": 0.25}}]], "molab": True, "mirror": True}]},
 "chol": {"file": "chol.sdf", "fmt": "sdf", "src": L("géométrie calculée (RDKit, MMFF)", "computed geometry (RDKit, MMFF)", "berechnete Geometrie (RDKit, MMFF)"),
   "t": L("Cholestérol", "Cholesterol", "Cholesterin"),
   "cap": L("Noyau stérane de 4 cycles accolés, rigide et presque plan, un seul OH (pôle hydrophile) et une queue hydrocarbonée : dans la membrane, il s’intercale entre les phospholipides et en module la fluidité.",
            "Four fused rings (sterane), rigid and almost flat, a single OH (the polar end) and a hydrocarbon tail: in the membrane it slots between phospholipids and tunes fluidity.",
            "Vier kondensierte Ringe (Steran), starr und fast eben, eine einzige OH-Gruppe (polarer Kopf) und ein Kohlenwasserstoffschwanz: In der Membran schiebt es sich zwischen die Phospholipide und reguliert die Fluidität."),
   "views": [{"l": L("Bâtons", "Sticks", "Stäbe"), "st": [[{"elem": "H", "invert": True}, {"stick": {"radius": 0.2}}]], "molab": True},
             {"l": L("Volume (Van der Waals)", "Space-filling", "Kalottenmodell"), "st": [[{}, {"sphere": {"scale": 1.0}}]]}]},
 "popc": {"file": "popc.sdf", "fmt": "sdf", "src": L("géométrie calculée (RDKit, MMFF)", "computed geometry (RDKit, MMFF)", "berechnete Geometrie (RDKit, MMFF)"),
   "t": L("Phosphatidylcholine (POPC)", "Phosphatidylcholine (POPC)", "Phosphatidylcholin (POPC)"),
   "cap": L("Tête polaire (choline + phosphate, chargée) et deux queues d’acides gras : palmitate saturé, droit, et oléate dont la double liaison cis crée un coude qui augmente la fluidité.",
            "Polar head (charged choline + phosphate) and two fatty-acid tails: straight saturated palmitate, and oleate whose cis double bond makes a kink that increases fluidity.",
            "Polarer Kopf (geladenes Cholin + Phosphat) und zwei Fettsäureschwänze: gerades gesättigtes Palmitat und Oleat, dessen cis-Doppelbindung einen Knick bildet und die Fluidität erhöht."),
   "views": [{"l": L("Bâtons", "Sticks", "Stäbe"), "st": [[{"elem": "H", "invert": True}, {"stick": {"radius": 0.2}}]], "molab": True},
             {"l": L("Volume (Van der Waals)", "Space-filling", "Kalottenmodell"), "st": [[{}, {"sphere": {"scale": 1.0}}]]}]},
 "atp": {"file": "atp.sdf", "fmt": "sdf", "src": L("géométrie calculée (RDKit, MMFF)", "computed geometry (RDKit, MMFF)", "berechnete Geometrie (RDKit, MMFF)"),
   "t": L("ATP", "ATP", "ATP"),
   "cap": L("Adénine + ribose + trois phosphates (α, β, γ). Les deux liaisons phosphoanhydride (β–γ et α–β) sont celles dont l’hydrolyse libère l’énergie utilisée par la cellule.",
            "Adenine + ribose + three phosphates (α, β, γ). The two phosphoanhydride bonds (β–γ and α–β) are the ones whose hydrolysis releases the energy the cell uses.",
            "Adenin + Ribose + drei Phosphate (α, β, γ). Die beiden Phosphorsäureanhydrid-Bindungen (β–γ und α–β) liefern bei ihrer Hydrolyse die Energie, die die Zelle nutzt."),
   "views": [{"l": L("Bâtons", "Sticks", "Stäbe"), "st": [[{"elem": "H", "invert": True}, {"stick": {"radius": 0.2}}]], "molab": True}]},
}

SMALL = {
 "glc": [("β-D-glucose", "OC[C@H]1O[C@@H](O)[C@H](O)[C@@H](O)[C@@H]1O"), ("α-D-glucose", "OC[C@H]1O[C@H](O)[C@H](O)[C@@H](O)[C@@H]1O")],
 "ala": [("L-Ala", "C[C@@H](C(=O)[O-])[NH3+]")],
 "chol": [("cholestérol", "C[C@H](CCCC(C)C)[C@H]1CC[C@@H]2[C@@]1(CC[C@H]3[C@H]2CC=C4[C@@]3(CC[C@@H](C4)O)C)C")],
 "popc": [("POPC", "CCCCCCCC/C=C\\CCCCCCCC(=O)O[C@H](COC(=O)CCCCCCCCCCCCCCC)COP(=O)([O-])OCC[N+](C)(C)C")],
 "atp": [("ATP", "Nc1ncnc2c1ncn2[C@@H]1O[C@H](COP(=O)([O-])OP(=O)([O-])OP(=O)([O-])[O-])[C@@H](O)[C@H]1O")],
}

# (doc, section, model)
PLACES = [
    ("physio-25", 5, "hb"), ("biochimie-weinman-21", 7, "hb"), ("paces-qcm-05", 8, "hb"),
    ("fiche-5-structure-des-proteines", 1, "ubq"), ("diapo-pr-cours-2", 4, "ubq"), ("pr-poly-de-cours", 7, "ubq"),
    ("physio-05", 2, "por"), ("paces-qcm-06", 2, "por"),
    ("biochimie-weinman-02", 4, "p53"), ("paces-qcm-04", 0, "p53"), ("biocell-favro-12", 5, "p53"),
    ("ecue-2-2-diapo-cours-3-introduction-au-cycle-cellulaire", 9, "mdm2"), ("ecue-2-2-poly-de-cours-pr", 26, "mdm2"),
    ("biochimie-weinman-03", 5, "glc"), ("paces-qcm-03", 0, "glc"),
    ("fiche-3-les-acides-amines", 3, "ala"), ("diapos-pr-stereochimie", 6, "ala"), ("pr-poly-de-cours-b05", 18, "ala"),
    ("fiche-2-la-membrane-plasmique", 4, "chol"), ("paces-qcm-03", 2, "chol"),
    ("biocell-favro-02", 1, "popc"), ("biochimie-weinman-04", 3, "popc"), ("fiche-2-la-membrane-plasmique", 2, "popc"),
    ("fiche-1-la-cellule", 6, "atp"), ("physio-08", 6, "atp"), ("paces-qcm-05", 11, "atp"),
]


def strip_waters(src, dst):
    keep = []
    for line in open(src, encoding="utf-8", errors="replace"):
        if line.startswith(("ATOM", "HETATM")) and re.search(r"\b(HOH|WAT|DOD)\b", line):
            continue
        if line.startswith(("ANISOU",)):
            continue
        keep.append(line)
    open(dst, "w", encoding="utf-8").write("".join(keep))


def align_cif(path, axis_chains, up_chains):
    """Rotate an mmCIF so the long axis of axis_chains (e.g. a DNA duplex) is horizontal and up_chains sit above it."""
    import numpy as np, shlex
    lines = open(path, encoding="utf-8").read().split("\n"); hdr = []; rows = []
    for i, l in enumerate(lines):
        if l.startswith("_atom_site."): hdr.append(l.split(".", 1)[1].strip())
        elif l.startswith(("ATOM", "HETATM")): rows.append(i)
    ix = {h: k for k, h in enumerate(hdr)}
    tok = {i: shlex.split(lines[i], posix=False) for i in rows}
    xyz = lambda t: np.array([float(t[ix["Cartn_x"]]), float(t[ix["Cartn_y"]]), float(t[ix["Cartn_z"]])])
    A = np.array([xyz(t) for i, t in tok.items() if t[ix["auth_asym_id"]] in axis_chains])
    c = A.mean(0); ax = np.linalg.svd(A - c)[2][0]
    B = np.array([xyz(t) for i, t in tok.items() if t[ix["auth_asym_id"]] in up_chains]).mean(0) - c
    up = B - (B @ ax) * ax; up /= np.linalg.norm(up); z = np.cross(ax, up)
    Rm = np.array([ax, up, z])
    for i, t in tok.items():
        p = Rm @ (xyz(t) - c)
        for k, v in zip(("Cartn_x", "Cartn_y", "Cartn_z"), p): t[ix[k]] = f"{v:.3f}"
        lines[i] = " ".join(t)
    open(path, "w", encoding="utf-8").write("\n".join(lines))


def conformers():
    from rdkit import Chem
    from rdkit.Chem import AllChem
    import numpy as np
    for key, mols in SMALL.items():
        w = Chem.SDWriter(os.path.join(PACK, key + ".sdf")); shift = 0.0
        for name, smi in mols:
            m = Chem.AddHs(Chem.MolFromSmiles(smi))
            ps = AllChem.ETKDGv3(); ps.randomSeed = 7; ps.useRandomCoords = True
            cids = AllChem.EmbedMultipleConfs(m, numConfs=40 if key == "popc" else 12, params=ps)
            res = AllChem.MMFFOptimizeMoleculeConfs(m, maxIters=2000)
            if key == "popc":   # the most stretched conformer: membrane-like
                heavy = [a.GetIdx() for a in m.GetAtoms() if a.GetAtomicNum() > 1]
                def ext(c):
                    x = np.array(m.GetConformer(c).GetPositions())[heavy]; return np.linalg.svd(x - x.mean(0))[1][0]
                best = max(cids, key=ext)
            else:
                best = min(cids, key=lambda c: res[c][1])
            conf = m.GetConformer(best); x = np.array(conf.GetPositions()); x -= x.mean(0)
            # long axis vertical
            u = np.linalg.svd(x)[2]; x = x @ u.T; x = x[:, [1, 0, 2]]
            x[:, 0] += shift
            for i, p in enumerate(x): conf.SetAtomPosition(i, p.tolist())
            m.SetProp("_Name", name)
            w.write(m, confId=best); shift += (x[:, 0].max() - x[:, 0].min()) + 3.0
            if key == "ala":   # its mirror image: D-alanine
                y = x.copy(); y[:, 0] = -y[:, 0]; y[:, 0] += 7.0 - y[:, 0].min()
                mm = Chem.Mol(m, confId=best); cf = mm.GetConformer(best)
                for i, p in enumerate(y): cf.SetAtomPosition(i, p.tolist())
                Chem.AssignStereochemistryFrom3D(mm, confId=best)
                mm.SetProp("_Name", "D-Ala"); w.write(mm, confId=best)
        w.close()


def check_chair():
    from rdkit import Chem
    from rdkit.Chem import rdMolTransforms as T
    for m in Chem.SDMolSupplier(os.path.join(PACK, "glc.sdf"), removeHs=False):
        ring = [a.GetIdx() for a in m.GetAtoms() if a.IsInRing() and a.GetAtomicNum() > 1]
        ri = m.GetRingInfo().AtomRings()[0]
        c = m.GetConformer(); tor = [T.GetDihedralDeg(c, ri[i], ri[(i + 1) % 6], ri[(i + 2) % 6], ri[(i + 3) % 6]) for i in range(6)]
        print("  ", m.GetProp("_Name"), "ring torsions", [round(t) for t in tor])


def main():
    os.makedirs(PACK, exist_ok=True)
    if "--src" in sys.argv:
        src = sys.argv[sys.argv.index("--src") + 1]
        shutil.copy(os.path.join(src, "3Dmol-min.js"), os.path.join(PACK, "3Dmol-min.js"))
        shutil.copy(os.path.join(src, "LICENSE-3Dmol"), os.path.join(PACK, "LICENSE-3Dmol.txt"))
        for k, v in MODELS.items():
            if v["fmt"] in ("pdb", "cif"): strip_waters(os.path.join(src, v["file"]), os.path.join(PACK, v["file"]))
        align_cif(os.path.join(PACK, "2ADY.cif"), {"E", "F"}, {"A", "B"})
        conformers(); check_chair()
    json.dump({"models": MODELS, "credit": L("Visionneuse 3Dmol.js (licence BSD-3). Structures : Protein Data Bank (domaine public) ; petites molécules calculées avec RDKit.",
                                              "Viewer: 3Dmol.js (BSD-3 licence). Structures: Protein Data Bank (public domain); small molecules computed with RDKit.",
                                              "Viewer: 3Dmol.js (BSD-3-Lizenz). Strukturen: Protein Data Bank (gemeinfrei); kleine Moleküle mit RDKit berechnet.")},
              open(os.path.join(ROOT, "content", "mol3d.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    by = {}
    for doc, si, k in PLACES: by.setdefault(doc, []).append((si, k))
    n = 0
    for doc, pl in by.items():
        path = os.path.join(ROOT, "content", "docs", doc + ".json")
        d = json.load(open(path, encoding="utf-8")); secs = d["lesson"]["sections"]; ch = False
        for si, k in pl:
            blocks = secs[si]["blocks"]
            if any(x.get("t") == "mol3d" and x.get("m") == k for x in blocks): continue
            at = next((j for j, x in enumerate(blocks) if x.get("t") == "p"), 0)
            blocks.insert(at + 1, {"t": "mol3d", "m": k}); ch = True; n += 1
            print(f"+ {doc} §{si} «{secs[si]['title']['fr'][:50]}» → {k}")
        if ch: open(path, "w", encoding="utf-8").write(json.dumps(d, ensure_ascii=False, indent=1))
    print(f"{n} 3D block(s) added")


if __name__ == "__main__":
    main()
