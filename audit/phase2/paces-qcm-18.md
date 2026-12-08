# paces-qcm-18
checked: 20 items solved independently (15 existing solved blind before reading keys: 8 qcm, 4 tf, 1 order shuffled, 1 match shuffled, 1 card read, 1 calc; plus the 5 added items), 3 calcs recomputed in Python (0002: 61 × log(10/100) = −61 mV; 0017: 50 MΩ × 200 pF = 10 ms; 0020: 61 × log(8/140) = −75.8 mV, baseline −94.2 mV) plus lesson and option numbers (RT/F·ln10 at 37 °C = 61.5 mV; 0008 driving forces 35 − 60 = −25 mV, 35 + 95 = +130 mV; 0019 36 L / 24 L; 0005 60 % × 1/3 = 20 %).

## Answer-key changes   (for EACH: item id, question in a few words, BEFORE → AFTER quoted exactly, reason)
- No stored key was wrong: all 15 blind answers matched the stored keys.
- Keys changed only because items were rewritten for originality (new content, new key):
  - 0001 (resting potential → ouabain-blocked pump): "correct": [0, 2, 4] → [0, 2, 3].
  - 0004 (Donnan → Na⁺/Cl⁻ distribution scenario): "correct": [0, 1, 2] → [0, 1, 2, 4].
  - 0005 (tf, interstitium holds 2/3 of water → extracellular third ≈ 20 % of weight): "answer": false → true.
  - 0007 (tf, EPSP = hyperpolarisation → −70 to −62 mV moves away from threshold): "answer": false → false (new statement).
  - 0008 (peak of AP → driving forces with E_Na +60, E_K −95, peak +35): "correct": [2] → [0, 1].
  - 0010 (AP and refractory period → stimulating an axon): "correct": [1, 2, 3] → [1, 2, 3] (same indices, new options).
  - 0012 (tf, end-plate receptor Na⁺-only → reversal near 0 mV because Na⁺ and K⁺ pass): "answer": false → true.
  - 0013 (cardiac conduction → following an excitation wave): "correct": [0, 1, 3] → [0, 1, 3] (same indices, new options).
  - 0014 (card, list the cardiomyocyte's electrical properties → why no tetanus / why it contracts as a whole): new front/back.

## Calculation fixes
- none (0002 answer, relative `tol` 0.03, unit and steps correct)

## Content fixes (lesson / keypoints / explanations vs source)
- Originality (items): 0001 mirrored QCM 168 (+174); 0004 mirrored QCM 173 (all five propositions); 0005 restated QCM 172a; 0007 restated QCM 176c; 0008 mirrored QCM 178 (same stem, all five propositions); 0010 combined QCM 167 a/c/e and 177 c/e; 0012 restated QCM 166c; 0013 mirrored QCM 179 (+171); 0014 card listed QCM 170's four propositions. All rewritten in place, same id/type/course point.
- S4 table, muscarinic row: now says it can open K⁺ channels (heart) or close them (neuronal M current) — needed for the new erratum.
- S4 trap callout: nicotinic channel current reverses near 0 mV (supports 0012).
- S1 Donnan paragraph: added the Donnan product rule [Na⁺] × [Cl⁻] equal on both sides (supports 0004).
- S2 RC paragraph: added "after τ the change reaches about 63 % of its final value" (supports 0017).
- Derived flags: `derived: true` + the fr/en/de clause on 0001, 0002, 0004–0015 and all added items (own numbers / general knowledge; 0016's clause points to the new erratum). 0003 left underived (settled by the correction of QCM 165: equal concentrations → E_K ≈ 0).

## Translation fixes
- none (fr/en/de compared string by string; numbers compared by script across the three languages)

## Coverage (items added: id — topic)
- 0016 — acetylcholine receptors: vagal (muscarinic) vs motor end plate (nicotinic), muscarinic opening/closing of K⁺ channels, sympathetic effectors adrenergic (QCM 166)
- 0017 — calc: membrane time constant τ = RC (QCM 167b, 175b, 176b)
- 0018 — spatial vs temporal summation, IPSP, graded potentials (QCM 167d, 169)
- 0019 — body water compartments: 60 %, 2/3 intracellular, isotonic saline, ADH excess, CSF (QCM 172)
- 0020 — calc: E_K in hyperkalaemia (QCM 175d)

## Errata added (where — error — correct version)
- QCM 166, correction d (key) — the correction calls false "activation of some ACh receptors can favour closing of K⁺ channels", arguing that the receptors open when activated — that reasoning fits only the nicotinic receptor-channel; muscarinic receptors close some K⁺ channels (neuronal M current) and open others (heart), so the proposition is true. Callout added in S4. Established science (M current, from memory; not web-verified, textbook-level fact).
- Existing errata verified against the written correction text: QCM 167 d (imprecise: simultaneous stimuli called "temporal" summation) kept unchanged; QCM 169 kept, kind "error" → "key" (the correction rejects graded variation and accepts non-decremental propagation for somatic integration); QCM 176 b kept, kind "inconsistency" → "key", claim/fix/callout reworded: they cited QCM 175 as "accepting a time constant", which rests only on tick marks; they now cite the written correction of QCM 167 b (membrane time constant 1–20 ms). Each erratum has exactly one callout (S2 ×2, the S2 callout covering 167 + 169; S4 for 166).

## Errata removed (where — why)
- none

## Watch-list lines rejected (reason)
- none (no watch-list or derived.md line for this slug)

## Open questions (location — options — recommendation)
- QCM 177: the written correction says "d is false" (absolute refractory period "does not include the prepotential") but its justification (lasts until the Na⁺ channels recover) fits proposition c (descending phase) — most likely a displaced letter. Per the PACES rule no erratum; lesson and items follow the science (prepotential excluded, descending phase included). Recommendation: leave.
- QCM 173 d: the tick marks seem to accept "diffusible cations more concentrated in the interstitium", which contradicts Donnan; tick marks only, the correction text is silent → no erratum. Recommendation: leave.
- Item 0015 (ECG) shares two propositions with book QCM 180 (P wave, ST segment) among five; left as is. Recommendation: keep.

## Third pass (blind solve of all new/reworded items)
solved: 13 — disagreements: 0
### Answer changes (id — BEFORE → AFTER quoted exactly — reason)
- none
### Items reworded for clarity (id — why)
- none
### Open questions
- none
