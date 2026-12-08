# biophysique-01
checked: 38 items solved independently (all qcm/tf/order/match before edits; order and match solved shuffled), 22 calcs recomputed in Python (+2 new calcs computed)

## Answer-key changes
- none from the independent check (all 38 blind answers and all 22 calc answers matched the stored keys).
- 0056 (hyperprotidaemia φ 0.86 / molality 150, flame / indirect / direct readings) was rewritten for originality (see Content fixes), so its key now refers to new options: BEFORE `correct: [0,1,2]` on "A) La photométrie de flamme donne ≈ 129 mmol/L. B) La potentiométrie indirecte affiche une valeur basse. C) La potentiométrie directe affiche une valeur normale." → AFTER `correct: [0,1,2]` on "A) Sa natrémie (molarité) est d’environ 130 mmol/L. B) La potentiométrie indirecte (après forte dilution) donne une valeur voisine de celle de la photométrie de flamme. C) La potentiométrie directe affiche environ 138 mmol/L." (D, E false).
- 0046 (tracer match) pairs rewritten because two right-hand answers were duplicated ("Eau totale" ×2, "Volume extracellulaire" ×2): BEFORE "Albumine marquée→Volume plasmatique; Sulfate ³⁵S→Volume extracellulaire; Eau lourde→Eau totale; Antipyrine→Eau totale; Mannitol→Volume extracellulaire" → AFTER "Albumine marquée→Volume plasmatique; Mannitol→Volume extracellulaire (meilleure estimation); Eau lourde→Eau totale; Inuline→Sous-estime le volume extracellulaire; Sodium radioactif (²⁴Na)→Surestime le volume extracellulaire".

## Calculation fixes
- none. All 22 calcs correct (answer, unit, relative tol, steps). Values: 0002 8.31, 0005 128.8 kPa, 0010 100, 0012 99.46 %, 0014 75 mL, 0016 5.5, 0017 150.3, 0021 1.064, 0022 99.43 %, 0024 20, 0027 0.036 %, 0031 43.19 L, 0033 15.84 L, 0036 321.4, 0037 0.70, 0041 4.47, 0045 5.45 L, 0049 41.85 L, 0052 3990, 0053 2800, 0055 160.9, 0057 140.5.
- Lesson worked examples recomputed, all correct: weak acid 30 mmol/40 % → 42 mOsm; syrup 2.5 g/50 mL; φ 0.92 → 138/0.92 = 150; 1/(1+0.018×0.5) = 0.991; 290 mOsm → 0.9948, Δ 1.8×10⁻⁴; Na₂SO₄/MgCl₂ table (24 = 24 mEq, 36 mOsm); haematocrite water split 0.324/0.512 → 39/61 %; dye 30 mg/2 mg/L = 15 L; cint Na 140×2/25 ≈ 11 and 140×5/28 = 25; φ 0.86 → 129; 70 kg split 25/14/3 L.
- Source corrections recomputed (QCM 1-1 to 1-13, exercises 1-1 and 1-2): all book results correct (only "58,5" for 4100/70 = 58.6 and a missing "5 ×" in QCM 1-13 b are trivial typos, not logged as errata).

## Content fixes (lesson / keypoints / explanations vs source)
- §0 covalent-bond sentence and scale block: the book's "400–800 kJ/mol" replaced by "several hundred kJ/mol (C–C ≈ 350, O–H ≈ 460, N≡N ≈ 945)"; scale items now C–C 348 and N≡N 945 (erratum added). 0001 why C updated accordingly.
- §10 ion table: ionised Ca²⁺ row now "≈ 1,2 (livre : 1,5) ; total 2,5", key idea "≈ la moitié liée/complexée" (was "≈ 40 % lié"); ionised Mg²⁺ "≈ 0,6 (livre : 1)". Key callout on calcaemia and 0042 why C updated (erratum added).
- Erratum callout "incohérences du tableau ionique" split into two callouts (one per errata entry); the plasma-water-column entry/callout now notes that HCO₃⁻ is converted correctly and Ca/Mg are rounded to 0.5 (book's own footnote), instead of saying Ca/Mg are simply "unchanged".
- Added the missing callout for the existing erratum "Corrigé exercice 1-1, question 2" (osmolalité vs molalité) in §13.
- Originality rewrite: 0056 mirrored book exercise 1-1 Q5 (patient B, hyperprotidaemia φ 0.87, molality 150, flame/chain 1/chain 2) → now a massive-hypertriglyceridaemia case (φ 0.88, molality 148, analyser factor 0.93), own options. derived added.
- Derived flag + clause (fr/en/de) added: all 22 existing calcs (calc clause "Exemple chiffré original ; réponse calculée d’après le cours (pas de corrigé dans le livre).") and qcm 0011, 0013, 0023, 0032, 0056, 0058 ("Réponse déduite du cours (pas de corrigé dans le livre).").

## Translation fixes
- none needed (automatic number comparison fr/en/de over all strings: only thousands-separator differences; spot-checked keypoints, summary, items in en/de).

## Coverage (items added)
- 0061 — mole fraction of a solute from its molality (fi = M₀·c·fH₂O) (tested by the book's QCM 1-7 type, own numbers)
- 0062 — blood urea level from the blood aqueous fraction (book QCM 1-13 notion, own numbers)
- 0063 — extracellular water vs extracellular volume, interstitial water by difference, total water = amount of water (book exercise 1-2 A notion)

## Errata added (where — error — correct version)
- § Structure de la matière (énergies de liaison) — covalent bonds 400–800 kJ/mol — many common single bonds are below 400 (C–C ≈ 350, C–N ≈ 305, C–O ≈ 360) and triple bonds above 800 (N≡N ≈ 945); "a few hundred kJ/mol" (imprecise; standard bond-enthalpy values from memory, not web-verified).
- Tableau 1-IV note (5) / tableau 1-V — ionised Ca 1.5 mmol/L of 2.5 total, ionised Mg 1 mmol/L — normal ionised Ca²⁺ ≈ 1.15–1.30 mmol/L (≈ half of total), ionised Mg²⁺ ≈ 0.5–0.7 mmol/L; 1.5 would be hypercalcaemia (imprecise; standard reference ranges from memory, not web-verified).

## Errata verified and kept (pre-Phase-1 rule)
- Avogadro defined by 12 g of ¹²C → fixed exactly since the 2019 SI revision (kept; from memory).
- Percentage defined as g/100 g of solution → pharmaceutical % for infusions is w/v (kept).
- CaCO₃ "totally dissociated" at 5 mmol/L → practically insoluble (kept, kind error).
- Haematocrit read as water split 45/55 → with aqueous fractions ≈ 39/61 %, as the book's own QCM 1-13 implies (kept).
- Glucose enters most cells only with insulin → insulin-dependent GLUT4 mainly muscle/heart/fat (kept).
- Phosphates 4/5 divalent vs table ratio 1.6 mEq/mmol (kept; callout now separate).
- Plasma-water column not divided uniformly by φ (kept; wording refined, callout now separate).
- Mannitol 180 g/mol vs 182 (364 mg = 2 mmol in exercise) (kept).
- Correction ex. 1-1 "osmolalité du sodium" = molality (kept; callout added).

## Errata removed
- none

## Watch-list lines rejected
- none. The only relevant line (phase2_watch.md: "Pre-Phase-1 calc items with invented numbers not flagged derived: … biophysique-*") is confirmed and fixed: all calcs recomputed and flagged derived. No biophysique-01 lines in derived.md.

## Open questions
- The source unit file ends with the beginning of chapter 2 (hydrosodé balance, volémie efficace) and some chapter-2 QCM answers; the lesson keeps a short "Ouverture" section (§14) and 3 items (0058–0060) on it, overlapping with biophysique-02. Options: keep (current) / drop §14 and those items. Recommendation: keep — short, correct, useful bridge.
- Exercise 1-1 correction says indirect potentiometry "devient la méthode la plus couramment utilisée"; the lesson follows this. True for most central laboratories; no change.

## Third pass (blind solve of all new/reworded items)
solved: 5 — disagreements: 0
### Answer changes (id — BEFORE → AFTER quoted exactly — reason)
- none
### Items reworded for clarity (id — why)
- none
### Open questions
- none
