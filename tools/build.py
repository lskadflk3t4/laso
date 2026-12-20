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
import see_also as SEE           # textbook figure shown with each answer

ORDER = ["chimie", "physique", "biostat", "biochimie", "biocell", "genetique", "microbio", "histologie", "embryologie", "anatomie", "physiologie", "pharma", "shs", "methodo"]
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


LANGS = ("fr", "en", "de")
LABEL_ASK = {"fr": "Légende le schéma : {}", "en": "Label the diagram: {}", "de": "Beschrifte das Schema: {}"}
LABEL_EXPL = {"fr": "Ce schéma vient de la partie « {} » du manuel : relis-la si une légende t'a échappé.",
              "en": "This diagram comes from the textbook section “{}”: reread it if a label slipped your mind.",
              "de": "Dieses Schema stammt aus dem Lehrbuchabschnitt „{}“: Lies ihn nach, falls dir eine Beschriftung fehlte."}


def _labelable(lab):
    """A drawing label is a good blank if it is a short name, not a sentence, a number or a formula."""
    fr = (lab.get("fr") or "").strip()
    return (2 <= len(fr) <= 36 and len(fr.split()) <= 6 and re.search(r"[A-Za-zÀ-ÿα-ω]", fr)
            and " : " not in fr and "=" not in fr and all(len(lab.get(l) or fr) <= 46 for l in LANGS))


def label_items(d):
    """'Label the diagram' questions, one per chapter drawing with at least 3 distinct short labels.
    The item points at its drawing (fig = [section, block]); the app reads the drawing from the lesson file.
    Ids hash the drawing's title, so they stay stable when other blocks are added or moved."""
    L = d.get("lesson")
    if not L:
        return []
    out, used = [], set()
    for si, s in enumerate(L["sections"]):
        for bi, b in enumerate(s["blocks"]):
            if b.get("t") not in ("svg", "plate"):
                continue
            labels = b.get("labels") or {}
            found = [p[0] for p in b["pins"]] if b["t"] == "plate" else re.findall(r'<text\b[^>]*\bdata-k="([^"]+)"', b["svg"])
            keys = [k for k in dict.fromkeys(found) if k in labels and _labelable(labels[k])]
            if len({labels[k]["fr"].strip() for k in keys}) < 3:
                continue
            title = b.get("title") or s["title"]
            h = hashlib.sha1(title["fr"].encode("utf-8")).hexdigest()[:6]
            iid, n = f'{d["id"]}-fig-{h}', 2
            while iid in used:
                iid, n = f'{d["id"]}-fig-{h}-{n}', n + 1
            used.add(iid)
            out.append({
                "id": iid, "chapter": s["title"], "type": "label", "level": 1 if len(keys) <= 4 else 2, "source": "gen",
                "prompt": {l: LABEL_ASK[l].format(title.get(l) or title["fr"]) for l in LANGS},
                "explain": b.get("caption") or {l: LABEL_EXPL[l].format(s["title"].get(l) or s["title"]["fr"]) for l in LANGS},
                "fig": [si, bi], "ask": keys,
            })
    return out


SPOT_ASK = {"fr": "Situe les structures sur le schéma : {}", "en": "Find the structures on the diagram: {}", "de": "Finde die Strukturen im Schema: {}"}
SPOT_SUBJECTS = {"anatomie", "histologie", "embryologie", "physiologie", "biocell"}


def spot_items(d):
    """'Tap the structure' questions: the app names a structure, you tap where it is among all the dots.
    One per anatomy plate, and one per chapter drawing in the visual subjects, when the drawing has at least
    4 distinct short labels (so there are dots to choose between). Same fig/ask fields as label items."""
    L = d.get("lesson")
    if not L:
        return []
    out, used = [], set()
    for si, s in enumerate(L["sections"]):
        for bi, b in enumerate(s["blocks"]):
            if b.get("t") not in ("svg", "plate") or (b["t"] == "svg" and d["subject"] not in SPOT_SUBJECTS):
                continue
            labels = b.get("labels") or {}
            found = [p[0] for p in b["pins"]] if b["t"] == "plate" else re.findall(r'<text\b[^>]*\bdata-k="([^"]+)"', b["svg"])
            keys = [k for k in dict.fromkeys(found) if k in labels and _labelable(labels[k])]
            if len({labels[k]["fr"].strip() for k in keys}) < 4:
                continue
            title = b.get("title") or s["title"]
            h = hashlib.sha1(title["fr"].encode("utf-8")).hexdigest()[:6]
            iid, n = f'{d["id"]}-spot-{h}', 2
            while iid in used:
                iid, n = f'{d["id"]}-spot-{h}-{n}', n + 1
            used.add(iid)
            out.append({
                "id": iid, "chapter": s["title"], "type": "spot", "level": 2, "source": "gen",
                "prompt": {l: SPOT_ASK[l].format(title.get(l) or title["fr"]) for l in LANGS},
                "explain": b.get("caption") or {l: LABEL_EXPL[l].format(s["title"].get(l) or s["title"]["fr"]) for l in LANGS},
                "fig": [si, bi], "ask": keys,
            })
    return out


def attach_routes(d, routes):
    """Give every copy of a plate its route (content/plate_routes.json, keyed by drawing file):
    the steps whose pin exists on that plate. Returns the number of plates that got one."""
    L, n = d.get("lesson"), 0
    for s in (L or {}).get("sections", []):
        for b in s["blocks"]:
            r = routes.get(b.get("src")) if b.get("t") == "plate" else None
            if r:
                pins = {p[0] for p in b["pins"]}
                b["route"] = {"title": r["title"], "steps": [st for st in r["steps"] if st["k"] in pins]}
                n += 1
    return n


MOL_ASK = {"fr": "Quelle est cette molécule ?", "en": "Which molecule is this?", "de": "Welches Molekül ist das?"}
MOL_EXPL = {"fr": "C’est : {} ({}).", "en": "This is: {} ({}).", "de": "Das ist: {} ({})."}


def mol_items(d):
    """'Which molecule is this?' questions: one per molecule of each `mol` block, with 3 wrong names
    taken from the same block (same group first). Ids hash the set and the molecule's French name."""
    import random
    L = d.get("lesson")
    if not L:
        return []
    out = []
    for si, s in enumerate(L["sections"]):
        for b in s["blocks"]:
            if b.get("t") != "mol":
                continue
            flat = [(gi, m) for gi, g in enumerate(b["groups"]) for m in g["mols"]]
            if len(flat) < 4:
                continue
            for gi, m in flat:
                iid = f'{d["id"]}-mol-{hashlib.sha1((b.get("set", "") + m["name"]["fr"]).encode("utf-8")).hexdigest()[:6]}'
                rnd = random.Random(iid)
                same = [x for g2, x in flat if g2 == gi and x is not m]; other = [x for g2, x in flat if g2 != gi]
                rnd.shuffle(same); rnd.shuffle(other)
                wrong = (same + other)[:3]
                grp = b["groups"][gi].get("label") or b["title"]
                spec = {k: m[k] for k in ("smiles", "fischer", "haworth") if k in m}
                out.append({"id": iid, "chapter": s["title"], "type": "mol", "level": 2 if b.get("set") in ("oses", "stereo") else 1, "source": "gen",
                            "prompt": MOL_ASK, "mol": spec, "options": [m["name"]] + [x["name"] for x in wrong], "answer": 0,
                            "explain": {l: MOL_EXPL[l].format(m["name"][l], grp.get(l) or grp["fr"]) for l in LANGS}})
    return out


MOLCLS_ASK = {"fr": "À quelle famille appartient cette molécule ?", "en": "Which family does this molecule belong to?", "de": "Zu welcher Gruppe gehört dieses Molekül?"}
MOLCLS_SETS = {"aa20", "bases"}   # sets whose groups are real families (not worked examples)
MOLCLS_EXPL = {"fr": "{} : {}.", "en": "{}: {}.", "de": "{}: {}."}


def molclass_items(d):
    """'Which family?' questions for the molecule sets whose groups are families (20 amino acids, purines/pyrimidines):
    the drawing, the right group and up to 3 other groups of the same set."""
    import random
    L = d.get("lesson")
    if not L:
        return []
    out = []
    for si, s in enumerate(L["sections"]):
        for b in s["blocks"]:
            if b.get("t") != "mol":
                continue
            grps = [(gi, g) for gi, g in enumerate(b["groups"]) if g.get("label")]
            if b.get("set") not in MOLCLS_SETS or len(grps) < 2 or len(grps) != len(b["groups"]):
                continue
            for gi, g in grps:
                for m in g["mols"]:
                    if "smiles" not in m:
                        continue
                    iid = f'{d["id"]}-molc-{hashlib.sha1((b.get("set", "") + m["name"]["fr"]).encode("utf-8")).hexdigest()[:6]}'
                    rnd = random.Random(iid)
                    others = [x for x in grps if x[0] != gi]; rnd.shuffle(others)
                    opts = [g["label"]] + [x[1]["label"] for x in others[:3]]
                    out.append({"id": iid, "chapter": s["title"], "type": "mol", "level": 1, "source": "gen", "prompt": MOLCLS_ASK, "pick": "f",
                                "mol": {"smiles": m["smiles"]}, "options": opts, "answer": 0,
                                "explain": {l: MOLCLS_EXPL[l].format(m["name"][l], g["label"][l]) for l in LANGS}})
    return out


AACH_DOC, AACH_SEC = "fiche-3-les-acides-amines", 13
AACH_ASK = {"fr": "Quelle est la charge nette de cet acide aminé à pH {} ?", "en": "What is the net charge of this amino acid at pH {}?", "de": "Welche Nettoladung trägt diese Aminosäure bei pH {}?"}
AACH_GRP = {"c": "α-COOH", "a": "α-NH₃⁺"}


def aa_charge_items(d):
    """'Net charge at pH 1 / 7.4 / 13' for the 20 amino acids, with the pK values of the aaph widget
    (tools/aa_species.py). Skipped when the charge is not clearly an integer at that pH (within 0.15)."""
    if d["id"] != AACH_DOC or not d.get("lesson"):
        return []
    from aa_species import AA, SIDE_LABEL
    from molecules_spec import AMINO
    names = {m["name"]["en"].split("(")[1][:3]: m for g in AMINO["groups"] for m in g["mols"]}
    chap = d["lesson"]["sections"][AACH_SEC]["title"]
    fr_n = lambda x, l: (f"{x:g}" if l == "en" else f"{x:g}".replace(".", ","))
    sg = lambda q: "+" + str(q) if q > 0 else ("−" + str(-q) if q < 0 else "0")
    out = []
    for code, (tpl, pc, pa, side) in AA.items():
        groups = [("c", pc, True), ("a", pa, False)] + ([("r", side[1], side[2])] if side else [])
        for ph in (1.0, 7.4, 13.0):
            net = sum((1 / (1 + 10 ** (ph - pk))) - (1 if acid else 0) for _, pk, acid in groups)
            q = round(net)
            if abs(net - q) > 0.15:
                continue
            iid = f"{AACH_DOC}-aach-{code.lower()}-{str(ph).replace('.', '')}"
            wrong = [w for w in sorted({-2, -1, 0, 1, 2} - {q}, key=lambda w: (abs(w - q), w))][:3]
            m = names[code]
            def why(l):
                parts = []
                for g, pk, acid in sorted(groups, key=lambda x: x[1]):
                    lab = AACH_GRP.get(g) or SIDE_LABEL[side[0]][l]
                    prot = ph < pk
                    st = {"fr": ("protoné" if prot else "déprotoné"), "en": ("protonated" if prot else "deprotonated"), "de": ("protoniert" if prot else "deprotoniert")}[l]
                    ch = (0 if acid else 1) if prot else (-1 if acid else 0)
                    parts.append(f"{lab} (pKa {fr_n(pk, l)}) {st} → {sg(ch)}")
                head = {"fr": f"À pH {fr_n(ph, l)} : ", "en": f"At pH {fr_n(ph, l)}: ", "de": f"Bei pH {fr_n(ph, l)}: "}[l]
                tail = {"fr": f". Charge nette {sg(q)}. Règle : un groupe est protoné quand pH < pKa.", "en": f". Net charge {sg(q)}. Rule: a group is protonated when pH < pKa.", "de": f". Nettoladung {sg(q)}. Regel: Eine Gruppe ist protoniert, wenn pH < pKa."}[l]
                return head + " ; ".join(parts) + tail if l == "fr" else head + "; ".join(parts) + tail
            out.append({"id": iid, "chapter": chap, "type": "mol", "level": 2, "source": "gen", "pick": "q",
                        "prompt": {l: m["name"][l] + " — " + AACH_ASK[l].format(fr_n(ph, l)) for l in LANGS},
                        "mol": {"smiles": m["smiles"]}, "options": [{l: sg(x) for l in LANGS} for x in [q] + wrong], "answer": 0,
                        "explain": {l: why(l) for l in LANGS}})
    return out


MAP_MATCH = {"fr": "Associe chaque réaction à son enzyme ({})", "en": "Match each reaction with its enzyme ({})", "de": "Ordne jeder Reaktion ihr Enzym zu ({})"}
MAP_ORDER = {"fr": "Remets dans l’ordre ({})", "en": "Put in order ({})", "de": "Bring in die richtige Reihenfolge ({})"}
MAP_EXPL = {"fr": "Revois la carte « {} » du chapitre : touche chaque enzyme pour sa réaction.", "en": "Go back to the map “{}” in the chapter: tap each enzyme to see its reaction.", "de": "Sieh dir die Karte „{}“ im Kapitel an: Tippe auf jedes Enzym, um seine Reaktion zu sehen."}
# MCQs: (pathway, id, question, test on a step, why-true, why-false)
MAP_QCM = [
    ("glyco", "irr", {"fr": "Glycolyse : quelles étapes sont irréversibles et régulées ?", "en": "Glycolysis: which steps are irreversible and regulated?", "de": "Glykolyse: Welche Schritte sind irreversibel und reguliert?"},
     lambda s: s.get("key"), {"fr": "irréversible, point de contrôle", "en": "irreversible, a control point", "de": "irreversibel, Kontrollpunkt"}, {"fr": "réversible, proche de l’équilibre", "en": "reversible, near equilibrium", "de": "reversibel, nahe am Gleichgewicht"}),
    ("glyco", "atp", {"fr": "Glycolyse : quelles enzymes produisent de l’ATP ?", "en": "Glycolysis: which enzymes produce ATP?", "de": "Glykolyse: Welche Enzyme bilden ATP?"},
     lambda s: "ADP → ATP" in (s.get("co") or {}).get("fr", ""), {"fr": "ADP → ATP (phosphorylation au niveau du substrat)", "en": "ADP → ATP (substrate-level phosphorylation)", "de": "ADP → ATP (Substratkettenphosphorylierung)"}, None),
    ("krebs", "nadh", {"fr": "PDH et cycle de Krebs : quelles enzymes produisent du NADH ?", "en": "PDH and Krebs cycle: which enzymes produce NADH?", "de": "PDH und Citratzyklus: Welche Enzyme bilden NADH?"},
     lambda s: "NADH" in (s.get("co") or {}).get("fr", ""), {"fr": "NAD⁺ → NADH", "en": "NAD⁺ → NADH", "de": "NAD⁺ → NADH"}, None),
    ("krebs", "co2", {"fr": "PDH et cycle de Krebs : quelles étapes libèrent du CO₂ ?", "en": "PDH and Krebs cycle: which steps release CO₂?", "de": "PDH und Citratzyklus: Welche Schritte setzen CO₂ frei?"},
     lambda s: "CO₂" in (s.get("co") or {}).get("fr", ""), {"fr": "décarboxylation oxydative", "en": "oxidative decarboxylation", "de": "oxidative Decarboxylierung"}, None),
    ("box", "red", {"fr": "β-oxydation : quelles enzymes réduisent un transporteur d’électrons (FAD ou NAD⁺) ?", "en": "β-oxidation: which enzymes reduce an electron carrier (FAD or NAD⁺)?", "de": "β-Oxidation: Welche Enzyme reduzieren einen Elektronenüberträger (FAD oder NAD⁺)?"},
     lambda s: any(x in (s.get("co") or {}).get("fr", "") for x in ("FADH₂", "NADH")), {"fr": "oxydation du substrat", "en": "oxidises the substrate", "de": "oxidiert das Substrat"}, None),
    ("uree", "mito", {"fr": "Cycle de l’urée : quelles enzymes agissent dans la mitochondrie ?", "en": "Urea cycle: which enzymes work in the mitochondrion?", "de": "Harnstoffzyklus: Welche Enzyme arbeiten im Mitochondrium?"},
     lambda s: "mitochond" in (s.get("where") or {}).get("fr", ""), {"fr": "mitochondriale", "en": "mitochondrial", "de": "mitochondrial"}, {"fr": "cytosolique", "en": "cytosolic", "de": "zytosolisch"}),
]
ORDER_SEQ = {"glyco": [["glc", "g6p", "f6p", "f16bp", "gap"], ["gap", "bpg", "pg3", "pg2", "pep", "pyr"]],
             "krebs": [["cit", "icit", "akg", "succoa", "succ", "fum", "mal", "oaa"]]}
ORDER_ENZ = {"box": ["acad", "ech", "hadh", "thio"], "uree": ["cps1", "otc", "ass", "asl", "arg1"]}


def map_items(d, MM):
    """Questions from the metabolic maps (content/metamap.json), attached to the chapter that holds the detailed map."""
    import random
    out = []
    for path, places in MM["places"].items():
        if path == "overview" or places[0][0] != d["id"] or not d.get("lesson"):
            continue
        m, si = MM["maps"][path], places[0][1]
        chap, title = d["lesson"]["sections"][si]["title"], m["title"]
        nm = lambda ks, l: " + ".join(m["mets"][k]["t"][l] for k in ks)
        enz = lambda s, l: s["full"][l].split(" (")[0]
        expl = {l: MAP_EXPL[l].format(title[l]) for l in LANGS}
        steps = m["steps"]
        chunks = [steps[i:i + 5] for i in range(0, len(steps), 5)]
        if len(chunks) > 1 and len(chunks[-1]) < 3:
            chunks[-2], chunks[-1] = chunks[-2][:-1], [chunks[-2][-1]] + chunks[-1]
        for n, ch in enumerate(chunks):
            out.append({"id": f"{d['id']}-map-{path}-m{n + 1}", "chapter": chap, "type": "match", "level": 1, "source": "gen",
                        "prompt": {l: MAP_MATCH[l].format(title[l]) for l in LANGS},
                        "pairs": [{"left": {l: f"{nm(s['from'], l)} → {nm(s['to'], l)}" for l in LANGS}, "right": {l: enz(s, l) for l in LANGS}} for s in ch],
                        "explain": expl})
        for n, seq in enumerate(ORDER_SEQ.get(path, [])):
            out.append({"id": f"{d['id']}-map-{path}-o{n + 1}", "chapter": chap, "type": "order", "level": 1, "source": "gen",
                        "prompt": {l: MAP_ORDER[l].format(title[l]) for l in LANGS},
                        "steps": [{l: m["mets"][k]["full"][l] for l in LANGS} for k in seq], "explain": expl})
        if path in ORDER_ENZ:
            by = {s["id"]: s for s in steps}
            out.append({"id": f"{d['id']}-map-{path}-oe", "chapter": chap, "type": "order", "level": 2, "source": "gen",
                        "prompt": {l: MAP_ORDER[l].format(title[l]) for l in LANGS},
                        "steps": [{l: enz(by[k], l) + (f" ({by[k]['co'][l]})" if by[k].get("co") else "") for l in LANGS} for k in ORDER_ENZ[path]], "explain": expl})
        for p, qid, stem, test, yes, no in MAP_QCM:
            if p != path:
                continue
            rnd = random.Random(f"{d['id']}-{path}-{qid}")
            good = [s for s in steps if test(s)]; bad = [s for s in steps if not test(s)]
            rnd.shuffle(good); rnd.shuffle(bad)
            pick = good[:3] + bad[:max(2, 5 - len(good[:3]))]
            pick = pick[:5]; rnd.shuffle(pick)
            def why(s, l):
                sep = " : " if l == "fr" else ": "
                co = (s.get("co") or {}).get(l, "")
                if test(s):
                    txt = co if qid in ("atp", "nadh") and co else yes[l] + (f" ({co})" if co and qid in ("co2", "red") else "")
                else:
                    txt = no[l] if no else (co or {"fr": "ni NADH, ni CO₂, ni ATP ici", "en": "no NADH, CO₂ or ATP here", "de": "kein NADH, CO₂ oder ATP hier"}[l])
                return enz(s, l) + sep + txt
            out.append({"id": f"{d['id']}-map-{path}-q{qid}", "chapter": chap, "type": "qcm", "level": 2, "source": "gen",
                        "stem": stem, "options": [{l: enz(s, l) for l in LANGS} for s in pick], "correct": [i for i, s in enumerate(pick) if test(s)],
                        "why": [{l: why(s, l) for l in LANGS} for s in pick], "explain": expl})
    return out


PIC_WHICH = {"fr": "Quelle étape est représentée ?", "en": "Which stage is shown?", "de": "Welches Stadium ist dargestellt?"}
PIC_ORDER = {"fr": "Remets les images dans l’ordre ({}).", "en": "Put the pictures in order ({}).", "de": "Bring die Bilder in die richtige Reihenfolge ({})."}
PIC_EXPL = {"fr": "Revois le pas à pas illustré « {} » du chapitre.", "en": "Go back to the illustrated stages “{}” in the chapter.", "de": "Sieh dir die Bildfolge „{}“ im Kapitel an."}
MIT_SFX = {"fr": " (mitose)", "en": " (mitosis)", "de": " (Mitose)"}
# order questions (set → sequences of stage ids) and look-alike stages offered as wrong answers
PIC_SEQ = {"mitosis": [["pro", "prom", "meta", "ana", "telo", "cyto"]], "meiosis": [["pro1", "meta1", "ana1", "telo1", "meta2", "ana2", "telo2"]],
           "embryo": [["zyg", "c2", "c8", "mor", "bla"], ["imp", "amn", "w2", "w2b", "gas", "cho", "neu", "del"]],
           "gitwall": [["muq", "smq", "mus", "ser"]], "vessel": [["int", "lei", "med", "lee", "adv"]], "skin": [["hyp", "der", "bas", "epi", "gra", "cla", "cor"]]}
PIC_SKIP = {("meiosis", "g2"), ("gitwall", "all"), ("vessel", "all"), ("vessel", "vei"), ("skin", "all")}   # same picture elsewhere, or nothing highlighted
PIC_CONF = {"meta1": ["meta2", "m:meta"], "meta2": ["meta1", "m:meta"], "ana1": ["ana2", "m:ana"], "ana2": ["ana1", "m:ana"],
            "telo1": ["telo2", "m:cyto"], "telo2": ["telo1", "m:cyto"], "pro1": ["m:pro", "meta1"]}


def stage_items(d, ST):
    """Picture questions from the stage sliders: "which stage?" (QCM with a picture) and "put the pictures in order"."""
    import random
    out = []
    for k, (doc, si) in ST["quiz"].items():
        if doc != d["id"] or not d.get("lesson"):
            continue
        S = ST["sets"][k]; stages = S["stages"]; by = {x["id"]: x for x in stages}; mit = {x["id"]: x for x in ST["sets"]["mitosis"]["stages"]}
        chap = d["lesson"]["sections"][si]["title"]; expl = {l: PIC_EXPL[l].format(S["title"][l]) for l in LANGS}
        for n, seq in enumerate(PIC_SEQ.get(k, [])):
            out.append({"id": f"{d['id']}-pic-{k}-o{n + 1}", "chapter": chap, "type": "order", "level": 2, "source": "gen",
                        "prompt": {l: PIC_ORDER[l].format(S["title"][l] + (", " + S["order"][l] if S.get("order") else "")) for l in LANGS}, "steps": [by[i]["t"] for i in seq],
                        "pics": {"set": k, "ids": seq}, "explain": expl})
        for j, x in enumerate(stages):
            if (k, x["id"]) in PIC_SKIP:
                continue
            rnd = random.Random(f"{d['id']}-{k}-{x['id']}")
            conf = []
            for c in PIC_CONF.get(x["id"], []):
                if c.startswith("m:"):
                    m = mit[c[2:]]; conf.append(({l: m["t"][l] + MIT_SFX[l] for l in LANGS}, m["s"]))
                else:
                    conf.append((by[c]["t"], by[c]["s"]))
            near = [stages[i] for i in (j - 1, j + 1, j - 2, j + 2, j - 3, j + 3) if 0 <= i < len(stages) and stages[i]["id"] != x["id"] and (k, stages[i]["id"]) not in PIC_SKIP]
            for y in near:
                if len(conf) >= 3: break
                if all(y["t"]["fr"] != c[0]["fr"] for c in conf): conf.append((y["t"], y["s"]))
            opts = [(x["t"], x["s"], True)] + [(t, s_, False) for t, s_ in conf[:3]]
            rnd.shuffle(opts)
            out.append({"id": f"{d['id']}-pic-{k}-{x['id']}", "chapter": chap, "type": "qcm", "level": 1, "source": "gen",
                        "stem": S.get("which", PIC_WHICH), "pic": {"set": k, "id": x["id"]}, "options": [o[0] for o in opts],
                        "correct": [i for i, o in enumerate(opts) if o[2]], "why": [o[1] for o in opts], "explain": expl})
    return out


# QCM options whose meaning depends on the others ("aucune des propositions", "A et B") keep their order;
# all other QCMs are shown with shuffled options. Letters are upper case on purpose (not "a et b" constants).
NO_SHUFFLE = re.compile(r"(?i:aucune des (?:propositions|réponses|affirmations)|aucune (?:proposition|réponse|affirmation)\b|toutes les (?:propositions|réponses|affirmations)"
                        r"|ci-dessus|précédentes)|(?i:propositions?|réponses?|items?)\s+[A-F]\b|\b[A-F]\s+(?i:et|ou)\s+[A-F]\b")
STEM_REF = re.compile(r"(?i:propositions?|réponses?|items?)\s+[A-F]\b")


def flag_qcm_order(docs):
    n = 0
    for d in docs:
        for it in d["items"]:
            if it["type"] == "qcm" and (any(NO_SHUFFLE.search(o["fr"]) for o in it["options"]) or STEM_REF.search(it["stem"]["fr"])):
                it["nos"] = 1; n += 1
    return n


def _norm(s):
    import unicodedata
    return re.sub(r"\W+", " ", unicodedata.normalize("NFKC", s).lower()).strip()


def _body(it):
    t = it["type"]
    if t == "qcm": return (_norm(it["stem"]["fr"]), tuple(sorted(_norm(o["fr"]) for o in it["options"])), tuple(sorted(_norm(it["options"][i]["fr"]) for i in it["correct"])))
    if t == "tf": return (_norm(it["statement"]["fr"]), it["answer"])
    if t == "card": return (_norm(it["front"]["fr"]), _norm(it["back"]["fr"]))
    if t == "calc": return (_norm(it["prompt"]["fr"]), it["answer"])
    if t == "order": return (_norm(it["prompt"]["fr"]), tuple(_norm(s["fr"]) for s in it["steps"]))
    if t == "match": return (_norm(it["prompt"]["fr"]), tuple(sorted((_norm(p["left"]["fr"]), _norm(p["right"]["fr"])) for p in it["pairs"])))
    return (it["id"],)


def flag_duplicates(docs):
    """Exact copies of a question (same type, wording and answers) keep their id and progress, but get
    dup = <first id>: mixed review, "never seen", subject drills and mock exams skip them. A document's own drill still shows them."""
    first, n = {}, 0
    for d in docs:
        for it in d["items"]:
            k = (it["type"],) + _body(it)
            if k in first: it["dup"] = first[k]; n += 1
            else: first[k] = it["id"]
    return n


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
    n_nos, n_dup = flag_qcm_order(docs), flag_duplicates(docs)
    # generated "label the diagram" questions (not stored in content/docs)
    n_label = n_spot = n_route = 0
    routes = json.load(open(os.path.join(ROOT, "content", "plate_routes.json"), encoding="utf-8"))
    MM = json.load(open(os.path.join(ROOT, "content", "metamap.json"), encoding="utf-8"))
    mm_links = {k: f"#d-{v[0][0]}-read-{v[0][1]}" for k, v in MM["places"].items()}
    n_map = 0
    ST = json.load(open(os.path.join(ROOT, "content", "stages.json"), encoding="utf-8"))   # stage sliders and their picture questions
    M3 = json.load(open(os.path.join(ROOT, "content", "mol3d.json"), encoding="utf-8"))    # 3D models (optional pack)
    n_m3 = 0
    n_st = 0
    SK = json.load(open(os.path.join(ROOT, "content", "calc_sketches.json"), encoding="utf-8"))   # sketches under fresh-number calculations
    n_sk = 0
    for d in docs:
        for it in d["items"]:
            if it["id"] in SK and it.get("gen"):
                it["sketch"] = SK[it["id"]]; n_sk += 1
        n_route += attach_routes(d, routes)
        for s in (d.get("lesson") or {}).get("sections", []):     # metabolic maps: attach the pathway and the links between maps
            for blk in s["blocks"]:
                if blk.get("t") == "map":
                    blk["data"] = MM["maps"][blk["path"]]; blk["links"] = mm_links; n_map += 1
                elif blk.get("t") == "stages":
                    blk["data"] = ST["sets"][blk["set"]]; n_st += 1
                elif blk.get("t") == "mol3d":
                    blk["data"] = M3["models"][blk["m"]]; blk["credit"] = M3["credit"]; n_m3 += 1
        spots = spot_items(d); n_spot += len(spots)
        gen = label_items(d) + mol_items(d) + molclass_items(d) + aa_charge_items(d) + map_items(d, MM) + stage_items(d, ST) + spots
        for it in gen:
            if it["id"] in seen: sys.exit(f"duplicate item id {it['id']}")
            seen.add(it["id"])
        d["items"] = d["items"] + gen
        n_label += len(gen)

    out = os.path.join(ROOT, "data")
    for sub in ("items", "lessons"):
        os.makedirs(os.path.join(out, sub), exist_ok=True)
        for old in glob.glob(os.path.join(out, sub, "*.json")): os.remove(old)

    by_sub = collections.defaultdict(list)
    errata = []
    catalog_docs = []
    n_see = 0
    for i, d in enumerate(docs):
        see = SEE.attach(d, d["items"]); n_see += len(see)
        for it in d["items"]:
            by_sub[d["subject"]].append(dict(it, fi=i, **({"see": see[it["id"]]} if it["id"] in see else {})))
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
    files = ["./", "index.html", "manifest.webmanifest", "assets/app.css", "assets/graphs.js", "assets/mol.js", "assets/aaph.js", "assets/metamap.js", "assets/sketch.js", "assets/stages.js", "assets/packs.js", "assets/mol3d.js", "assets/app.js", "assets/vendor/smiles-drawer.min.js"]
    files += sorted(os.path.relpath(p, ROOT) for p in glob.glob(os.path.join(ROOT, "assets", "fonts", "*.woff2")))
    files += sorted(os.path.relpath(p, ROOT) for p in glob.glob(os.path.join(ROOT, "assets", "icons", "*.png")))
    files += sorted(os.path.relpath(p, ROOT) for p in glob.glob(os.path.join(ROOT, "assets", "plates", "*.svg")))
    files += ["data/catalog.json", "data/errata.json", "data/netmap.json"] + [f"data/mapterms-{l}.json" for l in ("fr", "en", "de")]
    files += sorted(os.path.relpath(p, ROOT) for p in glob.glob(os.path.join(out, "items", "*.json")))
    files += sorted(os.path.relpath(p, ROOT) for p in glob.glob(os.path.join(out, "lessons", "*.json")))
    # optional packs (not precached): data/packs.json lists their files, size and version
    PACKS = {"mol3d": {"title": {"fr": "Molécules 3D", "en": "3D molecules", "de": "3D-Moleküle"},
                       "desc": {"fr": "Hémoglobine, ubiquitine, porine, p53 sur l’ADN, MDM2–p53, glucose, alanine L/D, cholestérol, phospholipide, ATP — à faire tourner. Visionneuse 3Dmol.js (BSD-3) ; structures de la Protein Data Bank.",
                                "en": "Haemoglobin, ubiquitin, porin, p53 on DNA, MDM2–p53, glucose, L/D-alanine, cholesterol, phospholipid, ATP — to rotate. 3Dmol.js viewer (BSD-3); structures from the Protein Data Bank.",
                                "de": "Hämoglobin, Ubiquitin, Porin, p53 an DNA, MDM2–p53, Glucose, L/D-Alanin, Cholesterin, Phospholipid, ATP — zum Drehen. Viewer 3Dmol.js (BSD-3); Strukturen aus der Protein Data Bank."}}}
    packs = {}
    for name, meta in PACKS.items():
        pf = sorted(os.path.relpath(p, ROOT) for p in glob.glob(os.path.join(ROOT, "packs", name, "*")) if os.path.isfile(p))
        ph = hashlib.sha256()
        for f in pf: ph.update(f.encode()); ph.update(open(os.path.join(ROOT, f), "rb").read())
        packs[name] = {**meta, "files": pf, "bytes": sum(os.path.getsize(os.path.join(ROOT, f)) for f in pf), "version": ph.hexdigest()[:8]}
    json.dump(packs, open(os.path.join(out, "packs.json"), "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
    files.append("data/packs.json")
    h = hashlib.sha256()
    for f in files:
        fp = os.path.join(ROOT, "index.html" if f == "./" else f)
        h.update(f.encode()); h.update(open(fp, "rb").read())
    version = h.hexdigest()[:12]
    tpl = open(os.path.join(ROOT, "tools", "sw.template.js"), encoding="utf-8").read()
    sw = tpl.replace("__VERSION__", version).replace("__FILES__", json.dumps(files, ensure_ascii=False, indent=1)).replace("__PACKS__", json.dumps({k: f"lasopack-{k}-{v['version']}" for k, v in packs.items()}))
    open(os.path.join(ROOT, "sw.js"), "w", encoding="utf-8").write(sw)

    size = sum(os.path.getsize(os.path.join(ROOT, "index.html" if f == "./" else f)) for f in files)
    print(f"✓ {len(docs)} documents · {cat['nItems']} questions (incl. {n_label} generated: diagrams + molecules, of which {n_spot} “find the structure”) · {n_route} plates with a route to follow · {n_map} metabolic maps · {n_st} stage sliders · {n_m3} 3D models (pack: {sum(p['bytes'] for p in packs.values()) / 1048576:.1f} MB) · {sum(1 for d in catalog_docs if d['lesson'])} chapters · {len(errata)} errata")
    print(f"✓ {n_see} questions show a textbook figure with their answer")
    n_gen = sum(1 for d in docs for it in d["items"] if it.get("gen"))
    print(f"✓ QCM options shuffled except {n_nos} QCMs with options that point at others · {n_dup} exact duplicates skipped in mixed modes · {n_gen} calculations with fresh numbers ({n_sk} with a sketch)")
    print(f"✓ offline bundle: {len(files)} files, {size/1e6:.1f} MB · sw version {version}")


if __name__ == "__main__":
    main()
