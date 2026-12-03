# physio-34
checked: 17 items solved independently (8 qcm, 5 tf, 2 order, 2 match; + 2 cards read against source; all stored keys agree), 8 calcs recomputed with Python (+ lesson numbers: 6/4.2/1.8 L·min⁻¹ split, own example 4.5 and 3 L·min⁻¹, 4.2/5 = 0.84, 70 %, 33/10 cm columns, kPa↔mmHg pairs, DLCO 30×7.5 = 225)

## Answer-key changes   (for EACH: item id, question in a few words, BEFORE → AFTER quoted exactly, reason)
- none

## Calculation fixes
- none in items (0001 5.6, 0002 163.6→164, 0008 12, 0009 0.25, 0010 19.596→19.6, 0013 250, 0023 0.8 confirmed; tolerances fine)
- Lesson §7 (fluid exchange) Starling formula note: BEFORE "(≈ 1,3 − (−0,5)) − (3,6 − 2,2) ≈ 1,8 − 1,4 ≈ 0,4–1 kPa selon la pression capillaire retenue" (gives 0.4, not the ≈1 kPa taught) → AFTER lower-lung example with Pc ≈ 2 kPa: 2.5 − 1.4 = 1.1 ≈ 1 kPa, consistent with the source (fr/en/de).

## Content fixes (lesson / keypoints / explanations vs source)
- §8 metabolic functions: paragraph now says "according to the book" for the near-complete removal of bradykinin / noradrenaline / PGE₁ and points to the erratum; tree label "Noradrénaline" → "Noradrénaline (en partie, ≈ 30 %)"; matching keypoint and summary line reworded (fr/en/de).
- §9 ageing table, first row: "perte d'élasticité (texte : compliance ↓)" → elastic recoil ↓ (lung compliance rather ↑), stiffer chest wall (compliance ↓) (fr/en/de).
- Item 0024 (substances removed by the lung): key unchanged [0,1,2]; stem now starts "Selon le livre / According to the book", why[1] and explain mention that noradrenaline uptake is in fact partial (erratum).
- The 9 `derived` items (8 calc + match 0012): added "Réponse déduite du cours (pas de corrigé dans le livre)." to explain (fr/en/de). The chapter prints no QCMs/exercises (self-test is online only), so there is no book key and no originality conflict; the two worked examples of the book (Bohr 3.6/5.2 %/500 mL; shunt Hb 14) are not reused — items 0002/0009/0010 have their own numbers.

## Translation fixes
- none

## Coverage (items added: id — topic)
- physio-34-0027 — hypoxic/hypercapnic pulmonary vasoconstriction, local, opposite to systemic beds (qcm, scenario)
- physio-34-0028 — fall of pulmonary vascular resistance in exercise (calc, own numbers → 0.54)
- physio-34-0029 — Starling net filtration pressure in the lung (calc, own numbers → 0.7 kPa)
- physio-34-0030 — DLO₂ = 1.23 × DLCO (calc → 246)
- physio-34-0031 — physiological shunt: bronchial ≈ 1 % + Thebesian ≈ 0.3 % (tf)
- physio-34-0032 — causes of uneven ventilation, rapid inspiration favours the apex (qcm)
- physio-34-0033 — emphysema lowers DL by loss of surface, not thickening (tf; erratum topic)
- physio-34-0034 — pulmonary pressures and Starling values (match)
All `source: gen`, `derived: true`, solved/recomputed after writing.

## Errata added (where — error — correct version)
- §34.3 — intrapleural pressure said to "decrease" from apex to base — it is most negative at the apex and less negative (higher) at the base; the book's own conclusion (lower transpulmonary pressure at the base) requires this. kind imprecise (not on the watch list)
- Box 34.2 worked shunt example — capillary O₂ content 18.3 mL·dL⁻¹ for Hb 14 at 97 % — with the book's own data 14×1.34×0.97+0.3 ≈ 18.5 → shunt ≈ 0.39 instead of 0.38 (numbers are in body text, not picture text). kind inconsistency (not on the watch list)
- §34.6 — diffusing capacity defined as volume diffusing "per second" per kPa — the book's unit and values are per minute (mL·min⁻¹·kPa⁻¹). kind inconsistency (not on the watch list)
- §34.6 — emphysema cited as thickening of alveolar membranes — loss of exchange surface; thickening is fibrosis. kind imprecise (watch list, confirmed)
- §34.8 — noradrenaline "almost completely" removed in one pass — only partial uptake (≈ 30 %); bradykinin (up to ≈ 80 %) and E prostaglandins are largely removed. kind imprecise (not on the watch list; figures from memory of standard respiratory-physiology texts (West), not verified online)
- §34.9 — lung compliance said to fall with age through loss of elasticity — loss of recoil raises lung compliance; the chest wall stiffens and total respiratory-system compliance falls. kind imprecise (watch list, confirmed)
- Legend of fig. 34.6 — residual volume "decreases" with age vs text: increases — it increases. kind inconsistency (watch list, confirmed; the legend is caption text, not picture text)
Each has a matching erratum callout in the section where the topic is taught (§2, §5, §6 ×2, §8, §9 ×2).

## Watch-list lines rejected (reason)
- none (all three confirmed)

## Open questions (location — options — recommendation)
- §34.7 mean pulmonary arterial pressure "≈ 1.5 kPa (12 mmHg)": slightly low against the book's own 25/8 mmHg (mean ≈ 14 mmHg ≈ 1.8 kPa) and 1.5 kPa = 11.3 mmHg — (a) add an "imprecise" erratum, (b) leave as rounding. Recommendation: leave; lesson keeps the book's value.
- Item 0024 keeps the book's key (noradrenaline counted as removed) under "Selon le livre" — alternative: drop noradrenaline from `correct` and follow the erratum. Recommendation: keep as is unless the coordinator prefers erratum-based keys.
- Facts possibly dated: none relied on; nothing verified online.

## Third pass (blind solve of all new/reworded items)
solved: 9 — disagreements: 1
### Answer changes (id — BEFORE → AFTER quoted exactly — reason)
- none (physio-34-0024: blind answer [0,2] vs stored [0,1,2]; the blind solver left out noradrenaline from real-world knowledge, but the stem says "Selon le livre" and §34.8 of the source lists bradykinin, noradrenaline and PGE1 → stored key is right as worded; case (a))
### Items reworded for clarity (id — why)
- none
### Open questions
- physio-34-0024: a learner who has absorbed the chapter erratum (noradrenaline ≈ 30 % only) may still tick [0,2] as the blind solver did. Options: keep the "selon le livre" key, or drop noradrenaline from `correct` and follow the erratum. Left unchanged (same open point as in the earlier pass).
