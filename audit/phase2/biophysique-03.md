# biophysique-03
checked: 50 items solved independently (all 33 qcm/tf + 17 calc; 3 match and 3 order solved blind with shuffled sides — all matched the stored keys), 17 item calcs + all lesson worked examples recomputed in Python (buffer 40/10 example, dissociation table, Astrup example, acute/chronic Davenport examples, metabolic-acidosis example, excess-of-fixed-acid examples, bicarbonate dosing table, dialysis case, infant case, lactic-acid dissociation) and every exercise/QCM correction of the book (Ex 3-1 to 3-8, QCM 3-1 to 3-13).
Note: the chapter opening (pH importance, water dissociation, acids/bases, pH definition) sits at the end of units/biophysique/02.md (no 03-opening.md); it was read and checked too.

## Answer-key changes
- none (all stored keys confirmed). Two items were rewritten for originality, with new keys (see Content fixes): 0055 and 0056.

## Calculation fixes
- Lesson §15 (dialysis case), fall in fixed acids: "environ 9,4 mEq/L" → "environ 9,3 mEq/L" (11.46 − 2.15 = 9.31; fr/en/de).
- Lesson §15 table (open vs closed buffers): the closed buffer was the book's own exercise composition (A⁻ 48 / AH 12); replaced with A⁻ 40 / AH 10 and recomputed: pH 7.13, β ≈ 22; open + closed: x ≈ 1.7, pH 7.32 (7.315), β ≈ 71 (≈ 22 + 48); slope back to pH 7.40 = (19.7 − 18)/(7.315 − 7.40) ≈ − 20 (was 19.9 / − 24 with the old buffer). Bullet "60 mmol/L" → "50 mmol/L". The en column of that table used decimal commas ("2,22", "6,1 + log(18/7,2)") → decimal points.
- All 17 calc items: answer, tol (relative), units and explanation numbers correct (0006 16.56 vs 16.6, 0011 1.667 vs 1.67, 0026 26.92 vs 26.9, 0039 19.02 vs 19.0, 0062 0.631 vs 0.63 — all within tol). No change.

## Content fixes (lesson / keypoints / explanations vs source)
- Added "derived": true + clause "Réponse déduite du cours (pas de corrigé dans le livre)." (fr/en/de) to all calc items (invented numbers; watch-list line confirmed): 0002, 0005, 0006, 0010, 0011, 0014, 0022, 0026, 0029, 0037, 0039, 0045, 0050, 0051, 0057, 0059, 0062 (+ new 0066, 0068, 0067).
- 0047: "derived": true + clause that the breathing type (Kussmaul) comes from general medical knowledge, the book saying Cheyne-Stokes (see erratum).
- Originality rewrites (same ids/types/course point):
  - 0055 (standard bicarbonate) mirrored the book's QCM 3-6…3-10 propositions → rewritten as a case (COPD patient pH 7.36, PCO2 62, HCO₃⁻ ≈ 34, equilibrated at 40 mmHg; standard bicarbonate ≈ 30 with p* = 25). Key BEFORE "[0, 1, 3]" (4 options) → AFTER "[0, 1, 3]" (5 new options: slide along own line to alkaline pH ✓, std bicarbonate > 24 ✓, equals actual 34 ✗, pure acute hypercapnia → ≈ 24 ✓, gap measures respiratory component ✗).
  - 0056 (CO₂ total vs bicarbonate) mirrored the book's QCM 3-11…3-13 → rewritten with concrete situations. Key BEFORE "[0, 1]" (4 options) → AFTER "[0, 1, 3]" (5 new options: compensated chronic resp. alkalosis ✓, uncompensated metabolic acidosis equal ✓, compensated metabolic acidosis smaller ✗, mixed acidosis CO₂ total ↑ with normal HCO₃⁻ ✓, mixed always larger ✗).
  - 0058: closed buffer 48/12 (book's numbers) → 40/10 in options 1 and 2; key unchanged [1].
- Formula note in §2 no longer carries the Hasselbach remark (moved into its own erratum callout).

## Translation fixes
- §15 table en column: decimal commas → points (see above). Otherwise fr/en/de checked (numbers compared programmatically across languages; DE items and summary read): no meaning differences.

## Coverage (items added: id — topic)
- 0065 — venous vs arterial blood: bicarbonate almost identical, implies a small fixed-acid load (book QCM 3-1/3-2 point)
- 0066 — Astrup interpolation: slope of the in vitro equilibration line from two equilibrations (Ex 3-4/3-6 point)
- 0067 — splitting a disorder into metabolic and respiratory components by equilibration at 40 mmHg (Ex 3-6 point)
- 0068 — volume of NaHCO₃ 4.2 % for a given bicarbonate dose (Ex 3-8 point)
- 0069 — base excess = − excess of fixed acids
(69 items total.)

## Errata added (where — error — correct version)
- No new erratum entries. Callouts restructured so every erratum has exactly one callout:
  - Henderson-"Hasselbach" (entry existed, no callout) → erratum callout added in §2 after the Henderson-Hasselbalch formula.
  - The combined §3 callout (lactic pKA + Ex 3-2 Q1) split into two callouts.
  - The combined §15 callout (Ex 3-3 Q4, Ex 3-8 1a, 1c, 3a) split into four callouts.

## Errata removed (where — why)
- none. All 12 existing errata verified against source and recomputed:
  Cheyne-Stokes → Kussmaul (§ compensation respiratoire, error); sign p*(pH − 7,40) vs p*(7,40 − pH) (text after fig 3-15, inconsistency); Hasselbach spelling (imprecise); 41 ± 2 nmol/L vs 10^−7.40 = 39.8 → 40 ± 2 (imprecise); fig 3-10C caption slope ΔpH/Δ[HCO₃⁻] (imprecise); QCM 3-13 correction "acidose + alcalose métaboliques" (should be metabolic + respiratory acidosis; error); Ex 3-2 Q1 pKA < 3 (correct: KA > 10, pKA < −1; key); lactic acid pKA 4.8 (real ≈ 3.86; α in water at 2 mM ≈ 0.23 vs book 0.09; error); Ex 3-3 Q4 uses 18 instead of 15 mmol/L → 25 not 30 mmHg (key); Ex 3-8 70 % vs 60 % intracellular water (inconsistency); Ex 3-8 "hyperhydratation extracellulaire" (error); Ex 3-8 molar mass g/L (imprecise).
  Lactic acid pKA 3.86 is from memory (standard value), not web-verified.

## Watch-list lines rejected (reason)
- none. The only line touching this slug ("Pre-Phase-1 calc items … biophysique-* … recompute ALL calc items") is confirmed: all calcs recomputed and flagged derived.

## Open questions (location — options — recommendation)
- §Origine des ions H⁺ — book's in vitro blood buffer formula 8.2 + 1.56 Hb (g/dL) could not be checked against an independent source (Van Slyke-type formulas in the literature use slightly different coefficients). Options: leave; add a tip. Recommendation: leave as the course's value.

## Third pass (blind solve of all new/reworded items)
solved: 8 — disagreements: 0
### Answer changes (id — BEFORE → AFTER quoted exactly — reason)
- none
### Items reworded for clarity (id — why)
- none
### Open questions
- none. (Remark: 03-0066 stored slope is negative (−21.1), matching my solve; a student who reports the buffer value β as a positive number would be marked wrong — the prompt asks for the slope, so left as is.)

- 0066 (third pass, coordinator): prompt now asks for the signed value ("Donner la valeur avec son signe") so the stored negative slope −21.1 is unambiguous; answer unchanged.
