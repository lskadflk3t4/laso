# biophysique-27
checked: 31 items solved independently (26 qcm/tf/order/match/calc + 3 cards checked), 9 calcs recomputed (6 item calcs + book exercises 27-2/27-3 regression and interpolation, lesson formulas 27-1…27-3)

Blind-solve diff: 1 mismatch (0009, R₂₁) — my own slip; stored answer [1] "flux from 1 to 2" matches the source convention Rᵢⱼ = flow from j to i. No key change.

## Answer-key changes
- biophysique-27-0019 (calc, logit of an assay standard) — rewritten for originality (it reused the book's B₀ = 26 500 cpm from exercise 27-2) and the log base is now stated in the prompt. Answer BEFORE `1.386` (tol 0.03, B = 21 200, B₀ = 26 500) → AFTER `1.099` (tol 0.02, B = 13 500, B₀ = 18 000, ln 3). Reason: new numbers; the book's text uses ln, its exercise answer uses log₁₀, so the base must be explicit.

## Calculation fixes
- none (0006 Δ30 = 0.375, 0007 = 6 %, 0012 = 15 L, 0013 = 160 mmol/j, 0028 = 8 %, 0029 = 0.5 % all recomputed and correct; book ex. 27-2: regression gives 3.64 pM vs book's 3.7, a graphical reading, acceptable; ex. 27-3: book's 1.01 mU/L consistent with its log reading 0.0059)

## Content fixes (lesson / keypoints / explanations vs source)
- S2 Schilling list item + flow step, S10 transport-protein table: B12 absorption "jéjunum" → "iléon terminal" (fr/en/de), with erratum callout (see errata).
- S8 T3 binding scale retitled "selon l'ouvrage" + erratum callout.
- S9 fluorescence table cell: long (hundreds of µs) emission now attributed to lanthanide chelates such as europium, not to fluorescence in general.
- S9 chemiluminescence cell: "5 × 10⁻¹⁹ M vs 10⁻¹⁸ M" → "detection limit ≈ 5 × 10⁻¹⁹ mol vs 10⁻¹⁸ mol" (the existing erratum on this point lacked its callout; callout added).
- Item 0010 (tf, flux balance) rewritten in place for originality: it restated the book's exercise 27-1b question almost word for word. New: concrete chain 1 → 2 → 3, claim "R₁₀ = R₀₁ for compartment 1" — answer stays `false`.

## Translation fixes
- none

## Coverage (items added: id — topic)
- biophysique-27-0032 — calc, sandwich-assay calibration read on log-log axes (covers the topic of ex. 27-3 with own numbers)
- biophysique-27-0033 — qcm, methods for separating bound from free substrate
- biophysique-27-0034 — tf, B12–intrinsic factor complex absorbed in the terminal ileum (derived: true; tests the erratum)
- biophysique-27-0035 — qcm, advantages/drawbacks of non-isotopic labels

## Errata added (where — error — correct version)
- Schilling test / intrinsic factor — B12 said to be absorbed in the jejunum — absorbed in the terminal ileum; test now practically abandoned (kind error; from memory, standard physiology).
- Logit (text vs ex. 27-2 answer) — text defines logit with ln, answer uses log₁₀ — both linearise; values differ by 2.303, base must be stated (inconsistency).
- T3 binding — 40 % TBG / 35 % albumin / 25 % TBPA — TBG carries most T3, albumin most of the rest, transthyretin (TBPA) almost none (imprecise; qualitative TTR point checked online on Wikipedia "T3 hormone", rest from memory).
- Fluorescence duration — fluorescence in general said to last a few hundred µs — true only for lanthanide chelates; ordinary fluorescence ~ns (imprecise; from memory).
- Existing erratum kept, callouts added where missing: pM·L⁻¹ unit (S6 callout added); chemiluminescence "M" units (S9 callout added). Existing CV erratum verified and kept (callout already present).

## Errata removed (where — why)
- none (all 3 pre-existing errata verified against the source: CV defined via maximal deviation — yes, eq. 27-6; T3 table in "pM·L⁻¹" — yes; chemiluminescence sensitivities in "M" — yes, and inconsistent with the 10⁻¹² mol·L⁻¹ figure).

## Watch-list lines rejected (reason)
- none (no lines for this slug in phase2_watch.md or derived.md)

## Open questions (location — options — recommendation)
- none

## Third pass (blind solve of all new/reworded items)
solved: 6 — disagreements: 0
### Answer changes (id — BEFORE → AFTER quoted exactly — reason)
none
### Items reworded for clarity (id — why)
none
### Open questions
none
