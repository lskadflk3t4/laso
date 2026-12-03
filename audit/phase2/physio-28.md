# physio-28
checked: 46 items solved independently (21 qcm, 15 tf, 4 order, 6 match; 7 cards read against the source), 8 calcs recomputed (+1 new calc), plus the lesson's worked numbers (EF 70/120, Fick example, 1 % imbalance example, kPa↔mmHg pairs)

## Answer-key changes   (for EACH: item id, question in a few words, BEFORE → AFTER quoted exactly, reason)
- none (all 46 stored keys matched my independent answers)

## Calculation fixes
- none (0007, 0016, 0024, 0025, 0034, 0039, 0051, 0057 recomputed with Python: answers, tolerances, units and step numbers all correct)

## Content fixes (lesson / keypoints / explanations vs source)
- 0035 (venous return QCM): stem BEFORE "Quelles situations augmentent le retour veineux et la PVC ?" → AFTER "Quelles situations augmentent le retour veineux vers le cœur droit ?" — inspiration (keyed true) raises venous return but lowers CVP, so the old stem made option 0 debatable; why[0] completed. Key unchanged.
- 0044 (treatment QCM): stem now "Selon le chapitre … trois objectifs classiques"; explanation and why[3] say the book's scheme is outdated (see erratum). Key unchanged.
- 0052: chapter label moved from "Les pressions au cours du cycle" to "Le contrôle de la fréquence cardiaque" (the point is taught in that section).
- 8 calc items (0007, 0016, 0024, 0025, 0034, 0039, 0051, 0057): explanation now states it is an original numerical example with no worked answer in the book; `derived: true` kept.
- Lesson §3 first paragraph: "À 70 bpm, un cycle dure environ 0,8 s" → "Au repos (70 à 75 bpm) …" (with erratum callout).
- Lesson §8 dilution formula: legend of C changed from "tirée de l'aire sous la courbe" to "= aire sous la courbe divisée par t"; svg label "aire → C moyenne" → "aire ÷ t = C moyenne" (with erratum callout).
- Lesson §3 svg "Pressions du cœur gauche": the aortic curve rose during isovolumic contraction (before the valve opens) and the LV curve did not meet the aortic curve at valve opening/closure. Redrawn: aortic pressure falls to 80 mmHg until opening, LV and aortic curves coincide during ejection, cross at the incisura, LV crosses atrial pressure at mitral opening.
- Lesson §5 svg PV loop: D→A (isovolumic relaxation) was slanted (volume changed 240→220); made vertical.
- Lesson §8 formula: "IC = DC / surface corporelle" → "IC = DC / SC" with SC defined in the legend (expr must be language-neutral).
- Keypoint 11 and summary line 14 (treatment): now "selon le livre : repos, diurétiques, inotropes positifs ; aujourd'hui …" (matches erratum).
- The Phase 1 lesson had silently corrected two book errors (Thebesian veins, y descent): teaching text kept correct, erratum callouts + errata entries added so the book's statement is visible.

## Translation fixes
- none (fr/en/de compared block by block for the lesson and item by item; numbers and arrows checked by script — no discrepancy in meaning)

## Coverage (items added: id — topic)
- 0061 — bradycardia / tachycardia thresholds, athlete's resting rate (qcm)
- 0062 — systolic/diastolic pressures, aorta vs pulmonary artery (match)
- 0063 — sequence of events round the pressure–volume loop (order)
- 0064 — definition of heart failure; cardiac causes: contractility / filling / emptying (qcm)
- 0065 — y descent is not due to atrial contraction (tf, linked to erratum)
- 0066 — dilution method computed from the area under the curve (calc, linked to erratum; 6 mg, 48 mg·s·l⁻¹ → 7.5 l/min)
- 0067 — definition of central venous pressure (tf)
All original (the chapter has no QCMs in print; the Fick box example 250 ml/min, 15/20 ml per 100 ml and the 1 % / 30 min example are not reused in any item).

## Errata added (where — error — correct version)
- §28.1 coronary circulation — Thebesian veins said to drain into the left ventricle — they open into all four chambers, mostly right atrium/ventricle (imprecise). Watch-list line confirmed.
- §28.3 pressure changes — 70 bpm paired with a 0.8 s cycle — 60/70 ≈ 0.86 s; 0.8 s is 75 bpm (imprecise).
- §28.3 jugular pulse — y descent placed "when atrial systole begins" — y descent follows tricuspid opening in early ventricular diastole; atrial systole = a wave (error). Watch-list line confirmed.
- §28.5 — cross-reference to a non-existent "paragraphe 28.8" — it is §28.6 (inconsistency). Watch-list line confirmed.
- Box 28.2 — mean dye concentration "given by the area under the curve", area given in mg·l⁻¹ — area is in mg·s·l⁻¹; mean C = area / t; CO = I×60/area (imprecise).
- §28.6 sympathetic stimulation — "vitesse de décroissance" of the pacemaker potential increases — it is the slope of the slow depolarisation that steepens (imprecise; contradicts the book's own preceding sentence).
- Fig. 28.15 legend — CVP "taken as left ventricular end-diastolic pressure", and 10 mmHg = 1.2 kPa — CVP is a right-sided pressure as defined in the text; 10 mmHg ≈ 1.33 kPa (inconsistency). Watch-list line confirmed. (Printed legend, not picture-text OCR.)
- §28.7 treatment principles — rest, diuretics, positive inotropes (digoxin, ouabain, dobutamine) — outdated: disease-modifying therapy of chronic HFrEF = ACE inhibitor/ARNI, beta-blocker, MRA, SGLT2 inhibitor (imprecise). Current guideline content stated FROM MEMORY (ESC 2021 HF guideline and 2023 update); one WebSearch returned only matching source titles ("four pillars of HFrEF therapy"), no page text was read, so treat as not verified online.

## Watch-list lines rejected (reason)
- none (all four lines confirmed)

## Open questions (location — options — recommendation)
- Treatment erratum: the book's treatment paragraph sits inside a `<!-- picture text -->` block in the converted source (it is legible running prose, not figure labels). Options: keep the erratum / drop it because of the "no errata from picture text alone" rule. Recommendation: keep — the passage is clearly body text mis-tagged by the converter and the lesson reproduces it.
- §28.1: the book says the pericardium "restreint le mouvement du diaphragme"; the lesson says it limits the movements of the heart. Probably a translation slip in the book (the pericardium anchors/limits the heart), but I could not settle it from the source. Options: add an erratum / leave. Recommendation: leave as is, no erratum.
- §28.7 calls the chest pain of the coronary thrombosis "angine de poitrine" (the lesson and item 0060 repeat it). Strictly, infarct pain is not angina. Options: add an "imprecise" erratum / leave. Recommendation: leave (terminology nuance beyond first-year level).
- NYHA table in the lesson pairs I/A, II/B, III/C, IV/D on the same rows although the two axes are independent (the following paragraph says so and gives II D). Options: split into two tables / leave. Recommendation: leave.

## Third pass (blind solve of all new/reworded items)
solved: 9 — disagreements: 0
### Answer changes (id — BEFORE → AFTER quoted exactly — reason)
none
### Items reworded for clarity (id — why)
none
### Open questions
none
