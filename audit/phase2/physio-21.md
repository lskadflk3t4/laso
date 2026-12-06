# physio-21
checked: 34 items solved independently before looking at the keys (13 qcm, 6 tf, 3 order, 6 match; order and match shuffled by script; 2 cards and 3 calcs read against the source), 3 calcs recomputed with Python (41/3 = 13.67 → 14; 10/1.4 = 7.14 → 7.1; 0.86³ = 0.6356 → 63.6 %), plus the lesson's numbers (cell-type mean 17.5 %, peptide lengths). All stored qcm/tf keys and all order/match pairings matched my independent answers. The book prints no QCMs/exercises for this chapter (self-assessment is online only), so there was nothing to mirror.

## Answer-key changes   (for EACH: item id, question in a few words, BEFORE → AFTER quoted exactly, reason)
- 0003 (match, parts of the pituitary). Reason: two right-hand answers were identical ("Adénohypophyse" twice), so the pairing was ambiguous. Rewritten with five unique descriptions (same course point).
  - BEFORE prompt "Associez chaque partie à sa composante." pairs: "Pars distalis" → "Adénohypophyse"; "Pars tuberalis" → "Adénohypophyse"; "Pars nervosa" → "Neurohypophyse"; "Pars intermedia" → "Lobe intermédiaire (MSH, β-endorphine)"
  - AFTER prompt "Associez chaque partie de l’hypophyse à sa description." pairs: "Pars distalis" → "Antéhypophyse proprement dite (≈ 80 % du poids de la glande)"; "Pars tuberalis" → "Petite partie de l’adénohypophyse enroulée autour de la tige"; "Pars nervosa" → "Lobe postérieur nerveux qui stocke ocytocine et vasopressine"; "Pars intermedia" → "Lobe intermédiaire (MSH, β-endorphine)"; "Éminence médiane" → "Tissu nerveux hypothalamique où les libérines passent dans le plexus primaire". Explanation updated to match (fr/en/de).

## Calculation fixes
- none (answers, relative tol 0.02–0.05, units and step numbers correct for 0010, 0016, 0022)
- 0016 prompt now says the 1.4 mg/day is the book's value ("Selon le livre, un adulte sécrète 1,4 mg…"); answer 7.1 unchanged; explanation notes the measured 0.5–1 mg/day (linked to erratum).

## Content fixes (lesson / keypoints / explanations vs source)
- §Cells and hormones, family table: glycoprotein subunit lengths "TSH (α 89, β 112) ; FSH et LH (α 89, β 115)" → "TSH (α 92, β 112) ; FSH (α 92, β 111) ; LH (α 92, β 121)" (erratum callout keeps the book's numbers); LH targets "thèque, Leydig" → "thèque et granulosa, Leydig" (source table lists theca and granulosa).
- §GH structure: "environ 1,4 mg par jour" → "de l’ordre de 0,5 à 1 mg par jour (le livre indique 1,4 mg)" (with erratum callout).
- §Posterior pituitary: half-life "environ une minute" → "quelques minutes (le livre dit environ une minute)" in paragraph, flow diagram step, keypoint 10 and summary line 10 (with erratum callout); 0028 option E "why" updated the same way.
- §Oxytocin: typo "Les messages du sein montrent à l’hypothalamus" → "montent".
- Timeline (§GH, IGF and growth): the `date` fields were French words ("Fœtus", "0–3 ans", "3 ans – puberté", "Fin d’adolescence") shown untranslated in en/de → language-neutral ages ("< 0", "0–3", "3–15", "≈ 16–18"), stage names moved into the translated text; title gets "(années)/(years)/(Jahre)".
- 0019 explanation: "Tout ce qui menace l’approvisionnement en glucose du cerveau stimule la GH" over-generalised (sleep and amino acids are not glucose threats) → lists glucose-sparing situations, deep sleep and amino acids, and the inhibitors.
- Derived items now say so in the explanation (fr/en/de), `derived: true` kept/added: 0004 (outflow-veins step = general knowledge), 0010, 0016, 0022 (original numerical examples), 0031 and new 0035 (invented clinical cases).

## Translation fixes
- §Feedback (en): "Prolactin brakes its own secretion in an original way" → "in an unusual way" (gallicism; "original" misleads in English).
- Timeline dates untranslated in en/de (see above).
- Otherwise English and German lesson and items read in full against the French; no difference in meaning found.

## Coverage (items added: id — topic)
- 0035 — vasopressin excess: concentrated urine, low plasma osmolality, low sodium, water retention vs DI picture (qcm, derived)
- 0036 — somatostatin outside the hypothalamus: brakes insulin and glucagon (tf)
- 0037 — GH treatment in healthy elderly: lean mass ↑, fat ↓, little effect on performance (tf)

## Errata added (where — error — correct version)
- §21.3 (hypothalamic hormones; nuclei) — TRH called "hormone thyréotrope" and "thyréostimuline" — those are names of pituitary TSH; TRH = thyrolibérine (error). Callout in §Hypothalamic hormones.
- §21.3 feedback paragraph — prolactin "stimulated by TSH" — it is TRH, as Table 21.2 and the start of §21.3 say (inconsistency). Callout in §Feedback.
- §21.4 — GH diabetogenic action called "analogue à l'insuline" — it is anti-insulin, as the book itself says later; only IGFs are insulin-like (inconsistency). Callout in §GH direct effects (next to the existing trap callout).
- §21.4 — adult GH secretion ≈ 1.4 mg/day — measured adult production ≈ 0.35–0.52 mg/24 h/m² (≈ 0.5–1 mg/day); 1.4 is a high/adolescent-range value (imprecise). Verified online (JCI 1972 GH production-rate study, abstract: men 0.35 ± 0.23, women 0.52 ± 0.24 mg/24 h/m²).
- Table 21.1 — common α subunit 89 aa; FSH β and LH β both 115 aa — human α 92, FSH β 111, LH β 121, TSH β 112 (imprecise). α = 92 verified online (Frontiers in Endocrinology 2015 review: mammalian α 92 or 96 aa); β lengths from memory.
- Fig. 21.9 caption — "β-lipoprotéine" — β-lipotropine (β-LPH, 91 aa) (error; caption text, not OCR picture text).
- §21.8 — oxytocin/vasopressin blood half-life ≈ 1 min — measured in humans ≈ 3–6 min (imprecise). Verified online (Fabian et al. 1969, PMC1351579: oxytocin 3.2–4.8 min, AVP/LVP ≈ 5.5–5.7 min).

## Watch-list lines rejected (reason)
- none (all five physio-21 lines confirmed and recorded as errata; the 1.4 mg/day line was upgraded from "taught book value" to an "imprecise" erratum after checking measured production rates online)

## Open questions (location — options — recommendation)
- Table 21.1 / §21.5 — prolactin given as 198 aa and POMC (pre-pro) as 265 aa; human mature PRL is usually given as 199 aa and human pre-POMC as 267 aa (265 is the bovine figure) — options: add "imprecise" errata or keep — recommendation: keep (textbooks vary; not checked online; no item depends on them).
- §21.7 — α subunit described as the "effector region" activating adenylate cyclase — current view is that both subunits contact the receptor (α glycosylation matters for signalling) — the lesson already hedges ("serait"); 0007 card states it plainly — recommendation: leave as the course's teaching.

## Third pass (blind solve of all new/reworded items)
solved: 5 — disagreements: 0
### Answer changes (id — BEFORE → AFTER quoted exactly — reason)
none
### Items reworded for clarity (id — why)
none
### Open questions
none
