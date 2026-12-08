# paces-qcm-25
checked: 33 items solved independently (14 qcm, 4 tf, 1 order shuffled, 1 match with shuffled right-hand side, 13 calc solved before reading keys; 33/33 matched the stored keys), 13 calcs recomputed in Python (all answers, tol (relative) and units fine) + every lesson number recomputed (CI/prediction 0.16–0.24 / 0.208–0.292, n = 368.8→369, 96.04→97, Se 0.977 / Sp 0.841, z/χ² critical-value table vs scipy, t₂₀ 2.086/2.845, F(10,15) 3.06, McNemar 2.45, κ 0.659, χ² 8 / 15.15, t 2.18, cov 5 / r 0.417, regression, Wilcoxon W 5) + all of the book's own corrections recomputed (QCM 56–104).

## Answer-key changes   (for EACH: item id, question in a few words, BEFORE → AFTER quoted exactly, reason)
- none from error: all 33 stored keys matched my blind answers.
- Keys changed only because the item was rewritten for originality (new stem/options, see Content fixes):
  - 0001 point estimate — "correct": [0, 1] → [0, 1, 3]
  - 0003 CI vs prediction interval — [0, 1, 3] → [0, 1, 3] (new options)
  - 0005 variability/precision — "answer": false → true (new statement: SD doubles ⇒ 4× n)
  - 0007 type I error — [0] → [0, 2]
  - 0008 p-value — [0] → [0, 2]
  - 0011 H₀ wording — [0, 1] → [0, 1] (new setting: smoking × sex)
  - 0014 paired means — [0, 1, 2, 4] → [0, 2, 4]
  - 0016 comparing variances — [0, 2, 4] → [0, 1, 2]
  - 0017 large independent samples — [0, 1] → [0, 1, 2]
  - 0020 choice of test (cut quantitative variable) — [0, 1] → [0, 1]
  - 0023 χ² goodness of fit — [0, 2, 3] → [0, 2, 3] (new data)
  - 0024 small theoretical counts — [0, 2, 3] → [0, 2, 3] (new data/options)
  - 0028 regression — [0, 2] → [0, 2] (new data)
  - 0029 range/strength of r — "answer": false → false (new statement)
  - 0032 Wilcoxon conclusion — [0] → [0, 2, 3]

## Calculation fixes
- none (all calc answers, tolerances and units correct).

## Content fixes (lesson / keypoints / explanations vs source)
- Coverage gap in the lesson: the source tests PPV via Bayes (QCM 66–68) but the lesson never taught it. Added in S0 a paragraph (Se, Sp, PPV, 1 − PPV, dependence on prevalence) + formula block VPP = x·Se/[x·Se + (1 − x)(1 − Sp)] with own example (Se 0.90, Sp 0.95: PPV 0.82 / 0.27 / 0.035 at 20 % / 2 % / 0.2 %) and one summary line.
- S0 sample size: added the Student caveat when the n found is < 30 (book's own remark in QCM 104).
- S2: F threshold now stated as ≈ 3.06, read in the Snedecor table at 2.5 % for a two-sided 5 % test (QCM 76 point; was "about 3").
- S4: χ² goodness-of-fit example used the book's own reference distribution (45/40/10/5 % blood groups, QCM 87) → replaced by an own season example (52/38/34/36, χ² = 5.0, 3 df); added the df rule when the normal parameters are fixed by H₀ (QCM 84).
- S3: kappa example moved from "two laboratories" (book QCM 69–70 setting) to two radiologists, same own numbers.
- S5: regression example moved from weight/blood pressure (book QCM 92–93 setting) to age/creatinine clearance (a = −0.9, b = 135, 99 mL/min at 40 years); added a paragraph on the two regression lines (Y on X to predict Y, X on Y to predict X; both through the mean point; identical only if |r| = 1); key callout updated (30–70 years, no prediction at 85).
- Originality rewrites (same id/type/course point, new stem/angle), all fr/en/de: 0001 (QCM 55 propositions), 0003 (QCM 56 structure), 0005 (QCM 62 option b as TF), 0007 (QCM 63 option list), 0008 (QCM 65 option list), 0011 (QCM 78 propositions), 0014 (QCM 74 propositions), 0016 (QCM 75/76), 0017 (QCM 80–83 children BP 100/101 mmHg setting), 0018 (lab setting of QCM 69–70; numbers kept), 0020 (QCM 77: same 15/15 melanoma design and same four tests), 0023 (QCM 87 reference distribution), 0024 (QCM 91 structure), 0028 (QCM 93 propositions/setting), 0029 (QCM 93a), 0032 (QCM 108 options).
- `derived: true` + clause "Réponse déduite du cours (pas de corrigé dans le livre)." (fr/en/de) on all items built on own numbers or applications not settled by a written correction: 0002–0006, 0009, 0012–0024, 0026–0030, 0032, and all new items. Not flagged (settled by explicit statements in the corrections): 0001 (QCM 55), 0007 (QCM 63), 0008 (QCM 65/71/82), 0010 (QCM 71/82), 0011 (QCM 78/88), 0025 (QCM 96 "résultat général"), 0031 (QCM 106), 0033 (QCM 76/77/87/95/105).

## Translation fixes
- Formula exprs carried French words into en/de: "(Student à n − 2 ddl)" and "(1 ddl)" → "(ν = n − 2)" / "(ν = 1)" with ν explained in the trilingual legend.
- S1 rejection-zone SVG: tick labels "−1,96 / +1,96" were hard-coded with a decimal comma → moved to trilingual labels (en "−1.96").
- Otherwise lesson, keypoints, summary and all items read in fr/en/de: meanings agree.

## Coverage (items added: id — topic)
- 0034 — calc: 95 % prediction interval for one individual (µ ± 1.96σ) (QCM 57)
- 0035 — calc: positive predictive value via Bayes (QCM 67–68)
- 0036 — qcm: Se/Sp vs predictive values, effect of prevalence (QCM 66–68)
- 0037 — qcm: Student df n₁ + n₂ − 2 and bracketing p from the table (QCM 71)
- 0038 — calc: sample size for a mean (QCM 104)
- 0039 — tf: df of a χ² fit to a fully specified normal law (QCM 84)
- 0040 — calc: estimated (corrected) covariance n/(n − 1), sign (QCM 99)
- 0041 — qcm: χ² is two-sided, one-sided conclusion via z, z = √χ² (QCM 86 d)
- 0042 — card: κ = 0 / κ = 1 (QCM 70)
- 0043 — qcm: two regression lines, predicting X from Y (QCM 103)
All `source: gen`, `derived: true`, own numbers.

## Errata added (where — error — correct version)
- none new. Existing four verified against the written correction text and recomputed in Python:
  - QCM 57 (corrigé) — kept; the correction text states µ ± 1.96σ "soit [16; 24]" (that is µ ± σ); correct 20 ± 7.84 ≈ [12; 28] = option e. kind error → key; fix and callout now say which option should be ticked.
  - QCM 86 (corrigé) — kept; one-sided z given ≈ 3.98, recomputed 2.95 (z² = 8.71 = the book's χ²); conclusion unchanged. kind error.
  - QCM 96 (corrigé) — kept; book z ≈ 3.27 / χ² 10.70 for 5 and 17 discordant pairs; recomputed z = 12/√22 = 2.56, χ² = 6.55, p = 0.0105 ⇒ only "p < 0.02" holds, the ticked "p < 0.005" and "p < 0.01" do not. kind error → key; fix and callout say so.
  - QCM 103 (corrigé) — kept; (278.47 − 182)/1.48 = 65.2, not 62.2 (kind error). Fix/callout reworded: with the book's (inverse Y-on-X) method the answer is still "autre réponse"; added that the X-on-Y line gives ≈ 71.4 (see Open questions).

## Errata removed (where — why)
- none

## Watch-list lines rejected (reason)
- none (no lines for paces-qcm-25 in phase2_watch.md or derived.md; the generic "recompute ALL calc items" line was followed: 13/13 recomputed).

## Open questions (location — options — recommendation)
- QCM 103 key — the statement says X and Y are both random and asks to predict X from y = 182. The regression of X on Y gives 71.4 (= option a exactly, so the exam probably expected a); the book inverts the Y-on-X line and keys "autre réponse". Options: (1) keep the erratum as an arithmetic slip only (current); (2) change it to kind `key` saying the expected answer is a. Recommendation: (1) as done, with the 71.4 remark in the fix and callout — the book argues its choice of method explicitly, so calling its key wrong is a judgment call.
- QCM 82 — the statement gives the test value 3.77, the correction computes −3.74 (recomputed −3.742). Conclusion identical (p < 0.01). Recommendation: no erratum (trivial inconsistency).
- QCM 76 (corrigé) — Snedecor threshold given "≈ 3.6"; F₀.₉₇₅(12; 9) = 3.87 (F(9; 12) = 3.44). Conclusion (1.29 far below) unchanged. Recommendation: no erratum (imprecise table reading, not meaning-changing).
- QCM 87 statement — lists "group A" twice (36 and 32); the first is evidently group O. Statement typo, not correction text. Recommendation: no erratum (PACES rule: errata from correction text only; the lesson no longer uses this example).
- QCM 91 (corrigé) — conditions for the two-proportion z test checked with each p_i (all ≥ 5) while the same correction rejects the χ² because a theoretical count is 3.2; with the pooled π the z-test conditions would fail too (n₁π = 3.2). Courses differ on this. Recommendation: leave (lesson states conditions n p, n(1 − p) ≥ 5 and Fisher otherwise); no erratum.


## Third pass (blind solve of all new/reworded items)
solved: 25 — disagreements: 0
### Answer changes (id — BEFORE → AFTER quoted exactly — reason)
None.
### Items reworded for clarity (id — why)
None.
### Open questions
None.
