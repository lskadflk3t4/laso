# Drill question format

Drill questions live in the `items` array of each `content/docs/<slug>.json` (see ADD_DOCUMENT.md for the whole document file).
Check everything with `python3 tools/build.py` — it validates every document before building.

## Languages
Every human-readable string is an object with three keys: `{"fr": "...", "en": "...", "de": "..."}`.
- `fr` follows the course's own wording and terminology (exam language).
- `en` and `de` are faithful translations with correct scientific terms (de: medical German, e.g. "Zellmembran", "Glykolyse", "Enantiomer").
- Plain text only. No Markdown, no HTML, no LaTeX. Write formulas with Unicode: H₂O, CH₃–CH₂–OH, ΔG° = ΔH° − TΔS°, 10⁻³, ⇌, →, α, β, ½, √.
- Keep one idea per string. Line breaks: use "\n" only where really needed.


## FILE (one per source file in your batch — every file must appear)
```json
{
  "file": "exact Drive title, e.g. Fiche 2 - Les lipides.md",
  "subject": "chimie | physique | biochimie | biocell | anatomie | histologie | embryologie | pharma | shs | methodo",
  "kind": "fiche | diapo | poly-cours | qcm | exercices | ed | mindmap | schema",
  "title": {"fr": "...", "en": "...", "de": "..."},
  "keypoints": [ {"fr","en","de"}, ... ],
  "coverage": "English note listing every section/heading of the file and confirming each has items"
}
```
- `keypoints`: 6–15 take-aways in simple language (a "what you must know" sheet for that file).

## ITEM (common fields)
```json
{
  "id": "b01-0001",
  "file": "exact Drive title (must match a FILE.file in this batch)",
  "chapter": {"fr","en","de"},          // section heading inside the file
  "type": "qcm | tf | card | order | calc | match",
  "level": 1,                            // 1 = basic recall, 2 = understanding, 3 = exam-hard / application
  "source": "poly | gen",                // poly = transcribed from a QCM/exercise in the materials; gen = written by you from course content
  "explain": {"fr","en","de"}           // 1–4 sentences, SIMPLE language: why the answer is right (shown after Check)
}
```

### type-specific fields
- **qcm** (French exam style, one OR several correct answers):
  `"stem": {..}, "options": [{..}, ... 2–6], "correct": [0-based indices, may be several, may be empty if all false], "why": [{..} per option, same length as options]`
  `why[i]` = one short sentence saying why option i is true or false (use the official correction's justification when one exists).
- **tf**: `"statement": {..}, "answer": true|false`
- **card** (flashcard): `"front": {..}, "back": {..}`
- **order**: `"prompt": {..}, "steps": [{..}, ... 3–8 in the CORRECT order]`
- **calc** (numeric): `"prompt": {..}, "answer": number, "unit": "string or empty", "tol": relative tolerance e.g. 0.02, "steps": {..} worked solution`
- **match**: `"prompt": {..}, "pairs": [{"left": {..}, "right": {..}}, ... 3–6]`

### Calculations with fresh numbers (optional `gen` on a calc item)
Give a calc item a `gen` block and the app draws new numbers each time it is shown, so the method is practised, not the answer:
```json
"prompt": {"fr": "Un tampon de pKa {pKa} contient {B} mmol/l de base et {A} mmol/l d'acide. Quel est le pH ?", "en": "…", "de": "…"},
"steps":  {"fr": "pH = {pKa} + log({B}/{A}) = {pKa} + {=log(B/A)|2} = {=pKa+log(B/A)|2}.", "en": "…", "de": "…"},
"answer": 7.4, "unit": "", "tol": 0.005,
"gen": {"vars": {"pKa": {"v": 6.8, "min": 6.0, "max": 7.6, "step": 0.1, "dp": 1}, "B": {"v": 4, "min": 1, "max": 20, "step": 1}, "A": {"v": 1, "min": 1, "max": 10, "step": 1}},
        "expr": "pKa+log(B/A)", "if": "optional expression that must be > 0 for a draw to be kept"}
```
- `{name}` shows a value (decimal comma in fr/de, `dp` = decimals shown); `{=expression}` or `{=expression|2}` shows a worked intermediate.
- `v` = the numbers of the original question: `expr` with them must give `answer`. Values are drawn on the grid min, min + step, … max.
- Expressions: numbers, variable names, `+ - * / ^ ( )`, `pi`, `ln() log() exp() sqrt() abs()` (`log` = base 10).
- The prompt must use every variable in all three languages. `explain` may use placeholders too; keep it true for every draw (no fixed numbers that only fit the original values).
- `tools/calcgen.py` checks all of this (and 300 random draws) during the build.

## Build-time flags (don't write by hand)
- `nos: 1` — a QCM whose options point at other options ("aucune des propositions", "A et B", "propositions A et C") keeps its option order; every other QCM is shown with shuffled options, so the position of a right answer carries no information.
- `dup: "<id>"` — an exact copy of an earlier question keeps its id and progress but is skipped in mixed review, "never seen", subject drills and mock exams.

## Coverage rules
- Read every file IN FULL (check you got the end of the file; if `read_file_content` looks cut off, use `download_file_content` and decode the base64).
- Every section/heading of every file gets items. Nothing skipped.
- QCM polys / exercise polys / ED: transcribe EVERY question (source "poly"), merge with its correction file (correct answers + justifications into `correct`, `why`, `explain`, or `answer` + `steps`). If a question depends on a figure you cannot see, describe what is needed in the stem or turn it into a `card`.
- Course files (fiches, diapos, polys de cours): roughly 1 item per 1.2 KB of source (a 40 KB fiche ≈ 30–35 items), mixing types: mostly qcm + tf, plus card, order (processes, sequences, steps), match (structure↔function, term↔definition), calc wherever the course has formulas.
- Distractors must be plausible exam traps (the classic confusions of the topic), not silly.
- Stick to the material's content; do not invent facts beyond standard first-year knowledge.


## Generated type: `label` (don't write these by hand)
`tools/build.py` adds one "label the diagram" question per chapter drawing (`svg` block) that has at least 3 distinct short labels
(2–36 characters, ≤ 6 words, not a sentence, number or formula). The item is written only to `data/items/`, never to `content/docs/`:
`{"id": "<doc>-fig-<hash>", "type": "label", "chapter", "level", "source": "gen", "prompt", "explain", "fig": [section, block], "ask": [label keys]}`.
The id hashes the drawing's French title, so keep drawing titles stable once published (renaming one resets its progress).
To get good labelling questions, give drawings short noun labels (one structure per `data-k`) rather than sentences.

## Generated type: `spot` (don't write these by hand)
`tools/build.py` adds one "find the structure" question per anatomy plate, and per chapter drawing in anatomy, histology,
embryology, physiology and cell biology, when it has at least 4 distinct short labels:
`{"id": "<doc>-spot-<hash>", "type": "spot", "chapter", "level": 2, "source": "gen", "prompt", "explain", "fig": [section, block], "ask": [label keys]}`.
The app names up to 4 structures; every labelled place is a dot to tap.

## Plate routes (`content/plate_routes.json`)
Keyed by plate file (`assets/plates/<name>.svg`): `{"title": {fr,en,de}, "steps": [{"k": pin key, "t": {fr,en,de}}]}`.
The build copies the route onto every `plate` block that uses that file (steps whose pin is missing on a plate are dropped).

## Generated molecule questions (don't write these by hand)
Besides "which molecule is this?" (`<doc>-mol-<hash>`), `tools/build.py` adds, as `type: "mol"` items:
- `<doc>-molc-<hash>`: "which family?" for the sets `aa20` and `bases` (`pick: "f"`);
- `fiche-3-les-acides-amines-aach-<aa>-<ph>`: net charge at pH 1, 7.4 and 13 (`pick: "q"`), from the pK table in `tools/aa_species.py`.

## Metabolic maps (`content/metamap.json`, block `{"t": "map", "path": "<key>"}`)
Written by `tools/metamap_spec.py` (edit the spec there, then run it): it writes `content/metamap.json` and inserts the
`map` blocks into the chapters listed in `PLACES`. Each map has `mets` (`t`, `full`, `x`, `y`, `w`, optional `path` = link
to a detailed map) and `steps` (`id`, `from`, `to`, `enz`, `full`, `co`, `rev`, `key`, `x2`, `act`, `inh`, `where`, `dg`,
`note`, optional `pill`/`pp`/`cp` position overrides). `overview: true` maps have no quiz modes; their linked items open
the detailed map's chapter. Drawn by `assets/metamap.js`.

Generated questions (`<doc>-map-<path>-…`, in the chapter of the detailed map): `m<n>` match reaction ↔ enzyme
(steps in groups of 3–5), `o<n>` order the intermediates (`ORDER_SEQ`), `oe` order the enzymes (`ORDER_ENZ`), and
`q<id>` QCMs from `MAP_QCM` (which steps are irreversible, make ATP / NADH / CO₂, reduce FAD or NAD⁺, are mitochondrial),
with a per-option explanation taken from the step's cofactors.

## Sketches for fresh-number calculations (`content/calc_sketches.json`)
Written by `tools/calc_sketches.py` (edit the table there and run it: it checks every expression with the item's base values).
Keyed by item id; the build copies the spec into the item as `sketch`. After Check, `assets/sketch.js` draws it under the worked
solution with the values just drawn. Expressions use the calc grammar plus `ans` (the answer) and `X` (abscissa of a curve).
Kinds: `curve`, `dav` (Davenport point), `scale`, `stack`, `gamble` (ionogram, anion gap), `t22` (2 × 2 table); see the tool's docstring.

## Picture questions from the stage sliders (`<doc>-pic-<set>-…`, don't write these by hand)
`tools/build.py` adds them to the chapter named in `QUIZ` (tools/stages_spec.py):
- `qcm` with `"pic": {"set", "id"}`: the stage drawing (without labels) is shown above the stem; options are the stage name and look-alikes
  (neighbouring stages, and for meiosis the mitotic counterpart), `why` = each stage's description;
- `order` with `"pics": {"set", "ids"}` (parallel to `steps`): the drawings are the steps; their names appear after Check.
