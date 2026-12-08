# paces-qcm-13
checked: 18 existing items solved independently (blind script, match/order shuffled; 0 disagreements with the stored keys) + 12 added; 22 calcs recomputed in Python (11 existing/rewritten calc items, 7 new calcs, plus every lesson number: scale frequencies, R = 0.36 example, π/2 formula, erratum figures 1.002 MeV / 10⁷ Hz / 6.6e-27 J / 4.1e-8 eV / 4.8e-4 K / 85.2 MHz / 19.6 ns / 39.1 ns, 0.48 MeV vs 1.022 MeV) and every source correction number (QCM 67–85).

## Answer-key changes   (for EACH: item id, question in a few words, BEFORE → AFTER quoted exactly, reason)
No stored key was wrong. Keys changed only because items were rewritten in place for originality (new options/numbers → new key):
- 0001 (λ of a source): "answer": 3, "unit": "m" → "answer": 12.2, "unit": "cm" — new scenario (2.45 GHz microwave oven) instead of a radio station (mirrored QCM 70).
- 0003 (X-ray beam through chest): "correct": [0, 2, 4] → [0, 2, 4] (same indices, new options) — old options mirrored QCM 64 a–e.
- 0004 (lead screen attenuation): "answer": 1024 → 256 — new numbers (2 mm, HVL 0.25 mm) and no longer the book's syringe-shield scenario (QCM 78).
- 0005 (inverse square): "answer": 0.05 → 0.1 — new distances (50 cm → 1.5 m) instead of the book's 1 m → 4 m (QCM 79).
- 0006 (electron capture, now ¹²⁵I): "correct": [0, 1, 3, 4] → [0, 2, 3] — old options mirrored QCM 65.
- 0007 (positron from ¹⁸F): "correct": [0, 2, 4] → [0, 1, 4] — old options mirrored QCM 66.
- 0011 (two sources): "answer": 0.25, "unit": "" → "answer": 12, "unit": "j" — now "when are activities equal" (old item reproduced the structure of QCM 71).
- 0012 (α vs electron): "correct": [1, 2, 4] → [0, 1, 3] — old options mirrored QCM 75.
- 0013 (activity vs half-life, tf): "answer": false → true — restated as a concrete comparison (6 h vs 8 d) instead of the QCM 76a proposition.
- 0015 (4 MHz probe): "correct": [0, 2] → [0, 1, 3] — old item reproduced QCM 83's λ/Z factor-10/unit pattern.
- 0018 (Larmor vs field, tf): "answer": false → true — restated (1.5 T → 3 T doubles the RF frequency) instead of mirroring QCM 86c.

## Calculation fixes
- none (all stored answers, tol and steps were correct; rewritten/new calcs verified: 12.2 cm, 256, 0.1 µGy/h, 12 d, 14.4 K, 46.1 d, 0.811 MeV, 1.53 cm²/g, 10.8 %, 1732 Pa)

## Content fixes (lesson / keypoints / explanations vs source)
- Erratum QCM 64 (entry + callout): removed the claim that the book also erred on absorption (proposition b) — the book's correction marks b false; only proposition d ("not ionising" judged true) is wrong. `where` now "QCM 64, proposition d (corrigé)".
- Ultrasound formula legend (p): added that with a peak amplitude I = p_max²/(2Z) — the convention issue behind QCM 83 (see Open questions).
- Derived flags + fr/en/de clause added to 0003, 0006, 0007, 0012, 0015 and new 0021, 0022, 0023, 0024, 0026, 0028, 0029, 0030 (points not settled by a written correction: ¹²⁵I, ¹⁸F→¹⁸O, positron range, α vs electron, air interface, PET nuclides, decay-type table, 1.022 MeV threshold, R formula, NMR nuclei, card, PET order). Calcs built on formulas used in the book's corrections left underived.

## Translation fixes
- none (en/de checked string by string against fr)

## Coverage (items added: id — topic)
- 0019 — equivalent temperature E = kT (QCM 68 theme)
- 0020 — time to reach a given activity from λ (QCM 80/81 theme)
- 0021 — annihilation photon energy with kinetic energy (QCM 67 theme)
- 0022 — PET radionuclides (¹⁸F, ¹¹C, ¹²⁴I vs ¹³¹I, ⁹⁹ᵐTc) (QCM 82)
- 0023 — match: α / β⁻ / β⁺ / γ effect on Z and A (QCM 72)
- 0024 — β⁺ threshold 1.022 MeV (QCM 77e)
- 0025 — CDA → µ → µ/ρ (QCM 78)
- 0026 — echo intensity: reflection × round-trip attenuation (QCM 84e)
- 0027 — acoustic pressure from intensity (QCM 83)
- 0028 — NMR: spin-active nuclei, precession angle, M₀, π/2 pulse (QCM 86)
- 0029 — card: photons have no range, exponential attenuation (QCM 63b)
- 0030 — order: from ¹⁸F to PET image

## Errata added (where — error — correct version)
- none new. Existing errata verified against the written correction text and kept: QCM 64 d (fixed wording, see above), QCM 65 e (key: "not isobaric" true while citing conservation of A), QCM 67 (hν of one photon treated as total; 1.002 MeV per photon), QCM 68 (3000 cm treated as 3 m; ν = 10⁷ Hz), QCM 77 e (β⁺ would give Pb; actually Hg, impossible since 0.48 < 1.022 MeV), QCM 82 e (¹²⁴I is a PET positron emitter), QCM 85 (42.6 × 2 = 87.2; pulses 1.9/3.81 ns → 85.2 MHz, 19.6/39.1 ns). Each has a callout in the section where the topic is taught (65+77 and 67+82 share one combined callout each).

## Errata removed (where — why)
- QCM 64 proposition b part of the erratum (not the whole entry) — the book's correction says b is false, so it did not claim X-rays are not absorbed.

## Watch-list lines rejected (reason)
- none (no watch-list or derived.md line for this slug)

## Open questions (location — options — recommendation)
- QCM 83 d/e — the correction uses I = p²/Z (RMS pressure, p ≈ 1.28 kPa) and marks "≈ 1.8 kPa" false; with the peak-amplitude convention I = p²/(2Z), p ≈ 1.81 kPa and d would be true (the distractor 57 Pa = √(2·1·1643) also suggests the setter used the factor 2). Options: erratum (key) or no erratum. Recommendation: no erratum (both conventions exist); the lesson now names both.
- QCM 79 correction — at 2 m it writes 9.175 × 10⁻⁵ mGy/h "= 0.032 µGy/h" (should be ≈ 0.092 µGy/h); the shielded-syringe lines are also garbled (activity 49.65 Bq written as MBq). Possibly conversion damage; no key affected. Recommendation: no erratum.

## Third pass (blind solve of all new/reworded items)
solved: 22 — disagreements: 0
### Answer changes (id — BEFORE → AFTER quoted exactly — reason)
none
### Items reworded for clarity (id — why)
none
### Open questions
none
