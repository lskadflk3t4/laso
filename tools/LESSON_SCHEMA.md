# Textbook chapter format

The chapter is the `lesson` object of `content/docs/<slug>.json` (the `file` field is not needed there). `python3 tools/build.py` validates it.

Same language rule as the drills: every human-readable string is `{"fr": "...", "en": "...", "de": "..."}`, plain text, Unicode for formulas (H₂O, ΔG° = ΔH° − TΔS°, 10⁻³, →, ⇌, α, β). No Markdown/HTML/LaTeX in strings. `fr` keeps the course's terminology; `en`/`de` are faithful medical/scientific translations.

## Goal
A real textbook chapter that a first-year LAS student can learn the whole document from, without the original:
- **Complete**: every section, definition, list, number, example, mechanism and exam trap of the source is in the chapter. Nothing skipped. Order follows the source.
- **Clearer than the source**: short paragraphs, plain words first then the precise term, "why it matters" where useful.
- **Visual**: at least one visual block per section and at least 6 per chapter. Prefer the structured diagram blocks (flow, cycle, tree, timeline, scale, compare via table); draw a custom `svg` when shape or position matters (anatomy, cell/organelle, molecule geometry, orbital diagram, graph/curve, gel/blot, axes).
- **Honest**: where the source is factually wrong, contradicts itself, or its answer key is wrong, keep the course's statement visible AND add an `erratum` callout right there (see below). Do not silently correct.

## Top level
```json
{
  "file": "exact Drive title",
  "title": {"fr","en","de"},
  "intro": {"fr","en","de"},                 // 2–4 sentences: what this chapter is about and why it matters
  "simple": [ {"fr","en","de"}, ... ],       // 1–4 short paragraphs "En clair, pour commencer": the topic explained to a beginner in
                                             // everyday words, with one concrete picture or comparison and no jargon (any technical word is
                                             // explained at once). Shown in a box above the intro. It simplifies, it never adds new facts.
  "sections": [ SECTION, ... ],
  "summary": [ {"fr","en","de"}, ... ],      // 6–15 "à retenir" lines
  "errata": [ ERRATUM, ... ]                  // every factual problem in the source (may be empty)
}
```
SECTION = `{"title": {..}, "blocks": [ BLOCK, ... ]}` (sub-headings go in blocks as `h`).
ERRATUM = `{"where": "short location, e.g. QCM 5 / §II.B / slide 12", "claim": {..}, "fix": {..}, "kind": "error | key | imprecise | inconsistency"}`
- `claim` = what the source says; `fix` = what is correct and why (1–2 sentences). kind `key` = wrong answer key in a correction.

## BLOCK types
| t | fields | renders as |
|---|---|---|
| `h` | `text` | sub-heading |
| `p` | `text` | paragraph (keep ≤ 5 sentences) |
| `list` | `items: [..]`, optional `ordered: true` | bullet / numbered list |
| `table` | `head: [..]`, `rows: [[..], ..]` (every cell a lang object) | table (great for comparisons) |
| `callout` | `kind: key | trap | tip | mnemonic | exam | erratum`, `text` | coloured box. `erratum` = "⚠ the course says X; actually Y" |
| `formula` | `expr` (plain Unicode string, same in all languages), `where: [{"sym": "ΔG", "text": {..}}]`, optional `note` | boxed formula with symbol legend |
| `flow` | `title`, `steps: [..]` (2–10) | arrow chain diagram (process, pathway, technique steps) |
| `cycle` | `title`, `steps: [..]` (3–8) | circular diagram (cell cycle, menstrual cycle, Hsp70 cycle…) |
| `tree` | `title`, `root`, `children: [{"label": {..}, "children": [{"label": {..}}]}]` (≤ 3 levels, ≤ 8 per level) | hierarchy / classification diagram |
| `timeline` | `title`, `events: [{"date": "1952", "text": {..}}]` | dated timeline (history, development days J0–J6, laws) |
| `scale` | `title`, `items: [{"label": {..}, "value": number, "unit": "nm"}]`, optional `log: true` | horizontal bar comparison (sizes, energies, masses, half-lives) |
| `svg` | `title`, `svg` (a complete `<svg viewBox="…">` string), `labels: {"k1": {..}, ...}`, optional `caption` | custom drawing |
| `mol` | `set`, `title`, `groups: [{label?, mols: [{name, smiles | fischer | haworth}]}]` | molecule cards (skeletal formula, Fischer or Haworth projection) |
| `plate` | `plate`, `src` (assets/plates/…svg), `size` [w,h], `vb` [x,y,w,h] (crop), `title`, `labels: {k: {..}}`, `pins: [[k, x, y], …]` (drawing units), `credit: {author, license, license_url, source}`, optional `r` (pin radius) | real anatomical illustration with numbered pins + legend |
| `graph` | `model` (see below), optional `init: {param: value}`, optional `title`, `caption` | interactive graph with sliders (assets/graphs.js) |
| `stages` | `set` (`mitosis` `meiosis` `embryo` `gitwall` `vessel` `skin`), optional `init`, `from`, `to` (stage ids) | stage slider with one drawing per stage (texts in content/stages.json, written by tools/stages_spec.py; drawings in assets/stages.js) |
| `mol3d` | `m` (model id in content/mol3d.json, written by tools/mol3d_spec.py) | rotatable 3D model with views; viewer and structures are in the optional pack packs/mol3d/ (not precached) |

### Rules for `svg`
- Self-contained: `<svg viewBox="0 0 W H" xmlns="http://www.w3.org/2000/svg">…</svg>`, only basic shapes (rect, circle, ellipse, line, polyline, polygon, path, text, g, marker/defs). No scripts, no images, no external refs, no `style` attributes with url().
- Colours: use these class names instead of fixed colours so dark mode works: `class="s"` (stroke ink, no fill), `class="f1"` (main fill), `class="f2"` (second fill), `class="f3"` (accent fill), `class="fl"` (light fill), `class="t"` (text), `class="tm"` (muted small text). You may still use stroke-width, opacity, rx, etc.
- Every word inside the drawing comes from `labels`: write `<text class="t" x=".." y=".." data-k="k1"></text>` and put `"k1": {"fr","en","de"}` in `labels`. Symbols that are the same in every language (Na⁺, ATP, 5'→3', C1) may be written directly.
- Keep it clean: ≤ 40 elements, font-size 12–16 in viewBox units around 600 wide, nothing overlapping.

### Molecules (`mol`)
Molecule sets are defined in `tools/molecules_spec.py` and written by `python3 tools/place_molecules.py` (needs `pip install rdkit`). Each SMILES carries its expected formula and, where stereochemistry matters, its expected R/S labels: the script refuses to write anything if a check fails, and stores aromatic rings in Kekulé form as drawn in the courses. Fischer: `{"top", "rows": [[left, right] | "C=O", …], "bottom"}` from C2 down. Haworth: `{"ring": "pyranose" | "furanose", "subs": [[up, down], …] from the anomeric carbon round the ring, "c1": number of the anomeric carbon}`. Each set of ≥ 4 molecules also yields "which molecule is this?" questions.

### Anatomy plates (`plate`)
Plates are not written by hand: add an entry to `tools/plates_spec.py` (source drawing from the Bioicons collection, licence, optional crop, pins with fr/en/de labels, target sections) and run `python3 tools/place_plates.py <bioicons>/static/icons`. Only openly licensed drawings (CC0, CC BY) may be used, and the credit is always shown. Place each pin on the structure itself and check it on a rendered preview; pins closer than ~2 pin radii overlap, so crop the drawing (`crop`) to enlarge dense regions such as the carpus.

### Step-by-step replay
Every `flow`, `cycle` and `timeline` gets a “Pas à pas” button in the app, which reveals the steps one at a time. Write steps as short, self-contained lines in the right order (the reader guesses the next one), and use a `cycle` whenever the last step leads back to the first.

### Interactive graphs (`graph`)
Put one right after the paragraph that introduces the curve. `init` sets the starting slider values (e.g. `{"inh": "comp"}` to open on a competitive inhibitor); the dashed curve then shows the reference situation.

| model | curve | parameters (`init` keys) |
|---|---|---|
| `mm` | Michaelis–Menten v₀ = f([S]) | `vmax`, `km`, `inh` (`none` `comp` `nonc` `unc`), `i` ([I]/Ki) |
| `lb` | Lineweaver–Burk double reciprocal | same as `mm` |
| `o2` | O₂–haemoglobin dissociation (+ myoglobin) | `ph`, `pco2`, `temp`, `bpg`, `hb` (`A` `F`) |
| `starling` | Frank–Starling: stroke volume vs EDV | `ino`, `edv` |
| `pv` | LV pressure–volume loop with ESPVR/EDPVR | `edv`, `pes`, `ees` |
| `decay` | radioactive decay, physical vs effective half-life | `tp`, `tb` |
| `att` | photon attenuation I/I₀, half-value layers | `mu`, `x` |
| `titr` | weak-acid titration by NaOH (exact pH) | `pka`, `ca` |
| `ion` | % ionised drug vs pH (stomach / intestine / plasma) | `kind` (`acid` `base`), `pka` |
| `pk` | plasma concentration after oral dosing (single / repeated) | `dose`, `f`, `vd`, `th`, `ta`, `mode` (`once` `rep`), `tau` |
| `dr` | log dose–response, partial agonist, antagonists | `ec` (log₁₀ M), `eff`, `ant` (`none` `comp` `nonc`), `b` |
| `ghk` | resting potential vs [K⁺]o: Nernst EK and Goldman Vm | `ko`, `r` (PNa/PK) |
| `aaph` | amino acid net charge vs pH, pI, dominant ionic form | `aa` |
| `ap` | action potential (Hodgkin–Huxley): threshold, refractory period, Na⁺/K⁺ blockers, [K⁺]o | `I`, `isi` (2nd stimulus, ms; 0 = none), `nab`, `kb` (% blocked), `ko` |
| `ecg` | schematic lead II ECG: rate, PR, QRS, electrolyte disorders | `hr`, `pr`, `qrs`, `ion` (`n` `hk` `lk` `hc` `lc`) |
| `wig` | Wiggers diagram: LV, aortic, LA pressures or LV volume, valve events | `view` (`p` `lo` `v`), `hr`, `ps`, `vlv` (`n` `ra`) |
| `spiro` | spirogram: lung volumes and capacities | `pat` (`n` `o` `r`), `vt` |
| `vems` | forced expiration: FEV₁, FVC, Tiffeneau ratio | `cvf`, `tau` |
| `dav` | Davenport diagram: isobars, CO₂ equilibration lines, patient point | `pco2`, `be` (base excess), `ps` (p*) |

`tools/place_graphs.py` lists where the current graphs are placed (re-running it is harmless). A new model must be added to `assets/graphs.js` and to `GRAPH_MODELS` in `tools/validate_lesson.py`.

## Size guide
About 1 section per source section. Text volume roughly 0.5–0.8× the French source length per language (dense, no filler). Big polys may be 15–25 sections.
