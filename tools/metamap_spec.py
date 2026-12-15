#!/usr/bin/env python3
"""Metabolic maps (content/metamap.json): glycolysis, PDH + Krebs cycle, β-oxidation, urea cycle, and an overview.

    python3 tools/metamap_spec.py      # writes content/metamap.json (then run tools/build.py)

Facts follow the course chapters (biochimie-weinman-08 glycolysis, -09 β-oxidation, -10 urea cycle, -11 PDH and
Krebs): enzyme names as the course writes them, the three irreversible glycolysis steps with their ΔG, PFK1 and
pyruvate kinase effectors, PDH / isocitrate DH / α-KG DH regulation, CPS I activated by N-acetylglutamate,
carnitine acyltransferase I inhibited by malonyl-CoA.
Coordinates are in drawing units (viewBox); the app draws boxes, arrows, enzyme pills and cofactor notes from them.
"""
import json, math, os
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
N = lambda fr, en, de=None: {"fr": fr, "en": en, "de": de or en}
SAME = lambda s: {"fr": s, "en": s, "de": s}
CYTO, MITO = N("cytosol", "cytosol", "Zytosol"), N("matrice mitochondriale", "mitochondrial matrix", "Mitochondrienmatrix")
REV = None  # marker


def met(t, full, x, y, w=118):
    return {"t": t, "full": full, "x": x, "y": y, "w": w}


def step(sid, frm, to, short, full, co="", rev=False, key=False, x2=False, act=None, inh=None, note=None, where=None, dg=None, pill=None, cof=None, pp=None, cp=None):
    s = {"id": sid, "from": frm, "to": to, "enz": short, "full": full, "rev": rev}
    if co: s["co"] = co if isinstance(co, dict) else SAME(co)
    for k, v in (("key", key), ("x2", x2), ("act", act), ("inh", inh), ("note", note), ("where", where), ("dg", dg), ("pill", pill), ("cof", cof), ("pp", pp), ("cp", cp)):
        if v: s[k] = v
    return s


# ---------------------------------------------------------------- glycolysis (vertical line)
def glyco():
    X, y0, dy = 200, 34, 74
    row = lambda i: y0 + i * dy
    mets = {
        "glc": met(SAME("Glucose"), N("glucose", "glucose", "Glucose"), X, row(0)),
        "g6p": met(SAME("G6P"), N("glucose 6-phosphate", "glucose 6-phosphate", "Glucose-6-phosphat"), X, row(1)),
        "f6p": met(SAME("F6P"), N("fructose 6-phosphate", "fructose 6-phosphate", "Fructose-6-phosphat"), X, row(2)),
        "f16bp": met(SAME("F1,6BP"), N("fructose 1,6-bisphosphate", "fructose 1,6-bisphosphate", "Fructose-1,6-bisphosphat"), X, row(3)),
        "dhap": met(SAME("DHAP"), N("dihydroxyacétone phosphate", "dihydroxyacetone phosphate", "Dihydroxyacetonphosphat"), 56, row(4), 84),
        "gap": met(SAME("GAP"), N("glycéraldéhyde 3-phosphate", "glyceraldehyde 3-phosphate", "Glycerinaldehyd-3-phosphat"), X, row(4)),
        "bpg": met(SAME("1,3-BPG"), N("1,3-bisphosphoglycérate", "1,3-bisphosphoglycerate", "1,3-Bisphosphoglycerat"), X, row(5)),
        "pg3": met(SAME("3-PG"), N("3-phosphoglycérate", "3-phosphoglycerate", "3-Phosphoglycerat"), X, row(6)),
        "pg2": met(SAME("2-PG"), N("2-phosphoglycérate", "2-phosphoglycerate", "2-Phosphoglycerat"), X, row(7)),
        "pep": met(SAME("PEP"), N("phosphoénolpyruvate", "phosphoenolpyruvate", "Phosphoenolpyruvat"), X, row(8)),
        "pyr": met(N("Pyruvate", "Pyruvate", "Pyruvat"), N("pyruvate", "pyruvate", "Pyruvat"), X, row(9)),
    }
    E = lambda fr, en, de: N(fr, en, de)
    steps = [
        step("hk", ["glc"], ["g6p"], E("hexokinase", "hexokinase", "Hexokinase"), E("hexokinase (glucokinase = hexokinase IV dans le foie et le pancréas)", "hexokinase (glucokinase = hexokinase IV in liver and pancreas)", "Hexokinase (Glucokinase = Hexokinase IV in Leber und Pankreas)"),
             "ATP → ADP", key=True, dg="−33", inh=E("G6P (hexokinases I–III ; pas la glucokinase)", "G6P (hexokinases I–III; not glucokinase)", "G6P (Hexokinasen I–III; nicht die Glucokinase)"),
             note=E("Le phosphate chargé empêche le glucose de ressortir de la cellule.", "The charged phosphate stops glucose from leaving the cell.", "Das geladene Phosphat hindert die Glucose daran, die Zelle zu verlassen.")),
        step("pgi", ["g6p"], ["f6p"], E("PGI", "PGI", "PGI"), E("phosphoglucose isomérase", "phosphoglucose isomerase", "Phosphoglucose-Isomerase"), rev=True,
             note=E("Isomérisation aldose → cétose, via un ènediol lié à l’enzyme.", "Aldose → ketose isomerisation, through an enzyme-bound enediol.", "Aldose-Ketose-Isomerisierung über ein enzymgebundenes Endiol.")),
        step("pfk1", ["f6p"], ["f16bp"], E("PFK1", "PFK1", "PFK1"), E("phosphofructokinase 1", "phosphofructokinase 1", "Phosphofructokinase 1"), "ATP → ADP", key=True, dg="−22",
             act=E("AMP (lève le frein de l’ATP), fructose 2,6-bisphosphate (activateur le plus puissant)", "AMP (lifts the ATP brake), fructose 2,6-bisphosphate (strongest activator)", "AMP (hebt die ATP-Hemmung auf), Fructose-2,6-bisphosphat (stärkster Aktivator)"),
             inh=E("ATP en forte concentration, renforcé par le citrate", "ATP at high concentration, reinforced by citrate", "ATP in hoher Konzentration, verstärkt durch Citrat"),
             note=E("Étape d’engagement : le principal point de contrôle de la glycolyse.", "Committed step: the main control point of glycolysis.", "Geschwindigkeitsbestimmender Schritt: der wichtigste Kontrollpunkt der Glykolyse.")),
        step("ald", ["f16bp"], ["gap", "dhap"], E("aldolase", "aldolase", "Aldolase"), E("aldolase", "aldolase", "Aldolase"), rev=True,
             note=E("Coupure aldolique C3–C4 : c’est la « lyse » qui donne son nom à la glycolyse.", "Aldol cleavage of C3–C4: the “lysis” that gives glycolysis its name.", "Aldolspaltung zwischen C3 und C4: die „Lyse“, die der Glykolyse den Namen gibt.")),
        step("tpi", ["dhap"], ["gap"], E("TPI", "TPI", "TPI"), E("triose phosphate isomérase", "triose phosphate isomerase", "Triosephosphat-Isomerase"), rev=True, pp=[120, row(4) - 22, "middle"],
             note=E("Convertit vite le DHAP en GAP : un glucose donne deux GAP. Enzyme « cinétiquement parfait ».", "Quickly turns DHAP into GAP: one glucose gives two GAP. A “kinetically perfect” enzyme.", "Wandelt DHAP rasch in GAP um: Aus einer Glucose entstehen zwei GAP. Ein „kinetisch perfektes“ Enzym.")),
        step("gapdh", ["gap"], ["bpg"], E("GAPDH", "GAPDH", "GAPDH"), E("GAP déshydrogénase", "GAP dehydrogenase", "GAP-Dehydrogenase"), "NAD⁺ + Pi → NADH", rev=True, x2=True,
             note=E("La seule oxydation de la glycolyse ; elle crée une liaison acyl-phosphate à haut potentiel.", "The only oxidation in glycolysis; it creates a high-energy acyl-phosphate bond.", "Die einzige Oxidation der Glykolyse; sie bildet eine energiereiche Acylphosphatbindung.")),
        step("pgk", ["bpg"], ["pg3"], E("PGK", "PGK", "PGK"), E("phosphoglycérate kinase", "phosphoglycerate kinase", "Phosphoglyceratkinase"), "ADP → ATP", rev=True, x2=True,
             note=E("Première phosphorylation au niveau du substrat ; proche de l’équilibre, pas un point de régulation.", "First substrate-level phosphorylation; near equilibrium, not a control point.", "Erste Substratkettenphosphorylierung; nahe am Gleichgewicht, kein Kontrollpunkt.")),
        step("pgm", ["pg3"], ["pg2"], E("PGM", "PGM", "PGM"), E("phosphoglycérate mutase", "phosphoglycerate mutase", "Phosphoglyceratmutase"), rev=True, x2=True,
             note=E("Le phosphate passe du C3 au C2.", "The phosphate moves from C3 to C2.", "Das Phosphat wandert von C3 nach C2.")),
        step("eno", ["pg2"], ["pep"], E("énolase", "enolase", "Enolase"), E("énolase", "enolase", "Enolase"), "− H₂O", rev=True, x2=True,
             note=E("Le phosphate du PEP devient « explosif » (≈ −62 kJ/mol à l’hydrolyse).", "The PEP phosphate becomes “explosive” (≈ −62 kJ/mol on hydrolysis).", "Das Phosphat des PEP wird „explosiv“ (≈ −62 kJ/mol bei der Hydrolyse).")),
        step("pk", ["pep"], ["pyr"], E("PK", "PK", "PK"), E("pyruvate kinase", "pyruvate kinase", "Pyruvatkinase"), "ADP → ATP", key=True, x2=True, dg="−17",
             act=E("fructose 1,6-bisphosphate (activation anticipée)", "fructose 1,6-bisphosphate (feed-forward activation)", "Fructose-1,6-bisphosphat (Vorwärtsaktivierung)"),
             inh=E("ATP, alanine ; phosphorylation par la protéine kinase A (foie)", "ATP, alanine; phosphorylation by protein kinase A (liver)", "ATP, Alanin; Phosphorylierung durch Proteinkinase A (Leber)"),
             note=E("Seconde phosphorylation au niveau du substrat.", "Second substrate-level phosphorylation.", "Zweite Substratkettenphosphorylierung.")),
    ]
    for s in steps:
        s.setdefault("where", CYTO)
    return {"id": "glyco", "vb": [400, row(9) + 34], "title": N("La glycolyse", "Glycolysis", "Die Glykolyse"),
            "sum": N("Glucose → 2 pyruvates, dans le cytosol, sans O₂. Bilan net : 2 ATP et 2 NADH. Trois étapes irréversibles et régulées : hexokinase, PFK1, pyruvate kinase.",
                     "Glucose → 2 pyruvate, in the cytosol, without O₂. Net yield: 2 ATP and 2 NADH. Three irreversible, regulated steps: hexokinase, PFK1, pyruvate kinase.",
                     "Glucose → 2 Pyruvat, im Zytosol, ohne O₂. Nettobilanz: 2 ATP und 2 NADH. Drei irreversible, regulierte Schritte: Hexokinase, PFK1, Pyruvatkinase."),
            "zones": [], "mets": mets, "steps": steps, "layout": "line"}


# ---------------------------------------------------------------- PDH + Krebs (ring)
def krebs():
    cx, cy, RX, RY = 232, 375, 165, 190          # oval ring, citrate at the top (acetyl-CoA enters from above)
    order = ["cit", "icit", "akg", "succoa", "succ", "fum", "mal", "oaa"]
    ang = {k: -90 + 45 * i for i, k in enumerate(order)}
    pos = {k: (cx + RX * math.cos(math.radians(a)), cy + RY * math.sin(math.radians(a))) for k, a in ang.items()}
    names = {
        "cit": (N("Citrate", "Citrate", "Citrat"), N("citrate (6 C)", "citrate (6 C)", "Citrat (6 C)")),
        "icit": (N("Isocitrate", "Isocitrate", "Isocitrat"), N("isocitrate (6 C)", "isocitrate (6 C)", "Isocitrat (6 C)")),
        "akg": (SAME("α-KG"), N("α-cétoglutarate (5 C)", "α-ketoglutarate (5 C)", "α-Ketoglutarat (5 C)")),
        "succoa": (SAME("Succinyl-CoA"), N("succinyl CoA (4 C)", "succinyl-CoA (4 C)", "Succinyl-CoA (4 C)")),
        "succ": (N("Succinate", "Succinate", "Succinat"), N("succinate (4 C)", "succinate (4 C)", "Succinat (4 C)")),
        "fum": (N("Fumarate", "Fumarate", "Fumarat"), N("fumarate (4 C)", "fumarate (4 C)", "Fumarat (4 C)")),
        "mal": (N("Malate", "Malate", "Malat"), N("L-malate (4 C)", "L-malate (4 C)", "L-Malat (4 C)")),
        "oaa": (SAME("OAA"), N("oxaloacétate (4 C)", "oxaloacetate (4 C)", "Oxalacetat (4 C)")),
    }
    mets = {k: met(names[k][0], names[k][1], round(pos[k][0]), round(pos[k][1]), 94) for k in order}
    mets["pyr"] = met(N("Pyruvate", "Pyruvate", "Pyruvat"), N("pyruvate (3 C)", "pyruvate (3 C)", "Pyruvat (3 C)"), 232, 30)
    mets["accoa"] = met(SAME("Acétyl-CoA") | {"en": "Acetyl-CoA", "de": "Acetyl-CoA"}, N("acétyl CoA (2 C)", "acetyl-CoA (2 C)", "Acetyl-CoA (2 C)"), 232, 105)
    E = lambda fr, en, de: N(fr, en, de)
    steps = [
        step("pdh", ["pyr"], ["accoa"], E("PDH", "PDH", "PDH"), E("complexe pyruvate déshydrogénase (E1, E2, E3)", "pyruvate dehydrogenase complex (E1, E2, E3)", "Pyruvatdehydrogenase-Komplex (E1, E2, E3)"),
             N("CoA, NAD⁺ → NADH + CO₂", "CoA, NAD⁺ → NADH + CO₂", "CoA, NAD⁺ → NADH + CO₂"), key=True,
             act=E("AMP, CoA, NAD⁺, Ca²⁺ ; déphosphorylation (forme active)", "AMP, CoA, NAD⁺, Ca²⁺; dephosphorylation (active form)", "AMP, CoA, NAD⁺, Ca²⁺; Dephosphorylierung (aktive Form)"),
             inh=E("ATP, acétyl CoA, NADH ; phosphorylation par la PDH kinase", "ATP, acetyl-CoA, NADH; phosphorylation by PDH kinase", "ATP, Acetyl-CoA, NADH; Phosphorylierung durch die PDH-Kinase"),
             note=E("Décarboxylation oxydative irréversible : l’acétyl CoA ne redonne pas de glucose. Coenzymes catalytiques : TPP, lipoamide, FAD.", "Irreversible oxidative decarboxylation: acetyl-CoA cannot give glucose back. Catalytic coenzymes: TPP, lipoamide, FAD.", "Irreversible oxidative Decarboxylierung: Aus Acetyl-CoA entsteht keine Glucose mehr. Katalytische Coenzyme: TPP, Liponamid, FAD.")),
        step("cs", ["oaa", "accoa"], ["cit"], E("citrate synthase", "citrate synthase", "Citratsynthase"), E("citrate synthase", "citrate synthase", "Citratsynthase"), N("+ H₂O, − CoA", "+ H₂O, − CoA", "+ H₂O, − CoA"),
             note=E("Condensation 2 C + 4 C → 6 C ; deux ajustements induits évitent de gaspiller l’acétyl CoA.", "Condensation 2 C + 4 C → 6 C; two induced fits avoid wasting acetyl-CoA.", "Kondensation 2 C + 4 C → 6 C; zwei induzierte Passformen verhindern die Verschwendung von Acetyl-CoA.")),
        step("aco", ["cit"], ["icit"], E("aconitase", "aconitase", "Aconitase"), E("aconitase (protéine fer-soufre)", "aconitase (iron–sulfur protein)", "Aconitase (Eisen-Schwefel-Protein)"), rev=True,
             note=E("Déshydratation puis réhydratation : l’OH tertiaire devient secondaire, donc oxydable.", "Dehydration then rehydration: the tertiary OH becomes secondary, so it can be oxidised.", "Dehydratisierung, dann Rehydratisierung: Das tertiäre OH wird sekundär und damit oxidierbar.")),
        step("idh", ["icit"], ["akg"], E("IDH", "IDH", "IDH"), E("isocitrate déshydrogénase (NAD-dépendante)", "isocitrate dehydrogenase (NAD-dependent)", "Isocitratdehydrogenase (NAD-abhängig)"), N("NAD⁺ → NADH + CO₂", "NAD⁺ → NADH + CO₂", "NAD⁺ → NADH + CO₂"), key=True,
             act=E("ADP, Ca²⁺", "ADP, Ca²⁺", "ADP, Ca²⁺"), inh=E("ATP, NADH", "ATP, NADH", "ATP, NADH"),
             note=E("Première décarboxylation oxydative ; un des deux contrôles majeurs du cycle.", "First oxidative decarboxylation; one of the two main control points of the cycle.", "Erste oxidative Decarboxylierung; einer der beiden Hauptkontrollpunkte des Zyklus.")),
        step("akgdh", ["akg"], ["succoa"], E("α-KGDH", "α-KGDH", "α-KGDH"), E("complexe α-cétoglutarate déshydrogénase", "α-ketoglutarate dehydrogenase complex", "α-Ketoglutaratdehydrogenase-Komplex"), N("CoA, NAD⁺ → NADH + CO₂", "CoA, NAD⁺ → NADH + CO₂", "CoA, NAD⁺ → NADH + CO₂"), key=True,
             act=E("Ca²⁺", "Ca²⁺", "Ca²⁺"), inh=E("succinyl CoA, NADH, ATP (charge énergétique élevée)", "succinyl-CoA, NADH, ATP (high energy charge)", "Succinyl-CoA, NADH, ATP (hohe Energieladung)"),
             note=E("« Jumeau » de la PDH : mêmes coenzymes, même mécanisme.", "The “twin” of PDH: same coenzymes, same mechanism.", "„Zwilling“ der PDH: gleiche Coenzyme, gleicher Mechanismus.")),
        step("scs", ["succoa"], ["succ"], E("SCS", "SCS", "SCS"), E("succinyl CoA synthétase", "succinyl-CoA synthetase", "Succinyl-CoA-Synthetase"), N("GDP + Pi → GTP, − CoA", "GDP + Pi → GTP, − CoA", "GDP + Pi → GTP, − CoA"), rev=True, cp=[304, 478, "end"],
             note=E("Seule phosphorylation au niveau du substrat du cycle.", "The only substrate-level phosphorylation of the cycle.", "Die einzige Substratkettenphosphorylierung des Zyklus.")),
        step("sdh", ["succ"], ["fum"], E("SDH", "SDH", "SDH"), E("succinate déshydrogénase (complexe II, membrane interne)", "succinate dehydrogenase (complex II, inner membrane)", "Succinatdehydrogenase (Komplex II, innere Membran)"), "FAD → FADH₂", rev=True, cp=[174, 500, "start"],
             note=E("Oxydation d’un –CH₂–CH₂– en double liaison ; accepteur FAD.", "Oxidises –CH₂–CH₂– to a double bond; FAD is the acceptor.", "Oxidiert –CH₂–CH₂– zu einer Doppelbindung; FAD ist der Akzeptor.")),
        step("fumase", ["fum"], ["mal"], E("fumarase", "fumarase", "Fumarase"), E("fumarase", "fumarase", "Fumarase"), "+ H₂O", rev=True,
             note=E("Addition stéréospécifique d’eau : L-malate.", "Stereospecific addition of water: L-malate.", "Stereospezifische Wasseranlagerung: L-Malat.")),
        step("mdh", ["mal"], ["oaa"], E("MDH", "MDH", "MDH"), E("malate déshydrogénase", "malate dehydrogenase", "Malatdehydrogenase"), "NAD⁺ → NADH", rev=True,
             note=E("Régénère l’oxaloacétate, qui accueille l’acétyl CoA suivant.", "Regenerates oxaloacetate, ready for the next acetyl-CoA.", "Regeneriert Oxalacetat für das nächste Acetyl-CoA.")),
    ]
    for s in steps:
        s.setdefault("where", MITO)
    return {"id": "krebs", "vb": [456, cy + RY + 36], "title": N("Complexe PDH et cycle de Krebs", "PDH complex and the Krebs cycle", "PDH-Komplex und Citratzyklus"),
            "sum": N("Dans la matrice mitochondriale. Par acétyl CoA : 3 NADH, 1 FADH₂, 1 GTP, 2 CO₂ ; l’oxaloacétate est régénéré. Contrôles : PDH en amont, isocitrate DH et α-cétoglutarate DH.",
                     "In the mitochondrial matrix. Per acetyl-CoA: 3 NADH, 1 FADH₂, 1 GTP, 2 CO₂; oxaloacetate is regenerated. Control points: PDH upstream, isocitrate DH and α-ketoglutarate DH.",
                     "In der Mitochondrienmatrix. Pro Acetyl-CoA: 3 NADH, 1 FADH₂, 1 GTP, 2 CO₂; Oxalacetat wird regeneriert. Kontrollpunkte: PDH davor, Isocitrat-DH und α-Ketoglutarat-DH."),
            "zones": [], "mets": mets, "steps": steps, "layout": "ring", "center": [cx, cy], "ring": order}


# ---------------------------------------------------------------- β-oxidation (line + loop)
def box():
    X, dy = 210, 72
    row = lambda i: 34 + i * dy
    mets = {
        "fa": met(N("Acide gras", "Fatty acid", "Fettsäure"), N("acide gras (Cn)", "fatty acid (Cn)", "Fettsäure (Cn)"), X, row(0), 130),
        "acoa0": met(SAME("Acyl-CoA"), N("acyl-CoA (cytosol)", "acyl-CoA (cytosol)", "Acyl-CoA (Zytosol)"), X, row(1), 130),
        "acarn": met(N("Acyl-carnitine", "Acylcarnitine", "Acylcarnitin"), N("acyl-carnitine", "acylcarnitine", "Acylcarnitin"), X, row(2), 130),
        "acoa": met(N("Acyl-CoA (Cn)", "Acyl-CoA (Cn)", "Acyl-CoA (Cn)"), N("acyl-CoA (Cn), dans la matrice", "acyl-CoA (Cn), in the matrix", "Acyl-CoA (Cn), in der Matrix"), X, row(3), 130),
        "enoyl": met(SAME("trans-Δ²-énoyl-CoA") | {"en": "trans-Δ²-enoyl-CoA", "de": "trans-Δ²-Enoyl-CoA"}, N("trans-Δ²-énoyl-CoA", "trans-Δ²-enoyl-CoA", "trans-Δ²-Enoyl-CoA"), X, row(4), 150),
        "hyd": met(SAME("L-3-hydroxyacyl-CoA"), N("L-3-hydroxyacyl-CoA", "L-3-hydroxyacyl-CoA", "L-3-Hydroxyacyl-CoA"), X, row(5), 150),
        "keto": met(N("β-cétoacyl-CoA", "β-ketoacyl-CoA", "β-Ketoacyl-CoA"), N("β-cétoacyl-CoA", "β-ketoacyl-CoA", "β-Ketoacyl-CoA"), X, row(6), 150),
        "out": met(N("Acétyl-CoA + acyl-CoA (Cn−2)", "Acetyl-CoA + acyl-CoA (Cn−2)", "Acetyl-CoA + Acyl-CoA (Cn−2)"), N("acétyl-CoA + acyl-CoA raccourci de 2 C", "acetyl-CoA + acyl-CoA shortened by 2 C", "Acetyl-CoA + um 2 C verkürztes Acyl-CoA"), X, row(7), 200),
    }
    E = lambda fr, en, de: N(fr, en, de)
    steps = [
        step("acs", ["fa"], ["acoa0"], E("acyl-CoA synthétase", "acyl-CoA synthetase", "Acyl-CoA-Synthetase"), E("acyl-CoA synthétase", "acyl-CoA synthetase", "Acyl-CoA-Synthetase"), "ATP → AMP + PPi", where=CYTO,
             note=E("Activation en deux temps (acyl-adénylate) ; l’hydrolyse du PPi rend l’ensemble irréversible. Coût : 2 ATP.", "Two-step activation (acyl-adenylate); hydrolysis of PPi makes it irreversible. Cost: 2 ATP.", "Aktivierung in zwei Schritten (Acyladenylat); die Hydrolyse von PPi macht sie irreversibel. Kosten: 2 ATP.")),
        step("cpt1", ["acoa0"], ["acarn"], E("CAT I", "CAT I", "CAT I"), E("carnitine acyltransférase I (membrane externe)", "carnitine acyltransferase I (outer membrane)", "Carnitin-Acyltransferase I (äußere Membran)"), N("+ carnitine, − CoA", "+ carnitine, − CoA", "+ Carnitin, − CoA"), key=True,
             where=N("membrane mitochondriale externe", "outer mitochondrial membrane", "äußere Mitochondrienmembran"),
             inh=E("malonyl-CoA (1ᵉʳ intermédiaire de la synthèse des acides gras : quand on synthétise, on n’oxyde pas)", "malonyl-CoA (first intermediate of fatty acid synthesis: when you build, you don’t burn)", "Malonyl-CoA (erstes Zwischenprodukt der Fettsäuresynthese: Wer aufbaut, baut nicht ab)"),
             note=E("La membrane interne ne laisse pas passer les acyl-CoA : l’acyle passe sur la carnitine.", "The inner membrane does not let acyl-CoA through: the acyl group moves onto carnitine.", "Die innere Membran lässt kein Acyl-CoA durch: Der Acylrest wird auf Carnitin übertragen.")),
        step("cpt2", ["acarn"], ["acoa"], E("translocase + CAT II", "translocase + CAT II", "Translokase + CAT II"), E("translocase, puis carnitine acyltransférase II (matrice)", "translocase, then carnitine acyltransferase II (matrix)", "Translokase, dann Carnitin-Acyltransferase II (Matrix)"), N("+ CoA, − carnitine", "+ CoA, − carnitine", "+ CoA, − Carnitin"),
             where=N("membrane interne → matrice", "inner membrane → matrix", "innere Membran → Matrix"),
             note=E("L’acyl-CoA est reformé dans la matrice ; la carnitine repart vers le cytosol.", "Acyl-CoA is re-formed in the matrix; carnitine goes back to the cytosol.", "In der Matrix entsteht wieder Acyl-CoA; Carnitin kehrt ins Zytosol zurück.")),
        step("acad", ["acoa"], ["enoyl"], E("acyl-CoA DH", "acyl-CoA DH", "Acyl-CoA-DH"), E("acyl-CoA déshydrogénase (3 isoformes selon la longueur)", "acyl-CoA dehydrogenase (3 isoforms by chain length)", "Acyl-CoA-Dehydrogenase (3 Isoformen je nach Kettenlänge)"), "FAD → FADH₂",
             note=E("1ʳᵉ oxydation : double liaison Cα=Cβ, comme la succinate déshydrogénase du cycle. FADH₂ → ETF → ubiquinone : ≈ 1,5 ATP.", "First oxidation: Cα=Cβ double bond, like succinate dehydrogenase in the cycle. FADH₂ → ETF → ubiquinone: ≈ 1.5 ATP.", "1. Oxidation: Cα=Cβ-Doppelbindung, wie die Succinatdehydrogenase im Zyklus. FADH₂ → ETF → Ubichinon: ≈ 1,5 ATP.")),
        step("ech", ["enoyl"], ["hyd"], E("énoyl-CoA hydratase", "enoyl-CoA hydratase", "Enoyl-CoA-Hydratase"), E("énoyl-CoA hydratase", "enoyl-CoA hydratase", "Enoyl-CoA-Hydratase"), "+ H₂O",
             note=E("Hydratation stéréospécifique, comme la fumarase du cycle.", "Stereospecific hydration, like fumarase in the cycle.", "Stereospezifische Hydratisierung, wie die Fumarase im Zyklus.")),
        step("hadh", ["hyd"], ["keto"], E("3-OH-acyl-CoA DH", "3-OH-acyl-CoA DH", "3-OH-Acyl-CoA-DH"), E("L-3-hydroxyacyl-CoA déshydrogénase", "L-3-hydroxyacyl-CoA dehydrogenase", "L-3-Hydroxyacyl-CoA-Dehydrogenase"), "NAD⁺ → NADH",
             note=E("2ᵉ oxydation : alcool → cétone, comme la malate déshydrogénase. NADH : ≈ 2,5 ATP.", "Second oxidation: alcohol → ketone, like malate dehydrogenase. NADH: ≈ 2.5 ATP.", "2. Oxidation: Alkohol → Keton, wie die Malatdehydrogenase. NADH: ≈ 2,5 ATP.")),
        step("thio", ["keto"], ["out"], E("thiolase", "thiolase", "Thiolase"), E("β-cétothiolase", "β-ketothiolase", "β-Ketothiolase"), "+ CoA",
             note=E("Thiolyse : libère un acétyl-CoA ; l’acyl-CoA raccourci de 2 C refait un tour. Palmitate (C16) : 7 tours → 8 acétyl-CoA, 7 FADH₂, 7 NADH, bilan net 106 ATP.", "Thiolysis: releases one acetyl-CoA; the acyl-CoA, 2 C shorter, goes round again. Palmitate (C16): 7 turns → 8 acetyl-CoA, 7 FADH₂, 7 NADH, net 106 ATP.", "Thiolyse: setzt ein Acetyl-CoA frei; das um 2 C kürzere Acyl-CoA durchläuft eine weitere Runde. Palmitat (C16): 7 Runden → 8 Acetyl-CoA, 7 FADH₂, 7 NADH, netto 106 ATP.")),
    ]
    for s in steps:
        s.setdefault("where", MITO)
    zones = [{"x": 4, "y": 4, "w": 412, "h": row(1) + 30, "label": N("cytosol", "cytosol", "Zytosol")},
             {"x": 4, "y": row(1) + 38, "w": 412, "h": row(3) - row(1) - 70, "label": N("membranes mitochondriales", "mitochondrial membranes", "Mitochondrienmembranen")},
             {"x": 4, "y": row(3) - 26, "w": 412, "h": row(7) - row(3) + 56, "label": N("matrice", "matrix", "Matrix")}]
    return {"id": "box", "vb": [420, row(7) + 34], "title": N("Activation, navette carnitine et β-oxydation", "Activation, carnitine shuttle and β-oxidation", "Aktivierung, Carnitin-Shuttle und β-Oxidation"),
            "sum": N("Chaque tour (oxydation, hydratation, oxydation, thiolyse) raccourcit l’acyl-CoA de 2 C et donne 1 FADH₂, 1 NADH et 1 acétyl-CoA. Contrôle à l’entrée : la carnitine acyltransférase I, inhibée par le malonyl-CoA.",
                     "Each turn (oxidation, hydration, oxidation, thiolysis) shortens the acyl-CoA by 2 C and gives 1 FADH₂, 1 NADH and 1 acetyl-CoA. Control at the entry: carnitine acyltransferase I, inhibited by malonyl-CoA.",
                     "Jede Runde (Oxidation, Hydratisierung, Oxidation, Thiolyse) verkürzt das Acyl-CoA um 2 C und liefert 1 FADH₂, 1 NADH und 1 Acetyl-CoA. Kontrolle am Eingang: Carnitin-Acyltransferase I, gehemmt durch Malonyl-CoA."),
            "zones": zones, "mets": mets, "steps": steps, "layout": "line",
            "loops": [{"from": "out", "to": "acoa", "label": N("Cn−2 : tour suivant", "Cn−2: next turn", "Cn−2: nächste Runde")}]}


# ---------------------------------------------------------------- urea cycle
def uree():
    mets = {
        "nh4": met(SAME("NH₄⁺ + HCO₃⁻"), N("ammonium et bicarbonate", "ammonium and bicarbonate", "Ammonium und Hydrogencarbonat"), 108, 34, 120),
        "cp": met(N("Carbamyl-P", "Carbamoyl-P", "Carbamoyl-P"), N("carbamyl phosphate", "carbamoyl phosphate", "Carbamoylphosphat"), 108, 124, 120),
        "cit": met(N("Citrulline", "Citrulline", "Citrullin"), N("citrulline", "citrulline", "Citrullin"), 108, 222, 110),
        "asp": met(SAME("Aspartate") | {"de": "Aspartat"}, N("aspartate (apporte le 2ᵉ azote)", "aspartate (brings the 2nd nitrogen)", "Aspartat (liefert den 2. Stickstoff)"), 322, 124, 110),
        "asa": met(N("Argininosuccinate", "Argininosuccinate", "Argininosuccinat"), N("argininosuccinate", "argininosuccinate", "Argininosuccinat"), 322, 222, 134),
        "arg": met(N("Arginine", "Arginine", "Arginin"), N("arginine", "arginine", "Arginin"), 322, 352, 110),
        "fum": met(N("Fumarate", "Fumarate", "Fumarat"), N("fumarate (→ cycle de Krebs)", "fumarate (→ Krebs cycle)", "Fumarat (→ Citratzyklus)"), 444, 150, 96),
        "orn": met(N("Ornithine", "Ornithine", "Ornithin"), N("ornithine", "ornithine", "Ornithin"), 108, 352, 110),
        "urea": met(N("Urée", "Urea", "Harnstoff"), N("urée (excrétée par le rein)", "urea (excreted by the kidney)", "Harnstoff (über die Niere ausgeschieden)"), 300, 440, 96),
    }
    E = lambda fr, en, de: N(fr, en, de)
    steps = [
        step("cps1", ["nh4"], ["cp"], E("CPS I", "CPS I", "CPS I"), E("carbamyl phosphate synthétase I (mitochondriale)", "carbamoyl phosphate synthetase I (mitochondrial)", "Carbamoylphosphat-Synthetase I (mitochondrial)"), "2 ATP → 2 ADP + Pi", key=True, where=MITO,
             act=E("N-acétylglutamate (formé quand les acides aminés libres sont en excès)", "N-acetylglutamate (made when free amino acids are in excess)", "N-Acetylglutamat (entsteht bei Überschuss an freien Aminosäuren)"),
             note=E("Fixe NH₄⁺, toxique, sous forme non toxique ; l’hydrolyse des 2 ATP rend la réaction irréversible. Distincte de la CPS II cytosolique des pyrimidines.", "Traps toxic NH₄⁺ in a non-toxic form; hydrolysis of the 2 ATP makes it irreversible. Not the cytosolic CPS II of pyrimidine synthesis.", "Bindet das toxische NH₄⁺ in ungiftiger Form; die Hydrolyse der 2 ATP macht die Reaktion irreversibel. Nicht die zytosolische CPS II der Pyrimidinsynthese.")),
        step("otc", ["cp", "orn"], ["cit"], E("OTC", "OTC", "OTC"), E("ornithine transcarbamylase", "ornithine transcarbamylase", "Ornithin-Transcarbamylase"), N("− Pi", "− Pi", "− Pi"), where=MITO,
             note=E("Transfère le carbamyle sur l’ornithine ; la citrulline sort ensuite de la mitochondrie.", "Transfers the carbamoyl group to ornithine; citrulline then leaves the mitochondrion.", "Überträgt den Carbamoylrest auf Ornithin; Citrullin verlässt danach das Mitochondrium.")),
        step("ass", ["cit", "asp"], ["asa"], E("ASS", "ASS", "ASS"), E("argininosuccinate synthétase", "argininosuccinate synthetase", "Argininosuccinat-Synthetase"), "ATP → AMP + PPi", pill="above", where=CYTO,
             note=E("L’aspartate apporte le second azote de l’urée ; PPi → 2 Pi rend l’étape irréversible.", "Aspartate brings the second nitrogen of urea; PPi → 2 Pi makes the step irreversible.", "Aspartat liefert den zweiten Stickstoff des Harnstoffs; PPi → 2 Pi macht den Schritt irreversibel.")),
        step("asl", ["asa"], ["arg", "fum"], E("argininosuccinase", "argininosuccinase", "Argininosuccinase"), E("argininosuccinase (argininosuccinate lyase)", "argininosuccinase (argininosuccinate lyase)", "Argininosuccinase (Argininosuccinat-Lyase)"), rev=True, where=CYTO,
             note=E("Libère l’arginine et le fumarate, qui rejoint le cycle de Krebs (malate → oxaloacétate → aspartate).", "Releases arginine and fumarate, which joins the Krebs cycle (malate → oxaloacetate → aspartate).", "Setzt Arginin und Fumarat frei; Fumarat kehrt in den Citratzyklus zurück (Malat → Oxalacetat → Aspartat).")),
        step("arg1", ["arg"], ["orn", "urea"], E("arginase", "arginase", "Arginase"), E("arginase", "arginase", "Arginase"), "+ H₂O", pill="above", where=CYTO,
             note=E("Libère l’urée ; l’ornithine retourne dans la mitochondrie pour un nouveau tour. Coût du cycle : 3 ATP (4 liaisons riches en énergie).", "Releases urea; ornithine goes back into the mitochondrion for another turn. Cost of the cycle: 3 ATP (4 high-energy bonds).", "Setzt Harnstoff frei; Ornithin kehrt für eine neue Runde ins Mitochondrium zurück. Kosten des Zyklus: 3 ATP (4 energiereiche Bindungen).")),
    ]
    zones = [{"x": 4, "y": 4, "w": 208, "h": 400, "label": N("mitochondrie", "mitochondrion", "Mitochondrium")},
             {"x": 216, "y": 4, "w": 280, "h": 470, "label": N("cytosol", "cytosol", "Zytosol")}]
    return {"id": "uree", "vb": [500, 478], "title": N("Le cycle de l’urée", "The urea cycle", "Der Harnstoffzyklus"),
            "sum": N("Dans le foie : début dans la mitochondrie, fin dans le cytosol. NH₄⁺ et l’aspartate fournissent les deux azotes de l’urée. Contrôle : CPS I, activée par le N-acétylglutamate.",
                     "In the liver: starts in the mitochondrion, ends in the cytosol. NH₄⁺ and aspartate supply the two nitrogens of urea. Control: CPS I, activated by N-acetylglutamate.",
                     "In der Leber: Beginn im Mitochondrium, Ende im Zytosol. NH₄⁺ und Aspartat liefern die beiden Stickstoffe des Harnstoffs. Kontrolle: CPS I, aktiviert durch N-Acetylglutamat."),
            "zones": zones, "mets": mets, "steps": steps, "layout": "free"}


# ---------------------------------------------------------------- overview
def overview():
    B = lambda t, full, x, y, w=150, path=None: {**met(t, full, x, y, w), **({"path": path} if path else {})}
    mets = {
        "glc": B(SAME("Glucose"), N("glucose", "glucose", "Glucose"), 92, 40, 120),
        "fa": B(N("Acides gras", "Fatty acids", "Fettsäuren"), N("acides gras", "fatty acids", "Fettsäuren"), 300, 40, 130),
        "pyr": B(N("Pyruvate", "Pyruvate", "Pyruvat"), N("pyruvate", "pyruvate", "Pyruvat"), 92, 210, 120),
        "accoa": B(SAME("Acétyl-CoA") | {"en": "Acetyl-CoA", "de": "Acetyl-CoA"}, N("acétyl-CoA", "acetyl-CoA", "Acetyl-CoA"), 300, 210, 130),
        "aa": B(N("Acides aminés", "Amino acids", "Aminosäuren"), N("acides aminés", "amino acids", "Aminosäuren"), 92, 320, 130),
        "krebs": B(N("Cycle de Krebs", "Krebs cycle", "Citratzyklus"), N("cycle de Krebs", "Krebs cycle", "Citratzyklus"), 300, 320, 150, "krebs"),
        "uree": B(N("Cycle de l’urée", "Urea cycle", "Harnstoffzyklus"), N("cycle de l’urée", "urea cycle", "Harnstoffzyklus"), 92, 450, 150, "uree"),
        "red": B(SAME("NADH, FADH₂"), N("transporteurs d’électrons réduits", "reduced electron carriers", "reduzierte Elektronenüberträger"), 300, 430, 130),
        "atp": B(N("Chaîne respiratoire → ATP", "Respiratory chain → ATP", "Atmungskette → ATP"), N("chaîne respiratoire et ATP synthase", "respiratory chain and ATP synthase", "Atmungskette und ATP-Synthase"), 300, 530, 200),
    }
    E = lambda fr, en, de: N(fr, en, de)
    steps = [
        step("o_gly", ["glc"], ["pyr"], E("glycolyse", "glycolysis", "Glykolyse"), E("glycolyse", "glycolysis", "Glykolyse"), "2 ATP, 2 NADH", **{"where": CYTO}),
        step("o_pdh", ["pyr"], ["accoa"], E("PDH", "PDH", "PDH"), E("complexe pyruvate déshydrogénase", "pyruvate dehydrogenase complex", "Pyruvatdehydrogenase-Komplex"), "NADH + CO₂", where=MITO),
        step("o_box", ["fa"], ["accoa"], E("β-oxydation", "β-oxidation", "β-Oxidation"), E("β-oxydation", "β-oxidation", "β-Oxidation"), "FADH₂, NADH", where=MITO),
        step("o_cs", ["accoa"], ["krebs"], E("citrate synthase", "citrate synthase", "Citratsynthase"), E("entrée dans le cycle", "entry into the cycle", "Eintritt in den Zyklus"), "", where=MITO),
        step("o_red", ["krebs"], ["red"], E("4 oxydations", "4 oxidations", "4 Oxidationen"), E("3 NADH + 1 FADH₂ par tour", "3 NADH + 1 FADH₂ per turn", "3 NADH + 1 FADH₂ pro Runde"), "", where=MITO),
        step("o_ox", ["red"], ["atp"], E("O₂ → H₂O", "O₂ → H₂O", "O₂ → H₂O"), E("phosphorylation oxydative", "oxidative phosphorylation", "oxidative Phosphorylierung"), "", where=N("membrane mitochondriale interne", "inner mitochondrial membrane", "innere Mitochondrienmembran")),
        step("o_nh4", ["aa"], ["uree"], E("NH₄⁺", "NH₄⁺", "NH₄⁺"), E("désamination puis uréogenèse (foie)", "deamination, then urea synthesis (liver)", "Desaminierung, dann Harnstoffsynthese (Leber)"), ""),
        step("o_fum", ["uree"], ["krebs"], E("fumarate ⇄ aspartate", "fumarate ⇄ aspartate", "Fumarat ⇄ Aspartat"), E("le fumarate du cycle de l’urée revient dans le cycle de Krebs, qui fournit l’aspartate", "fumarate from the urea cycle returns to the Krebs cycle, which supplies aspartate", "Fumarat aus dem Harnstoffzyklus kehrt in den Citratzyklus zurück, der Aspartat liefert"), "", rev=True),
    ]
    steps[6]["pp"] = [80, 389, "end"]                      # NH₄⁺ pill left of its arrow
    steps[7]["pp"] = [178, 410, "middle"]                  # fumarate ⇄ aspartate under the diagonal
    for s in steps:
        if s["id"] == "o_gly": s["path"] = "glyco"
        if s["id"] in ("o_pdh",): s["path"] = "krebs"
        if s["id"] == "o_box": s["path"] = "box"
    return {"id": "overview", "vb": [440, 560], "title": N("Carte d’ensemble du métabolisme énergétique", "Overview of energy metabolism", "Übersicht des Energiestoffwechsels"),
            "sum": N("Touchez une voie pour ouvrir sa carte détaillée.", "Tap a pathway to open its detailed map.", "Tippe auf einen Stoffwechselweg, um seine Detailkarte zu öffnen."),
            "zones": [], "mets": mets, "steps": steps, "layout": "free", "overview": True}


PLACES = {   # pathway -> chapters (document id, section index) where the map is inserted
    "glyco": [("biochimie-weinman-08", 4)],
    "krebs": [("biochimie-weinman-11", 2)],
    "box": [("biochimie-weinman-09", 3)],
    "uree": [("biochimie-weinman-10", 4)],
    "overview": [("biochimie-weinman-11", 0), ("biochimie-weinman-08", 3)],
}

if __name__ == "__main__":
    maps = {m["id"]: m for m in (glyco(), krebs(), box(), uree(), overview())}
    out = {"maps": maps, "places": {k: [list(p) for p in v] for k, v in PLACES.items()}}
    p = os.path.join(ROOT, "content", "metamap.json")
    json.dump(out, open(p, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    for k, places in PLACES.items():       # insert {"t":"map","path":k} after the section's first paragraph (once)
        for doc, si in places:
            dp = os.path.join(ROOT, "content", "docs", doc + ".json")
            d = json.load(open(dp, encoding="utf-8"))
            bl = d["lesson"]["sections"][si]["blocks"]
            if any(x.get("t") == "map" and x.get("path") == k for x in bl):
                continue
            at = next((j for j, x in enumerate(bl) if x.get("t") == "p"), -1)
            bl.insert(at + 1, {"t": "map", "path": k})
            open(dp, "w", encoding="utf-8").write(json.dumps(d, ensure_ascii=False, indent=1))
            print(f"+ {doc} §{si} → map {k}")
    n = sum(len(m["steps"]) for k, m in maps.items() if k != "overview")
    print(f"✓ {len(maps) - 1} pathways · {n} steps · overview → content/metamap.json")
