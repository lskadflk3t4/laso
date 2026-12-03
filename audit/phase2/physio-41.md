# physio-41
checked: 40 items solved independently (20 qcm, 9 tf, 3 order, 6 match + 2 cards read; all stored keys matched my own answers), 12 calcs recomputed (11 existing + 1 new) plus every worked number in the lesson (Python)

Note: this chapter has no QCMs/exercises in the source (self-assessment is online only), so every answer is derived from the course text; nothing could mirror a book question except one worked example (see 0013).

## Answer-key changes   (for EACH: item id, question in a few words, BEFORE → AFTER quoted exactly, reason)
- physio-41-0013 (calc, plasma pH from HCO₃⁻ and PCO₂) — rewritten in place for originality, so the answer changed with the numbers: BEFORE prompt "Plasma : HCO₃⁻ = 24 mmol/l, PCO₂ = 40 mmHg (α = 0,03). Calculez le pH." answer `7.4` → AFTER prompt "Plasma : HCO₃⁻ = 12 mmol/l, PCO₂ = 40 mmHg (α = 0,03 mmol/l/mmHg ; pKa 6,1). Calculez le pH." answer `7.1`. Reason: the old item reproduced the book's own worked example (box 41.2: 6.1 + log(24/1.2) = 7.4) with the same numbers. Now `derived: true`.
- No stored key was wrong.

## Calculation fixes
- physio-41-0026: `unit` "mmol/j" (French abbreviation shown in all languages) → "mmol" (the prompt asks "how many mmol"). Answer 28 unchanged.
- All other calc answers/tolerances/steps verified: 0003 79.4, 0004 100, 0008 7.40, 0014 7.40, 0015 6.62, 0020 7.24, 0022 26.7, 0043 64.3, 0044 24. Lesson numbers verified (phosphate example 6.62 / pure water 3.7; open vs closed 7.39 / 7.24; the five blood-gas examples' PCO₂; scale values 20/40/100/158 nmol/l).

## Content fixes (lesson / keypoints / explanations vs source)
- §"Les quatre perturbations primaires", first paragraph: added the normal range 7.35–7.45 (≈ 45–35 nmol/l) explicitly; previously only the two thresholds were given.
- §"Évaluer l'état acidobasique", anion-gap paragraph: the text relayed the book's wrong rule behind "Selon le livre…" (gap falls in metabolic alkalosis). Rewritten so the teaching text is correct (gap rises only with unmeasured anions; roughly unchanged in metabolic alkalosis) and the book's statement moved to an erratum callout.
- §"Excrétion rénale", ammoniagenesis flow: steps 2–3 now say which nitrogen each enzyme releases (side-chain amide by glutaminase, α-amino group by glutamate dehydrogenase).
- pKa table, lactic acid comment: "totalement dissocié" → "presque totalement dissocié" (ratio ≈ 3500:1, consistent with item 0007).
- The 14 items already flagged `derived` (own numeric examples / general-knowledge distractor): added the one-clause notice to `explain` in fr/en/de.

## Translation fixes
- §"Régulation respiratoire" (de): "Die Harnsäurelast" (reads as "uric acid load") → "Die mit dem Harn ausgeschiedene Säure".
- Two `formula` blocks had French words in the language-neutral `expr`/`sym` fields, shown as-is in en/de: "Excrétion acide totale = acidité titrable + NH₄⁺" → "E(H⁺) = AT + NH₄⁺"; "Trou anionique = [cations] − ([Cl⁻] + [HCO₃⁻])" → "AG = [cations⁺] − ([Cl⁻] + [HCO₃⁻])", with trilingual legends.
- Automated fr/en/de comparison of all numbers and chemical symbols: no mismatch (two hits are harmless rewordings).

## Coverage (items added: id — topic)
- physio-41-0048 — qcm: normal-gap (hyperchloraemic) metabolic acidosis, anion-gap interpretation
- physio-41-0049 — qcm: pH thresholds, [H⁺] at 7.45, acidaemia vs acidosis
- physio-41-0050 — tf: which nitrogen glutaminase and glutamate dehydrogenase release
- physio-41-0051 — calc: dissolved CO₂ from PCO₂ in kPa (Henry's law, α = 0.225)
- physio-41-0052 — match: uncompensated disorders ↔ pH / PCO₂ / HCO₃⁻ pattern (table 41.4 topic, own wording)

## Errata added (where — error — correct version)
- §41.1, résumé 41.5, key terms — normal arterial pH given as 7.35–7.4 while alkalaemia starts above 7.45 — usual range 7.35–7.45 (inconsistency)
- Tableau 41.1 — pKa 6.8 listed under phosphoric acid H₃PO₄ — 6.8 belongs to H₂PO₄⁻/HPO₄²⁻; first pKa of H₃PO₄ ≈ 2.1 (imprecise; the acid/base cells of that row are partly garbled by conversion, but the row label is plain text)
- §41.2 after table 41.1 — "acids have pKa < 7, bases > 7" — a pKa belongs to a pair; NH₄⁺ (9.25) is an acid in the same table (imprecise)
- Encadré 41.2 — open-system plasma, pH fall stated as 0.001 — recomputed 7.401 → 7.399, i.e. ≈ 0.002 (error, minor)
- §41.4 ammonium formation — glutaminase said to remove the amino-terminal group — it hydrolyses the side-chain amide; the α-amino group goes at the glutamate dehydrogenase step (error). Not on the watch list; from general biochemistry, not checked online.
- §41.6 chronic respiratory alkalosis — type B intercalated cells placed in late distal tubule and initial inner medullary collecting duct — they are mainly in the connecting tubule and cortical collecting duct (imprecise). Not on the watch list; from memory (consistent with the Roy et al. 2015 review the chapter itself cites), not checked online.
- §41.7 and key terms — anion gap said to rise with Na⁺ loss and fall in metabolic alkalosis — with AG = Na⁺ − (Cl⁻ + HCO₃⁻), Na⁺ loss lowers it and vomiting does not reduce it; normal-gap acidosis exists with bicarbonate loss (error)
Each has a matching `erratum` callout in the section where the topic is taught.

## Watch-list lines rejected (reason)
- fig. 41.6 reference point HCO₃⁻ 26 mmol/l vs 24 elsewhere — rejected: the chapter itself gives plasma bicarbonate as 24–26 mmol/l (and 25 in table 41.2), so 26 is inside its own stated range; not an error.
- All other watch-list lines confirmed (see errata). derived.md lines confirmed; 0013 added to the derived set.

## Open questions (location — options — recommendation)
- Item 0027 (order, proximal ammoniagenesis): the last two steps (NHE3 secretion of NH₄⁺, then α-ketoglutarate metabolism with HCO₃⁻ exit) run in parallel in the cell rather than strictly in sequence — options: keep the lesson's flow order as is / merge the two steps into one. Recommendation: keep (it matches the lesson flow the student learns), left unchanged.
- pH calc items use a relative `tol` of 0.005 (≈ ± 0.04 pH unit) — options: keep / tighten to 0.002. Recommendation: keep; no distractor value falls inside the window. Left unchanged.

## Third pass (blind solve of all new/reworded items)
solved: 7 — disagreements: 0
### Answer changes (id — BEFORE → AFTER quoted exactly — reason)
- none
### Items reworded for clarity (id — why)
- none
### Open questions
- none
