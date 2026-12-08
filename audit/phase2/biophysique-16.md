# biophysique-16
checked: 26 items solved independently (blind; order/match shuffled), 8 calcs recomputed + 5 new calcs; all 5 book exercise corrections recomputed (16-2: r 2.92/2.83 cm, A ∈ [231 569; 235 097] Bq, T ≈ 66 min; 16-4: 3 500 photons, Ω 5.25 sr, 1 462 photons, 7¹² = 1.38 × 10¹⁰, Q 3.24 µC; 16-5: 140/170, 90/50, 220 keV absorbed). All match the book.

## Answer-key changes
- 0015 (GM counter used as a dosimeter, tf): rewritten for originality (it restated the second question of the book's exercise 16-3). BEFORE "Si l'on connaît parfaitement la nature et l'énergie de chaque particule d'une émission, un compteur Geiger-Müller peut permettre d'estimer l'énergie déposée." answer true → AFTER "Pour estimer la dose près d'une source γ monoénergétique d'énergie connue et de forte activité, il suffit de multiplier le nombre de coups d'un compteur Geiger-Müller par l'énergie d'un photon." answer false (the long dead time loses counts at high activity; the book's correction says the calculation only works at very low intensities). Level 2 → 3. The new key comes from the rewrite: the old key was not wrong.
- No other changes. All 26 of my blind answers matched the stored keys.

## Calculation fixes
- none. 0002 0.0025, 0003 1 200, 0005 6 667, 0007 1.25 %, 0008 2 600, 0019 9 100, 0020 1 048 576, 0022 154 keV all confirmed. Relative tol values are suitable.

## Content fixes (lesson / keypoints / explanations vs source)
- §1 geometry formula: added the exact solid angle Ω = 2π(1 − d/√(d² + r²)), plus a note that the r²/4d² approximation overestimates G when the detector is close (r = 3, d = 4: 0.10 exact vs 0.14 approximate). The book's exercise 16-1 tests this point, and the lesson did not have it.
- Added `derived: true` and the explanation clause (fr/en/de) to 0002, 0003, 0005, 0007, 0008, 0019, 0020, 0022 (invented numbers, course formulas) and to 0009 (prétemps option is an inference).
- 0015 rewritten (see above).

## Translation fixes
- none. I checked en/de against fr for the lesson, the items and the errata.

## Coverage (items added)
- 0027 — calc: exact geometric factor for a close detector (exercise 16-1 point)
- 0028 — calc: activity from counts, A = N/(t·G·e) (exercise 16-2 point, new numbers)
- 0029 — calc: half-life from two counts taken with the same set-up (exercise 16-2 point, new numbers)
- 0030 — calc: anode charge from photoelectrons × PM gain (exercise 16-4 point, new numbers)
- 0031 — calc: Compton edge = energy deposited by one head-on Compton event, ¹³⁷Cs 662 keV (exercise 16-5 point, new numbers)

## Errata added (where — error — correct version)
- Exercise 16-4 / § Photomultiplier — the exercise uses 7 electrons per dynode × 12 dynodes (gain 1.4 × 10¹⁰), but the text gives 3–6 per dynode and a gain of up to 10⁹ — internal inconsistency. With the course values, 12 dynodes give a gain of ~5 × 10⁵ to ~2 × 10⁹. The reasoning (gain = kⁿ) is still right. Callout added in §7.

## Errata verified and kept (pre-Phase-1 rule)
- Semiconductor junction: the book has electrons migrating to the p side. Under reverse bias they go to n and holes go to p (kept).
- 96 % for ±2σ: the correct figure is 95.4 % (kept, imprecise).
- 10–12 dynodes in the text vs 9–12 in the figure caption (kept, minor inconsistency).
- TL crystals measuring "doses d'exposition" in Gy: Gy is the unit of absorbed dose, and exposure is in C/kg (kept).

## Errata removed (where — why)
- none.

## Watch-list lines rejected (reason)
- none for this slug. The general line about pre-Phase-1 calc items not being flagged derived was confirmed and fixed.

## Open questions (location — options — recommendation)
- §7 NaI(Tl) "≈ 40 eV per scintillation photon" (book value; the lesson already says "valeur du livre"). The usual light yield is about 38 photons/keV, so roughly 25–30 eV per photon (from memory, not checked online). Options: (a) leave it as the book's value, (b) add an "imprecise" erratum. Recommendation: (a), because it is the right order of magnitude and the book's exercise depends on it.
- Source note: OCR dropped the radical in "l'intervalle de confiance est divisé par n" (it should be √n; the book's own example of 4 counts for twice the precision confirms this). I treated it as conversion noise, not an erratum. The lesson already says √n.

## Third pass (blind solve of all new/reworded items)
solved: 6 — disagreements: 0
### Answer changes (id — BEFORE → AFTER quoted exactly — reason)
- none
### Items reworded for clarity (id — why)
- none
### Open questions
- none
