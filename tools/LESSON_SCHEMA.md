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

### Rules for `svg`
- Self-contained: `<svg viewBox="0 0 W H" xmlns="http://www.w3.org/2000/svg">…</svg>`, only basic shapes (rect, circle, ellipse, line, polyline, polygon, path, text, g, marker/defs). No scripts, no images, no external refs, no `style` attributes with url().
- Colours: use these class names instead of fixed colours so dark mode works: `class="s"` (stroke ink, no fill), `class="f1"` (main fill), `class="f2"` (second fill), `class="f3"` (accent fill), `class="fl"` (light fill), `class="t"` (text), `class="tm"` (muted small text). You may still use stroke-width, opacity, rx, etc.
- Every word inside the drawing comes from `labels`: write `<text class="t" x=".." y=".." data-k="k1"></text>` and put `"k1": {"fr","en","de"}` in `labels`. Symbols that are the same in every language (Na⁺, ATP, 5'→3', C1) may be written directly.
- Keep it clean: ≤ 40 elements, font-size 12–16 in viewBox units around 600 wide, nothing overlapping.

## Size guide
About 1 section per source section. Text volume roughly 0.5–0.8× the French source length per language (dense, no filler). Big polys may be 15–25 sections.
