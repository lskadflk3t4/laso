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
