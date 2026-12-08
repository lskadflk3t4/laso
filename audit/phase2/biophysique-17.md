# biophysique-17
checked: 21 items solved independently before reading keys (6 qcm, 4 tf, 2 match shuffled, 1 order shuffled, 1 card read, 8 calc) — 0 disagreements with stored keys; 8 calcs recomputed in Python (0002 0.5 µW·m⁻²; 0007 0.8 J; 0008 22.4 mGy; 0009 29.1 mGy; 0011 22.2 µGy/h; 0012 18.6 µGy; 0014 0.0213 Gy/h; 0019 4 h) plus 3 new ones (0022 101 µGy; 0023 1.20 mK; 0024 3.46 µGy). Lesson numbers recomputed: β constant 3.7e10 × 1.602e-13 × 3600 = 21.3; bone/air ratio scale (5.65, 5.61, 2.0, 1.04, 1.07 from Table 17-I); 1 R ≈ 8.76 mGy in air. Book's own exercise corrections recomputed: 17-1 (air 0.699 µGy ✓, water ✗ see errata, HVL air ≈ 35 m ✓, water ≈ 4 cm ✓), 17-2 (18.5 / 55.5 µGy/h, k = 0.338, 225 µGy ✓), 17-3 (4.55 h × d² ✓), 17-4 (✗ factor 10), 17-5 (≈ 3 MBq, Te 4.95 h, 3.2–3.3 µGy ✓).
No `-opening.md` file exists for unit 17 (checked).

## Answer-key changes   (for EACH: item id, question in a few words, BEFORE → AFTER quoted exactly, reason)
No stored key was wrong. Keys changed only because items were rewritten:
- 0011 (air dose rate near a patient): "answer": 22.2 → 2.96 — rewritten for originality (it reused the book's exercise 17-3 scenario: treated patient, 3.7 × 10⁹ Bq = 100 mCi of ¹³¹I, Γ = 54 × 10⁻¹⁵). Now: 740 MBq ⁹⁹ᵐTc after a bone scan, Γ = 16 × 10⁻¹⁵, at 2 m → 2.96 µGy/h.
- 0021 (order of dose calculation near a point source): steps BEFORE "Relever Γ … / Calculer le débit dans l’air Γ·A/h² / Convertir au milieu par le rapport des μ*/ρ / Appliquer l’atténuation d’un éventuel écran / Intégrer sur la durée" → AFTER "A(t) = A₀·e^(−λt) / photons through dS: A(t)·dS/(4πd²) / × E / × μ*/ρ ÷ dS / integrate 0→τ". Reason: the medium conversion and the screen factor are both multiplications and can be done in either order, so the stored order was not uniquely correct. Rewritten on the book's "full calculation" route, which is strictly sequential. Chapter label also corrected (was "Dosimétrie in vivo", the topic is the practical dose calculation).

## Calculation fixes
- none (all answers, units and relative tol 0.01–0.02 correct)

## Content fixes (lesson / keypoints / explanations vs source)
- Derived flags: `derived: true` + fr/en/de clause ("Exemple numérique original, résultat calculé (pas de corrigé dans le livre).") on calc 0002, 0007, 0008, 0009, 0011, 0012, 0014, 0019 (and new 0022–0024); "Réponse déduite du cours …" on tf 0013 (integral to infinity derived from the book's finite-τ formula). qcm/tf/match/card items 0001, 0003–0006, 0010, 0015–0018, 0020 left unflagged: each answer is an explicit statement of the course text.
- 0011 rewritten (originality, see above); 0021 rewritten (ambiguous order, see above).
- Lesson vs source otherwise faithful (beam parameters and units, 1/R², e^(−μx), kerma/dose definitions, electronic equilibrium A/B/C, μ*/ρ relations, 100 keV–10 MeV vs 10–50 keV, R ↔ Gy factors, Γ formulas, ∫A dt, β internal formula, Table 17-III factors, dosimeters, film thresholds, operational dosimetry range, Te). The lesson had silently written integral dose as D × mass where the book writes D × V → now flagged by an erratum (below), lesson text kept.

## Translation fixes
- none (script comparison of all numbers across fr/en/de: only thousands-separator formatting differences; paragraphs and callouts spot-read in en/de — meaning and terms correct)

## Coverage (items added: id — topic)
- 0022 — calc: dose with decay during a 6 h exposure to a 2 h half-life source, (1 − e^(−λτ))/λ (exercise 17-2 theme)
- 0023 — calc: temperature rise of water for 5 Gy (≈ 1.2 mK), why calorimetry is a metrology-lab method (exercise 17-4 theme)
- 0024 — calc: effective half-life + air dose integrated to infinity from an organ source, A₀·T_e/ln2 (exercise 17-5 theme)
- 0025 — qcm: air vs water target, entrance dose similar, attenuation with depth only in water, HVL = ln2/μ, scatter in broad beam (exercise 17-1 theme)
- 0026 — tf: TLD badge is not a durable record, unlike film

## Errata added (where — error — correct version)
- § Dose absorbée (integral dose) — book: uniform integral dose = D × V (volume) → D (J/kg) × volume is not joules; DI = D × m = D·ρ·V (imprecise). Callout in section "Kerma et dose absorbée".
- Correction of exercise 17-1 (water target) — water dose computed with μ*/ρ = 0.0225 instead of the stated 0.0255 cm²/g (0.675 µGy), and 0.0233 cm²/g written as 0.233 × 10⁻¹ m²/kg → 0.0255 gives ≈ 0.77 µGy (slightly above air, 0.70 µGy); 0.0233 cm²/g = 0.233 × 10⁻² m²/kg (key). Callout in section "Dose, fluence et matériaux".
- Correction of exercise 17-4 (heating of water near ⁶⁰Co) — 3.1 Gy/h then "0.62 Gy in 2 h", ΔT ≈ 0.15 × 10⁻³ °C → 6.2 Gy, ΔT ≈ 1.5 × 10⁻³ °C; factor-10 error, conclusion unchanged (key). Callout in section "Débit de dose et calcul pratique" next to the calorimetry paragraph.

## Errata removed (where — why)
- none. The 4 existing errata were verified and kept unchanged, each with exactly one callout:
  - rad written "R" (R is the röntgen) — confirmed in source ("le rad (R)").
  - mean Z of air "≈ 14.5" — confirmed; effective Z of air ≈ 7.6, 14.5 = half the mean molar mass (from memory, standard value).
  - β dose-rate formula 21.31 × Eβ × C with Eβ "en eV" — confirmed; recomputed 3.7e10 × 1.602e-13 × 3600 = 21.3 Gy/h per MeV·mCi/g, so Eβ must be in MeV; duplicate "(17-5)" label also confirmed.
  - Table 17-II Γ(²⁰¹Tl) = 270 × 10⁻¹⁵ — confirmed and checked online: a university radiation-safety sheet gives 0.0441 mrem/h per mCi at 1 m ≈ 12 × 10⁻¹⁵ Sv·h⁻¹·Bq⁻¹, consistent with the erratum's "10–20 × 10⁻¹⁵".

## Watch-list lines rejected (reason)
- none for this slug specifically. General line "Pre-Phase-1 calc items … biophysique-* not flagged derived" confirmed and fixed (all calc items recomputed and flagged).

## Open questions (location — options — recommendation)
- Table 17-IV (¹³¹I, liver): 0.020 mGy/100 µCi at F = 5 % jumps to 0.35 at 15 % and 0.48 at 25 %, while ¹²³I liver values are flat; probably a typo (0.20?). Options: erratum (inconsistency) or nothing. Recommendation: nothing — the lesson does not quote the table's liver values and the source cannot settle the right figure.
- "F(P) = E(P)·U" in the text and "U = 300 s" in the corrections: τ rendered as U, treated as conversion noise, no erratum.

## Third pass (blind solve of all new/reworded items)
solved: 7 — disagreements: 0
### Answer changes (id — BEFORE → AFTER quoted exactly — reason)
- none
### Items reworded for clarity (id — why)
- none
### Open questions
- none
