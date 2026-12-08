# paces-qcm-26
checked: 26 items solved independently (12 qcm, 3 tf, 1 match with shuffled right-hand side, 10 calc solved before reading keys; 26/26 matched the stored keys), 10 calcs recomputed in Python (all answers, relative tol and units fine) + every lesson number recomputed (2×2 table Se 0.80 / Sp 0.90 / accuracy 0.86, FP 10 % vs 16 %, PPV scale 4.3/33.3/65.9/81.8 %, PPV 0.333 / NPV 0.986, incidence 15 % → 1.5 %/yr, prevalence ≈ 1 %, RR 3 / RD 0.10 / PAF 0.40, pooled variance 93.9 / t −2.89 / t₄₄ 2.015, n = 84.1 → 85, n = 199.0 → 200/group, z = 2.49, z-quantiles 0.842/1.282/1.645) + the book's own corrections recomputed (QCM 112–145: VPN 0.975, Se 56/106, Sp 86/94, accuracy 0.71, PPV 0.875, z 6.71, RR 1.56, PAF 0.14, t −4.64, n 67/54, power 0.80, RR 0.80, n 553 → 1106, power 0.54, z −0.379, χ² 11.15, z 2.68).

## Answer-key changes   (for EACH: item id, question in a few words, BEFORE → AFTER quoted exactly, reason)
- none from error: all 26 stored keys matched my blind answers.
- Keys changed only because the item was rewritten for originality (new stem/options):
  - 0001 test vocabulary — "correct": [0] → [0, 2, 3]
  - 0007 which values equal 100 % — [0, 3] → [0, 1, 2] (new case: no false positives)
  - 0008 predictive value vs prevalence — "answer": true → false (now about NPV)
  - 0009 ROC / threshold — [0, 2, 3] → [0, 1, 2]
  - 0011 prevalence / incidence — [0, 3] → [0, 2, 4]
  - 0012 case-control — [0, 1, 2] → [0, 1, 3]
  - 0017 CI of RR — [0, 2, 3] → [0, 2]
  - 0018 test choice — [0] → [0, 1, 3]
  - 0019 power — [0, 1] → [0, 1, 3]
  - 0022 drug-development phases — [0, 4] → [0, 1, 2, 4]
  - 0024 non-significant trial — [0, 1] → [0, 2]
  - 0025 survival vocabulary — [0, 1, 2] → [0, 1, 2] (new dates/cases)
  - 0026 meaning of α — "answer": false → true

## Calculation fixes
- none.

## Content fixes (lesson / keypoints / explanations vs source)
- S7 trap callout used the book's QCM 138 percentages (7 % / 8 %) → own 18 % / 21 %.
- Originality rewrites (same id/type/course point, new stem/angle), fr/en/de: 0001 (QCM 110), 0007 (QCM 115 structure), 0008 (QCM 111e as TF), 0009 (QCM 116 options), 0011 (QCM 120 options), 0012 (QCM 126 option set), 0017 (QCM 132 propositions with new numbers), 0018 (QCM 130/131), 0019 (QCM 135 options), 0022 (QCM 141 options), 0024 (QCM 138, nearly the same numbers and propositions), 0025 (QCM 142 structure), 0026 (QCM 143e).
- `derived: true` + clause "Réponse déduite du cours (pas de corrigé dans le livre)." (fr/en/de) on every item built on own numbers or not settled by a written correction: 0002–0012, 0015–0026 and all new items. Not flagged: 0001 (QCM 110), 0013 (QCM 125/126 definitions), 0014 (QCM 118 correction: long-latency disease → case-control).
- Lesson otherwise checked against the source: no factual error; all mandatory notions of QCM 109–145 are taught.

## Translation fixes
- S0 formula expr used French acronyms VP/FN/VN/FP while de text uses RP/RN: added a trilingual legend (TP/FN, TN/FP; RP/FN, RN/FP).
- S1 formula legend: VPP/VPN now also given as PPV/NPV (en) and PPW/NPW (de).
- S3 formula expr was a French sentence shown unchanged in en/de ("incidence cumulée = nouveaux cas / …") → symbolic "I_c = N_nouveaux / N₀   P ≈ I × D" with a trilingual legend.
- de "aus den Augen verloren" (colloquial) → "Lost to follow-up" (svg label, list, summary).
- S2 ROC svg: right-hand labels (up to 39 characters at font 13 from x = 390) ran past the 600-unit viewBox → viewBox 660 wide, labels font 12.

## Coverage (items added: id — topic)
- 0027 — tf: a test with P(T⁺|M) = P(T⁺|M̄) is useless (QCM 109)
- 0028 — calc: share of false positives among positive tests vs 1 − Sp (QCM 112)
- 0029 — qcm: cohort advantages / drawbacks / indications (QCM 117–118)
- 0030 — qcm: RR vs risk difference, RR computable in a cohort (QCM 119, 134)
- 0031 — calc: Student with pooled variance when one group is < 30 (QCM 129)
- 0032 — calc: power obtained for a fixed n (QCM 133e, 137)
- 0033 — qcm: χ² homogeneity with 3 outcome categories, 2 df, borderline non-rejection (QCM 139–140)
- 0034 — qcm: testing the sign–disease link, H₀ independence, one-sided z (QCM 124)
All `source: gen`, `derived: true`, own numbers.

## Errata added (where — error — correct version)
- QCM 111 (corrigé) — rejects "specificity is computed in the population of the non-diseased" because a population is inaccessible — by definition Sp = P(T⁻|non-diseased) is computed (estimated) among the non-diseased only, as the book itself does in QCM 122 (86/94); the statement is true (kind key). From the written text "Les affirmations a. et b. sont donc fausses". Callout in S0.
- QCM 143 (corrigé) — data list gives the power as "1 − β = 0,05" — power is 0.95 (β = 0.05), the value the correction itself uses two lines later (kind inconsistency). Callout in S6 after the power paragraph.
- Existing errata verified:
  - QCM 120 (corrigé) — kept, kind imprecise; fix and callout reworded: the book's "incidence always < prevalence" holds only for period prevalence; with point prevalence (the book's own definition) a short illness has annual incidence > prevalence.
  - QCM 144 (corrigé) — kept and recomputed: the book's 2 675/group is reproduced exactly by the one-sample formula [1.96·√(0.10·0.90) + 1.645·√(0.08·0.92)]²/0.02² = 2 674.6; the two-group formula the book itself uses in QCM 136 gives ≈ 5 320/group, ≈ 10 640 in total, so the bracket is 10 000–100 000 (the trial in QCM 145 then enrols 10 000). kind error → key; callout now names the bracket to tick.

## Errata removed (where — why)
- none

## Watch-list lines rejected (reason)
- none (no lines for paces-qcm-26 in phase2_watch.md or derived.md).

## Open questions (location — options — recommendation)
- QCM 115 — the tick mark is on e, but the written correction says Se = 100 % and NPV = 100 % (option b). Tick-mark noise; lesson and items follow the text. Recommendation: no erratum (tick marks only).
- QCM 116e ("a test with Se 100 % and Sp 0 % is impossible") — tick appears on e; the text only says such a test "would be useless". The lesson says "possible but useless". Recommendation: keep as is, no erratum (tick marks only, figure missing).
- QCM 129a — the book rejects "greater dispersion in group 2" by switching to the coefficient of variation (0.33 vs 0.32, nearly equal) although the SD is clearly larger (8 vs 5). Options: imprecise erratum / leave. Recommendation: leave (a defensible teaching choice); the lesson mentions both SD and CV neutrally.
- QCM 142d (patient B, last seen alive before the cut-off date, next visit planned) keyed "perdu de vue" — consistent with the book's definition (last news before the date de point), though some courses would not call a still-followed patient lost. Recommendation: leave.

## Third pass (blind solve of all new/reworded items)
solved: 21 — disagreements: 0
### Answer changes (id — BEFORE → AFTER quoted exactly — reason)
None.
### Items reworded for clarity (id — why)
None.
### Open questions
None.
