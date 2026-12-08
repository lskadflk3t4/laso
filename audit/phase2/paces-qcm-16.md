# paces-qcm-16
checked: 16 items solved independently (8 qcm, 3 tf, 1 match, 1 order, 1 card read, 3 calc; match and order shuffled), 3 calcs recomputed (0004: 140 × 0.55 × 80 = 6.16 L/min; 0005: 300 − 180 − 3 × 0.01² × 0.25 × 60 s = 120 − 75 = 45 mL; 0014: 90 + 60/3 = 110 mmHg) plus the lesson's worked numbers (150 mL × 0.60 × 70 = 6.3 L/min; regurgitation example 3600 mL/min → 60 mL/beat → 40 mL) and the source's own QCM 126 / 133 values (4.32 L/min; 30 mL; EF 120/360 = 33 %) — 0 disagreements with the stored keys.

Scope: the unit file holds QCMs 124–136 (cardiac biophysics, with corrections) plus the statements of QCMs 137–164 (fluid mechanics), which are taught in paces-qcm-17 (checked that document covers them).

## Answer-key changes   (for EACH: item id, question in a few words, BEFORE → AFTER quoted exactly, reason)
No stored key was wrong. Keys changed only because items were rewritten for originality (new options):
- 0001 (valves during isovolumetric relaxation): "correct": [0, 1, 4] → [0, 1, 2, 4]
- 0009 (arteriolar vasodilator in heart failure): "correct": [4] → [0, 1, 3]
- 0010 (pressure-volume loop with lower contractility): "correct": [0, 2, 3] → [0, 2, 3] (same indices, new options)
- 0013 (cuff deflated from 200 mmHg, BP 135/85): "correct": [0, 2, 4] → [0, 1, 3]
- 0015 (which lesions give a systolic murmur): "correct": [0, 1, 3, 4] → [0, 1, 4, 5] (now 6 options)
- 0016 (which isolated changes raise MAP): "correct": [0, 1, 2, 3] → [0, 1, 4]

## Calculation fixes
- none (answers, units and relative tol 0.02–0.03 all correct)

## Content fixes (lesson / keypoints / explanations vs source)
- Originality: six items reused the book's own propositions with new wording. Each was rewritten in place (same id, type and course point, new stem and options):
  0001 (was QCM 135: aortic opening, both valves closed in IVC, never open together, atrial systole, start of diastole) → valve states and pressures during isovolumetric relaxation;
  0009 (was QCM 125: the same five preload/afterload/contractility options) → a clinical vasodilator scenario;
  0010 (was QCM 130: SV, EF, EDV/ESV, work) → reading the loop (end-systolic corner, width, area, edges);
  0013 (was QCMs 124/128: cuff above systolic, souffle, disappearance, viscosity) → a numeric cuff deflation 200 → 135/85 mmHg;
  0015 (was QCM 129: murmur between S2 and S1, stenosis/leak options) → which lesions give a systolic murmur, left and right heart;
  0016 (was QCM 136: HR, SV, output, arteriolar tone, blood volume) → which isolated changes raise MAP (incl. haemorrhage, vasodilatation as traps).
- Derived flags: `derived: true` + fr/en/de clause on 0001, 0002, 0004, 0005, 0006, 0007, 0009, 0010, 0011, 0014, 0015, 0016 (and the new 0017–0019). Left underived because a written correction settles them: 0003 (QCM 129 b: sounds are always closures), 0008 (QCM 131 c: unchanged lower edge = unchanged compliance), 0012 (QCM 134 c: hypertrophy lowers compliance), 0013 (QCM 124 a/b/d/e).
- Cuff diagram (section 5 svg): the dashed "systolic" line (y = 92) lay above the drawn wave peaks (≈ y 113), so the cuff line crossed "systolic" before reaching the pulse wave, and the shaded "sounds" band started too early. Systolic line moved to y = 113, diastolic to y = 192 (wave troughs), sound band now x 242–441 (where the cuff line crosses the two levels), labels moved accordingly.

## Translation fixes
- 0014 steps (de): "MAP = 90 + 60/3 = 110 mmHg" lacked the formula given in fr/en → "MAP = diastolischer Druck + (systolischer − diastolischer Druck)/3 = 90 + 60/3 = 110 mmHg".
- Script check of numbers across fr/en/de for all lesson and item strings: no other mismatch.

## Coverage (items added: id — topic)
- 0017 — calc: systemic hypertension raises ESV → SV and cardiac output fall (120/50 → 120/65 mL at 70/min: 4.9 → 3.85 L/min) (QCM 132 theme)
- 0018 — qcm: mechanical work W_M vs wall-tension work W_T, afterload (PAH) raises both, Laplace in a dilated ventricle (QCM 134 theme)
- 0019 — card: valve events bounding ventricular systole and its two phases (QCM 127 theme)

## Errata added (where — error — correct version)
- none new. Existing errata verified against the written correction text and kept unchanged:
  - QCM 125, correction a — says raised preload increases SV while work decreases → SV and work both increase; only lower afterload raises SV while unloading the heart (error). One callout, section 4.
  - QCM 130, corrections c and d — say EDV and ESV both decrease in ischaemia (d is even marked false while its justification says ESV decreases) → ESV increases; EDV does not fall with an isolated drop in contractility (error). One callout, section 4.

## Errata removed (where — why)
- none

## Watch-list lines rejected (reason)
- none (no watch-list or derived.md line for this slug)

## Open questions (location — options — recommendation)
- QCM 128 e (cuff vs direct measurement) — the book marks "the indirect method underestimates systolic pressure" false and justifies it by "it underestimates diastolic pressure". Studies usually report the auscultatory method reading systolic somewhat lower and diastolic (phase IV) higher than intra-arterial values, but the bias varies between studies and with Korotkoff phase IV vs V. Options: add an erratum (imprecise) or leave it. Recommendation: leave it (not clearly wrong; not taught in the lesson or tested by items). This is from memory, not checked online.
- QCM 134, correction b — describes the long-term RV response to PAH as wall "dilatation" (pressure overload first causes hypertrophy; dilatation comes later, at decompensation). The lesson already says "hypertrophy then dilatation". Options: erratum (imprecise) or nothing. Recommendation: nothing; the wording is loose rather than wrong.

## Third pass (blind solve of all new/reworded items)
solved: 9 — disagreements: 0
### Answer changes (id — BEFORE → AFTER quoted exactly — reason)
none
### Items reworded for clarity (id — why)
none
### Open questions
none
