# paces-qcm-19
checked: 20 items solved independently (Phase 1 items: 10 qcm, 3 tf, 1 match, 6 calc; all keys agreed with my blind answers), 6 calcs + 6 lesson worked examples recomputed in Python; 12 items added (2 calcs, recomputed)

## Answer-key changes   (for EACH: item id, question in a few words, BEFORE → AFTER quoted exactly, reason)
- No key disagreed with my blind solving. Keys below changed only because the item was rewritten for originality (new stem/options, same id, type and course point):
- 0001 dialysis membrane — BEFORE `"correct": [0, 1, 3]` (cut-off / porosity / σ = 1 / (1−σ)kS / concentrating proteins) → AFTER `"correct": [0, 2, 4]` (numeric k = 0.4, S = 2 m², σ = 0.25 version). Mirrored QCM 182.
- 0004 epithelium — BEFORE `"correct": [0, 1, 2]` → AFTER `"correct": [0, 3, 4]` (Na-reabsorbing tubule angle). Mirrored QCM 183.
- 0007 tracers — BEFORE `"correct": [1, 2]` (urea / sulfate / albumin / intracellular tracer / metabolised tracer) → AFTER `"correct": [0, 1]` (which tracers measure ECV: inulin, mannitol, D₂O, albumin, ⁵¹Cr). Mirrored QCM 207.
- 0011 hypotonic infusion — BEFORE `"correct": [0, 1]` (NaCl 4.5 g/L by mistake) → AFTER `"correct": [0, 1, 3]` (2 L of 5 % glucose, glucose metabolised). Mirrored QCM 196.
- 0014 aquaporin 2 — BEFORE `"correct": [0, 2, 4]` → AFTER `"correct": [0, 1, 3]` (ADH mechanism on collecting duct). Mirrored QCM 204.
- 0015 oedema — BEFORE `"correct": [0, 2, 3, 4]` → AFTER `"correct": [0, 1, 3]` (clinical situations). Mirrored QCM 209.
- 0016 acid–base — BEFORE `"correct": [0, 2, 4]` → AFTER `"correct": [0, 1, 2]` (blood-gas reading pH 7.29 / HCO₃⁻ 15 / PCO₂ 32). Options mirrored QCM 185/200/202.
- 0018 vasoactive substances — BEFORE `"correct": [0, 2]` → AFTER `"correct": [0, 2, 3]` (origin/mechanism angle). Same 5 substances as QCM 206.
- 0019 sweating — BEFORE `"correct": [1, 3, 4]` → AFTER `"correct": [0, 2, 3]` (3 L sweat at 100 mosmol/L, free-water equivalent). Mirrored QCM 211.
- tf 0008, 0010, 0020 reworded (answers unchanged: true / false / false); they negated or restated QCM 193d, 190e, 212a.
- 0003 option 4 replaced ("initial state was not an equilibrium", = QCM 181a) by "sum [Na⁺]+[Cl⁻] lower in compartment 1" (false); key unchanged `[0, 2, 3]`.

## Calculation fixes
- none. Recomputed: 0002 = 22.5 L; 0005 = 40 L; 0006 = 1.89 L; 0009 = 2800 mmol (37 mmol/kg); 0012 = 12.5 L; 0013 = 90 g/mol; lesson examples (osmosis 6/18 L, D₂O 36 L, ⁵¹Cr 4800/2160/2640 mL, Na 16 L / 2240 mmol / 37 mmol/kg, cryoscopy 0.7 osmol/L → 46 g/mol) all correct. Tolerances (0.01–0.03 relative) fine.

## Content fixes (lesson / keypoints / explanations vs source)
- §6 Henderson–Hasselbalch note: arterial pH range 7.38–7.42 → 7.35–7.45 (mean 7.40), as in the source (QCM 185 correction).
- §6 list + keypoint/summary: "temperature, CO₂, H⁺ = Bohr effect" → Bohr effect named for CO₂/acidity only; temperature listed as a separate factor.
- §2 haematocrit trap: numbers were those of QCM 197 (4 L plasma, Ht 60 % → 10 L / 6 L) → own numbers (3.6 L, 55 % → 8 L / 4.4 L).
- §4 isotonic-loss example: numbers were those of QCM 198 (80 kg, 48/32/16 L, −2 kg) → own numbers (90 kg, 54/36/18 L, −3 kg → 15 L).
- §4 cryoscopy formula note: added that a dialysing membrane would only measure oncotic pressure (supports item 0025).
- §7: added formula Qc = FC × VES with note (sympathetic ↑, vagus ↓) for QCM 205 coverage.
- `derived: true` + clause (fr/en/de) added to 0001, 0002, 0003, 0004, 0005, 0006, 0007, 0009, 0011, 0012, 0013, 0014, 0015, 0016, 0017, 0018, 0019 and new items 0021, 0022, 0023, 0025, 0027, 0031 (own numeric examples or no written correction, e.g. QCM 206 has tick marks only).

## Translation fixes
- none (fr/en/de compared for all edited blocks and items; numbers checked across the three languages by script).

## Coverage (items added: id — topic)
- 0021 — positive Na balance at normal osmolarity = extracellular overhydration (QCM 187), derived
- 0022 — calc: mean Na concentration in cell water (QCM 191), derived
- 0023 — hypoalbuminaemia in cirrhosis: liver synthesis, oedema, haemoconcentration, buffer (QCM 194), derived
- 0024 — tf: low oncotic pressure, direct effect on glomerular filtration (QCM 194d)
- 0025 — measuring plasma osmolality: cryoscopy, semipermeable vs dialysing membrane (QCM 199), derived
- 0026 — tf: VO₂max is not measured under basal-metabolism conditions (QCM 201)
- 0027 — calc: cardiac output = FC × VES under sympathetic drive (QCM 205), derived
- 0028 — card: body water by age, sex, build (QCM 193)
- 0029 — tf: unsubtracted tracer loss overestimates volume (QCM 207c)
- 0030 — tf: Davenport buffer line (QCM 185e)
- 0031 — red cells in NaCl/urea solutions: effective osmoles (QCM 188), derived
- 0032 — tf: hydration shell vs ion size (QCM 193e)

## Errata added (where — error — correct version)
- QCM 182 corr. c — σ defined as closed-pore area over total MEMBRANE area while (1 − σ)kS is accepted — σ must be referred to the pore area (inconsistency).
- QCM 185 corr. c — exercise lactic acidosis said to contribute to cramps — abandoned idea; cramps mainly neuromuscular fatigue, lactate is a fuel (imprecise).
- QCM 204 corr. b — existing errata entry had no callout; callout added in §4 (ADH paragraph).

## Errata removed (where — why)
- none. All six pre-existing errata verified against the correction text: 181 b/e (water chemical potential; excess diffusible ions — kept), 187 c (kind imprecise → key: the correction explicitly calls "hyperhydratation globale" true), 188 b/c (kept), 194 d (fix reworded: by its own reasoning false; GFR can fall only indirectly via hypovolaemia), 204 b (kept, callout added), 210 d (kept).

## Watch-list lines rejected (reason)
- none for this slug (no lines in phase2_watch.md or derived.md).

## Open questions (location — options — recommendation)
- QCM 181 corr. a — the book says the initial state is not an equilibrium "because the membrane is permeable to osmoles"; if "initial" means the two identical NaCl solutions before the protein is added, it IS an equilibrium. Options: (a) erratum, (b) leave (stem ambiguous about what "initial" means). Recommend (b); no item now tests it.
- QCM 210 corr. c — book calls "intracellular volume can be determined with radioactive solutions" false (obtained by calculation), although the calculation uses two tracer measurements. Recommend leaving (wording-dependent); lesson says "no specific tracer, computed by difference".

## Third pass (blind solve of all new/reworded items)
solved: 24 — disagreements: 0
### Answer changes (id — BEFORE → AFTER quoted exactly — reason)
- none
### Items reworded for clarity (id — why)
- none
### Open questions
- none (minor: 0022 assumes all exchangeable Na not in the ECF is cellular, i.e. ignores bone Na; matched the stored key)
