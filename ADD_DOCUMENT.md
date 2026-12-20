# Adding a new course document

Every source document (a fiche, a slide deck, a QCM poly…) becomes **one file**: `content/docs/<slug>.json`.
The app picks up whatever is in `content/docs/` the next time you run the build.

## 1. The document file

```json
{
  "id": "fiche-9-mitochondrie",          // = the file name without .json (lowercase, a–z 0–9 and -)
  "file": "Fiche 9 - Mitochondrie.md",   // original file name
  "driveId": "…",                        // optional: Google Drive file id of the source
  "subject": "biocell",                  // chimie | physique | biostat | biochimie | biocell | genetique | microbio | histologie | embryologie | anatomie | physiologie | pharma | shs | methodo
  "kind": "fiche",                       // fiche | poly-cours | diapo | qcm | exercices | ed | mindmap | schema
  "title": {"fr": "…", "en": "…", "de": "…"},
  "keypoints": [ {"fr","en","de"}, … ],  // 6–15 "what you must know" lines
  "lesson": { … },                       // the textbook chapter — see tools/LESSON_SCHEMA.md
  "items": [ … ]                         // drill questions — see tools/DRILL_SCHEMA.md
}
```

- Item `id`s must be unique across the whole app and must never change once published (progress is stored per id). Use the document id as prefix: `fiche-9-mitochondrie-0001`, `-0002`, …
- To fix a published item, edit it in place. Don't delete or renumber items.
- Source errors go in `lesson.errata` (and as `erratum` callouts in the chapter). They show up on the document's Errata tab and on the global Errata page.

## 2. Asking Claude to make it

Give Claude the markdown file (or the Drive link) together with this prompt:

> Read `tools/DRILL_SCHEMA.md` and `tools/LESSON_SCHEMA.md` in the laso repo. Turn the attached course document into `content/docs/<slug>.json`: a complete trilingual (fr/en/de) textbook chapter with lots of visuals, the key points, and drill questions (every QCM/exercise of the document transcribed with its correction, plus about one question per 1.2 KB of course text). Flag every factual error of the source in `lesson.errata`. Item ids: `<slug>-0001`… Then run `python3 tools/build.py`, fix every problem it reports, and commit.

## 3. Build and publish

```bash
python3 tools/build.py      # validates every document, writes data/ and sw.js
git add -A && git commit -m "Add Fiche 9 - Mitochondrie" && git push
```

`build.py` refuses to build if a document is invalid, and it prints the problems.
It also turns every chapter drawing with 3+ short labels into a "label the diagram" question (see `tools/DRILL_SCHEMA.md`).
It also regenerates `sw.js`, so installed apps download the new content next time they're online. They then show a "New version — reload" button.
