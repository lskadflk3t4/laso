# biophysique-19
checked: 22 items solved independently (all qcm/tf/order/match/card + 6 calcs; order/match solved shuffled; all matched the stored keys), 6 item calcs + 2 new calcs recomputed in Python, plus the book's exercise keys 19-1 (4443 Bq), 19-2 (25 210 s, 48.4 mSv/yr → 3.87e-5 Sv ≈ 39 µSv), 19-3 (20/2.4 = 8.3 yr) and Table 19-I percentages (0.015/3.5 = 0.43 %, 2.2 × 70 × 37 = 5 698 Bq).
Note: the source file holds chapter 18 in lines 1–540; chapter 19 is lines 541–919 plus the key at lines 1075–1107 (≈ 25 KB). No 19-opening.md exists.

## Answer-key changes
- none (all 22 stored keys confirmed).

## Calculation fixes
- none in values (0001 2.4 mSv/yr, 0002 43.8 µSv, 0010 1.25 µSv, 0011 ×8, 0013 6 mSv, 0014 8.33 yr were all correct).
- 0014 rewritten for originality (see Content fixes). BEFORE: "Combien d’années d’irradiation naturelle moyenne en France (2,4 mSv/an) faut-il pour cumuler la limite annuelle d’un travailleur de catégorie A (20 mSv) ?" answer 8.33 ans → AFTER: months of natural exposure to reach the category B limit (6 mSv): answer 30 mois (6/2.4 = 2.5 yr), tol 0.02.

## Content fixes (lesson / keypoints / explanations vs source)
- 0014 mirrored the book's exercise 19-3 (same question, same numbers). Rewritten in place, same id, type and course point (natural dose compared with a worker limit), with a new angle (category B, months).
- Added "derived": true and the clause "Réponse déduite du cours (pas de corrigé dans le livre)." (fr/en/de) to every calc with invented numbers: 0001, 0002, 0010, 0011 (half-value layer is general knowledge, not in this chapter), 0013, 0014, and the new 0023 and 0024.
- S2 breast-screening key callout: figures now marked "chiffres du livre" (fr/en/de), because they are out of date (see erratum).
- S4 zoning SVG: the French strings "> 1 mSv/an" / "> 6 mSv/an" were hard-coded in the drawing, so they showed in French in en/de. They now come from labels (t1, t6) in fr/en/de.

## Translation fixes
- S4 SVG unit labels (above). No other meaning differences found. An automatic number comparison fr/en/de found only thousand-separator differences.

## Coverage (items added: id — topic)
- 0023 — ⁴⁰K body activity from mass, abundance and half-life (original numbers: 120 g K, 0.0117 %, 1.25 × 10⁹ yr → ≈ 3 714 Bq); same notion as ex. 19-1, different data
- 0024 — DPUI: committed effective dose = coefficient × intake (3 MBq I-131 × 22 µSv/MBq = 66 µSv)
- 0025 — accident examples (human error, Poland 2001, Tokai-Mura criticality/burns, Ir-192 wire < 50 µSv, 340 mSv technician)
- 0026 — exam timing in women of childbearing age (first part of cycle)
- 0027 — order: uterine dose of exams (Table 19-V)
- 0028 — breast-screening mammography (justification, surface vs mid-thickness dose)
- 0029 — ICRP history: 1977 comparison with safe trades vs 1990 "acceptable/tolerable" risk
- 0030 — PCR missions, ANDRA, 5-yearly re-check; prefect decides on stable iodine
- 0031 — public 1 mSv limit vs regional natural variation (Clermont-Ferrand paradox)
- 0032 — pregnant worker: 2 mGy at abdomen surface, 1 mSv to the fetus
- 0033 — Fukushima toll (no ARS, 111 > 100 mSv, public < 100 mSv, indirect effects)
- 0034 — occupational disease table no. 6 (10–15 notifications per year)

## Errata added (where — error — correct version)
- § Principes de la radioprotection (cadre réglementaire) — book cites Directives 96/29 and 97/43, with ASN for enforcement and IRSN for expertise — outdated: Directive 2013/59/Euratom replaced both (transposed in France in 2018), and ASN and IRSN merged into the ASNR on 1 January 2025. kind imprecise; callout in S3. Verified online (asnr.fr; the CNRS limits sheet for the directive).
- Encadré 1 (breast screening) — book advises an annual mammogram from age 40 and gives > 40 000 cases / 11 000 deaths a year — French organised screening is every 2 years for women aged 50–74 with no particular risk; current figures ≈ 61 000 new cases (2023) and ≈ 12 000 deaths (2018). kind imprecise; callout in S2. Verified online (Santé publique France page).
- Callouts added for two existing entries that had none: exercise 19-2 key (39 mSv → 39 µSv) in S0, after the natural-irradiation table; exercise 19-3 key ("2 400 mSv/an", 50 mSv, 21 years → 2.4 mSv/yr, 20 mSv, ≈ 8.3 years) in S6, next to the limits erratum.

## Errata removed (where — why)
- none. All 7 existing errata checked and kept:
  - Table 19-I: 0.06 % should be ≈ 0.4 % (error).
  - ⁴⁰K: 37 Bq/g in the text vs ≈ 28 Bq/g in the key; reference value ≈ 31 Bq/g, confirmed by computation (inconsistency).
  - Fukushima: magnitude 8.6 and "four reactors" vs 9.0–9.1 and six units, four badly damaged (error).
  - Categories A/B defined by direct use vs by likely dose (imprecise).
  - Dose limits: public lens 15 mSv and skin 50 mSv, category B lens 45 mSv, workers' lens now 20 mSv (error). Verified online: CNRS limits sheet (pre-2018 values) and Code du travail R4451-57 (current category A criteria: > 6 mSv, > 15 mSv lens, > 150 mSv skin).
  - Exercise 19-2 key (key).
  - Exercise 19-3 key (key).
- Each erratum now has exactly one callout.

## Watch-list lines rejected (reason)
- none. The only relevant line is the general "biophysique-*: recompute all calc items / flag derived". It was confirmed and done (calcs recomputed, all 8 calc items flagged derived).

## Open questions (location — options — recommendation)
- § Tokai-Mura — chapter 19 gives doses of 9, 5 and 1.2 Gy, while chapter 18 gives 9, 5 and 1 Gy. Published estimates (IAEA) are often quoted as ≈ 16–20, 6–10 and 1–4.5 GyEq, so the book's figures may be gamma-only or older estimates. The lesson keeps the book's values. Options: (a) leave; (b) add an "imprecise" erratum. Recommendation: (a) (from memory, not web-verified).
- S2 mammography doses "≈ 15 mSv at the surface, 1 mSv at mid-thickness" are the book's loose figures (entrance doses are usually given in mGy). Kept as "according to the book". Recommendation: leave.
- S1 timeline is ordered by severity, not by date (the title says so). The renderer may expect chronological order. Recommendation: leave, or convert it to a table if the coordinator prefers.

## Third pass (blind solve of all new/reworded items)
solved: 12 — disagreements: 2
Also disagreed on biophysique-19-0025 (option 2, Tokaï-Mura deaths « de leurs brûlures »): the book says exactly « Deux d’entre eux sont décédés de leurs brûlures », so the stored answer [0, 1, 2, 4] is correct; I was wrong. No change.
### Answer changes (id — BEFORE → AFTER quoted exactly — reason)
none
### Items reworded for clarity (id — why)
- biophysique-19-0027 — independent solve (ICRP 84 typical values: IVU ≈ 1.7, lumbar CT ≈ 2.4, bone scan ≈ 4.6 mGy) gave a different order than the book's table 19-V (0.03 / 1 / 6 / 30 mGy). Answer kept (matches the book); prompt now says « Selon le tableau du livre (doses typiques, qui varient selon la technique) » and explain notes that other sources differ (fr/en/de).
### Open questions
none
