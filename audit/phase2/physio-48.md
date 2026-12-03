# physio-48
checked: 52 items solved independently (27 qcm, 10 tf, 8 order, 5 match, plus 8 calc; 2 cards read against source), 8 calcs recomputed (plus all lesson numbers: turnover 500/250 and 360/45, kPa↔mmHg pairs, kJ↔kcal, weight table sum, milk energy)

## Answer-key changes   (for EACH: item id, question in a few words, BEFORE → AFTER quoted exactly, reason)
- none (all 45 stored qcm/tf/calc keys and all order/match sequences matched my independent answers)

## Calculation fixes
- Lesson §13 "Besoins de la femme qui allaite": "≈ 2,6 MJ (630 kcal)" for 750 ml → "≈ 2,3 MJ (≈ 560 kcal) à 3,1 MJ/l" (0.75 × 3.1 = 2.325 MJ = 556 kcal); book's figure kept in an erratum callout.
- All 8 calc items recomputed in Python: answers, tolerances, units and steps correct (17; 28; 2.25; 8; 35.4 %; 37.5 %; 7 mg; 615 kcal).

## Content fixes (lesson / keypoints / explanations vs source)
- §1 contraception table, morning-after pill: "bloque fécondation et/ou implantation" → acts mainly by delaying/blocking ovulation (book's wording moved to erratum callout).
- §4 placental barrier: syncytiotrophoblast "épais" → "nappe continue de cytoplasme" (the source's "many cell layers" contradicts its own definition); item 0018 explanation aligned ("Barrière continue").
- §5 progesterone: "Selon le texte… sans précurseur venu d'ailleurs" → made from maternal LDL cholesterol, no fetal precursor needed.
- §6 key callout: chain now labelled "proposed (mainly sheep model)".
- §10 pituitary: removed "(très somatotrope)" for hPL; GH row of the table now "hPL according to the book; placental GH".
- §11 vitamin A: removed the claim that normal intake reduces mother-to-fetus HIV transmission (moved to erratum callout).
- §13 milk proteins: "caséine, α-lactalbumine et lactoglobuline" → casein + whey proteins (α-lactalbumin, lactoferrin, secretory IgA).
- §5 hCG/hPL curve SVG: week axis was non-linear (labels 10/20/35/40 unevenly spaced, hCG peak drawn near week 7); redrawn with a linear axis, hCG peak at week 10, hPL starting at week 8 and peaking at week 35, labels moved off the curves.
- Item 0046 option 0 "Il touche 1 à 3 % des grossesses." → "Le livre chiffre sa fréquence à 1–3 % des grossesses." with why noting current higher figures (key unchanged: true).
- Items 0007, 0014, 0019, 0020, 0033, 0034, 0048, 0057 (already `derived: true`): added the clause "Exemple chiffré original (pas de corrigé dans le livre)." to the explanation (fr/en/de).
- Note: the source unit contains no QCMs/exercises (self-assessment is online only), so no item can mirror a book question; no originality rewrites needed.

## Translation fixes
- none (numbers compared automatically across fr/en/de for every string — only ordinal spellings differ; medical terms spot-checked in en/de)

## Coverage (items added: id — topic)
- physio-48-0059 — pre-eclampsia severity thresholds (140/90, 160/110, 5 g/24 h), eclampsia frequency, HELLP platelet criterion (clinical vignette)
- physio-48-0060 — gestational weight gain (7–14 kg, 0.4 kg/week, fetal share, minimum for obese women, 3 kg fat store)
- Stopped at 60 items (BOOK_TASK maximum). Still taught in the lesson but not drilled: gamete viability (5 days / 24–48 h), mammary anatomy (15–20 lobes, sinuses, Montgomery glands), extra calcium/phosphate and energy needs in lactation.

## Errata added (where — error — correct version)
1. Encadré 49.1 — morning-after pill prevents fertilization and/or implantation — acts mainly by delaying/blocking ovulation, does not prevent implantation (imprecise). VERIFIED ONLINE (FIGO/ICEC statement on levonorgestrel ECP mechanism).
2. §49.3 + key terms — hCG "secreted by the zygote" — trophoblast/syncytiotrophoblast of the blastocyst, as §49.6 says (imprecise).
3. §49.4 — syncytiotrophoblast called "inner" layer like the cytotrophoblast — it is the outer layer (inconsistency). [watch-list, confirmed]
4. §49.5 — syncytiotrophoblast "contains many layers of cells" — single multinucleated sheet without cell boundaries (inconsistency).
5. §49.6 summary + key terms — hPL from week 10 / luteo-placental shift at week 10 vs body text 8 weeks / 6–8 weeks — taught as ranges 8–10 and 6–10 (inconsistency). [watch-list, confirmed]
6. §49.6 — placenta makes progesterone without any outside precursor — uses maternal LDL cholesterol; only fetal precursors are not needed (imprecise; from memory, standard endocrinology). [watch-list, confirmed]
7. §49.7 / fig. 49.13 — cortisol "known" to convert progesterone to oestrogens in the placenta — true in sheep; human placenta lacks 17α-hydroxylase and progesterone does not fall before labour (the book's fig. 49.12 caption agrees) (imprecise; from memory).
8. §49.8 — inspiratory reserve volume listed both as unchanged and as −20 % — FRC/ERV (and RV) fall, IRV does not (inconsistency). [watch-list, confirmed]
9. Encadré 49.3 — remodelled spiral arteries "low-volume" low-resistance vessels — wide, high-flow, low-resistance (imprecise).
10. §49.8 vs §49.6 — hPL "extremely somatotrophic" vs "weakly" growth-promoting — weak; pituitary GH suppression mainly due to placental GH-V (inconsistency; GH-V point from memory).
11. §49.8 + summary — gestational diabetes 1–3 % of pregnancies — outdated; France ≈ 8 % (2012), 10.8 % (2016) (imprecise). VERIFIED ONLINE (Santé publique France, "Diabète et grossesse").
12. §49.9 — normal vitamin A intake reduces mother-to-fetus HIV transmission — trials show little or no effect (imprecise). VERIFIED ONLINE (Cochrane review CD003648, 2017).
13. §49.11 summary + key terms — mature milk "rich in protein" vs table 49.3 (23 → 11 g/l) (inconsistency). [watch-list, confirmed]
14. §49.11 — lactoglobulin as one of three main breast-milk proteins — β-lactoglobulin is a cow's-milk whey protein, virtually absent from human milk (imprecise; from memory).
15. §49.11 — 750 ml mature milk = 2.6 MJ (630 kcal) vs the book's own 3.1 MJ/l → 2.3 MJ (≈ 560 kcal) (inconsistency; recomputed).
16. Tableau 49.4 — vitamin E in lactation given in μg (10–12) — should be mg, cf. table 49.2 (error, factor 1000).

## Watch-list lines rejected (reason)
- none (all 5 physio-48 lines confirmed → errata 3, 5, 6, 8, 13). derived.md lines 0007/0014/0019/0020/0033/0034/0048/0057 confirmed as own numeric examples.

## Open questions (location — options — recommendation)
- §49.9 neural tube closure "between weeks 3 and 6 of gestation" (lesson §11, item 0050) — the book counts gestation from fertilization, and closure is complete by about day 28 (end of week 4); "week 6" fits only weeks of amenorrhoea. Options: keep the book's range / add an "imprecise" erratum. Recommendation: keep as is (ambiguous counting convention), no erratum.
- Encadré 49.1 efficacy figures (condom 96 %, diaphragm 98 %, IUD 98.5 %) look like perfect-use or dated estimates and rank the diaphragm above the condom and close to the IUD; kept as the book's figures with "approx." in the table. Recommendation: leave, or add a short note that typical-use figures are lower if the coordinator wants one.
- §49.6 typo "œstol" for œstriol — trivial name typo, lesson already says œstriol; not recorded as an erratum.
- Lesson §10 paragraph still opens with the book's "1 à 3 %" for gestational diabetes, immediately followed by the erratum callout; the lesson summary line and keypoint-level mentions also keep the book's figure. Recommendation: acceptable (book's statement visible + correction adjacent).

## Third pass (blind solve of all new/reworded items)
solved: 3 — disagreements: 0
### Answer changes (id — BEFORE → AFTER quoted exactly — reason)
none
### Items reworded for clarity (id — why)
none
### Open questions
none
