# biophysique-07
checked: 60 items solved independently (qcm/tf/card blind, order and match shuffled; all 60 Phase-1 keys matched my blind answers), 11 calcs recomputed in Python (0006 −88.43 → −86.6 after rewrite; 0007 4.14 → 4.0 after rewrite; 0009 −78.65; 0016 1.5; 0017 −78.48; 0029 1250; 0034 2.5; 0037 59.87; 0038 18.02; 0045 60; 0057 30), plus 1 new calc (0061 125). All tol values are relative (0.01–0.03) and fine. Lesson numbers recomputed: §4 example −74.47 / −78.48 mV, EK −88.97 mV; §2 7 500 mmol/L; §17 (RT/F)·ln 2 = 18 mV. Book corrections recomputed: QCM 7-4 40.8 mV, QCM 7-5 −76.6 mV; exercise 7-1 (K 90, Cl 4, Na 30, A 116; quadratic 29Y²/120 − 88Y + 180, roots 2.06/362; −106.3 and −88.3 mV); exercise 7-2 (240 mOsm, K int 120, Cl int 3, A 78, Na 39, −96 mV; w = 0.908 mmol, ΔV = 0.30 L, Na ext 119.0; w = 36, ΔV = 0, −83 mV); exercise 7-3 (EK 72.1, ECl 72.8/69.1/3.63 mV); exercise 7-4 (see errata); exercise 7-5 (VNa 40.05 mV).

## Answer-key changes   (for EACH: item id, question in a few words, BEFORE → AFTER quoted exactly, reason)
- No key disagreed with my blind solving. The keys below changed only because the item was rewritten for originality (same id, type and course point):
- 0040 TTX under voltage clamp — BEFORE `"correct": [1]` (single imposed −40 mV, options "courant entrant transitoire / sortant durable / entrant durable / aucun") → AFTER `"correct": [1, 2, 3]` (fibre at −75 mV taken to −90 then −20 mV; statements on each step and on the record without TTX). The old item mirrored QCM 7-3 (same rest −70 mV, 15 mV threshold, same 4 options).
- 0052 current direction at +20 mV — BEFORE `"correct": [3]` (chloride, options "entrant/sortant conventionnel/paradoxal, nul") → AFTER `"correct": [0, 1, 3]` (potassium at the spike peak: diffusion, migration, net flux, conventional current). The old option set was QCM 7-6's.
- 0053 sodium current — BEFORE `"correct": [1]` (single instant, same option set as QCM 7-7) → AFTER `"correct": [0, 1, 2]` (Na⁺ compared at +20 mV and −85 mV).
- 0055 ion accumulated against the potential — BEFORE `"correct": [0, 1]` (anion X⁻ 20× inside, −60 mV; reworded QCM 7-2 propositions) → AFTER `"correct": [0, 1, 2, 4]` (cation M⁺ 10× inside, Vm −90 mV, EM ≈ −60 mV; passive net flux inward, active transport must be outward).
- 0060 plasma Donnan effect — BEFORE `"correct": [0, 1]` (statements matching QCM 7-1 a/e) → AFTER `"correct": [0, 1, 3]` (Na⁺ higher / Cl⁻ lower in plasma water, molar < molal, plasma not positive, Cl ratio < 1).
- 0048 synapse match: the right column had "PPSE" twice and "PPSI" twice (PHASE2_PRE rule 6). Rewritten as 5 distinct pairs: PPSE → "dépolarisation locale par hausse de PNa et de PK"; PPSI (selon le livre) → "hyperpolarisation par hausse de PK"; sommation temporelle; sommation spatiale; protéine-canal chimio-dépendante → "s’ouvre par fixation du médiateur, non par le voltage".
- 0054 parameters changed (rest −70 → −80 mV, threshold 15 → 20 mV, held at −85 → −95 mV) so it no longer reuses exercise 7-5's cell. The key `[0]` is unchanged.

## Calculation fixes
- No stored value was wrong. 0006/0007 reused the book's exercise 7-1 value VR = −88.4 mV. They now use [K⁺] 140/5 → BEFORE `"answer": -88.4` → AFTER `-86.6`, and [Cl⁻]ext 112 → BEFORE `"answer": 4.13` → AFTER `4.0`. Both were recomputed.

## Content fixes (lesson / keypoints / explanations vs source)
- §7: "s’éteint en quelques millimètres" (a distance the book does not give) → "s’éteint rapidement" (fr only; en/de already said "short distance").
- §16 voltage-clamp table: it used exercise 7-5's cell (rest −70, threshold 15, VNa +40) with nearly the same voltages. It now uses an own example: rest −80 mV, threshold = a 20 mV depolarisation, VNa ≈ +60, voltages −80/−100/−70/−20/+60. The header no longer says "seuil +15 mV", which could be read as an absolute Vm.
- §2: added a bullet on the linear plot of exp(F·VR/RT) against [K⁺]ext (slope 1/[K⁺]int, intercept from PNa/PK or PNa/(r·PK)). This is exercise 7-4's method and was not taught.
- §17: the plasma Donnan bullet now also says that diffusible cations are slightly more concentrated in plasma water (supports the rewritten 0060).
- `derived: true` + clause (fr/en/de) on 18 items: all 12 calcs (own numbers) and 0040, 0052, 0053, 0054, 0055, 0060 (own applications of the course method; the book's corrections cover different cases).

## Translation fixes
- none needed. I compared numbers across fr/en/de by script and read the de lesson for S9–S17. All edited and new strings were written in all three languages.

## Coverage (items added: id — topic)
- 0061 — calc: [K⁺]int from the slope of exp(F·Vm/RT) against [K⁺]ext (exercise 7-4 method, own numbers)
- 0062 — tf: halving [K⁺]ext shifts VR by ≈ (RT/F)·ln 2 ≈ 18 mV in the Boyle–Conway model (exercise 7-1 point)
- 0063 — qcm: skeletal myocyte (afterpotential 20 mV / 30 ms, contraction longer than the AP, length of several cm, sarcolemma similar to the neuron's)

## Errata added (where — error — correct version)
- Exercice 7-2, corrigé 3c (new) — the KCl load raises plasma K⁺ "by 40 %" — it rises from 3 to 5 mmol/L, +67 % (40 % = 2/5, relative to the final value). The conclusion stands. Callout in §17.
- Exercice 7-2, corrigés 2c et 3a (reworded) — "60 mmol/L" of NaCl (it is an amount, 60 mmol) and "[Cl⁻]int = 122" (it should be [Cl⁻]ext). Dropped the trivial question-numbering point. Callout added in §17 (there was none).
- Exercice 7-4 (kept, verified) — the exp(F·Vm/RT) table and PK/PNa = 60 need RT/F ≈ 26.7 mV (Python: Kint 159.9, r·PK/PNa 88.6, PK/PNa 59.0). With 26 mV the results are 157 / 311 / 89. Q4 uses 26, written "26 mM". Callout added in §4 (there was none).
- Exercice 7-3, corrigés 2b et 4b (two entries merged into one, verified) — the basal calculation is headed "apicale", and the corrigé uses 3.2 mV where the figure gives 2 mV. Callout added in §17 tubule (there was none).
- Kept and verified with their existing callouts: §dépolarisant ("hyperpolarisant diminue |Vm|" typo, line confirmed in source), §Synapses (ACh/NA most widespread, IPSP via K⁺ only: imprecise), §Fibres musculaires (Ca²⁺ entry rather than SR release: imprecise).
- Every one of the 7 errata now has exactly one erratum callout.

## Errata removed (where — why)
- "Exercice 7-3, corrigé 2b" was merged into "Exercice 7-3, corrigés 2b et 4b". It was not removed for being wrong; the merge just keeps one callout for one exercise.

## Watch-list lines rejected (reason)
- none specific to biophysique-07. The generic line ("pre-Phase-1 calc items not flagged derived") was confirmed and handled: all calcs were recomputed and flagged.

## Open questions (location — options — recommendation)
- §2 trap callout and item 0012: the book says that Na⁺ (the least mobile ion) is "principally responsible" for the resting potential. Standard physiology says the resting potential is mainly set by the high K⁺ permeability (VR close to EK). Options: (a) keep it as the course's statement (current), (b) add an "imprecise" erratum. Recommendation: (a). It is the book's deliberate framing, argued at length (it also rebuts "certain authors" in exercise 7-1), and it is not a factual error inside the book's diffusion-potential model. A one-line tip saying that other courses phrase it as "K⁺ permeability sets VR" could be added if the coordinator wants.
- The 07 source file also holds the first pages of chapter 8 (cardiac anatomy and conduction). I left them out of 07; they are covered by biophysique-08.

## Third pass (blind solve of all new/reworded items)
solved: 12 — disagreements: 1
### Answer changes (id — BEFORE → AFTER quoted exactly — reason)
- none (07-0063: stored [0, 2] is right; the source, myocyte section, gives the hyperpolarising after-potential as 20 mV / 30 ms, "beaucoup plus grandes" than the axon's; the blind solver was wrong)
### Items reworded for clarity (id — why)
- none
### Open questions
- none
