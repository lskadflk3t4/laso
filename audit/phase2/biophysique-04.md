# biophysique-04
checked: 47 items solved independently (18 qcm, 12 tf, 12 calc, plus 4 match and 1 order solved blind with shuffled sides; only disagreement 0024 option 3, where on re-reading the stored key is right: at equilibrium Q_D ≠ 0, it is balanced by Q_F), 12 item calcs + lesson numbers recomputed in Python (RT/F = 26.73 mV, ×ln10 = 61.5 mV, RT = 2.58 kJ/mol, Π ≈ 2.58 kPa ≈ 26.3 cmH₂O per mOsm/L at 310 K, ultrafiltration sign table, diffusion statistics example) and the book's QCM 4-1…4-5 and exercise corrections 4-1…4-3 checked.
Source read in full: units/biophysique/04-opening.md (= end of 03.md) + 04.md.

## Answer-key changes
- none (all stored keys confirmed).

## Calculation fixes
- none. All 12 calcs correct (0004 215.09 vs 215, 0023 51.52, 0035 64.02, 0039 1.03, 0010 0.386 …; tol relative OK).
- Lesson §19 formula: second expression made explicit as a magnitude, "V_eq-i ≈ (61,5 mV/z_i)·log₁₀(c_i2/c_i1)" → "|V_eq-i| ≈ (61,5 mV/|z_i|)·|log₁₀(c_i2/c_i1)|" (it contradicted the signed V₂ − V₁ = −(RT/z_iF)·ln(...) written just before it).

## Content fixes (lesson / keypoints / explanations vs source)
- Added "derived": true + clause "Réponse déduite du cours (pas de corrigé dans le livre)." (fr/en/de) to all 12 calc items (invented numbers): 0004, 0010, 0017, 0020, 0023, 0025, 0028, 0030, 0034, 0035, 0039, 0048.
- 0008 (electric mobility): option 4 "Elle s’exprime en siemens" repeated an option of the book's QCM 4-5 → replaced by "Elle a le même signe pour Na⁺ et pour Cl⁻" (false; why updated). Key unchanged "[0, 1, 2]".

## Translation fixes
- none (numbers compared across fr/en/de programmatically — only thousands-separator differences; items read).

## Coverage (items added: id — topic)
- none needed: every section and every point tested by the book's QCMs/exercises (molar volume, dimensions of b’/volt/u’, v = −b’V̄ dP/dx, v = u’E, combined diffusion + convection, electrodiffusion models) already has an original item. 50 items.

## Errata added (where — error — correct version)
- § Notations, coefficient de friction — "loi de Stockes" — Stokes' law (kind imprecise; callout added in §2, consistent with the Henderson-Hasselbalch spelling erratum of chapter 3).
- Existing erratum "§ Filtration (condition de conservativité)" (D_i in d²P/dx² = 0) had no callout → erratum callout added in §13 (filtration).

## Errata removed (where — why)
- none. All 7 existing errata verified against the source:
  current direction "du plus négatif vers le plus positif" (error); Q_UF = +L_H·S·P_eff vs −L_H·S·(ΔP − ΔΠ) (inconsistency; ch. 5 relation 5-2 indeed has the minus sign — checked in 05.md); RT = 26 mV (should be RT/F, 61.5 vs 60 mV; imprecise); V_eq absolute in text vs signed in fig 4-9 and (4-21) (inconsistency); Γ_i called "conductivité" (imprecise); D_i typo (error); aortic stenosis 50 mmHg (imprecise).
- Reworded: aortic stenosis erratum (entry + callout). The old fix claimed 50 mmHg was "an old peak-to-peak criterion"; that is not established. Now: current guidelines use mean gradient ≥ 40 mmHg (or Vmax ≥ 4 m/s, valve area ≤ 1 cm²), and 50 mmHg is a threshold from older guidelines. Current criteria were checked online (2014 AHA/ACC criteria as summarised at https://pmc.ncbi.nlm.nih.gov/articles/PMC4486179). That the older guidelines (ACC/AHA 1998) used a mean gradient > 50 mmHg is from memory and was not checked online.

## Watch-list lines rejected (reason)
- none (only the generic "biophysique-* calc items" line applies; confirmed, all calcs recomputed and flagged derived).

## Open questions (location — options — recommendation)
- §5 scale block (free diffusion coefficients at 37 °C: urea 1.6, glucose 0.9, inulin 0.2, albumin 0.08 × 10⁻⁹ m²/s) — not in the source (general knowledge; plausible orders of magnitude). Options: keep as is, or label it "ordre de grandeur, hors livre". Recommendation: keep; the title already says "ordre de grandeur".

## Third pass (blind solve of all new/reworded items)
solved: 1 — disagreements: 0
### Answer changes (id — BEFORE → AFTER quoted exactly — reason)
- none
### Items reworded for clarity (id — why)
- none
### Open questions
- none
