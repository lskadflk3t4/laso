"""Regenerate ERRATA.md from data/errata.json + data/catalog.json (run after tools/build.py)."""
import json, collections, pathlib
ROOT = pathlib.Path(__file__).resolve().parent.parent
cat = json.loads((ROOT / 'data/catalog.json').read_text())
err = json.loads((ROOT / 'data/errata.json').read_text())
KIND = {'error': 'Factual error', 'imprecise': 'Imprecise', 'inconsistency': 'Inconsistency', 'key': 'Wrong answer key'}
SUBN = {'chimie': 'Chimie', 'physique': 'Biophysique', 'biostat': 'Biostatistiques', 'biochimie': 'Biochimie',
        'biocell': 'Biologie cellulaire', 'genetique': 'Génétique', 'microbio': 'Microbiologie', 'histologie': 'Histologie', 'embryologie': 'Embryologie', 'anatomie': 'Anatomie',
        'physiologie': 'Physiologie', 'pharma': 'Pharmacologie & initiation au médicament', 'shs': 'Éthique, SHS & santé publique', 'methodo': 'Méthodologie'}
books = {b['id']: b['title'] for b in cat.get('books', [])}
by = collections.defaultdict(list)
for e in err: by[e['fi']].append(e)
cell = lambda s: str(s).replace('|', '\\|').replace('\n', ' ')

def table(d):
    es = by[d['i']]
    src = books.get(d['book']['id'], d['file']) if d.get('collection') == 'livres' else d['file']
    out = [f"### {d['title']['fr']}", f"*Source: `{src}` · {len(es)} errata*", '',
           '| Where | Type | The source says | Correct |', '|---|---|---|---|']
    out += [f"| {cell(e['where'])} | {KIND.get(e['kind'], e['kind'])} | {cell(e['claim']['fr'])} | {cell(e['fix']['fr'])} |" for e in es]
    return out + ['']

def summary(docs):
    es = [e for d in docs for e in by[d['i']]]
    c = collections.Counter(e['kind'] for e in es)
    return len(es), len([d for d in docs if by[d['i']]]), ', '.join(f"{n} × {KIND.get(k, k).lower()}" for k, n in c.most_common())

course = [d for d in cat['docs'] if d.get('collection') != 'livres']
bookd = [d for d in cat['docs'] if d.get('collection') == 'livres']
n1, k1, s1 = summary(course); n2, k2, s2 = summary(bookd)
L = ['# Errata — errors found in the source documents', '',
     f"**{len(err)} problems** in total: **{n1}** in **{k1} of the {len(course)} course documents** and **{n2}** in **{k2} of the {len(bookd)} reference-book chapters**.", '',
     'In the app, each erratum appears at the place it occurs in the chapter (⚠ box), on the document\'s *Errata* tab and on the global *Errata* page. '
     'Drill questions follow the correct version; where a question keeps the source\'s wording, its explanation says so. Wrong answer keys were corrected.', '',
     'Each entry gives **where** the problem is, **what the source says**, and **what is correct**. Text is in French; switch the app to EN/DE for translations.', '',
     '> Documents without an official correction (answers worked out from the course): *PR poly sujet ED* (ceruloplasmin), the QCMs/exercises of *PR Poly de cours* (both files), the MSH2/Mpro exercises, and every reference-book chapter whose drills are marked “Réponse déduite du cours”.', '',
     f"# Part 1 — Course documents ({n1}: {s1})", '']
for s in cat['subjects']:
    ds = [d for d in course if d['subject'] == s and by[d['i']]]
    if ds: L += [f"## {SUBN.get(s, s)}", ''] + [x for d in ds for x in table(d)]
L += [f"# Part 2 — Reference books ({n2}: {s2})", '']
for bid, title in books.items():
    ds = [d for d in bookd if d['book']['id'] == bid and by[d['i']]]
    if ds: L += [f"## {title}", ''] + [x for d in ds for x in table(d)]
(ROOT / 'ERRATA.md').write_text('\n'.join(L))
print(f"ERRATA.md: {len(err)} errata ({n1} course, {n2} books)")
