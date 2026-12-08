# paces-qcm-24
checked: 19 items solved independently (6 qcm, 2 tf, 1 match solved blind with shuffled right-hand sides, 1 card, 9 calcs solved before reading keys), 12 calcs recomputed in Python (9 existing + 3 added: 0001 9; 0006 23.2 %; 0007 0.20; 0008 0.667; 0009 1.24; 0011 0.98¹⁰⁰ = 0.1326; 0012 1 − 5e⁻² = 0.3233; 0014 1/8; 0016 e⁻¹ = 0.368; 0021 5/32; 0022 1 + 1 − 2e⁻¹ = 1.264; all tol relative and adequate) + every lesson number recomputed (cards 3/52; 0.8 % / 23.2 % / 50 of 250; tree 0.10 + 0.05 = 0.15, Bayes 0.667; x = 0.20; Var 1.24; C(4,2)/16; 0.98¹⁰⁰ ≈ 0.13; Poisson λ = 2: 0.135/0.271/0.677/0.323, mean staff 1.32; x(2 − x) at 0.3 = 0.51; k = 1/8; uniform 0.25; exponential mean 8: 0.368/0.393/0.239; z-table 0.674/1/1.645/1.96/2.576; BP N(120; 15) intervals; exponential SVG height ratio 63/170 = 0.37) + the book's own corrections (QCM 35, 37, 38, 39, 42, 43, 45, 47, 49, 50, 52, 54 correct; QCM 53 wrong, see errata)

## Answer-key changes   (for EACH: item id, question in a few words, BEFORE → AFTER quoted exactly, reason)
- none from error: all 19 stored keys matched my blind answers.
- Keys changed only because the item was rewritten for originality (see Content fixes):
  - 0002 (what makes a draw random) — "correct": [0, 1] → [0, 3]
  - 0003 (conditional probability relations) — "correct": [0, 1, 4] → [0, 1, 3]
  - 0004 (exclusive vs independent) — "answer": false → "answer": false (new statement)
  - 0005 (independence example) — "correct": [0, 1, 2] → [0, 1, 4]
  - 0010 (binomial) — "correct": [0, 2, 3] → [0, 1, 2]
  - 0017 (memorylessness) — "answer": true → "answer": false (new statement)
  - 0018 (normal BP) — "correct": [0, 2, 3] → [0, 1, 2]

## Calculation fixes
- none

## Content fixes (lesson / keypoints / explanations vs source)
- Originality rewrites (same id/type/course point; new stem/options, fr/en/de):
  - 0002 — mirrored QCM 32 (ampoules → syringes, same four conditions) → now "which of these situations are random experiments" (blind capsule draw, single-product box, choosing by label, 99:1 indistinguishable ampoules).
  - 0003 — mirrored QCM 33 (same five relations incl. P(Ā|A) = 0) → now numeric: P(A|B), P(B|A), independence test, P(A ∪ B), P(A|B̄) ≠ 1 − P(A|B).
  - 0004 — was QCM 34 a/d reworded → now a die example (1 and 6 exclusive, hence not independent).
  - 0005 — mirrored QCM 36 (cards, P(A), product, incompatible, independent) → now a die example (even / ≤ 2), incl. P(A|B) and P(A ∪ B).
  - 0010 — mirrored QCM 46 propositions (binomial, Bernoulli, E(X), variance depends on n, expectation of frequency) → now P(X = 0), SD, effect of doubling n on E(X) and on E(X/n), missing (1 − π) trap.
  - 0013 (card) — asked exactly the QCM 44 formula → now solve 1 − (1 − x)² = 0.75 for x.
  - 0017 — was QCM 54 c with new numbers → now bulb lifetime, "used bulb less likely to last" (false, memoryless).
  - 0018 — options mirrored QCM 51/52 (68 %/95 % intervals, median = mean, SD of Z with unit) → now tail above µ + σ, z-score, lower 2.5 % tail, P(exact value), µ to µ + 2σ.
- `derived: true` + clause "Réponse déduite du cours (pas de corrigé dans le livre)." (fr/en/de) added to every item with own numbers or applications: 0001, 0003, 0005–0019 (all existing items except 0002 and 0004), plus new 0020–0022. 0002 and 0004 rest on explicit statements of the corrections (QCM 32: indistinguishable + both products present; QCM 34: exclusive non-null events are not independent).
- Lesson, keypoints, summary checked against the source: no factual errors found.

## Translation fixes
- none (lesson, keypoints, summary and all items read in fr/en/de; meanings agree). Minor: tree SVG writes decimals with commas in all languages (universal-symbol text) — left.

## Coverage (items added: id — topic)
- 0020 — qcm (derived): discrete equiprobable draw vs continuous uniform on the same range (4/20 vs 3/19, P(point) = 0, probability decreases) — QCM 42/43 point
- 0021 — calc (derived): binomial law of repeated coin tosses, P(X = 1) for 5 tosses = 5/32 — QCM 40 point
- 0022 — calc (derived): Poisson, mean number of staff mobilised (expectation of a derived two-valued variable) — QCM 47 c point

## Errata added (where — error — correct version)
- none new.
- Existing erratum verified and kept: QCM 53 correction — exponential with mean 5, the written correction computes ≈ 0.632 for P(X > 5) and keeps "about 65 %" — 0.632 = 1 − e⁻¹ = P(X ≤ 5); P(X > 5) = e⁻¹ ≈ 0.368 (about 35 %), as the book itself uses in QCM 54. Comes from the written computation, not tick marks; one matching callout in "Variables aléatoires continues".

## Errata removed (where — why)
- none

## Watch-list lines rejected (reason)
- none (no lines for paces-qcm-24 in phase2_watch.md or derived.md).

## Open questions (location — options — recommendation)
- QCM 34 correction — says that if A ⊂ B then P(A ∩ B) = P(B); it should be P(A). The conclusion (contradiction with incompatibility) holds either way, and the conversion often displaces symbols (⊂ could have been reversed). Options: add an `imprecise` erratum / leave. Recommendation: leave (cannot rule out conversion).
- QCM 47 correction — "1 − 0.87 = 0.353" for the probability of needing two doctors (should be 1 − 0.647). Result and final mean 1.35 are right; likely a print/conversion slip. Recommendation: leave.
- QCM 43 correction — the second-draw probability (8/9 × 1/9) is also labelled "premier tirage", inside a garbled picture-text block. Recommendation: leave (conversion area; result 17/81 ≈ 0.21 correct).
- QCM 41 — tick marks show only a and c, although the correction text computes Var(Y) = 1/4 (option e). Tick marks only → no erratum per rules; noted for the coordinator.


## Third pass (blind solve of all new/reworded items)
solved: 10 — disagreements: 0
### Answer changes (id — BEFORE → AFTER quoted exactly — reason)
None.
### Items reworded for clarity (id — why)
None.
### Open questions
None.
