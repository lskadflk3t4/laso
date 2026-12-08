# biophysique-15
checked: 21 items solved independently (blind; order/match shuffled), 9 calcs recomputed + 2 new calcs, all lesson numbers recomputed (TEL/DLI, P_max, E/1500, f neutron for C and Pb, (82/7.4)³, h/mc, Compton 180°, σ lead 0.13×11.3, exercise 15-1/15-2/15-4 values)

## Answer-key changes
- none. All 21 independent answers matched the stored keys.

## Calculation fixes
- none. 0002 3.2, 0005 0.679, 0007 40, 0009 0.284, 0010 4.62, 0011 4.075, 0014 12, 0016 170.3, 0018 0.989 all confirmed; tol (relative) 0.01–0.03 appropriate.

## Content fixes (lesson / keypoints / explanations vs source)
- 0006 match: rewritten in place (same id/type, same point: behaviour of the radiation types). BEFORE the right-hand answers were "électrons / α / électrons / α" (duplicates, forbidden). AFTER: 1 MeV electrons → "TEL ~0,25 keV·µm⁻¹, trajectoire en ligne brisée d'environ 0,5 cm"; 6 MeV α → "TEL ~150 keV·µm⁻¹, trajet rectiligne de quelques dizaines de µm"; fast neutrons → "ionisations indirectes par des noyaux de recul"; 140 keV γ → "atténuation exponentielle, aucun parcours maximal". Explanation rewritten.
- `derived: true` + clause added (fr/en/de) to 0002, 0003, 0005, 0007, 0009, 0010, 0011, 0014, 0016, 0018 (invented numbers / deductions from course formulas) and 0006, 0015, 0021 (applications deduced from the course).
- Added the 3 missing erratum callouts (13.6 eV in §1; exercise 15-1 in §electrons; corrigé 15-2 in §heavy particles) so each of the 8 errata has exactly one callout.

## Translation fixes
- none (en/de of lesson, items and errata checked against fr).

## Coverage (items added)
- 0022 — calc: P_max of ³²P β (use E_max, not mean energy) — covers the point tested by exercise 15-1 with an original emitter and numbers
- 0023 — calc: LET ratio proton/electron at equal energy (≈ 1 836) — the point of exercise 15-2, with different particles
- 0024 — qcm: pair production threshold, annihilation photons, π ∝ Z, 2×511 keV scattered, photonuclear reactions
- 0025 — tf: scattered vs transferred energy in tissue at ~100 keV (μd/μt)
- 0026 — tf: real vs theoretical bremsstrahlung spectrum (self-absorption of soft photons)

## Errata added (where — error — correct version)
- none new. Existing "§ Absorption et diffusion" erratum reworded: BEFORE fix "Vrai vers 50–200 keV ; ≈ 1,3 à 1 MeV" → AFTER "Vrai seulement vers 50–150 keV (≈ 4,4 à 50 et 150 keV) ; ≈ 3,6 à 200 keV, ≈ 1,3 à 1 MeV, ≈ 1 à 1,5 MeV". Verified online against NIST μ/ρ and μen/ρ tables for liquid water (physics.nist.gov XrayMassCoef water table), using μen ≈ μt. Callout updated to match.
- "§ Ionisation de l'eau" fix wording sharpened (13.6 eV = hydrogen atom, ≈ oxygen; H₂O ≈ 12.6 eV, from memory, well established).

## Errata verified and kept (pre-Phase-1 rule)
- Ejected electron energy (W_L − ΔE) → ΔE − W_L (kept).
- Water ionisation 13.6 eV vs ≈ 12.6 eV for H₂O (kept, imprecise; callout added).
- Neutron loss "maximale (50 %)" on hydrogen vs corrigé 15-3 100 % head-on (kept, inconsistency).
- "interagir … avec les photons de cette couche" → electrons (kept).
- Lead table: pair production dominant above 1 MeV → only above ~5 MeV, impossible below 1.022 MeV (kept).
- μd/μt > 4 over 50 keV–1.5 MeV (kept, reworded, see above).
- Exercise 15-1: statement 364 keV/ρ 1.3 vs corrigé 606 keV/ρ 1.1 (kept; recomputed 0.085 cm and 0.072 cm; callout added).
- Corrigé 15-2 ratio 330 vs 2.9 × 10⁴ from the book's own formula (kept; callout added — see open question).

## Errata removed (where — why)
- none.

## Watch-list lines rejected (reason)
- none for this slug (only the general line about pre-Phase-1 calc items not flagged derived — confirmed and acted on: all calc items now flagged).

## Open questions (location — options — recommendation)
- Corrigé 15-2 — the "330" sits inside a garbled picture-text block; options: (a) keep the erratum (the number 330 is legible and incompatible with the book's own formula, which gives ≈ 2.9 × 10⁴), (b) remove it as possible OCR noise. Recommendation: keep (a); a coordinator with the printed page could confirm.

## Third pass (blind solve of all new/reworded items)
solved: 6 — disagreements: 0
### Answer changes (id — BEFORE → AFTER quoted exactly — reason)
- none
### Items reworded for clarity (id — why)
- none
### Open questions
- none
