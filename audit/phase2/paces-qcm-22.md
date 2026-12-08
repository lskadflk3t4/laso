# paces-qcm-22
checked: 17 existing items solved independently before reading the keys (9 qcm, 1 tf, 1 card, 1 order solved after shuffling, 1 match solved with shuffled right-hand sides, 5 calc); all 17 stored keys matched. 5 calcs recomputed in Python: 0006 max 32, 0009 0.36, 0010 mean 6, 0014 C = −2, 0016 −2 % (the exact value −2.07 % is inside the relative tol 0.05). I also recomputed every lesson example: 4 pmol·mm⁻³ = 4 × 10⁻⁶ mol·L⁻¹, [G] = M⁻¹L³T⁻², max of 6r² − r³ = 32 at r = 4, 0.2² / 0.2³, 0.8² = 0.64, ∫x e^(3x), (2t+1)⁴/8, mean 6, y′ + 2y = 6eᵗ → A = 2, C = −2, roots 2/3 and y = 2, cylinder 2 % + 3 % = 5 %, C = kh/b² differential. Finally I re-did the book's own corrections: QCM 1 orders of magnitude, 8 (100/π = 31.8), 9 (k = 2), 10 (0.75), 11, 12, 13 (−18), 14, 16 (b satisfies both initial conditions), 17 (4/13 and K = −4/13), 20 — the book is correct except where noted under Errata.

## Answer-key changes   (for EACH: item id, question in a few words, BEFORE → AFTER quoted exactly, reason)
- none from error: all 17 stored keys matched my blind answers.
- Keys changed only because the item was rewritten for originality (new stem/options, see Content fixes):
  - 0002 (SI base units) — "correct": [0, 2] → [0, 2, 4]
  - 0005 (log rules) — "correct": [0, 1] → [0]
  - 0013 (infusion ODE) — "correct": [0, 2] → [0, 1, 3]
  - 0017 (differentials) — "correct": [0, 1] → [0, 1, 4]

## Calculation fixes
- none (all answers, units, relative tolerances and worked steps checked).

## Content fixes (lesson / keypoints / explanations vs source)
- Originality rewrites (same id, type and course point; new stem and options, fr/en/de):
  - 0002: mirrored QCM 2 a/c + QCM 3 e (gram as mass unit, 10⁻¹⁵ m prefix, unit of relative uncertainty) → "which of these lab-report units are SI base units" (candela, litre, mole, joule, ampere).
  - 0005: same option pattern as QCM 5 (ln of a product of powers with misplaced exponent) → solve ln y = 2 ln x − ln 3 for y.
  - 0013: the same four equation/solution pairs as QCM 15 (m₀e^(−kt), e^(−kt) sign error, (r/k)(1 − e^(−kt)), m₀e^(kt)) → drug-infusion model dC/dt = r − kC (plateau r/k, half-time ln 2/k, effect of r, wash-out).
  - 0017: the same propositions as QCM 18 b–e (d ln a, d log a, a xʳ, df/f vs df) → new differentials (√x, x²/y³, log x without ln 10, e^(xy), ln(xy)).
- `derived: true` + clause added (fr/en/de) to every item whose answer is not settled by a written correction. "Réponse déduite du cours (pas de corrigé dans le livre)." on 0001, 0002, 0003, 0004, 0005, 0007, 0011, 0013, 0015, 0017 and the new 0018, 0019, 0020, 0022. "Valeurs originales : réponse calculée ici (pas de corrigé dans le livre)." on calcs 0006, 0009, 0010, 0014, 0016. Not derived: 0008 (correction to QCM 7: lim eˣ/x = +∞), 0012 (change-of-variable method in the correction to QCM 12), 0021 (correction to QCM 18 a: vertical tangent), 0023 (correction to QCM 13: two sign changes give the same mean).
- Lesson, keypoints and summary checked against the source: no wrong statement. The lesson already teaches d(log a) = da/(a ln 10) correctly.

## Translation fixes
- none. Lesson and items read in fr/en/de; the number-consistency script flags only wording differences ("à la puissance −1" vs "inverse volume").

## Coverage (items added: id — topic)
- 0018 — derivative of polynomial × exponential, exponential stays as a factor (QCM 6)
- 0019 — second-order ODE: choose the solution satisfying y(0) and y′(0) (QCM 16)
- 0020 — signs of partial derivatives, logarithmic differential, opposite effects (QCM 19–20)
- 0021 — tf: infinite derivative = vertical tangent (QCM 18 a)
- 0022 — derived units broken into SI base units: W, keV, N, g·cm⁻³ (QCM 3 b–d)
- 0023 — tf: mean value with the bounds swapped (QCM 13 b–c)
All `source: gen`, with my own functions and numbers. Total is now 23 items for a 28 KB source.

## Errata added (where — error — correct version)
- QCM 1 (corrigé) — writes "1 mm⁻³ = 10⁶ L", "1 m⁻³ = 10⁻³ L", "1 cm⁻³ = 10³ L" — the unit is L⁻¹ (1 mm⁻³ = 10⁶ L⁻¹, since 1 mm³ = 10⁻⁶ L); the concentrations it derives are right (imprecise). Callout in "Quantities, units and prefixes".
- QCM 18 e (corrigé) — marks d(log a) = da/(a ln 10) false, then derives exactly that expression — the statement is correct (inconsistency). Callout in "Functions of several variables". The statement is partly garbled in the conversion, but its fraction structure (da over a × ln 10) can be read, and the correction's own derivation gives the same expression.

## Errata removed (where — why)
- none. The existing erratum QCM 14 (corrigé) was verified and kept: the correction text writes C′(t) = −M e^(−(a+M)t) and C(t) = … e^(−(a+M)t), while the final result M/(a+K) e^(−Kt) needs a + K. It is in the written text, not a tick mark, and it has exactly one callout, in "Linear differential equations".

## Watch-list lines rejected (reason)
- none: phase2_watch.md and derived.md have no lines for paces-qcm-22.

## Open questions (location — options — recommendation)
- QCM 20 b — the correction rejects "with b fixed, a small increase in h causes a small increase in C" because ΔC = 2πε₀Δh/b² is "not necessarily small". This is debatable: the change is first-order and positive. Options: erratum (imprecise) / leave. Recommendation: leave. It is a wording trap, not a clear factual error, and no item depends on it.
- QCM 17 — the correction's constant appears as "K = −13/8"; the correct value, −4/13, matches the final expression it gives. This is most likely conversion garbling of a fraction. Per the PACES rule, no erratum was added.


## Third pass (blind solve of all new/reworded items)
solved: 10 — disagreements: 0
### Answer changes (id — BEFORE → AFTER quoted exactly — reason)
None.
### Items reworded for clarity (id — why)
None.
### Open questions
None.
