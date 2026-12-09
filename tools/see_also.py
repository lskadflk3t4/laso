"""Pick, for each drill question, the textbook visual (figure, table, formula…) that best explains it.

Used by tools/build.py: items get "see": [section, block] in data/items/ (never in content/docs/).
Scoring: words shared by the question (stem, options, explanation…) and the visual (its own text plus its
section title), weighted by how rare each word is in the document; a visual in the question's own section
(item.chapter == section title) gets a bonus. A visual from another section must score much higher than one
from the question's own section. Below the threshold the question gets no figure, so a figure is only shown
when it is clearly about the same thing.
"""
import math, re, unicodedata, collections

VIS = {"svg", "plate", "flow", "cycle", "tree", "timeline", "scale", "table", "formula"}
STOP = set("""les des une est sont pour par sur dans avec qui que quoi dont aux ces ses son sa leur leurs plus moins tres
pas non elle elles ils lui eux cette cet celui celle ceux entre sans sous vers chez apres avant donc car mais ainsi alors
aussi comme tout tous toute toutes etre avoir fait faire peut peuvent deux trois quatre cinq premier premiere
propositions proposition exactes exacte vrai faux correct correcte suivantes suivante parmi quelle quelles quel quels
reponse reponses question questions cours livre chapitre partie selon cas lors chaque autre autres meme memes tres
ont avait etait sera seront entre leur elles plusieurs certains certaines souvent toujours jamais seulement egalement
the and for with that this are from""".split())


def norm(t):
    t = unicodedata.normalize("NFD", t.lower())
    return "".join(c for c in t if not ("̀" <= c <= "ͯ"))


def words(t):
    return [w for w in re.findall(r"[a-z0-9]{3,}", norm(t)) if w not in STOP and not w.isdigit()]


def fr(o, out):
    if isinstance(o, dict):
        if isinstance(o.get("fr"), str):
            out.append(o["fr"]); return out
        for k, v in o.items():
            if k not in ("svg", "src", "credit", "pins", "size", "vb", "t", "kind"):
                fr(v, out)
    elif isinstance(o, list):
        for v in o:
            fr(v, out)
    elif isinstance(o, str):
        pass
    return out


def block_text(b):
    parts = fr(b, [])
    if b.get("t") == "formula":
        parts.append(b.get("expr", ""))
    return " ".join(parts)


def item_text(it):
    keys = ("stem", "statement", "front", "back", "prompt", "explain", "options", "steps", "pairs", "why")
    return " ".join(fr({k: it[k] for k in keys if k in it}, []))


def attach(d, items, threshold=6.0, other_threshold=14.0):
    """Return {item id: [si, bi]} for the items of document d."""
    L = d.get("lesson")
    if not L:
        return {}
    vis = []
    for si, s in enumerate(L["sections"]):
        st = words(s["title"]["fr"])
        for bi, b in enumerate(s["blocks"]):
            if b.get("t") in VIS:
                bw = words(block_text(b))
                if len(bw) >= 2:
                    vis.append((si, bi, b["t"], collections.Counter(bw), set(st)))
    if not vis:
        return {}
    df = collections.Counter()
    for v in vis:
        df.update(set(v[3]) | v[4])
    N = len(vis)
    idf = {w: math.log(1 + N / c) for w, c in df.items()}
    sec_of = {s["title"]["fr"]: si for si, s in enumerate(L["sections"])}
    out = {}
    for it in items:
        if it.get("type") in ("label", "mol"):
            continue
        iw = set(words(item_text(it)))
        if not iw:
            continue
        home = sec_of.get(it["chapter"]["fr"])
        best, bs = None, 0.0
        for si, bi, t, bw, st in vis:
            sc = sum(idf[w] for w in iw if w in bw) + 0.5 * sum(idf[w] for w in iw if w in st and w not in bw)
            if si == home:
                sc = sc * 1.25 + 2.0
            if t in ("svg", "plate"):
                sc *= 1.1
            if sc > bs:
                best, bs = (si, bi), sc
        # a visual of the question's own section needs a little evidence; one from elsewhere needs a lot
        if best and bs >= (threshold if best[0] == home else other_threshold):
            out[it["id"]] = list(best)
    return out
