# paces-qcm-28
checked: 36 original items solved independently (16 qcm/tf/order/match/card + 20 calc; order and match solved from shuffled printouts), 20 calcs recomputed in Python (+1 new calc), plus every number of the lesson's worked examples and the book's corrections (QCM 1, 2, 7–9, 12, 14, 15, 17–20, 23, 25 remark, 26, 28–33, 35, 37, 40, 44, 46, 49–50) and all table thresholds (z, χ², F, Student)
## Answer-key changes
- none — all 36 stored keys matched my blind answers.
## Calculation fixes
- 0028 (two radiologists, expected "normal for both"): the prompt's numbers were internally inconsistent (agree normal 50 + agree abnormal 30 with marginals 60/65 would need 105 films). Prompt BEFORE: « Ils s'accordent sur « normal » pour 50 clichés et sur « anormal » pour 30. » → AFTER: « … et sur « anormal » pour 25. » (fr/en/de). Answer unchanged (39); steps BEFORE: "La concordance observée vaut (50 + 30)/100 = 80 %" → AFTER: "(50 + 25)/100 = 75 %".
- All other calc answers, tol and steps verified correct (0001 0.01 mol/L; 0002 2.5 %; 0003 3.8 cm³; 0004 0.693 h⁻¹; 0005 18.6 h; 0008 20; 0010 19.8 ‰; 0011 149; 0013 0.777; 0015 78 kg; 0016 4.87 %; 0017 1/3; 0019 9; 0024 2.40; 0026 5.0; 0029 2.5 (t15 = 2.131); 0030 W = 3.5; 0032 3.75 (t25 = 2.060); 0034 2.67).
## Content fixes (lesson / keypoints / explanations vs source)
- §Probabilités, zero-case CI paragraph: "Pour 95 %, cela donne à peu près 3/n" was imprecise (3/n is the ONE-sided 5 % bound) → "Avec un risque unilatéral de 5 %, … 3/n (« règle de trois ») ; en bilatéral à 5 %, environ 3,7/n" (fr/en/de).
- Originality rewrites (in place, same id/type/course point):
  - 0007 mirrored QCM 3 proposition by proposition (unit, n−1 vs n, aX+b, pooled series, large n) → new °C→°F conversion scenario (SD ×|a|, variance ×a², b no effect, σ_n < s, SD has a unit); key [0,2,3].
  - 0018 mirrored QCM 11a/12a/39a,d,e → emergency-department (30 %) vs general-practice (3 %) scenario; 6 options; key [0,1,4,5].
  - 0020 mirrored QCM 37a (order of tests) → TF "a confirmation test must above all be highly specific"; answer now true.
  - 0006 option 3 was QCM 28b verbatim in substance (k = −ln 0.5/T½) → "if T½ = 10 h, k ≈ 0.069 h⁻¹"; key unchanged [0,2,3].
  - 0009 option 3 was QCM 10b ("pair/impair indépendants") → "P(A ∪ B) = 2/3"; key [1] → [1,3] (consequence of the new option, not a key error).
  - 0035 option 0 was QCM 36c reworded → case-control description (start from cases/controls, look back at exposure); key unchanged.
- `derived: true` + explanation clause added: all 21 calc items ("Exemple numérique original, résultat calculé (pas de corrigé dans le livre)") and qcm/tf/order/match items built on own scenarios or general course knowledge (0006, 0007, 0009, 0012, 0014, 0018, 0021, 0022, 0023, 0025, 0027, 0031, 0035, 0038, 0039). Not flagged: 0020, 0033, 0036 (settled by explicit statements in the corrections of QCM 37, 25 remark, 45).
## Translation fixes
- none needed in existing text; all new/rewritten strings written in fr/en/de together.
## Coverage (items added: id — topic)
- 0037 — notional 1 000-person table: share of non-smokers among patients (QCM 4 topic; own numbers, answer 40 %)
- 0038 — case-control design: Se/Sp readable but PPV must be recomputed with real prevalence (QCM 12 topic)
- 0039 — reading a significant Mann-Whitney result: H₁ = authors' hypothesis, no certainty about population, non-significant ≠ equivalence, why tests exist (QCM 16, 18e, 42 topics)
## Errata added (where — error — correct version)
- QCM 25 (corrigé, out-of-exam remark) — paired test on the two techniques, t ≈ 4.12 at 24 df, called significant "même avec α = 0,0001" — t(24) two-sided thresholds are 3.745 at 0.001 and ≈ 4.65 at 0.0001 (scipy), so significant at 0.001 (p ≈ 0.0004) but not at 0.0001. Entry + erratum callout in §"Comparer des moyennes ou des variances". kind error.
## Errata verified / adjusted
- QCM 9 (corrigé): kept — the written correction computes the CI upper bound with B(90; 0.008), i.e. assumes the unknown p known (0.022 / 0.033). Exact bound (1 − pₛ)⁹⁰ = α/2 gives 0.0402 (5 %) and 0.0572 (1 %); one-sided 0.0327 / 0.0499 (recomputed). kind error → key; fix text now adds that the options "length 0.04" and "0.057 at 1 %" are therefore correct.
- QCM 13 (corrigé): kept — the written correction says option d (choosing H₁ a posteriori) "peut être considérée comme vraie"; standard methodology fixes H₁ beforehand.
- QCM 46 (corrigé): kept as inconsistency (written text uses z = 1.96 while the correction of QCM 44 uses the one-sided 1.645); recomputed n = 218.8 with the book's rounded π (book: ≈ 219) and 172.3 with 1.645. Fix text and callout now add that sizing two-sided is a common conservative convention but should be stated.
## Errata removed (where — why)
- none
## Watch-list lines rejected (reason)
- none rejected. Line "Pre-Phase-1 calc items with invented numbers not flagged derived: paces-qcm-28 (23 calc)" confirmed and fixed; the document actually had 20 calc items (now 21), all recomputed and flagged derived.
## Open questions (location — options — recommendation)
- QCM 40 (book) — the written correction computes OR ≈ 0.58 (correct: 36×63/(77×51) = 0.578) while the tick marks point to option a "0,56"; options: (1) erratum "key", (2) nothing. Recommendation: nothing — the written text is right and the mismatch rests only on tick marks (PACES rule); our items/lesson use correct values.

## Third pass (blind solve of all new/reworded items)
solved: 10 — disagreements: 0
### Answer changes (id — BEFORE → AFTER quoted exactly — reason)
None.
### Items reworded for clarity (id — why)
None.
### Open questions
None.
