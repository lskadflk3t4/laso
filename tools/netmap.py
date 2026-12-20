"""Build data/netmap.json: the home-page "neural network" map of the whole content.

Subjects are hubs (somas), each document is a neuron wired to its subject hub, and
"synapses" join documents of different subjects that teach the same concepts
(TF-IDF cosine similarity on the French lesson text). Positions come from a small,
deterministic force layout, so the app only has to draw.
Called from tools/build.py; can also be run on its own after a build.
"""
import json, os, re, math, unicodedata
import numpy as np

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

# four "lobes" (colour families) and the subjects in each, in drawing order around the brain
LOBES = [
    ('sciences', ['chimie', 'physique', 'biostat']),
    ('vivant', ['biochimie', 'biocell', 'genetique', 'microbio', 'histologie', 'embryologie']),
    ('corps', ['anatomie', 'physiologie']),
    ('societe', ['pharma', 'shs', 'methodo']),
]
STOP = set("""a ai au aux avec ce ces cet cette ci comme dans de des du elle elles en entre est et etre eux il ils
je la le les leur leurs lui mais me meme mes moi mon ne nos notre nous on ou par pas plus pour qu que qui sa se ses
si son sont sur ta te tes toi ton tu un une vos votre vous y d l n s c j m qu t ont sont ete etait sera peut peuvent
fait faire tres tout tous toute toutes autre autres ainsi alors aussi donc car selon chez sans sous vers lors apres
avant deux trois quatre cinq six sept huit neuf dix premier premiere second seconde cas type types forme formes
partie parties role exemple exemples livre cours chapitre section figure fig tableau voir page reponse reponses vrai faux
plus moins tres bien entre sont permet permettent grand grande grands grandes petit petite petits petites niveau
lorsque quand dont celui celle ceux celles chaque peu beaucoup environ ici donc pendant depuis jusqu certains certaines
erratum ecrit indique indiquent realite dit""".split())

def fold(s):
    s = unicodedata.normalize('NFD', s.lower())
    return ''.join(c for c in s if unicodedata.category(c) != 'Mn')

def texts_of(o, out):
    if isinstance(o, dict):
        if 'fr' in o and isinstance(o['fr'], str): out.append(o['fr']); return
        for k, v in o.items():
            if k in ('svg', 'labels', 'errata'): continue
            texts_of(v, out)
    elif isinstance(o, list):
        for v in o: texts_of(v, out)

def tokens(text):
    return [w for w in re.findall(r"[a-z][a-z0-9]{2,}", fold(text)) if w not in STOP and not w.isdigit()]

def build(cat, docs_src):
    """cat: catalog dict; docs_src: {slug: full content doc}. Returns the netmap dict."""
    docs = cat['docs']
    subjects = [s for lobe in LOBES for s in lobe[1] if any(d['subject'] == s for d in docs)]
    lobe_of = {s: k for k, (_, ss) in enumerate(LOBES) for s in ss}

    # ---- TF-IDF on lesson text (title weighted ×3, keypoints ×2) ----
    toks = []
    for d in docs:
        src = docs_src[d['id']]; parts = []
        texts_of(src.get('lesson', {}), parts)
        t = ' '.join(parts) + (' ' + d['title']['fr']) * 3 + ' ' + ' '.join(k['fr'] for k in src.get('keypoints', [])) * 2
        toks.append(tokens(t))
    vocab = {}
    df = {}
    for ts in toks:
        for w in set(ts): df[w] = df.get(w, 0) + 1
    N = len(docs)
    keep = [w for w, c in df.items() if 2 <= c <= 0.25 * N]
    vocab = {w: i for i, w in enumerate(sorted(keep))}
    inv = sorted(vocab, key=vocab.get)
    X = np.zeros((N, len(vocab)), dtype=np.float32)
    for i, ts in enumerate(toks):
        for w in ts:
            j = vocab.get(w)
            if j is not None: X[i, j] += 1
    X = np.log1p(X) * np.log((1 + N) / (1 + np.array([df[w] for w in inv], dtype=np.float32)))[None, :]
    X /= np.linalg.norm(X, axis=1, keepdims=True) + 1e-9
    sim = X @ X.T
    np.fill_diagonal(sim, 0)

    # ---- synapses: strongest cross-subject neighbours (+ a few within-subject) ----
    subj = np.array([subjects.index(d['subject']) for d in docs])
    links = {}
    for i in range(N):
        cross = np.where(subj != subj[i], sim[i], -1)
        for j in np.argsort(-cross)[:3]:
            if cross[j] > 0.12: links[tuple(sorted((i, int(j))))] = float(cross[j])
        same = np.where(subj == subj[i], sim[i], -1)
        for j in np.argsort(-same)[:1]:
            if same[j] > 0.25: links[tuple(sorted((i, int(j))))] = float(same[j])
    def shared(i, j, k=3):
        w = X[i] * X[j]; idx = np.argsort(-w)[:k]
        return [inv[t] for t in idx if w[t] > 0]
    link_list = [[a, b, round(w, 3), shared(a, b)] for (a, b), w in sorted(links.items(), key=lambda kv: -kv[1])]

    # ---- layout: hubs on an ellipse grouped by lobe, neurons by force simulation ----
    rng = np.random.default_rng(7)
    A = 1.55  # width : height
    ns = len(subjects)
    gap = 0.55  # extra angular gap between lobes (in subject slots)
    slots, pos = [], 0.0
    for k, (_, ss) in enumerate(LOBES):
        for s in ss:
            if s in subjects: slots.append(pos); pos += 1
        pos += gap
    hub = np.zeros((ns, 2))
    size = np.array([sum(1 for d in docs if d['subject'] == s) for s in subjects], dtype=float)
    for k, s in enumerate(subjects):
        a = -math.pi / 2 + 2 * math.pi * slots[k] / pos
        r = 0.52 if size[k] > 20 else 0.6
        hub[k] = [A * r * math.cos(a), r * math.sin(a)]
    P = hub[subj] + rng.normal(0, 0.06, (N, 2))
    nsz = np.array([d['n'] for d in docs], dtype=float)
    rad = 0.012 + 0.010 * np.sqrt(nsz / nsz.max())
    L = np.array([[a, b, w] for a, b, w, _ in link_list])
    for it in range(700):
        t = 1 - it / 700
        F = np.zeros_like(P)
        # spring to own hub; rest length grows with subject size
        rest = 0.05 + 0.03 * np.sqrt(size[subj])
        dv = hub[subj] - P; dist = np.linalg.norm(dv, axis=1, keepdims=True) + 1e-9
        F += dv / dist * (dist - rest[:, None]) * 0.9
        # repulsion between neurons (and from hubs)
        D = P[:, None, :] - P[None, :, :]; d2 = (D ** 2).sum(-1) + 1e-6
        minr = (rad[:, None] + rad[None, :]) * 1.9
        rep = np.where(d2 < (minr * 4) ** 2, 1.0, 0.0) * (minr ** 2 / d2)
        F += (D * rep[..., None]).sum(1) * 0.25
        Dh = P[:, None, :] - hub[None, :, :]; dh2 = (Dh ** 2).sum(-1) + 1e-6
        F += (Dh * (0.0016 / dh2)[..., None]).sum(1) * 0.5
        # synapses pull gently
        if len(L):
            a, b = L[:, 0].astype(int), L[:, 1].astype(int)
            dv = P[b] - P[a]
            f = dv * (L[:, 2:3] * 0.06)
            np.add.at(F, a, f); np.add.at(F, b, -f)
        # stay inside the brain ellipse
        e = (P[:, 0] / (A * 0.93)) ** 2 + (P[:, 1] / 0.93) ** 2
        out = e > 1
        P[out] *= (1 / np.sqrt(e[out]))[:, None] * 0.995
        step = np.clip(F, -0.02, 0.02) * (0.3 + 0.7 * t)
        P += step
    allp = np.vstack([P, hub])
    mn, mx = allp.min(0), allp.max(0)
    span = (mx - mn).max()
    norm = lambda q: ((q - mn) / (mx - mn)).round(4).tolist()
    return {
        'aspect': round(float((mx - mn)[0] / (mx - mn)[1]), 3),
        'lobes': [k for k, _ in LOBES],
        'subjects': [{'id': s, 'lobe': lobe_of[s], 'xy': norm(hub[k])} for k, s in enumerate(subjects)],
        'nodes': [{'i': d['i'], 's': subjects.index(d['subject']), 'xy': xy} for d, xy in zip(docs, norm(P))],
        'links': link_list,
    }

def main():
    cat = json.load(open(os.path.join(ROOT, 'data', 'catalog.json'), encoding='utf-8'))
    src = {}
    for d in cat['docs']:
        src[d['id']] = json.load(open(os.path.join(ROOT, 'content', 'docs', d['id'] + '.json'), encoding='utf-8'))
    m = build(cat, src)
    json.dump(m, open(os.path.join(ROOT, 'data', 'netmap.json'), 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
    print(f"✓ netmap: {len(m['nodes'])} neurons · {len(m['subjects'])} hubs · {len(m['links'])} synapses")

if __name__ == '__main__':
    main()
