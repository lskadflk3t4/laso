# biophysique-13
checked: 15 items solved independently (order/match shuffled; all 15 stored keys matched), 7 calcs recomputed in Python (0002: 10 ns; 0003: 314 W; 0004: 22.1°; 0007: 4.96 eV; 0008: 4.83 × 10¹⁹ Hz, λ ≈ 6.2 pm; 0009: 2.42 × 10¹⁵ Hz; new 0016: 184 W) — all tol relative, OK. Also recomputed every number in the book's worked solutions 13-1…13-5 (T = 1.09 × 10⁻⁸ s, λ = 3.27 m, Φ = 503 W at 10 km / 5.0 × 10⁻⁸ W at 10 cm; ν0 = 4.54 × 10¹⁵ Hz, λ = 66 nm; 140 keV → 3.38 × 10¹⁹ Hz, 8.9 pm; 13.6 eV → 3.29 × 10¹⁵ Hz, 91 nm; 13-5: a = 3.03 × 10⁻¹⁵, b = 1.01 × 10⁻³¹, ionising power 452 W, book's 196 W = integral stopped at 10¹⁶ Hz) and the lesson's numbers (hc = 1.99 × 10⁻²⁵ J·m, 1240/λ(nm), scale-block energies).
## Answer-key changes
- none (all 15 stored keys matched my blind answers)
## Calculation fixes
- none
## Content fixes (lesson / keypoints / explanations vs source)
- §1: added a short paragraph on an isotropic source (E = Φ/4πR²), the relation used by the book's exercise 13-1 and by item 0003 but missing from the lesson.
- §2 SVG: "incident" label moved left (it touched the incident ray).
- Items 0002, 0003, 0004, 0007, 0008, 0009 (own numerical examples) flagged `derived: true` + clause fr/en/de ("Exemple chiffré original, calculé avec les formules du cours (pas de corrigé dans le livre).").
- Items 0011 (energy order of the whole spectrum — only in the OCR'd figure 13-7) and 0013 (uses of each band; "fours/ovens" is general knowledge) flagged `derived: true` + clause.
## Translation fixes
- §5 formula: expression and symbols used the French word "seuil" in all languages (ν_seuil, λ_seuil) → language-neutral ν_ion / λ_ion with trilingual legends; added the missing ν_ion legend.
## Coverage (items added)
- 0016 — continuous spectrum with a linear spectral density: ionising power of an isotropic source as area under the curve × 4π (calc, original numbers; tests the point of book exercise 13-5, which had no item)
- 0017 — two-state system (hν ≥ ΔE, probability highest near ΔE) and ranking of the ionisation energies of C, H, O, N (qcm)
- 0018 — frequency → energy → ionising or not for an extreme-UV photon (tf, derived)
## Errata added
- § Spectre continu — unit of the spectral density described as "watts par seconde par stéradian" while written W·s·sr⁻¹ — it is W per Hz per sr = W·s·sr⁻¹ (watt-second) (inconsistency; callout §3).
- § Rayonnements non ionisants vs corrigés 13-2/13-4 — text lists only X and γ as ionising, solutions put the threshold in the UV and call 19 eV UV ionising — extreme UV (λ < 91 nm) is ionising too (inconsistency; callout §5).
## Errata removed
- none. Verified the 6 existing ones:
  - ionisation-energy table (H 13.54, N 14.24 vs 13.60 / 14.53 eV) — kept (imprecise; NIST values from memory, not verified online). Callout §5 already present.
  - 13.6 eV threshold "justified by water ionisation" while H₂O ionises at ≈ 12.6 eV — kept (imprecise; 12.6 eV from memory). Callout §5 already present.
  - two-state system "absorption of hν − ΔE" — kept, fix reworded (resonance hν ≈ ΔE for bound–bound transitions; excess only towards a continuum). Callout added in §5 (was missing).
  - exercise 13-1 statement 10 cm vs solution 10 000 m — kept (inconsistency); callout added in §1 (was missing).
  - solution 13-2 "6.8 + 12 = 20 eV" — kept but kind changed key → imprecise (18.8 ≈ 19 eV; the final answer and conclusion are right, so not a wrong key); fix reworded; callout added in §4 (was missing).
  - solution 13-5 a ≈ 3 × 10⁻⁵ and v = 10¹⁶ Hz → 196 W — kept (key; correct ≈ 450 W, recomputed); fix now explains where 196 W comes from; callout added in §3 (was missing).
  All 8 errata now have exactly one callout (§1 ×1, §3 ×2, §4 ×1, §5 ×4).
## Watch-list lines rejected
- none (only the generic line "biophysique-*: recompute ALL calc items" applies — done; nothing specific for this slug in phase2_watch.md or derived.md)
## Open questions
- none
- Note: the source file units/biophysique/13.md also contains the first pages of chapter 14 (nucleus, stability, kinetics) — handled in biophysique-14 (e.g. the "131 − 53 = 78 protons" typo).

## Third pass (blind solve of all new/reworded items)
solved: 3 — disagreements: 0
### Answer changes (id — BEFORE → AFTER quoted exactly — reason)
- none
### Items reworded for clarity (id — why)
- none
### Open questions
- none
