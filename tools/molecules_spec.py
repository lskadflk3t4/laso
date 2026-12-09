"""Molecule sets for the `mol` chapter block (drawn in the app by SmilesDrawer, or as Fischer / Haworth projections).

Every SMILES entry carries its expected molecular formula and, where stereochemistry matters, the expected
CIP labels (atom-map-free: listed in RDKit's atom order of stereocentres). tools/place_molecules.py checks
them with RDKit before writing anything, so a wrong structure cannot slip into the textbook.
"""
N = lambda fr, en, de: {"fr": fr, "en": en, "de": de}

def S(fr, en, de, smiles, formula, cip=None, stereo=None):
    """cip: expected sorted list of R/S labels, e.g. ['S'];  stereo: expected count of stereocentres."""
    return {"name": N(fr, en, de), "smiles": smiles, "formula": formula, "cip": cip, "stereo": stereo}

def F(fr, en, de, top, rows, bottom):
    return {"name": N(fr, en, de), "fischer": {"top": top, "rows": rows, "bottom": bottom}}

def H(fr, en, de, ring, subs, anomeric=1):
    return {"name": N(fr, en, de), "haworth": {"ring": ring, "subs": subs, "c1": anomeric}}

G = lambda fr, en, de, mols: {"label": N(fr, en, de), "mols": mols}

AMINO = {"id": "aa20", "title": N("Les 20 acides aminés (forme L, chaîne latérale par classe)", "The 20 amino acids (L form, by side-chain class)", "Die 20 Aminosäuren (L-Form, nach Seitenkette)"),
 "groups": [
  G("Apolaires aliphatiques", "Non-polar aliphatic", "Unpolar aliphatisch", [
    S("glycine (Gly, G)", "glycine (Gly, G)", "Glycin (Gly, G)", "NCC(=O)O", "C2H5NO2", [], 0),
    S("alanine (Ala, A)", "alanine (Ala, A)", "Alanin (Ala, A)", "N[C@@H](C)C(=O)O", "C3H7NO2", ["S"]),
    S("valine (Val, V)", "valine (Val, V)", "Valin (Val, V)", "N[C@@H](C(C)C)C(=O)O", "C5H11NO2", ["S"]),
    S("leucine (Leu, L)", "leucine (Leu, L)", "Leucin (Leu, L)", "N[C@@H](CC(C)C)C(=O)O", "C6H13NO2", ["S"]),
    S("isoleucine (Ile, I)", "isoleucine (Ile, I)", "Isoleucin (Ile, I)", "N[C@@H]([C@@H](C)CC)C(=O)O", "C6H13NO2", ["S", "S"]),
    S("proline (Pro, P)", "proline (Pro, P)", "Prolin (Pro, P)", "OC(=O)[C@@H]1CCCN1", "C5H9NO2", ["S"]),
    S("méthionine (Met, M)", "methionine (Met, M)", "Methionin (Met, M)", "N[C@@H](CCSC)C(=O)O", "C5H11NO2S", ["S"])]),
  G("Aromatiques", "Aromatic", "Aromatisch", [
    S("phénylalanine (Phe, F)", "phenylalanine (Phe, F)", "Phenylalanin (Phe, F)", "N[C@@H](Cc1ccccc1)C(=O)O", "C9H11NO2", ["S"]),
    S("tyrosine (Tyr, Y)", "tyrosine (Tyr, Y)", "Tyrosin (Tyr, Y)", "N[C@@H](Cc1ccc(O)cc1)C(=O)O", "C9H11NO3", ["S"]),
    S("tryptophane (Trp, W)", "tryptophan (Trp, W)", "Tryptophan (Trp, W)", "N[C@@H](Cc1c[nH]c2ccccc12)C(=O)O", "C11H12N2O2", ["S"])]),
  G("Polaires non chargés", "Polar, uncharged", "Polar, ungeladen", [
    S("sérine (Ser, S)", "serine (Ser, S)", "Serin (Ser, S)", "N[C@@H](CO)C(=O)O", "C3H7NO3", ["S"]),
    S("thréonine (Thr, T)", "threonine (Thr, T)", "Threonin (Thr, T)", "N[C@@H]([C@@H](C)O)C(=O)O", "C4H9NO3", ["R", "S"]),
    S("cystéine (Cys, C)", "cysteine (Cys, C)", "Cystein (Cys, C)", "N[C@@H](CS)C(=O)O", "C3H7NO2S", ["R"]),
    S("asparagine (Asn, N)", "asparagine (Asn, N)", "Asparagin (Asn, N)", "N[C@@H](CC(N)=O)C(=O)O", "C4H8N2O3", ["S"]),
    S("glutamine (Gln, Q)", "glutamine (Gln, Q)", "Glutamin (Gln, Q)", "N[C@@H](CCC(N)=O)C(=O)O", "C5H10N2O3", ["S"])]),
  G("Acides (chargés −)", "Acidic (charged −)", "Sauer (− geladen)", [
    S("acide aspartique (Asp, D)", "aspartic acid (Asp, D)", "Asparaginsäure (Asp, D)", "N[C@@H](CC(=O)O)C(=O)O", "C4H7NO4", ["S"]),
    S("acide glutamique (Glu, E)", "glutamic acid (Glu, E)", "Glutaminsäure (Glu, E)", "N[C@@H](CCC(=O)O)C(=O)O", "C5H9NO4", ["S"])]),
  G("Basiques (chargés +)", "Basic (charged +)", "Basisch (+ geladen)", [
    S("lysine (Lys, K)", "lysine (Lys, K)", "Lysin (Lys, K)", "NCCCC[C@H](N)C(=O)O", "C6H14N2O2", ["S"]),
    S("arginine (Arg, R)", "arginine (Arg, R)", "Arginin (Arg, R)", "NC(=N)NCCC[C@H](N)C(=O)O", "C6H14N4O2", ["S"]),
    S("histidine (His, H)", "histidine (His, H)", "Histidin (His, H)", "N[C@@H](Cc1c[nH]cn1)C(=O)O", "C6H9N3O2", ["S"])])],
 "places": [("fiche-3-les-acides-amines", 7), ("paces-qcm-03", 1), ("paces-qcm-05", 8)]}

BASES = {"id": "bases", "title": N("Les bases azotées des acides nucléiques", "The nitrogenous bases of nucleic acids", "Die Nukleinbasen"),
 "groups": [
  G("Purines", "Purines", "Purine", [
    S("adénine (A)", "adenine (A)", "Adenin (A)", "Nc1ncnc2[nH]cnc12", "C5H5N5"),
    S("guanine (G)", "guanine (G)", "Guanin (G)", "Nc1nc2[nH]cnc2c(=O)[nH]1", "C5H5N5O")]),
  G("Pyrimidines", "Pyrimidines", "Pyrimidine", [
    S("cytosine (C)", "cytosine (C)", "Cytosin (C)", "Nc1cc[nH]c(=O)n1", "C4H5N3O"),
    S("thymine (T, ADN)", "thymine (T, DNA)", "Thymin (T, DNA)", "Cc1c[nH]c(=O)[nH]c1=O", "C5H6N2O2"),
    S("uracile (U, ARN)", "uracil (U, RNA)", "Uracil (U, RNA)", "O=c1cc[nH]c(=O)[nH]1", "C4H4N2O2")])],
 "places": [("biochimie-weinman-02", 1), ("physio-03", 6), ("paces-qcm-04", 0)]}

# Haworth subs: one [up, down] pair per ring carbon, from the anomeric carbon round to the last ring carbon
SUGARS = {"id": "oses", "title": N("Les oses : projections de Fischer et de Haworth", "Monosaccharides: Fischer and Haworth projections", "Monosaccharide: Fischer- und Haworth-Projektion"),
 "groups": [
  G("Fischer (forme ouverte, série D)", "Fischer (open chain, D series)", "Fischer (offenkettig, D-Reihe)", [
    F("D-glycéraldéhyde", "D-glyceraldehyde", "D-Glycerinaldehyd", "CHO", [["H", "OH"]], "CH₂OH"),
    F("D-glucose", "D-glucose", "D-Glucose", "CHO", [["H", "OH"], ["HO", "H"], ["H", "OH"], ["H", "OH"]], "CH₂OH"),
    F("D-galactose", "D-galactose", "D-Galactose", "CHO", [["H", "OH"], ["HO", "H"], ["HO", "H"], ["H", "OH"]], "CH₂OH"),
    F("D-fructose", "D-fructose", "D-Fructose", "CH₂OH", ["C=O", ["HO", "H"], ["H", "OH"], ["H", "OH"]], "CH₂OH"),
    F("D-ribose", "D-ribose", "D-Ribose", "CHO", [["H", "OH"], ["H", "OH"], ["H", "OH"]], "CH₂OH")]),
  G("Haworth (formes cycliques)", "Haworth (ring forms)", "Haworth (Ringformen)", [
    H("α-D-glucopyranose", "α-D-glucopyranose", "α-D-Glucopyranose", "pyranose", [["H", "OH"], ["H", "OH"], ["OH", "H"], ["H", "OH"], ["CH₂OH", "H"]]),
    H("β-D-glucopyranose", "β-D-glucopyranose", "β-D-Glucopyranose", "pyranose", [["OH", "H"], ["H", "OH"], ["OH", "H"], ["H", "OH"], ["CH₂OH", "H"]]),
    H("β-D-galactopyranose", "β-D-galactopyranose", "β-D-Galactopyranose", "pyranose", [["OH", "H"], ["H", "OH"], ["OH", "H"], ["OH", "H"], ["CH₂OH", "H"]]),
    H("β-D-fructofuranose", "β-D-fructofuranose", "β-D-Fructofuranose", "furanose", [["OH", "CH₂OH"], ["OH", "H"], ["H", "OH"], ["CH₂OH", "H"]], 2),
    H("β-D-ribofuranose", "β-D-ribofuranose", "β-D-Ribofuranose", "furanose", [["OH", "H"], ["H", "OH"], ["H", "OH"], ["CH₂OH", "H"]]),
    H("β-D-2-désoxyribofuranose", "β-D-2-deoxyribofuranose", "β-D-2-Desoxyribofuranose", "furanose", [["OH", "H"], ["H", "H"], ["H", "OH"], ["CH₂OH", "H"]])])],
 "places": [("paces-qcm-03", 0), ("biochimie-weinman-03", 5), ("physio-03", 3), ("paces-qcm-05", 10)]}

LIPIDS = {"id": "lipides", "title": N("Lipides : acides gras, glycérol, cholestérol, phospholipide", "Lipids: fatty acids, glycerol, cholesterol, phospholipid", "Lipide: Fettsäuren, Glycerin, Cholesterin, Phospholipid"),
 "groups": [G("", "", "", [
    S("acide palmitique (C16:0)", "palmitic acid (C16:0)", "Palmitinsäure (C16:0)", "CCCCCCCCCCCCCCCC(=O)O", "C16H32O2"),
    S("acide oléique (C18:1 cis-Δ9, ω9)", "oleic acid (C18:1 cis-Δ9, ω9)", "Ölsäure (C18:1 cis-Δ9, ω9)", "CCCCCCCC/C=C\\CCCCCCCC(=O)O", "C18H34O2"),
    S("acide linoléique (C18:2, ω6)", "linoleic acid (C18:2, ω6)", "Linolsäure (C18:2, ω6)", "CCCCC/C=C\\C/C=C\\CCCCCCCC(=O)O", "C18H32O2"),
    S("glycérol", "glycerol", "Glycerin", "OCC(O)CO", "C3H8O3"),
    S("cholestérol", "cholesterol", "Cholesterin", "C[C@H](CCCC(C)C)[C@H]1CC[C@@H]2[C@@]1(CC[C@H]3[C@H]2CC=C4[C@@]3(CC[C@@H](C4)O)C)C", "C27H46O", stereo=8),
    S("phosphatidylcholine (dipalmitoyl)", "phosphatidylcholine (dipalmitoyl)", "Phosphatidylcholin (Dipalmitoyl)", "CCCCCCCCCCCCCCCC(=O)OC[C@H](COP(=O)([O-])OCC[N+](C)(C)C)OC(=O)CCCCCCCCCCCCCCC", "C40H80NO8P")])],
 "places": [("paces-qcm-03", 2), ("physio-03", 4), ("biocell-favro-02", 1)]}

KREBS = {"id": "krebs", "title": N("Les intermédiaires du cycle de Krebs", "Krebs cycle intermediates", "Zwischenprodukte des Citratzyklus"),
 "groups": [G("", "", "", [
    S("citrate", "citrate", "Citrat", "[O-]C(=O)CC(O)(CC(=O)[O-])C(=O)[O-]", "C6H5O7-3"),
    S("isocitrate (2R,3S)", "isocitrate (2R,3S)", "Isocitrat (2R,3S)", "O=C([O-])C[C@H](C(=O)[O-])[C@@H](O)C(=O)[O-]", "C6H5O7-3", ["R", "S"]),
    S("α-cétoglutarate", "α-ketoglutarate", "α-Ketoglutarat", "[O-]C(=O)CCC(=O)C(=O)[O-]", "C5H4O5-2"),
    S("succinate", "succinate", "Succinat", "[O-]C(=O)CCC(=O)[O-]", "C4H4O4-2"),
    S("fumarate (trans)", "fumarate (trans)", "Fumarat (trans)", "[O-]C(=O)/C=C/C(=O)[O-]", "C4H2O4-2"),
    S("L-malate", "L-malate", "L-Malat", "[O-]C(=O)C[C@H](O)C(=O)[O-]", "C4H4O5-2", ["S"]),
    S("oxaloacétate", "oxaloacetate", "Oxalacetat", "[O-]C(=O)CC(=O)C(=O)[O-]", "C4H2O5-2")])],
 "places": [("biochimie-weinman-11", 3), ("physio-04", 11)]}

NEURO = {"id": "neuro", "title": N("Neurotransmetteurs", "Neurotransmitters", "Neurotransmitter"),
 "groups": [G("", "", "", [
    S("acétylcholine", "acetylcholine", "Acetylcholin", "CC(=O)OCC[N+](C)(C)C", "C7H16NO2+"),
    S("dopamine", "dopamine", "Dopamin", "NCCc1ccc(O)c(O)c1", "C8H11NO2"),
    S("noradrénaline", "noradrenaline", "Noradrenalin", "NC[C@H](O)c1ccc(O)c(O)c1", "C8H11NO3", ["R"]),
    S("adrénaline", "adrenaline", "Adrenalin", "CNC[C@H](O)c1ccc(O)c(O)c1", "C9H13NO3", ["R"]),
    S("sérotonine (5-HT)", "serotonin (5-HT)", "Serotonin (5-HT)", "NCCc1c[nH]c2ccc(O)cc12", "C10H12N2O"),
    S("histamine", "histamine", "Histamin", "NCCc1c[nH]cn1", "C5H9N3"),
    S("GABA", "GABA", "GABA", "NCCCC(=O)O", "C4H9NO2"),
    S("glutamate (acide glutamique)", "glutamate (glutamic acid)", "Glutamat (Glutaminsäure)", "N[C@@H](CCC(=O)O)C(=O)O", "C5H9NO4", ["S"])])],
 "places": [("physio-07", 6)]}

STEROIDS = {"id": "steroides", "title": N("Le cholestérol et les hormones stéroïdes", "Cholesterol and the steroid hormones", "Cholesterin und die Steroidhormone"),
 "groups": [G("", "", "", [
    S("cholestérol (précurseur)", "cholesterol (precursor)", "Cholesterin (Vorstufe)", "C[C@H](CCCC(C)C)[C@H]1CC[C@@H]2[C@@]1(CC[C@H]3[C@H]2CC=C4[C@@]3(CC[C@@H](C4)O)C)C", "C27H46O", stereo=8),
    S("progestérone", "progesterone", "Progesteron", "CC(=O)[C@H]1CC[C@@H]2[C@@]1(CC[C@H]3[C@H]2CCC4=CC(=O)CC[C@]34C)C", "C21H30O2", stereo=6),
    S("cortisol", "cortisol", "Cortisol", "C[C@]12CCC(=O)C=C1CC[C@@H]3[C@@H]2[C@H](C[C@]4([C@H]3CC[C@@]4(C(=O)CO)O)C)O", "C21H30O5", stereo=7),
    S("aldostérone", "aldosterone", "Aldosteron", "C[C@]12CCC(=O)C=C1CC[C@@H]3[C@@H]2[C@H](C[C@]4([C@H]3CC[C@@H]4C(=O)CO)C=O)O", "C21H28O5", stereo=7),
    S("testostérone", "testosterone", "Testosteron", "C[C@]12CC[C@H]3[C@H]([C@@H]1CC[C@@H]2O)CCC4=CC(=O)CC[C@]34C", "C19H28O2", stereo=6),
    S("œstradiol (E2)", "oestradiol (E2)", "Östradiol (E2)", "C[C@]12CC[C@H]3[C@H]([C@@H]1CC[C@@H]2O)CCC4=C3C=CC(=C4)O", "C18H24O2", stereo=5)])],
 "places": [("physio-23", 1), ("biochimie-weinman-17", 7)]}

MORPHINE = {"id": "morphiniques", "title": N("La morphine et ses dérivés", "Morphine and its derivatives", "Morphin und seine Derivate"),
 "groups": [G("", "", "", [
    S("morphine", "morphine", "Morphin", "CN1CC[C@]23[C@@H]4[C@H]1CC5=C2C(=C(C=C5)O)O[C@H]3[C@H](C=C4)O", "C17H19NO3", stereo=5),
    S("codéine (3-O-méthylmorphine)", "codeine (3-O-methylmorphine)", "Codein (3-O-Methylmorphin)", "CN1CC[C@]23[C@@H]4[C@H]1CC5=C2C(=C(C=C5)OC)O[C@H]3[C@H](C=C4)O", "C18H21NO3", stereo=5),
    S("héroïne (diacétylmorphine)", "heroin (diacetylmorphine)", "Heroin (Diacetylmorphin)", "CC(=O)O[C@H]1C=C[C@H]2[C@H]3CC4=C5[C@]2([C@H]1OC5=C(C=C4)OC(=O)C)CCN3C", "C21H23NO5", stereo=5)])],
 "places": [("fiche-1-histoire-du-medicament", 4), ("fiche-3-conception-du-medicament", 7)]}

SALICYL = {"id": "salicyles", "title": N("Du saule à l’aspirine, et deux antalgiques courants", "From willow to aspirin, and two common painkillers", "Von der Weide zum Aspirin und zwei gängige Schmerzmittel"),
 "groups": [G("", "", "", [
    S("acide salicylique", "salicylic acid", "Salicylsäure", "OC(=O)c1ccccc1O", "C7H6O3"),
    S("aspirine (acide acétylsalicylique)", "aspirin (acetylsalicylic acid)", "Aspirin (Acetylsalicylsäure)", "CC(=O)Oc1ccccc1C(=O)O", "C9H8O4"),
    S("paracétamol", "paracetamol", "Paracetamol", "CC(=O)Nc1ccc(O)cc1", "C8H9NO2"),
    S("ibuprofène", "ibuprofen", "Ibuprofen", "CC(C)Cc1ccc(cc1)C(C)C(=O)O", "C13H18O2", [], 1)])],
 "places": [("fiche-1-histoire-du-medicament", 5)]}

BIGUANIDES = {"id": "biguanides", "title": N("De la galégine aux biguanides", "From galegine to the biguanides", "Vom Galegin zu den Biguaniden"),
 "groups": [G("", "", "", [
    S("galégine (guanidine de Galega officinalis)", "galegine (guanidine from Galega officinalis)", "Galegin (Guanidin aus Galega officinalis)", "CC(C)=CCN=C(N)N", "C6H13N3"),
    S("metformine (diméthylbiguanide)", "metformin (dimethylbiguanide)", "Metformin (Dimethylbiguanid)", "CN(C)C(=N)NC(=N)N", "C4H11N5"),
    S("phenformine", "phenformin", "Phenformin", "NC(=N)NC(=N)NCCc1ccccc1", "C10H15N5")])],
 "places": [("fiche-4-extraire-et-synthetiser", 5)]}

STEREO = {"id": "stereo", "title": N("Stéréo-isomères : énantiomères, Z/E et diastéréo-isomères", "Stereoisomers: enantiomers, Z/E and diastereomers", "Stereoisomere: Enantiomere, Z/E und Diastereomere"),
 "groups": [
  G("Énantiomères", "Enantiomers", "Enantiomere", [
    S("(R)-glycéraldéhyde (= D)", "(R)-glyceraldehyde (= D)", "(R)-Glycerinaldehyd (= D)", "O=C[C@H](O)CO", "C3H6O3", ["R"]),
    S("(S)-glycéraldéhyde (= L)", "(S)-glyceraldehyde (= L)", "(S)-Glycerinaldehyd (= L)", "O=C[C@@H](O)CO", "C3H6O3", ["S"])]),
  G("Isomérie Z/E", "Z/E isomerism", "Z/E-Isomerie", [
    S("(Z)-but-2-ène (cis)", "(Z)-but-2-ene (cis)", "(Z)-But-2-en (cis)", "C/C=C\\C", "C4H8"),
    S("(E)-but-2-ène (trans)", "(E)-but-2-ene (trans)", "(E)-But-2-en (trans)", "C/C=C/C", "C4H8")]),
  G("Acide tartrique : 2 C* → 3 stéréo-isomères", "Tartaric acid: 2 C* → 3 stereoisomers", "Weinsäure: 2 C* → 3 Stereoisomere", [
    S("acide (2R,3R)-tartrique", "(2R,3R)-tartaric acid", "(2R,3R)-Weinsäure", "O[C@H]([C@@H](O)C(=O)O)C(=O)O", "C4H6O6", ["R", "R"]),
    S("acide (2S,3S)-tartrique", "(2S,3S)-tartaric acid", "(2S,3S)-Weinsäure", "O[C@@H]([C@H](O)C(=O)O)C(=O)O", "C4H6O6", ["S", "S"]),
    S("acide méso-tartrique (2R,3S)", "meso-tartaric acid (2R,3S)", "meso-Weinsäure (2R,3S)", "O[C@@H]([C@@H](O)C(=O)O)C(=O)O", "C4H6O6", ["R", "S"])])],
 "places": [("diapos-pr-stereochimie", 7), ("pr-poly-de-cours-b05", 18)]}

SETS = [AMINO, BASES, SUGARS, LIPIDS, KREBS, NEURO, STEROIDS, MORPHINE, SALICYL, BIGUANIDES, STEREO]
