# physio-24
checked: 37 items solved independently before looking at the keys (20 qcm, 8 tf, 5 order, 4 match; order and match shuffled by script; 5 cards read against the source), 4 calcs recomputed with Python (+2 new calcs), plus the lesson's numbers (mg/dl ↔ mmol/l, HbA1c % ↔ mmol/mol pairs of the book's table, 300 ml × 25 % = 75 g)

## Answer-key changes   (for EACH: item id, question in a few words, BEFORE → AFTER quoted exactly, reason)
- none (all stored keys matched my independent answers)

## Calculation fixes
- none (0005 = 5.5 mmol/l, 0015 = 12.5 %, 0026 = 78 g, 0029 = 300 ml recomputed; answers, relative tol 0.01–0.02, units and step numbers correct)

## Content fixes (lesson / keypoints / explanations vs source)
- Lesson §4 (insulin structure): "(≈ 5 800)" → "(Mr ≈ 5 800)" (the number had no label), fr/en/de.
- Lesson §5 (insulin receptor): "deux sous-unités β intracellulaires à activité tyrosine kinase" → β subunits span the membrane, kinase on the cytoplasmic side (with erratum callout keeping the book's wording visible).
- Lesson §4 regulators table: "incrétines : GLP-1, GLP-2, GIP (et sécrétine, CCK, gastrine)" → "incrétines : GLP-1 et GIP (le livre cite aussi GLP-2, sécrétine, CCK, gastrine)" (with erratum).
- Lesson §7 hormone table (thyroid row): "libérées en cas de stress, hypoglycémie, famine" → "selon le livre, libérées en cas de …" (with erratum).
- Lesson §12 drug table: nateglinide moved out of the sulfonylurea row into a new "Glinides (méglitinides)" row; chlorpropamide (in the source, missing from Phase 1) added to the sulfonylurea examples; the book's claim that sulfonylureas also curb hepatic glucose output added as "d'après le livre"; metformin row → mainly ↓ hepatic glucose output + better insulin sensitivity; glitazone row → PPARγ agonists (with two erratum callouts).
- Lesson §12 first paragraph: "insulines humaine, porcine ou bovine produites par génie génétique" → "insuline humaine (produite par génie génétique), parfois porcine ou bovine" (animal insulins are not recombinant; the source's wording is an ambiguous translation).
- 0036 (match, drugs): right side for Metformine BEFORE "augmente la sensibilité à l'insuline" → AFTER "diminue la production hépatique de glucose et améliore la sensibilité à l'insuline"; explanation notes the book's version. Pairing unchanged.
- Derived items now say so in the explanation (fr/en/de) and carry `derived: true`: 0004 (fatty acids = general knowledge), 0005, 0015, 0026 (own numeric examples), 0029 (own calculation from the book's values), 0016 (interpretation not in the book), 0023 (cortisol contribution not in the book).

## Translation fixes
- none (English and German lesson read in full against the French, items compared in the three languages; no difference in meaning found)

## Coverage (items added: id — topic)
- 0043 — noradrenaline: low concentration stimulates, high concentration inhibits insulin (tf)
- 0044 — growth hormone and thyroid hormones on glucose (qcm)
- 0045 — glycogen store kcal → kJ (calc, own numbers)
- 0046 — 2-h OGTT threshold mmol/l → mg/dl (calc, own numbers)
- 0047 — nateglinide is a glinide, not a sulfonylurea (tf, derived, linked to erratum)
- 0048 — gliptins, exenatide, glycated albumin, closed loop, acarbose (qcm)
- 0049 — rarer forms of diabetes, polyol pathway damage, prevalence with age, dehydration in type 2 (qcm)
- 0050 — end of insulin action: GLUT4 endocytosis (card)
The book prints no QCMs/exercises for this chapter (self-assessment is online only), so there was nothing to mirror.

## Errata added (where — error — correct version)
- §24.1 / key-terms list — normoglycaemia given as 70–125 mg/dl "= 3.5–7.5 mmol/l" and elsewhere 4–8 mmol/l — inconsistent ranges, and the conversion is off: 70–125 mg/dl ≈ 3.9–6.9 mmol/l; 3.5–7.5 mmol/l ≈ 63–135 mg/dl (inconsistency)
- §24.3 regulation of insulin secretion — GLP-2 listed among incretins — incretins are GLP-1 and GIP; GLP-2 is intestinotrophic, not insulinotropic (imprecise)
- §24.3 insulin actions — receptor β subunits called intracellular — they are transmembrane with an intracellular kinase domain (imprecise)
- §24.4 thyroid hormones — said to be released in response to starvation — prolonged fasting lowers circulating T3 (imprecise)
- §24.6 epidemiology — 422 million people with diabetes worldwide — 2014 estimate; WHO now gives about 830 million for 2022 (imprecise/outdated)
- §24.6 type 2 — identical-twin concordance almost 100 % — usually estimated around 70 % (up to ≈ 90 % lifetime) (imprecise)
- §24.6 management — nateglinide given as a sulfonylurea — it is a glinide/meglitinide (error)
- §24.6 management — biguanides and glitazones said to raise the sensitivity of insulin receptors — metformin mainly lowers hepatic glucose output (AMPK), glitazones are PPARγ agonists (imprecise)
- §24.6 management — rosiglitazone/pioglitazone presented as current — rosiglitazone withdrawn in Europe 2010, pioglitazone suspended in France 2011 (imprecise/outdated; shares one callout with the previous entry)
Verification of time-sensitive values: the WHO figure (830 million, 2022) was verified online (WHO diabetes fact sheet). The twin-concordance range, the glitazone withdrawal dates and the fasting-T3 statement are from memory, not checked online.

## Watch-list lines rejected (reason)
- none (all four physio-24 lines confirmed and recorded as errata; the sulfonylurea "reduce hepatic gluconeogenesis" part of line 2 was not made an erratum on its own — it is defensible as an indirect effect of the insulin released — and is reported in the table as the book's statement)

## Open questions (location — options — recommendation)
- §24.6 hypoglycaemia threshold — the book defines hypoglycaemia as < 2.5 mmol/l; current clinical practice uses < 3.9 mmol/l (alert) / < 3.0 mmol/l (clinically significant) in diabetics — options: add an "imprecise" erratum or keep the book's value — recommendation: keep (definitions vary by context; 0040 keys the book's value).
- §24.5 — the book gives 3–4 mmol/l before a meal but calls ≈ 4 mmol/l "slightly below the normal fasting value" — options: erratum (inconsistency) or leave — recommendation: leave, too vague to pin down.
- Keypoint 1 / summary line 1 still quote the book's 3.5–7.5 mmol/l (the erratum callout sits in §1) — recommendation: keep as the book's value.

## Third pass (blind solve of all new/reworded items)
solved: 8 — disagreements: 0
### Answer changes (id — BEFORE → AFTER quoted exactly — reason)
none
### Items reworded for clarity (id — why)
none
### Open questions
none
