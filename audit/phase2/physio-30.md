# physio-30
checked: 52 items solved independently (24 qcm, 12 tf, 6 order, 4 match, 6 calc; the 2 cards were read against the source), 7 calcs recomputed (the 6 existing + the rewritten 0003) plus every lesson number and unit conversion (mmHg↔kPa, TPR 100/5000 = 0.02 mmHg·min·ml⁻¹ = 2.67 Pa·min·ml⁻¹, 485/20 ≈ 24, 400/75 ≈ 5.3, CSF/plasma ratios, blood-volume split) with Python. The source has no questions or corrections of its own (self-assessment is online only), so every key was checked against the course text.

## Answer-key changes   (for EACH: item id, question in a few words, BEFORE → AFTER quoted exactly, reason)
- none (all 52 stored keys matched my blind answers)

## Calculation fixes
- 0003 (Poiseuille, effect of radius on flow): rewritten in place because it reproduced the book's own worked example (radius halved → flow ÷ 16). BEFORE prompt "Le rayon d'une artériole diminue de moitié… Par quel facteur le débit est-il divisé ?" answer `16`, tol 0.01 → AFTER "…son rayon augmente de 50 % (il est multiplié par 1,5). Par quel facteur le débit est-il multiplié ?" answer `5.06` (1.5⁴ = 5.0625), tol 0.02, `derived: true`.
- 0002, 0004, 0008, 0009, 0041, 0046, 0052: answers, tolerances and units confirmed (30 cm/s; 0.2; 95 mmHg; 16 mmHg·min·l⁻¹; 225 ml/min; 2400 ml/min; 4). No change.

## Content fixes (lesson / keypoints / explanations vs source)
- S14 (CSF): the ventricular pathway (lateral ventricles → interventricular foramina → 3rd ventricle → aqueduct → 4th ventricle → Magendie/Luschka → subarachnoid space) was missing from the lesson although item 0050 tests it; added a paragraph and a `flow` diagram.
- S3 "Pression veineuse": added the mean venous pressure at heart level (≈ 2 mmHg / 0.27 kPa) and the comparison with mean arterial pressure, which the lesson had dropped.
- Item 0036 option 2: "L'hypertension primaire représente environ 80 % des cas." → "L'hypertension primaire (essentielle) est de loin la forme la plus fréquente." (still correct; why/explain now give the book's 80 % next to the usual 90–95 %, see errata). Summary line on hypertension reworded the same way.
- Derived items 0002, 0003, 0004, 0008, 0009, 0039, 0041, 0046, 0048, 0052: explanation now states the answer is derived from the course (own numbers / invented case, no correction in the book); `derived: true` kept.

## Translation fixes
- Three formula blocks carried French words in `expr`, which is shown unchanged in en/de: S0 "Débit = (P artérielle − P veineuse) / R" → "Q = (Pa − Pv) / R"; S1 "… et …" → "… ; …" (+ ΔP legend); S2 "PAM ≈ P diastolique + ⅓ (P systolique − P diastolique)" → "Pm ≈ Pd + ⅓ (Ps − Pd)", each with a trilingual symbol legend.
- Otherwise none: fr/en/de compared for the lesson and items, numbers compared by script across the three languages.

## Coverage (items added: id — topic)
- 0055 — haematocrit and viscosity (polycythaemia, anaemia, altitude, R ∝ η)
- 0056 — arterial pulse wave: dicrotic wave, peripheral amplification, ageing arteries, elastic recoil, pulse pressure
- 0057 — skeletal muscle pump, valves, bed rest and deep vein thrombosis, venous innervation
- 0058 — the vasomotor fibre types and circulating adrenaline (transmitter, receptor, territory)
- 0059 — antihypertensive drugs and their classes
- 0060 — pre-eclampsia/eclampsia; cardiac and vascular consequences of chronic hypertension (hypertrophy, rarefaction)
(the document is now at the 60-item ceiling)

## Errata added (where — error — correct version)
All 12 have a matching `erratum` callout in the section where the topic is taught.
- Box 30.2 — normal adult systolic "generally < 150 mmHg" — the rest of the chapter uses 140 mmHg (inconsistency).
- §30.2 arterioles — resistances given in Pa·ml⁻¹·min⁻¹ / mmHg·ml⁻¹·min⁻¹ — correct unit is Pa·min·ml⁻¹ (pressure ÷ flow); values are right (error).
- §30.2 venous pressure — mean arterial pressure "≈ 10.3 kPa (100 mmHg)" — 100 mmHg = 13.3 kPa (error).
- §30.3 parasympathetic vasodilator nerves — ACh acts on "M2" receptors of vascular smooth muscle — classically M3 (endothelium → NO); the chapter itself gives M3 for skin (imprecise).
- §30.3 summary of extrinsic control — β-mediated dilation in muscle, liver, heart attributed to noradrenaline — it is adrenaline; noradrenaline is mainly α (inconsistency with the main text).
- §30.5 text after the stage list — systolic > 160 mmHg called "severe" — table 30.2: 160–179 = stage 2, severe ≥ 180 / ≥ 110 (inconsistency).
- §30.5 stage list — diastolic kPa conversions 85–90 = "12–12.6", 100–109 = "13.3–15.2", 110 = "15.2" — correct 11.3–12.0, 13.3–14.5, 14.7 kPa (error).
- Table 30.2, American classification — pre-2017 (JNC 7) categories — 2017 ACC/AHA: elevated 120–129/<80, stage 1 130–139 or 80–89, stage 2 ≥ 140 or ≥ 90 (imprecise/outdated). Verified online (AAFP summary of the 2017 ACC/AHA guideline).
- §30.5 primary/secondary — about 80 % primary, 20 % secondary — usually taught 90–95 % essential, 5–10 % secondary (imprecise). From memory (standard textbook figure); a web search did not return a page stating the split, so not verified online.
- §30.5 vascular causes — coarctation described as a narrowing of the aorta where it leaves the heart — typically at the aortic isthmus, distal to the left subclavian artery (imprecise).
- §30.6 skin summary and key-concept list — AV anastomoses "divert" blood to venules in the cold and "close" to lose heat — reversed; main text is right: cold → closed, heat → open (inconsistency).
- §30.6 raised intracranial pressure — sinus pressure "≈ –2 kPa or –30 mmHg" — –2 kPa = –15 mmHg, –30 mmHg = –4 kPa; only "subatmospheric" is taught (inconsistency).

## Watch-list lines rejected (reason)
- "§30.2 gravité — foot venous pressure rises ≈ 90 mmHg 'au repos'": rejected. "Au repos" here renders "standing quietly" (figure 30.7 legend says so); awkward wording, not a factual error. The lesson says "debout immobile".
- The other seven watch-list lines were confirmed and are in the errata above.

## Open questions (location — options — recommendation)
- S1 viscosity — the book says blood measured in a viscometer is about 2.5 times as viscous as water and about half that in living tissue; many references give about 3–4 for whole blood at normal haematocrit in a large tube. Options: keep the book's figure (current state) or add an "imprecise" erratum. Recommendation: keep; the figure depends on shear rate and haematocrit and the source cannot settle it.
- S9 treatment — the book proposes a β-blocker when an ACE inhibitor is not tolerated and a diuretic + ACE inhibitor/ARB as the usual start; current guidelines generally switch to an ARB and no longer favour β-blockers as an early choice. Options: leave as the book's scheme (current state, item 0059 only tests drug ↔ class) or add an "outdated" note. Recommendation: add a short note only if the coordinator wants current therapeutics in a physiology chapter; not verified online.
- S9 table — the book's table leaves a diastolic of exactly 110 mmHg unassigned (stage 2 = 100–109, severe "> 110"); the lesson writes "≥ 110". Recommendation: keep "≥ 110".

## Third pass (blind solve of all new/reworded items)
solved: 8 — disagreements: 0
### Answer changes (id — BEFORE → AFTER quoted exactly — reason)
none
### Items reworded for clarity (id — why)
none
### Open questions
none
