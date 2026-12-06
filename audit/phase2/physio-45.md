# physio-45
checked: 40 items solved independently (24 qcm, 9 tf, 4 match, 4 order; match/order shuffled; 4 calcs re-solved) + 4 cards reviewed; 7 new items solved blind after writing; 5 calcs (4 original + 1 added) and all lesson numbers recomputed in Python (portal share 1000/1400 = 71 %, 1400 ml/min = 25 % of 5.6 l/min, 10 mmHg = 1.33 kPa, 5 mmHg = 0.67 kPa, 600 kcal = 2510 kJ, 2/3 of 4.5 g = 3 g, NH₄⁺ fraction at pH 7.4 = 98.6 %, 1/0.06 ≈ 17 passes)

## Answer-key changes   (for EACH: item id, question in a few words, BEFORE → AFTER quoted exactly, reason)
- physio-45-0043 (tf, protein restriction in liver failure): statement rewritten in place (same id/type/point) because the book's advice is outdated. BEFORE "Dans l'insuffisance hépatique, on peut limiter les apports en protéines pour réduire la production d'ammoniac." answer `true` → AFTER "Selon les recommandations actuelles, il faut restreindre fortement les protéines alimentaires chez tout patient atteint d'insuffisance hépatique, afin de réduire l'ammoniac." answer `false`; explanation cites EASL 2018 (1.2–1.5 g/kg/day); `derived: true`.
- No other key changed: all 40 stored keys matched my blind answers (the chapter has no answer key — its self-test is online only).

## Calculation fixes
- physio-45-0014: pool 3 g → 1.5 g, answer 1.08 g → 0.54 g (6 cycles × 6 % × 1.5 g). The old figure (1.08 g/day lost) contradicted the chapter's ≈ 500 mg/day hepatic bile-salt synthesis that replaces faecal loss at steady state; steps/explanation now make that link.
- All other calcs confirmed (0008 = 70 %, 0017 = 18 mmol/l, 0026 = 6); tol is a relative margin and fits each.
- Lesson §2 keeps the book's "≈ 5 mmHg, 0,6 kPa" (exact 0.67 kPa; approximate, not changed).

## Content fixes (lesson / keypoints / explanations vs source)
- Phase 1 had silently corrected 4 book errors (urea→ammonia direction, HFE as hepcidin gene, oestrogen contradiction, NAPQI name) with no errata: errata + callouts added.
- §5 faecal pigment: lesson now says stercobilin mainly colours faeces, urobilin colours urine (book attributes brown colour to urobilin; erratum).
- §6 lithotripsy: "ondes ultrasonores" → extracorporeal shock-wave lithotripsy (erratum); card 0028 back + explanation updated likewise.
- §9 ammonia: "base forte" removed from teaching text → weak base, mostly NH₄⁺ at blood pH, toxicity mainly cerebral (erratum).
- §10 table: bilirubin row "non conjuguée ↑" → both fractions ↑ (erratum); urea-cycle row "troubles acide-base" → "toxic to the brain" (follows the ammonia fix).
- §10 treatment list: "limit dietary protein" → adequate protein 1.2–1.5 g/kg/day, restriction no longer recommended (erratum).
- 0021 why[2]: colour "stercobiline/urobiline" → "mainly stercobilin".
- Derived clause ("Réponse déduite du cours (pas de corrigé dans le livre).", fr/en/de) added to the 5 listed derived items (0008, 0014, 0017, 0023, 0026) and to 0043; new derived items 0047, 0048, 0050, 0051 carry it too.
- SVG §1 lobule: "artère, veine porte, canal" label ran past the 600-px viewBox and "Travées et sinusoïdes" crossed the hexagon edge → labels moved. SVG §4 gallbladder epithelium: intercellular channel widened (76 → 116 px) so its two labels no longer spill onto the cells.

## Translation fixes
- §6 formula `expr` contained French words ("et cholestérol total") shown in en/de → language-neutral "LDL : HDL < 3,5 : 1 ; Chol(total) : HDL < 5 : 1" with a trilingual `where` entry for Chol(total).
- §8 IGF-1 timeline dates "→ puberté", "puberté", "adulte" were French-only → neutral age ranges "0–2", "≈ 2–10", "≈ 10–15", "≥ 18" (stage names moved into the translated event texts; ages approximate, general knowledge).
- Otherwise none: fr/en/de of the whole lesson and all items read in full; meaning, numbers and medical terms agree.

## Coverage (items added: id — topic)
- physio-45-0045 — qcm: gross anatomy (Glisson capsule, falciform ligament, lesser omentum, gallbladder position, liver = 2 % body weight)
- physio-45-0046 — qcm: liver-damage tests (transaminases, LDH role, LFT panel, diagnostic signs of liver failure, prolonged drug action)
- physio-45-0047 — calc: 150 g glycogen → 600 kcal → 2510 kJ (derived)
- physio-45-0048 — tf: ammonia is a weak base, mostly NH₄⁺ at blood pH (derived; reinforces erratum)
- physio-45-0049 — qcm: hepatic bile properties (pH, isotonic, 600–1000 ml/day, ductal HCO₃⁻, no enzymes)
- physio-45-0050 — qcm: hepcidin 25 aa, HAMP vs HFE, low hepcidin in haemochromatosis, AR inheritance (derived; reinforces erratum)
- physio-45-0051 — qcm: neonatal jaundice, kernicterus vs hepatic encephalopathy (derived; reinforces erratum)

## Errata added (where — error — correct version)
- §45.1 introduction — liver converts urea into ammonia — reverse: ammonia → urea (book says it right in §45.8) [error; watch list confirmed]
- §45.2 — lesser omentum called a dorsal mesentery — derives from the ventral mesogastrium; the greater omentum comes from the dorsal one [error; from memory]
- §45.4 bile-acid-dependent fraction — bile salts "absorbed into blood" by cotransporters incl. "taurocholate, a transport protein" — taurocholate is a bile salt; carrier is NTCP, uptake from sinusoidal blood into hepatocytes [imprecise; from memory]
- §45.5 pigments — urobilin gives faeces their brown colour — mainly stercobilin; urobilin colours urine [imprecise; from memory]
- §45.5 cholesterol — oestrogens listed as raising cholesterol in the sentence saying they lower it — they tend to lower it [inconsistency; watch list confirmed]
- §45.5 cholesterol targets — single targets (total < 200, LDL ≤ 100, HDL ≥ 60, ratios) — ESC/EAS 2019 risk-based LDL goals < 116 / < 100 / < 70 / < 55 mg/dl [imprecise/outdated; VERIFIED ONLINE via ACC summary of the 2019 ESC/EAS guidelines, fetched 2026-12-06]
- §45.5 gallstones — lithotripsy with ultrasound waves — extracorporeal lithotripsy uses focused shock waves, ultrasound only to aim [imprecise; from memory]
- §45.6 gluconeogenesis — leucine and lysine metabolised by β-oxidation — own catabolic pathways to acetyl-CoA/acetoacetate; β-oxidation is for fatty acids [imprecise; from memory]
- §45.7 hepcidin — HFE called the hepcidin-producing gene — hepcidin is encoded by HAMP (chr 19); HFE (6p) regulates hepcidin expression [error; watch list confirmed; from memory]
- §45.8 urea synthesis — ammonia a strong base — weak base (pKa ≈ 9.2), > 98 % NH₄⁺ at pH 7.4, mainly neurotoxic [error; recomputed fraction]
- §45.8 paracetamol — metabolite "N-acétyl-p-benzoquinine" — N-acetyl-p-benzoquinone imine (NAPQI) [error]
- §45.9 liver failure — unconjugated, unbound bilirubin accumulates — both fractions rise, conjugated often predominant [imprecise; from memory]
- Key-terms list — very high bilirubin → "hepatic encephalopathy or cerebral icterus" — bilirubin brain damage is kernicterus (mainly neonates); hepatic encephalopathy is ammonia-related [imprecise; watch list confirmed]
- Key-terms list — jaundice of liver failure linked to iron recycling — it results from failed bilirubin (haem/porphyrin) excretion, not iron [imprecise]
- §45.9 treatment — restrict protein to limit ammonia — outdated; EASL 2018 advises against restriction, 1.2–1.5 g/kg/day [imprecise/outdated; VERIFIED ONLINE, EASL Clinical Practice Guidelines on nutrition in chronic liver disease, J Hepatol 2018 (PMC6657019), fetched 2026-12-06]

## Watch-list lines rejected (reason)
- §45.2 Ito (stellate) cells called antigen-presenting cells — rejected as an erratum: hepatic stellate cells have been shown to act as liver-resident antigen-presenting cells (e.g. Winau et al., Immunity 2007; from memory). The lesson already presents vitamin A/fat storage as their main role and the APC role as "the book also describes"; kept.

## Open questions (location — options — recommendation)
- §45.4 vs table 45.2 — bile volume 600–1000 ml/day in text vs 250–1100 ml/day in the table — overlapping ranges, not a clear error — recommendation: leave (lesson uses 600–1000).
- §45.6 albumin called "the smallest" plasma protein — true only among the major fractions (transthyretin, RBP are smaller) — recommendation: leave, common textbook simplification.
- §45.3 "≈ 5 mmHg (0,6 kPa)" — exact 0.67 kPa — recommendation: leave (given as approximate).

## Third pass (blind solve of all new/reworded items)
solved: 9 — disagreements: 0
### Answer changes (id — BEFORE → AFTER quoted exactly — reason)
- none
### Items reworded for clarity (id — why)
- none
### Open questions
- none
