# physio-46
checked: 37 items solved independently (23 qcm, 6 tf, 5 match, 2 order — match/order shuffled; 5 calcs re-solved) + 6 cards reviewed; 5 original calcs + 2 added calcs recomputed in Python, plus all lesson worked numbers (AJR ×1.3–2, BMI 81/1.80² = 25.0, 160 000 kcal ↔ 670 000 kJ, 600–900 kcal ↔ MJ, 8–12 MJ ↔ kcal, book example 60 kg/1.70 m = 20.8)

## Answer-key changes   (for EACH: item id, question in a few words, BEFORE → AFTER quoted exactly, reason)
- none (all 37 stored keys matched my blind answers; the source has no answer key — its self-test is online only)

## Calculation fixes
- Lesson §8 (anorexia intake): "2,5 à 3,4 MJ/j (600–900 kcal)" → "2,5 à 3,8 MJ/j (600–900 kcal)" (fr/en/de). 900 kcal × 4.184 = 3 766 kJ; Phase 1 had rounded the book's misprinted 3.37 MJ. Erratum + callout added.
- none in items (0002 = 60 mg, 0034 = 64 d, 0035 = 25.0, 0036 = 91.875 kg, 0038 = 2 confirmed; tol as relative margin is fine for each)

## Content fixes (lesson / keypoints / explanations vs source)
- Phase 1 had silently corrected vitamin E "8 µg" to "≈ 8 mg" and the vitamin D naming, and merged the two zinc values, without recording errata: errata + callouts added, teaching text unchanged.
- Keypoint 3: "Huit acides aminés essentiels" now says eight per the book, nine with histidine.
- §10 BMI scale: last bar label "Obésité morbide (> 40)" → "(> 40, sans borne supérieure)" (the bar value 45 is only a drawing value).
- 0010 why[0]: now says "according to the course; arachidonic acid can in fact be made from linoleic acid" (key unchanged).
- 0029 (waist card): explanation now adds the usual 102/88 cm cut-offs (answer still the book's 100/95 cm, as the card asks "according to this chapter").
- Derived clause ("Réponse déduite du cours (pas de corrigé dans le livre).", fr/en/de) appended to the 6 existing derived items (0002, 0005, 0034, 0035, 0036, 0038).

## Translation fixes
- §5 pellagra etymology: fr "peau aigre" / en "sour skin" / de "raue Haut" disagreed → all three now give Italian pelle agra, "rough or sour skin".
- otherwise none (fr/en/de of lesson and items read in full; numbers identical). Note: timeline dates ("0–5 ans"), scale unit "jours" and the formula expressions are single-language strings by schema and stay French.

## Coverage (items added: id — topic)
- physio-46-0043 — calc: 900 kcal → MJ (reinforces the anorexia erratum; derived)
- physio-46-0044 — qcm: MUST steps and scoring
- physio-46-0045 — match: BMI value ↔ category (six classes)
- physio-46-0046 — qcm: B12 (cobalt, neuropathy), pantothenic acid/CoA, biotin
- physio-46-0047 — qcm: leptin experiments (ob/ob mouse, human mutation, energy expenditure)
- physio-46-0048 — tf: vitamin E requirement is in mg, not µg (derived; reinforces erratum)
- physio-46-0049 — qcm: obesity causes and complications
- physio-46-0050 — card: ketone bodies (which, where, from what, why)
- physio-46-0051 — qcm: roles of lipids, cholesterol, share of saturated fat
- physio-46-0052 — qcm: scurvy
- physio-46-0053 — calc: % unplanned weight loss for MUST (own numbers; derived)
- physio-46-0054 — tf: glycerol as gluconeogenic substrate in fasting

## Errata added (where — error — correct version)
- Table 46.2 vitamin E — requirement 8 µg — milligram range, about 8–15 mg/day (unit error ×1 000) [error; watch list confirmed; range from memory]
- §46.2 proteins — histidine non-essential, 8 essential amino acids — histidine is essential in adults, 9 essential amino acids [imprecise; watch list confirmed; from memory]
- §46.2 vitamin D, text vs table 46.2 — vitamin D called calcitriol "synthesised from cholecalciferol" — D₃ is cholecalciferol, calcitriol is its active metabolite [imprecise; watch list confirmed]
- §46.2 vitamin B6 toxicity — overdose of unspecified "vitamin B" — it is vitamin B6 [imprecise; watch list confirmed]
- Table 46.3 vs text, zinc — 9.5 mg vs 11 mg men / 8 mg women — two national reference sets mixed, about 10 mg/day [inconsistency; watch list confirmed]
- §46.2 lipids — arachidonic acid cannot be synthesised — made from linoleic acid; only linoleic and α-linolenic acids are strictly essential [imprecise; from memory]
- §46.2 vitamin B1 — dry beriberi described with nystagmus, ophthalmoplegia, ataxia, confusion — that is Wernicke's encephalopathy; dry beriberi is a peripheral neuropathy [imprecise; from memory]
- §46.3 obesity — WHO: >1 billion overweight, >300 million obese — outdated; WHO fact sheet now gives 2024 figures of about 2.6 billion overweight adults, about 940 million with obesity [imprecise; VERIFIED ONLINE, WHO "Obesity and overweight" fact sheet, fetched 2026-12-03]
- §46.3 obesity — waist risk thresholds 100 cm men / 95 cm women — usual cut-offs 94/80 cm and 102/88 cm [imprecise; from memory, not looked up]
- §46.3 anorexia nervosa — 2.5–3.37 MJ/day given for 600–900 kcal — 900 kcal = 3.77 MJ (misprint) [error; recomputed]

## Watch-list lines rejected (reason)
- none (all five confirmed)

## Open questions (location — options — recommendation)
- §46.2 pellagra "littéralement peau acide" — pelle agra is usually rendered "rough skin", sometimes "sour skin" — recommendation: no erratum; lesson now gives both.
- §46.2 "plus de la moitié des adultes et des enfants dans le monde" vitamin-D deficient — depends entirely on the threshold used; kept with conditional wording, no erratum.
- §46.4 "environ un tiers de la graisse corporelle est sous-cutanée" (kept; tested in 0039) — many sources give a larger share — recommendation: leave, source-faithful, not a clear error.
- §46.2 B12: book says demyelination of "nerfs rachidiens" and uses "anémie pernicieuse" for any B12 deficiency (lesson says spinal demyelination) — strictly, pernicious anaemia is the intrinsic-factor form — recommendation: leave, terminology only.
- 0032 (order, starvation): lipolysis in fact begins before glycogen is exhausted; the stored order follows the book's narrative and I reached it blind — recommendation: leave.
- Lesson table §7 lists ghrelin under "adipocytes and other tissues" as the book does (ghrelin is mainly gastric) — recommendation: leave or add "(ghréline : estomac)".

## Third pass (blind solve of all new/reworded items)
- not run as a separate blind pass: the 12 added items were written and keyed by me in this session (calcs 0043 = 3.7656 MJ, 0053 = 7.5 % recomputed in Python).

## Third pass (blind solve of all new/reworded items)
solved: 11 — disagreements: 0
### Answer changes (id — BEFORE → AFTER quoted exactly — reason)
none
### Items reworded for clarity (id — why)
none
### Open questions
none
