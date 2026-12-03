# physio-02
checked: 29 items solved independently (19 qcm/tf, 3 match, 1 order + 6 cards reviewed; all 11 original calcs re-solved), 14 calcs recomputed (11 original + 3 added) plus all lesson worked numbers (Mr table, 90 mg/dL → 5 mmol/L, 0.9 % NaCl → 154 mmol/L, pH examples, 231 / 0.69 mOsmol, 0.3 %)

## Answer-key changes   (for EACH: item id, question in a few words, BEFORE → AFTER quoted exactly, reason)
- none (all stored keys matched my independent answers; the source has no answer key — its self-test is online only)
- physio-02-0011 option 3 (optical isomers): key unchanged (true) but option reworded. BEFORE "La forme D fait tourner la lumière polarisée vers la droite." / why "Vrai, selon la convention du chapitre (D = +)." → AFTER "Le D-glucose (dextrose) fait tourner la lumière polarisée vers la droite." / why "Vrai pour le glucose ; mais attention, la lettre D indique une configuration, pas le sens de rotation (le D-fructose dévie à gauche)." Reason: the general statement D = dextrorotatory is a source error (see errata); item now marked derived.

## Calculation fixes
- none (0004 6.25 %, 0014 90, 0015 0.2 mol, 0017 5.5 mmol/L, 0018 0.597 g, 0019 77 mmol/L, 0026 79.4 nmol/L, 0027 3.40, 0028 100, 0033 150 mOsmol/kg, 0034 257.6 kPa all confirmed in Python)

## Content fixes (lesson / keypoints / explanations vs source)
- §1 isotopes: ¹⁴C half-life text "plusieurs millénaires (le livre retient environ 5 570 ans)" → "environ 5 730 ans" + erratum callout; half-life scale bar relabelled/re-valued (5 730 y = 2 093 000 d).
- §1 isotopes, scale label and item 0004 prompt: ⁹⁹Tc → ⁹⁹ᵐTc (6 h belongs to the metastable isomer) + erratum callout.
- §2 shells table: K, Ca "3 et plus" → "4" (2,8,8,1 / 2,8,8,2) + erratum callout (Phase 1 had fudged the source's "three shells").
- §3 optical isomers paragraph: removed the equation D = (+) / L = (−); now states (+)/(−) give rotation, D/L give configuration; dextrose explanation kept for glucose.
- §7 pH paragraph, keypoint 10 and item 0029 why[1]: arterial pH "7,35–7,40" → "7,35–7,45" + erratum callout (standard reference range, from memory, not looked up online).
- Phase 1 had silently corrected three source errors (sucrose O₁₁, FeS = sulphide, CO₂ = 44) without recording them: errata + callouts added, teaching text unchanged.
- Derived clause ("Réponse déduite du cours (pas de corrigé dans le livre).", fr/en/de) appended to the explanation of the 11 existing derived calc items and of 0011.

## Translation fixes
- none (fr/en/de checked for meaning and for identical numbers in every string)

## Coverage (items added: id — topic)
- physio-02-0041 — qcm: solvent/solute, amphiphilic = amphipathic, 100 mM
- physio-02-0042 — tf: water dissociation equilibrium lies far to the left
- physio-02-0043 — calc: total osmolality as sum of contributions (own numbers, derived)
- physio-02-0044 — match: medical/research isotopes ↔ half-lives
- physio-02-0045 — qcm: molecule vs compound vs mixture, molecular vs structural formula
- physio-02-0046 — calc: number of molecules from mmol and Avogadro constant (derived)
- physio-02-0047 — tf: K and Ca have four electron shells (derived; reinforces erratum)
- physio-02-0048 — qcm: logarithms (log₁₀, ln, base e) and pH (derived)
- physio-02-0049 — calc: osmolality contributed by albumin (own numbers, derived)

## Errata added (where — error — correct version)
- §2.1 ¹⁴C — half-life 5 568 y — 5 730 ± 40 y (5 568 is the old Libby value) [imprecise; from memory]
- §2.1 ⁹⁹Tc — "⁹⁹Tc, half-life 6 h" — the diagnostic isotope is ⁹⁹ᵐTc (6 h); ground-state ⁹⁹Tc ≈ 211 000 y [imprecise; from memory]
- §2.1 electron shells — K and Ca have three shells — four (2,8,8,1 and 2,8,8,2) [error]
- §2.2 sucrose — 10 oxygen atoms, C₁₂H₂₂O₁₀ — C₁₂H₂₂O₁₁ [error; watch list confirmed]
- §2.2 Mr of CO₂ — summary sentence says 32 after computing 44 — 44 [inconsistency; watch list confirmed]
- §2.2 FeS — "sulfate ferreux" — sulfure ferreux / iron(II) sulphide; ferrous sulphate is FeSO₄ [error; watch list confirmed]
- §2.2 + caption of fig. 2.3e — D = (+) = rotates right, L = (−) = left — D/L are configuration descriptors; rotation sign is independent (D-fructose is (−), L-alanine is (+)) [error]
- §2.3 weak electrolytes — phosphate written PO₄³⁻ — at body pH it is HPO₄²⁻ / H₂PO₄⁻ [imprecise]
- §2.3 arterial pH — 7.35 to 7.4 — reference range 7.35–7.45 [imprecise]

## Watch-list lines rejected (reason)
- none (all three confirmed)

## Open questions (location — options — recommendation)
- §2.1 "91 éléments naturels" (kept in lesson) — textbooks variously give 90, 92 or 94 depending on whether trace/transient elements (Tc, Pm, Np, Pu) are counted — recommendation: leave as is, no erratum (convention-dependent, not a clear error).
- §2.3 the book calls OH⁻ "ion hydroxyle" (lesson fr keeps it; de uses Hydroxidion) — strict IUPAC name is hydroxyde/hydroxide — recommendation: leave, terminology only.
- §2.3 tonicity: the book says 0.9 % NaCl ≈ 310 mOsmol/kg (ideal 2 × 154 = 308; the measured value is nearer 286–290 because dissociation is not ideal) — recommendation: keep the book's idealised figure, no erratum at this level.

## Third pass (blind solve of all new/reworded items)
solved: 11 — disagreements: 0
### Answer changes (id — BEFORE → AFTER quoted exactly — reason)
- none
### Items reworded for clarity (id — why)
- none
### Open questions
- none
