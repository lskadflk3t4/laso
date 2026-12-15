# LASO — L3-LAS textbook & drills

An offline-first web app (PWA) for first-year French health studies (LAS, médecine / pharmacie). It is built from all **83 course documents** of the L3-LAS folder plus 6 reference books, and has **260 textbook chapters (83 course documents + 177 book units), 10,962 drill questions and 2,032 errata**:

- **Front page map:** a neural-network map of all content. Each neuron is a chapter wired to its subject; synapses join chapters of different subjects that teach the same concepts; neurons fill in as you master them. Hover or tap to see a chapter and its links. Zoom with +/−, pinch, Ctrl + wheel or a double click; when zoomed in, each dot is labelled with its chapter. Type a concept to find it: matching chapters light up, the map zooms onto them with numbered markers, and a numbered list says in which section of each chapter the concept appears (with an excerpt and a link straight to that section). The search covers the full text of every chapter (`data/mapterms-<lang>.json`). It is rebuilt by `tools/build.py` (`tools/netmap.py`), so new documents appear on it automatically.
- **Textbook (Manuel):** one illustrated chapter per course document. It has flow, cycle and tree diagrams, timelines, scales, tables, formulas and custom drawings, plus traps, exam tips and a "remember" summary.
- **Drills:** QCMs (several correct answers, scored like the exam), true/false, flashcards, ordering, calculations, matching, **diagrams to label** and **find the structure**. Each question has a plain-language explanation after Check.
- **A figure with every answer:** after you check an answer, the feedback shows the textbook figure, table or formula that best explains the question (≈ 7,800 questions), with a link to its section. The match is picked at build time by `tools/see_also.py` from the words the question and the figure share; it only shows a figure when it is clearly about the same thing. Collapse it once and it stays collapsed.
- **Molecules:** 80 structures drawn in 24 chapters: the 20 amino acids by class, nucleic bases, sugars in Fischer and Haworth projections, fatty acids and cholesterol, Krebs intermediates, neurotransmitters, steroid hormones, the morphine family, salicylates, biguanides and stereoisomers. A “hide names” switch turns each set into a self-test, and every molecule also becomes a “which molecule is this?” question (189). Skeletal formulas are drawn offline by [SmilesDrawer](https://github.com/reymond-group/smilesDrawer) (MIT, `assets/vendor/`); every structure's formula and R/S configuration is checked with RDKit by `tools/place_molecules.py`.
  - Sugars drawn in Fischer projection switch to their β ring form (Haworth) and back with one tap.
  - **Amino acid charge vs pH:** in 6 chapters on ionisation and pI, a widget plots the net charge of any of the 20 amino acids against pH, marks the pI, gives the % protonation of each group and draws the dominant ionic form at the chosen pH. pK values: the course's for Gly, Asp and Arg, usual textbook values (Lehninger) for the others. Every ionic form (67) is checked with RDKit for charge and stereochemistry by `tools/aa_species.py`, which writes `assets/aaph.js`.
  - Extra molecule questions: “which family?” for the amino acids and the bases (50), and “net charge at pH 1 / 7,4 / 13?” for the 20 amino acids (59, only where the charge is clearly a whole number), with a group-by-group explanation.
- **Anatomy plates:** 13 real anatomical illustrations (heart, conduction system, bronchial tree, digestive system, eye, ear, larynx, pelvis, carpus, tarsus, knee, basal nuclei, nephron) in 25 chapters, with numbered pins and a legend you can tap to highlight a structure. They also become “label the diagram” questions. The drawings are openly licensed (Servier Medical Art CC BY 3.0, DBCLS CC BY 4.0, CC0) via [Bioicons](https://bioicons.com); credits are shown under each plate and listed in [assets/plates/CREDITS.md](assets/plates/CREDITS.md).
- **Follow the path:** 7 plates carry a route you can play step by step: blood through the heart, cardiac excitation, filtrate through the nephron, food through the gut, inhaled air, sound through the ear, light through the eye. Arrows build up from pin to pin and a caption explains each step. Routes are written once per drawing in `content/plate_routes.json`; the build attaches them to every chapter that uses the drawing.
- **Metabolic maps:** interactive maps of glycolysis, the PDH complex and Krebs cycle, β-oxidation (with the carnitine shuttle) and the urea cycle, plus an overview that links them (6 maps in 5 chapters). Tap an enzyme for its reaction, cofactors, reversibility (ΔG), activators and inhibitors, location and a course note, then step through with Previous / Next; regulated steps are highlighted. Two quiz modes hide the enzymes or the molecules, with a counter of what you have revealed. On the overview, tapping a pathway opens its detailed map. The maps also give 18 drill questions: match reaction ↔ enzyme, put intermediates or enzymes in order, and QCMs such as “which steps make NADH?” (`tools/metamap_spec.py`, `assets/metamap.js`).
- **Step by step:** every process diagram, cycle and timeline (≈ 1,250) has a “Pas à pas” button that replays it one step at a time: the next steps stay blurred so you can guess them first, and cycles loop back to step 1. Arrow keys work too. New cycle diagrams were added for the cardiac cycle, the menstrual and ovarian cycles, the Krebs and Cori cycles and the action potential (`tools/place_cycles.py`).
- **Interactive graphs:** 53 graphs with sliders in the chapters that teach 18 exam curves: Michaelis–Menten and Lineweaver–Burk with inhibitors, O₂–haemoglobin dissociation (Bohr effect, HbF), Frank–Starling, the pressure–volume loop, radioactive decay and effective half-life, photon attenuation, weak-acid titration, drug ionisation vs pH, plasma concentration after oral dosing, dose–response with antagonists, the resting potential vs [K⁺] (Nernst/Goldman), and in physiology: the action potential (Hodgkin–Huxley model: threshold, refractory period, Na⁺ and K⁺ channel blockers, hyperkalaemia), the ECG (rate, PR, QRS, QTc, K⁺ and Ca²⁺ disorders), the Wiggers diagram of the cardiac cycle (pressures, low-pressure zoom or LV volume, valve events, aortic stenosis), the spirogram (normal, obstructive, restrictive), forced expiration (FEV₁ and Tiffeneau ratio) and the Davenport diagram (patient point, automatic reading of the acid–base disorder). A dashed curve keeps the starting situation and key values update live (`assets/graphs.js`).
- **Label the diagram:** every textbook drawing with at least 3 short labels (681 of them) also becomes a drill question. Up to 6 labels are hidden behind numbered boxes; tap a box, then the right term. It is scheduled and counted like every other question. These questions are generated by `tools/build.py` from the chapters' `svg` blocks, so new chapters get them automatically.
- **Find the structure:** the reverse exercise. Every plate, and every drawing with at least 4 short labels in anatomy, histology, embryology, physiology and cell biology, becomes a question where the names are given and you tap the right dot (up to 4 per question). After Check, right places turn green, wrong taps red, and a list says what you tapped instead.
- **Errata:** every factual error, inconsistency and wrong answer key found in the course documents. Each one is shown where it occurs and also collected on one page. The full list (course documents and reference books) is also in [ERRATA.md](ERRATA.md); regenerate it with `python3 tools/errata_report.py` after a build.
- **Modes:** mixed review, never seen, due today, my mistakes and search across all content. QCM options are shuffled every time (except the few whose options point at others, like “aucune des propositions”), so the position of a right answer gives nothing away.
- **Mock exam:** 15, 30, 50 or 80 questions; “Concours blanc complet” = 80 questions in 50 minutes. Questions are shared equally between the chosen subjects (past papers and polys first) and grouped by subject like the real paper; optional calculations (≈ 10 %). Exam pace (≈ 37 s/question), comfortable (90 s) or untimed. Faculty marking from the study-skills session (1 / 0.7 / 0.1 / 0, calculations 1 or 0), a blank answer scores 0. One-tap presets reproduce each official paper of the minor (chemistry 12 QCM / 1 h, biophysics 12 / 30 min, biochemistry 12 / 45 min, cell biology 30 / 45 min, HEA–anatomy 18 + 18 / 1 h, ICM 20 / 30 min, public health 20 / 30 min, SHS 30 / 45 min). Results show the mark /20 per subject, the chapters that lost the most points, time per question, and every mock exam is kept in a history (also in the progress backup file).
- **Calculations with fresh numbers:** calc questions with a `gen` block (see `tools/DRILL_SCHEMA.md`) draw new values each time and recompute the answer and the worked solution. 42 of them also draw a small figure with the solution, built from the numbers you just had: the point on a Davenport diagram, a decay or attenuation curve with half-lives, a Nernst/Goldman curve, the ionogram with its anion gap, a pH or Hounsfield scale, stacked volumes, or a 2 × 2 table for Se/Sp/predictive values (`tools/calc_sketches.py`, `assets/sketch.js`).
- **Languages:** French (course language), English and German. You can switch at any time, and the "FR below" option shows the French wording under the translation.
- **Offline:** everything (fonts, data, chapters) is cached on first visit. You can install it on a tablet or phone from the browser's "Install" / "Add to home screen".

Progress (answers, chapters read) is stored only in your browser.

## Run it

It's a static site with no build step needed to view it:

```bash
python3 -m http.server 8000      # then open http://localhost:8000
```

On GitHub: **Settings → Pages → Deploy from a branch → `main` / root**. The app then lives at `https://<user>.github.io/laso/`.

## Repository layout

| Path | What it is |
|---|---|
| `index.html`, `assets/` | the app (plain HTML/CSS/JS), fonts and icons |
| `content/docs/*.json` | **source of truth**: one file per course document (chapter + key points + drill items) |
| `content/sources.json` | where each document came from (Drive file ids) |
| `data/` | generated by `tools/build.py`, don't edit |
| `sw.js` | generated service worker (offline cache) |
| `assets/plates/` | anatomy drawings (openly licensed, see CREDITS.md) |
| `tools/` | build script, validators and the two content schemas |

## Adding documents

See [ADD_DOCUMENT.md](ADD_DOCUMENT.md). In short: add `content/docs/<slug>.json`, run `python3 tools/build.py`, commit.

## About the content

Chapters and questions were written by Claude from the course documents, which were read in full. Where a document had no official answer key (for example the PR course poly exercises and the ceruloplasmin ED), the answers were worked out from the course. Those questions should be trusted a little less than the ones taken from official corrections.
