# paces-qcm-23
checked: 14 items solved independently (7 qcm, 3 tf, 1 match solved blind with shuffled right-hand sides, 1 card read against the source; 4 calcs solved before reading keys), 4 calcs recomputed in Python (0005 median 5, 0008 CV 15 %, 0011 slope −1.5, 0013 cov −24; tol relative 0.001/0.01 fine) + lesson numbers recomputed (length-of-stay example: mode 9, median 8, mean 7.8, range 12; regression example y = −1.5x + 180; box-plot SVG scale 8 px/unit consistent with 20/35/45/60/75; IQR 25) + the book's own QCM 29/30 numbers (r = 0.661, Cov (÷n) = 2.1, slope −0.64 × 225/5 = −28.8: book correct)

## Answer-key changes   (for EACH: item id, question in a few words, BEFORE → AFTER quoted exactly, reason)
- none from error: all 14 stored keys matched my blind answers.
- Keys changed only because the item was rewritten for originality (new statements, see Content fixes):
  - 0002 (discretising) — "answer": false → "answer": true (new statement: rounding serum K⁺ to 0.1 mmol/L discretises it)
  - 0003 (discrete ≠ whole) — "answer": false → "answer": true (new statement: half-tablet doses are discrete)
  - 0001, 0004, 0010, 0012 — new options; correct sets "[0, 2, 3, 4]" → "[0, 1, 3]" (0001); "[0, 1, 2]" → "[0, 1, 2]" (0004); "[0, 1, 3]" → "[0, 1, 3]" (0010); "[0]" → "[0, 1, 2]" (0012)

## Calculation fixes
- none

## Content fixes (lesson / keypoints / explanations vs source)
- Originality rewrites (same id/type/course point, new stem and options), all fr/en/de:
  - 0001 — mirrored QCM 21/22 (variable X "is a … variable" list with glycémie/poils/sexe analogues) → now "which summary/graph suits each variable" (mode for nominal, median for ordinal, no mean for numbered stages, box plot for quantitative only).
  - 0002 — was QCM 21 d reworded ("discretising = qualitative → quantitative") → now a concrete rounding example (true).
  - 0003 — was QCM 26 b reworded ("discrete only takes whole values") → now half-tablet doses (true).
  - 0004 — mirrored QCM 24 (n subjects × k samples, same four options incl. "not measurement error because repeated") → now which design isolates which source of variability.
  - 0009 — was QCM 26 c with the number corrected ("quartiles make 4 groups") → now "Q2 = median".
  - 0010 — mirrored QCM 27 propositions (median value, IQ interval, mean not readable, qualitative variable) → now proportions below Q1/above Q3, IQR value, skewness, range.
  - 0012 — mirrored QCM 30 (pick the regression equation; distractors wrong sign / no mean point) → now predictions, intercept, sign of r and covariance.
- `derived: true` + clause "Réponse déduite du cours (pas de corrigé dans le livre)." (fr/en/de) added to 0001, 0004, 0005, 0008, 0009, 0010, 0011, 0012, 0013, 0014, 0016 (own numbers / applications not settled by a written correction). 0002, 0003, 0006, 0007, 0015 rest on explicit statements of the corrections (discretising by rounding to 10⁻¹; discrete = isolated values not necessarily integers; λ² rule and change of origin; variance unit; σ vs s for covariance) — not flagged.
- Lesson, keypoints and summary checked against the source: no factual errors found.

## Translation fixes
- none (lesson, keypoints, summary and all items read in fr/en/de; meanings agree).

## Coverage (items added: id — topic)
- 0015 — tf: covariance from r needs standard deviations with the same divisor (σ ÷n, not s ÷n−1) — the QCM 29 trap
- 0016 — qcm (derived): frequency table — mode (bimodal), range, median by cumulative counts, mean computable for a discrete variable (QCM 28 / 26 d points)

## Errata added (where — error — correct version)
- none new.
- Existing erratum verified and kept: QCM 27 correction — box plot called "diagramme de Tucker" — correct name Tukey (John W. Tukey). It is in the written correction text, not a tick mark; one matching callout in "La boîte à moustaches".

## Errata removed (where — why)
- none

## Watch-list lines rejected (reason)
- none (no lines for paces-qcm-23 in phase2_watch.md or derived.md).

## Open questions (location — options — recommendation)
- QCM 21 correction — the text says hair colour is not ordinal "because there is [a] hierarchy between colours" (the "pas" of the negation is missing), so it literally contradicts itself. Options: add an `imprecise` erratum / leave. Recommendation: leave — the intended meaning is obvious and a dropped word may be a conversion artefact; lesson teaches nominal correctly.


## Third pass (blind solve of all new/reworded items)
solved: 9 — disagreements: 1
### Answer changes (id — BEFORE → AFTER quoted exactly — reason)
None.
(paces-qcm-23-0002 — blind answer false, stored true: kept. The book's correction defines discrétiser as making a continuous variable discrete, e.g. by rounding all values to 10⁻¹. The stored answer is right and the blind solver was wrong.)
### Items reworded for clarity (id — why)
None.
### Open questions
None.
