# biophysique-06
checked: 59 items solved independently (qcm/tf/card blind; match and order shuffled), 17 calcs recomputed in Python (0006 10; 0015 1.678 mV; 0016 4.839; 0021 22.5; 0022 22.03 mV; 0026 1.44; 0029 150; 0030 2.172 mV; 0035 −29.93 mV; 0036 −66.70 mV; 0044 60 mV; 0045 −444 mV; 0049 1.6 nmol/L; 0050 3.42 mol/L; 0054 156.6; 0055 0.0186 (tol 0.08 is fine); 0056 1.589), plus 1 new calc. All tol values are relative and fine.

Lesson worked examples recomputed:
- §3 table (c = 100, c0 = 2, z* = 10: x 4.76, r 1.10, +2.48 mV, Δosm 2.95)
- §4 K₂A/KCl example (x = 27, ratio 2.33, +22.0 mV, Δosm 108)
- §6 (r = 0.935, +1.74 mV)
- §7 (−11.97 / −8.59 mV; −57.5 / −55.2 mV; −91.2 / −81.5 mV; EK −95.9, ENa +41.8)
- §11 (±0.38 % / ±0.77 %, K 4 ± 0.015)

Book answers recomputed:
- QCM 6-1: 3.9 mol/L
- Ex 6-1: 1.35 mV, x 3.90, Δosm −1.4, 3.64 kPa
- Ex 6-2: x 2.925, +95.3 mV, −292 ≈ −300 cmH₂O, ΔV 26 mL, x 3.08
- Ex 6-3: 153/109/17, A⁻ 35, C⁺ 8, r 0.946, Cl 115, Na 145, 304.5 mOsm
- Ex 6-4: −57.5 (book −59), −55.2, −91.2, −81.5
- Ex 6-5: ±0.0017 pH, 140.5, 4.015, 1.31, 133.2
## Answer-key changes
- none. All 59 stored keys matched my blind answers.
- 0053 (glass electrode / calomel: shape of ΔV against pH) was the book's QCM 6-2 with the propositions reworded (proportional / affine / logarithmic). I rewrote it in place as an original qcm on calibrating a pH meter. Stem BEFORE "On mesure le pH avec une électrode de verre et une électrode de référence au calomel à KCl saturé. La tension ΔV … en fonction du pH est :" → AFTER "Étalonnage d’un pH-mètre (électrode de verre + référence au calomel à KCl saturé) : quelles affirmations sont exactes ?". There are 5 new options (one buffer is enough if the slope is known; the voltage at pH 0 is not zero; pH 4→7 ≈ 180 mV; the reference potential depends on sample chloride; doubling [H⁺] ≈ 60 mV). Key BEFORE [1] → AFTER [0, 1, 2]. The item is now `derived: true`.
## Calculation fixes
- none
## Content fixes (lesson / keypoints / explanations vs source)
- §4 exam callout was wrong. It said that in the lesson's own K₂A | KCl example, free volumes would equalise osmolalities and keep a Donnan potential. With only diffusible ions in B, no free-volume equilibrium exists: [K⁺]A·[Cl⁻]A = [K⁺]B·[Cl⁻]B with [K⁺]A > [Cl⁻]A gives OsmA > OsmB always. I checked this algebraically: it gives v = −1.5 L, which is impossible. The callout now explains this, says that an impermeant solute is needed on both sides (as Na⁺ in B in book exercise 6-2, the case footnote 3 alludes to), and keeps the method (fr/en/de).
- Formula `expr` strings in §9, §10 and §11 contained the French word "avec". The expr is shared by all languages, so it is now replaced by ";".
- Flagged `derived: true` with the explanation clause in fr/en/de: all 18 calc items (own numbers), plus 0011 (cationic protein on both sides: an application of the sign rule), 0025 (the pairwise product form for one cation–anion pair is valid; the book only warns against generalising it) and 0053.
## Translation fixes
- the formula-expr fix above. No meaning errors found in en/de spot checks: all numbers agree across fr/en/de (automated check), and the German terms (Natriämie, Kaliämie, Elektrode zweiter Art) are fine.
## Coverage (items added)
- 0060 — osmolality difference at Donnan equilibrium with abundant KCl (calc, own numbers; exercise 6-1 point 2/5)
- 0061 — direct vs indirect potentiometry: indirect gives a value per litre of plasma (tf)
## Errata added
- No new entries. Two lesson callouts each covered two errata entries, so I split them; every one of the 10 entries now has exactly one callout:
  - §6: one callout for the 151/153 and +1.3/+1.45 mV slip, and a separate callout for "5 cmHg".
  - §7: one callout for exercise 6-4 B (c2 > c1 against β = 0.1, and −59 against −57.5 mV), and a separate callout for exercise 6-4 C (PNa/PCl and PCl = RTbCl/L where PNa/PK is meant).
## Errata removed
- none. I checked all 10 against the source:
  - Donnan/Gibbs dated 1924: the source says so. Donnan's paper is from 1911 and Gibbs died in 1903 (from memory, well established). Kept.
  - RT(z + 1)c0 with negative z: confirmed in the text. Kept.
  - "le cation A⁻": confirmed in the text. Kept.
  - Standard potentials "by convention at 20 °C" against tabulations at 25 °C: confirmed in the text. Kept (imprecise).
  - QCM 6-1 calomel "potentiel normal" 280 mV against E°(Hg₂Cl₂/Hg) ≈ 268 mV, with ≈ 280 mV belonging to the 1 M KCl calomel electrode: kept. Partly VERIFIED online (Wikipedia, Saturated calomel electrode: SCE +0.248 V at 20 °C and +0.244 V at 25 °C, 1 M KCl +0.283 V at 25 °C). The 268 mV value is from memory.
  - Exercise 6-3: 151 against 153 and +1.3 against +1.45 mV, confirmed. Kept. Note that 1.3 mV is just r rounded to 0.95.
  - Exercise 6-3: "5 cmHg" for ≈ 50 cmH₂O ≈ 3.7 cmHg, confirmed. Kept.
  - Exercise 6-4 B: c2 > c1 against β = 0.1, and −59 against −57.5 mV (recomputed), confirmed. Kept.
  - Exercise 6-4 C: PNa/PCl (statement and solution) and PCl = RTbCl/L where PK is meant, confirmed. Kept.
  - Exercise 6-5: statement Na 150 against solution 140, confirmed (150 gives ±0.58). Kept.
## Watch-list lines rejected
- none (no lines for biophysique-06; the general line "recompute ALL calc items" was applied)
## Open questions
- §12 and items 0058/0059 teach the opening of chapter 7 (resting potential, Boyle & Conway), which is cut into the end of `06.md`. Options: keep it here as an "ouverture", or move it to biophysique-07. Recommendation: keep it, and make sure biophysique-07 does not depend on it being absent.
- Minor source slips I did not log: (6-4) is called the "relation de Nernst" (it is the single-salt liquid-junction or Planck form, and the lesson already notes the book's naming); cNa = cCl is justified by "flux conservatifs" (the real reason is electroneutrality in the membrane); "Henderson-Hasselbach" is misspelt. Recommendation: no errata (no effect on what the student must know).

## Third pass (blind solve of all new/reworded items)
solved: 3 — disagreements: 0
### Answer changes (id — BEFORE → AFTER quoted exactly — reason)
- none
### Items reworded for clarity (id — why)
- none
### Open questions
- none
