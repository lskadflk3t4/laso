# biophysique-24
checked: 35 items solved independently (8 qcm, 6 tf, 2 card, 1 order, 3 match, 15 calc). All 35 Phase-1 keys matched my blind answers. 15 calcs recomputed with Python, plus 1 new one. I also recomputed every worked number in the lesson and the book's corrections: tissue–air T = 1.13×10⁻³, Doppler 3.9×10⁻⁴ / 1948 Hz, N = 100 img/s with 0.625 mm lines, 130 µs, e⁻² → 86 % drop, ex. 24-3 = 0.3 mm / 4.6 mm / 3 mm / 35 mm, ex. 24-4 = 91 µs / 1.46 ms / 687 Hz.

## Answer-key changes
- biophysique-24-0035: rewritten for originality, because it reproduced book exercise 24-5 with the same data (2 cm cyst, 5 dB·cm⁻¹). Answer "20" dB → "24" dB (new data: 4 MHz, α = 1 dB·cm⁻¹·MHz⁻¹, 3 cm fluid pocket).
- No Phase-1 key was wrong.

## Calculation fixes
- none. Every Phase-1 calc answer, tolerance and set of steps is correct.
- Marked `derived: true` and added the fr/en/de clause to these items, which use made-up numbers and have no book correction: 0002, 0004, 0007, 0008, 0012, 0013, 0016, 0017, 0020, 0021, 0022, 0024, 0029, 0030, 0035. Also marked 0025 the same way (clinical reading; the calcification option comes from general knowledge).

## Content fixes (lesson / keypoints / explanations vs source)
- §Atténuation, attenuation tree: "À chaque saut de célérité" → "À chaque saut d’impédance acoustique" (reflection depends on Z, not on speed). Erratum added.
- §Atténuation, scattering: "particule de taille ≈ λ" → "plus petite que λ ou de taille comparable". Erratum added. Match 0009 right-hand side was changed to match ("particule plus petite que λ (hématie…)").
- Added erratum callouts for the two existing entries that had none: Corrigé 24-2 (in §Atténuation) and Corrigé 24-5 (after the artefact table in the modes section).
- Corrigé 24-2 entry: claim and fix now also mention the multiplication slip (0.81 × 10⁻²·⁵ = 2.6×10⁻³, not 3.9×10⁻³). Kind stays `key`.

## Translation fixes
- none (en/de checked against fr; terminology is correct).

## Coverage (items added: id — topic)
- biophysique-24-0036 — fastest motion trackable in TM mode, from round-trip time × lines per cycle (book exercise 24-4 topic, own numbers: 5 cm, 20 lines → 770 Hz) (calc, derived)
- biophysique-24-0037 — Snell refraction: going into a faster medium bends the beam away from the normal (tf; settled by the course formula)

## Errata added (where — error — correct version)
- § Effet piézo-électrique — the book says the effect was discovered on quartz, tourmaline and pitchblende — pitchblende (uraninite, a centrosymmetric cubic structure) is not piezoelectric; the Curies used quartz, tourmaline, topaz, Rochelle salt, among others (error; from memory).
- § Atténuation (réflexion spéculaire) — the book says an interface is a "discontinuité de la célérité" — reflection comes from a jump in impedance Z = ρC; speed only sets refraction (imprecise).
- § Atténuation (diffusion) — the book has particles of size ≈ λ "analogue à la diffusion Rayleigh" — the Rayleigh regime means scatterers ≪ λ, as with the 7 µm RBCs the book cites itself (inconsistency).

## Errata removed (where — why)
- "§ Notions fondamentales ; titre « Protection et production »" (wavelength written γ; heading says "protection"). Removed: γ for λ is very likely conversion noise (Greek letter swap), and the heading typo does not change the meaning. Neither one had a callout.
- Checked and kept: depth resolution "finer with larger Q" (inconsistency); depth gain G(t) = 10^(2αCt/10) counting the round trip twice (error); Corrigé 24-2 R = 0.1 instead of 0.1 % (key); Corrigé 24-5 R = 6.2 % is the amplitude ratio (intensity 0.39 %) and the brightness ratio 1.58 should be 100 (key); cavitation "bulles d'air" (imprecise).

## Watch-list lines rejected (reason)
- none (no lines for this slug in phase2_watch.md or derived.md).

## Open questions (location — options — recommendation)
- Corrigé 24-2 also gives blood the soft-tissue attenuation (1 dB·cm⁻¹·MHz⁻¹), but real blood attenuates much less (≈ 0.2 dB·cm⁻¹·MHz⁻¹). Options: add an `imprecise` erratum / leave it as a deliberate simplification. Recommendation: leave it (the exercise is an idealised exercise).
- The corrections section labels the answer to 24-4 as "Exercice 23-4". This is a label typo and I recorded no erratum. Recommendation: leave it.

## Third pass (blind solve of all new/reworded items)
solved: 4 — disagreements: 0
### Answer changes (id — BEFORE → AFTER quoted exactly — reason)
none
### Items reworded for clarity (id — why)
none
### Open questions
none
