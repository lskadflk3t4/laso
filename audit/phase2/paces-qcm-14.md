# paces-qcm-14
checked: 20 existing items solved independently (blind script, order shuffled, match right column shuffled; 0 disagreements with the stored keys) + 14 added; 13 calcs recomputed in Python (10 existing calc items + 3 new: 16 kHz, 2.49 eV, 0.637 W/sr; plus the rewritten QCM numbers 5 s / 7.8 m/s / 12 per min, fission 3 neutrons / 88 neutrons) and every lesson and source-correction number (QCM 87, 89, 90, 100, 102, 109, 110, 112, 117, 119; erratum figures 2 × 10⁻⁵, 80 c/s, 141, 71 mV).

## Answer-key changes   (for EACH: item id, question in a few words, BEFORE → AFTER quoted exactly, reason)
No stored key was wrong. Keys changed only because items were rewritten in place for originality (new options → new key):
- 0003 (U-235 fission, now Ba-144 + Kr-89): "correct": [1, 2] → [0, 1, 2, 3] — old options (fusion?, nucleons, protons, neutrons of the fragments) mirrored QCM 91.
- 0006 (662 keV photons in water): "correct": [0, 3] → [0, 2, 4] — old options mirrored QCM 97 a–e.
- 0008 (20 MeV electrons on tungsten): "correct": [0, 2, 3] → [0, 1, 2] — old options mirrored QCM 98 a–e.
- 0011 (background, tf): "answer": false → true — old statement reproduced QCM 107e; now about subtracting the background count.
- 0014 (lung: 10 mGy γ vs 1 mGy α): "correct": [0, 2, 3] → [0, 1, 3] — old options mirrored QCM 106 a/b/d.
- 0016 (pregnant patient, non-ionising exams): "correct": [1, 2, 4] → [0, 1] — old option list was QCM 114's.
- 0019 (swell, λ = 39 m): "correct": [0, 1, 3] → [0, 1, 3] (same indices, new options) — old options reproduced QCM 110's pattern.
- 0020 (scotopic colour discrimination, tf): "answer": false → false (restated as a dim-room scenario; old statement mirrored QCM 115c).

## Calculation fixes
- none (all stored answers, tol, units and steps correct)

## Content fixes (lesson / keypoints / explanations vs source)
- Lesson used the book's own example numbers in two places → replaced with own values: effective half-life example (book's QCM 87: 20 d and 4 d → 3.3 d) now ¹³¹I 8 d physical + 24 d biological → 6 d; microphone example (book's QCM 112: 100–5000 Hz, 500 Hz, 10th harmonic) now passband to 8000 Hz, 200 Hz fundamental → 40th harmonic.
- Erratum QCM 112: kind "imprecise" → "error" (using 10·log for a voltage gain is a calculation error, not an imprecision).
- Derived flags + fr/en/de clause added to 0003, 0006, 0008, 0010, 0011, 0015, 0016, 0018, 0020 and new 0021–0025, 0027, 0028, 0031–0033 (points not settled by a written correction: fission energetics, Compton details, bremsstrahlung, detector sequence, background subtraction, exposure vs contamination definitions, DXA, 20·log gain, scotopic colour, radiobiology numbers/sequence, dead time, PET detectability, LD50 order of magnitude, non-ionising eV range).

## Translation fixes
- none (en/de checked string by string against fr)

## Coverage (items added: id — topic)
- 0021 — effective half-life governs patient dose (QCM 88)
- 0022 — card: meaning of µ/ρ (QCM 92)
- 0023 — radiobiology after 1 Gy: radiosensitivity of dividing cells, ~2000 lesions, repair, heredity via gonads only, cancer latency (QCM 93/94)
- 0024 — order: timeline of radiation effects (QCM 93/94)
- 0025 — match: photon interaction ↔ fate of the photon (QCM 96/97)
- 0026 — card: α harmless on skin vs radiotoxic inhaled (QCM 95e/101)
- 0027 — radioprotection measures around an ¹³¹I patient (QCM 104)
- 0028 — card: detector dead time (QCM 107a)
- 0029 — audible range / ultrasound (QCM 111e)
- 0030 — Shannon sampling frequency (QCM 112c)
- 0031 — photon of 500 nm ≈ 2.5 eV, non-ionising (QCM 113)
- 0032 — annihilation photons detectable outside the body (QCM 116e)
- 0033 — LD50 order of magnitude (QCM 118)
- 0034 — radiant intensity I = Φ/4π (QCM 119)

## Errata added (where — error — correct version)
- QCM 90 (question / key, kind inconsistency) — with the printed α mass 4.0002 u, Q = 0.0078 u × 931 = 7.26 MeV and E_α ≈ 7.04 MeV, but the key gives 5.366 MeV — 5.366 MeV corresponds exactly to M(α) = 4.0020 u (checked in Python), so probably a typo in the question; same text in the raw book (raw line 28218). Entry + erratum callout in section 1 after the Q_α formula.
- Existing errata verified against the written correction text and kept: QCM 88 (key: irradiation said to depend on physical not biological half-life), QCM 102 (inconsistency: 359 vs 180 counts; 45 % uptake unused; absolute efficiency 2 × 10⁻⁵), QCM 110 c (key: 6 waves/min = 10 Hz → 0.1 Hz), QCM 112 d (10·log for voltage → 20·log, factor 141, ≈ 71 mV; kind changed to error), QCM 115 b (scotopic vision said to involve cones → rods only). Each has exactly one callout (110 + 112 share one combined callout in the sound section).

## Errata removed (where — why)
- none

## Watch-list lines rejected (reason)
- none (no watch-list or derived.md line for this slug)

## Open questions (location — options — recommendation)
- QCM 89 — the correction computes 0.563403 u × 931 = 524 MeV (correct) yet keeps option a (527.53 MeV) "because of rounding"; 527.53 does not follow from the data with any usual constant. Tick marks are unreliable, so no erratum. Options: erratum "imprecise" or leave. Recommendation: leave (items use own numbers).
- QCM 90 — the new erratum assumes a typo in the question's α mass; if the coordinator prefers to record only errors in the correction text itself, drop it (recommendation: keep, since a student using the printed data cannot reach the key's value).

## Third pass (blind solve of all new/reworded items)
solved: 19 — disagreements: 0
### Answer changes (id — BEFORE → AFTER quoted exactly — reason)
none
### Items reworded for clarity (id — why)
none
### Open questions
none
