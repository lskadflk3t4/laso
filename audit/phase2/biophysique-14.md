# biophysique-14
checked: 25 items solved independently (order/match shuffled; all 25 stored keys matched), 11 calcs recomputed in Python (0005: 50 MBq; 0006: 25.9 h; 0007: 185 MBq; 0008: 6.23 × 10¹² atoms ≈ 1.0 ng; 0011: 25.6 h; 0021: 11 460 y; 0025: 14.3 Bq; new 0026: 22.1 h; new 0028: 11.57 d; new 0029: σ = 20, 360–440, 5 %; plus lesson ⁹⁹ᵐTc mean life 8.67 h = 8 h 40, λ(⁹⁹Mo) = 0.0103 h⁻¹, λ(⁹⁹ᵐTc) = 0.116 h⁻¹, 2⁻¹⁰, ±2σ = 95.45 %, 1 MeV/c² = 1.783 × 10⁻³⁰ kg) — all tol relative, OK. Also recomputed the book's solutions 14-1…14-5 (3.7 MBq, 2.5 × 10¹¹ atoms, 4.2 × 10⁻⁷ of the iodine ration; λ = 3.19 × 10⁻⁵ s⁻¹, 34 h; 15 h; 11.2 Bq not 16 Bq; 20 900 y).
## Answer-key changes
- none (all 25 stored keys matched my blind answers)
- 0023 rewritten for originality (it restated the proposition of book exercise 14-6), same id/type/topic: statement BEFORE "Si la teneur atmosphérique en ¹⁴C était plus forte autrefois qu’aujourd’hui, une datation qui prend la teneur actuelle comme référence surestime l’âge des fossiles." → AFTER "Si la teneur atmosphérique en ¹⁴C avait été plus faible autrefois qu’aujourd’hui, une datation qui prend la teneur actuelle comme référence surestimerait l’âge des fossiles."; answer BEFORE "false" → AFTER "true" (the reversed case, so the key flips; reasoning: less ¹⁴C at start → sample looks older → overestimate); explanation rewritten; derived: true.
## Calculation fixes
- none
## Content fixes (lesson / keypoints / explanations vs source)
- §2: added mean life τ = 1/λ = T/ln 2 (the book's "délai moyen 8 h 40" for ⁹⁹ᵐTc) and a paragraph on a two-radionuclide mixture in semi-log (book exercise 14-3), both missing.
- §5: "in medicine α are used only in contact with the target" replaced by a correct statement (contact applications and targeted internal radiotherapy with ²²³Ra) — the book's statement stays in an erratum callout.
- §8: fission no longer described as only spontaneous (mostly neutron-induced in practice) — book's statement kept in an erratum callout.
- Items 0005, 0006, 0007, 0008, 0011, 0021, 0025 (own numerical examples) and 0023 flagged derived: true + clause fr/en/de.
## Translation fixes
- none needed (numbers checked automatically across fr/en/de for all strings; §1, §5, §7 German read in full)
## Coverage (items added)
- 0026 — two radionuclides with equal initial activity: time for the activity ratio to reach 1 % (calc, own numbers; topic of book exercise 14-3)
- 0027 — semi-log curve of a mixture: final slope = longer-lived nuclide (tf, derived)
- 0028 — mean life τ = T/ln 2 (calc, ¹³¹I)
- 0029 — Poisson counting: σ = √X, ±2σ interval, relative precision 1/√X, normal approximation only for X > 30 (qcm)
## Errata added
- Tableau 14-I — proton 1.00759 u / neutron 1.00898 u (old ¹⁶O = 16 scale), 1 MeV = 1.77 × 10⁻³⁰ kg — current 1.00728 u (938.27 MeV), 1.00866 u (939.57 MeV), 1.783 × 10⁻³⁰ kg (imprecise; callout §0; CODATA values from memory, the scale-conversion factor 1.000318 was checked by arithmetic).
- § Stabilité / β⁻ and β⁺ — with N on the y-axis the book puts neutron-rich (β⁻) nuclei "below" and proton-rich (β⁺) "above" the stability zone — it is the other way round in that frame (inconsistency; callout §1; the lesson SVG was already drawn correctly).
- Corrigé 14-3 — final linear part attributed to the shorter-lived nuclide — it is the longer-lived one (key; callout §2).
- § Émission α — α used only for contact therapy — outdated: injected ²²³Ra (bone metastases of prostate cancer) and ²²⁵Ac-labelled ligands (imprecise; callout §5; from memory, not verified online).
- § β⁺ / CE (¹⁸F) — T = 112 min and "(β⁺, γ)" — T ≈ 109.8 min, no nuclear γ, only 511 keV annihilation photons (imprecise; callout §7; from memory).
- § Fission — defined as spontaneous only — practical fission is neutron-induced (²³⁵U, ⁹⁹Mo production) (imprecise; callout §8).
## Errata removed
- none. Verified the 9 existing ones:
  - "131 − 53 = 78 protons" → neutrons — kept (error).
  - ²⁰⁹Bi as stability limit — kept (α-radioactive, T ≈ 2 × 10¹⁹ y; from memory).
  - semi-log intercept N₀ → ln N₀ — kept.
  - Poisson ±2σ "96 %" → 95.4 % — kept (recomputed).
  - ⁹⁹ᵐTc constant labelled λ₁ → λ₂ — kept.
  - ²²²Rn half-life 4.2 d → 3.82 d — kept; extended to ²²⁶Ra 1 620 y → ≈ 1 600 y (the lesson already used 1 600 silently); callout updated.
  - α groups 4.8/4.6 MeV attributed to ²²²Rn → they belong to ²²⁶Ra decay (Rn-222 emits 5.49 MeV) — kept.
  - massless antineutrino — kept (imprecise); callout added in §6 (was missing).
  - corrigé 14-4 ≈ 16 Bq → ≈ 11 Bq — kept (key); fix now explains the cause (factor ln 2 omitted: n/T = 16.1 Bq); callout added in §8 (was missing).
  All 15 errata now have exactly one callout.
## Watch-list lines rejected
- none (only the generic "biophysique-*: recompute ALL calc items" line applies — done)
## Open questions
- none
- Note: units/biophysique/14.md also contains the first pages of chapter 15 (interactions, TEL/DLI, neutrons). Not audited here; for whoever does biophysique-15: the book writes the ejected electron's kinetic energy as (WL − ΔE), it should be ΔE − WL.

## Third pass (blind solve of all new/reworded items)
solved: 5 — disagreements: 0
### Answer changes (id — BEFORE → AFTER quoted exactly — reason)
- none
### Items reworded for clarity (id — why)
- none
### Open questions
- none
