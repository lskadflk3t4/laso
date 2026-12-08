# paces-qcm-01
checked: 69 items solved independently (60 existing: 58 qcm/tf/order/match/calc answered blind from a script that hid keys and shuffled order/match steps, then diffed; 2 cards read against the source — 57/58 matched, the 1 difference resolved in favour of the stored key; the 9 new items re-solved after writing), 20 calcs recomputed with Python (17 existing + 3 new) plus every worked number in the lesson (Cl isotopes, Cu²⁺ counts, Se/V positions, 4.0·10⁻⁸ → k_app 100, Hess CO −110.5, propane −2010, SO₃ ΔG −142 / 1050 K, HI 36 → 1.50/0.25 mol, PCr/ATP −12.5 → K' ≈ 130, pH table, buffer 4.98, NADH/O₂ −220 kJ, Cu²⁺/Cu 0.34, Fe³⁺/Fe −0.04) and the book's own numbers (QCM 26, 28, 29, 33, 44, 49, 50, 52, 53, 60, 62, 66, 69, 74).

## Answer-key changes
No stored key was wrong. Blind mismatch: 0021 option 3 "La réaction ne peut pas être élémentaire." — I first answered false (a termolecular 2A + B step is conceivable), but the stem fixes the equation as A + B → produits, for which an elementary step would need orders 1 and 1; stored key `[0, 2, 3, 4]` kept.
The following keys changed only because the items were rewritten in place for originality (same id/type/course point, new stem and options — see Content fixes):
- 0017 — elementary reactions → NO₂Cl two-step mechanism. BEFORE `"correct": [0, 3]` (options "Leur ordre global est égal à leur molécularité." … "4 NH₃ + 5 O₂ → 4 NO + 6 H₂O est très probablement élémentaire.") → AFTER `"correct": [0, 2, 3]` (options "L'étape (1) est unimoléculaire, donc d'ordre 1." / "Le bilan global est un acte élémentaire." / "L'ordre observé (1) diffère de la somme des coefficients des réactifs du bilan (2)." / "C'est l'étape lente qui impose la loi de vitesse." / "L'atome Cl joue le rôle de catalyseur."). Reason: the old five propositions were the book's QCM 24 propositions reworded.
- 0024 — catalyst. BEFORE `"correct": [0, 2, 4]` ("Il abaisse l'énergie d'activation." / "Il augmente la constante d'équilibre." / "Il n'apparaît pas dans l'équation-bilan." / "Il rend possible une réaction dont ΔG est positif." / "Une enzyme est un catalyseur.") → AFTER `"correct": [0, 1, 4]` (enzyme added to a mixture at equilibrium: composition unchanged / reverse reaction accelerated equally / enzyme consumed / K increases / equilibrium reached faster). Reason: mirrored book QCM 30.
- 0033 — combustion. BEFORE `"correct": [0, 2]` (ethanol: 3 O₂ / 6 H₂O / 2 CO₂ / ΔH > 0) → AFTER `"correct": [0, 1]` (0.50 mol propane: 2.5 mol O₂ / 1.5 mol CO₂ / 4.0 mol H₂O / absorbs heat). Reason: same four propositions as book QCM 35.
- 0034 — spontaneity. BEFORE `"correct": [0, 2]` ("Une réaction exothermique qui produit du gaz à partir d'un solide est spontanée à toute température." …) → AFTER `"correct": [0, 1, 4]` (2 H₂O(l) → 2 H₂ + O₂, ΔrH° = +572 kJ: ΔS > 0 / spontaneous at high T / never spontaneous / endergonic = endothermic / reverse spontaneous at 25 °C). Reason: options mirrored book QCM 38 d and 42 e.
- 0042 — coupled reactions. BEFORE `"correct": [0, 3]` (X–P −50 kJ: transfer −19.5 / "nécessairement exothermiques" / "ΔrG du transfert est nul" / "plus favorable") → AFTER `"correct": [0, 2, 4]` (glucose + Pi +13.8 coupled with ATP −30.5: −16.7 / Pi alone favourable / K' > 1 / ΔG proves heat release / free energies add). Reason: three options were book QCM 48 b/d and 50 a reworded.
- 0046 (calc) — weak-base pH. BEFORE `"answer": 10.95, "tol": 0.02` (149 mg of M = 149 in 100 mL) → AFTER `"answer": 11.1, "tol": 0.01` (0.596 g in 200 mL → C = 0.020 mol·L⁻¹; Python 11.10, exact quadratic 11.09). Reason: same "mass = M in mg in 100 mL → 10⁻² M" construction as book QCM 67.

## Calculation fixes
- none needed: all 17 existing calc answers, units and tolerances confirmed (0003 80 %, 0010 25, 0019 0.0198, 0020 0.884, 0022 8.0, 0023 1.92, 0031 −74.8, 0032 −183, 0035 4.81, 0036 1106, 0038 99.6, 0043 −50.09, 0045 2.9, 0046 10.95 (before rewrite), 0048 9.376, 0054 6, 0057 −0.22, 0059 −48.25, 0060 0.72). Lesson worked numbers all correct.

## Content fixes (lesson / keypoints / explanations vs source)
- Lesson §Thermochimie 3: added sub-heading + paragraph on nucleophiles/electrophiles, Lewis acids (neutral or charged) and carbocation stability (methyl < primary < secondary < tertiary) — tested by book QCM 34 b/c but not taught before.
- Combined erratum callouts split so each erratum entry has exactly one callout: QCM 34 d/e (§Thermochimie 3) and QCM 41 d/e (§Thermochimie 4).
- Missing callout added for the existing QCM 16–17 erratum (arsenic period) in §Classification périodique.
- Originality rewrites (in place): 0017, 0018 (TF now "rate of an order-2 reaction in L·mol⁻¹·s⁻¹", still false; old TF was book QCM 25 e reworded), 0024, 0030 (TF now a numeric sublimation check 6 + 41 ≠ 35, still false; old TF was book QCM 37 b reworded), 0033, 0034, 0042, 0046, 0055 option 4 (C₂H₆ + Br₂ → replaced by 2 Fe²⁺ + Cl₂, too close to the book's CH₄ + Cl₂).
- 0045 explanation: vague "pH inférieur à pKa − 0,5" criterion replaced by the actual dissociation (~11 %, exact pH 2.93).
- Derived flags: `"derived": true` + clause "Réponse déduite du cours (pas de corrigé dans le livre)." (fr/en/de) added to the 50 existing items whose answers rest on own examples/numbers (all except 0002, 0008, 0012, 0015, 0018, 0026, 0028, 0040, 0050, 0051, which restate explicit statements of the book's corrections). 0026 marked derived with a specific clause (book correction concludes the opposite, see erratum). New items 0061–0068 derived (0063 with an erratum-specific clause); 0069 not derived (book QCM 36 e correction).

## Translation fixes
- none needed. Numbers compared automatically across fr/en/de for every string (only word-vs-digit formatting differences such as "1ʳᵉ / first"); German sections 9–10 and the new texts read in full; terms consistent.

## Coverage (items added: id — topic)
- 0061 — disproportionation (H₂O₂), gamma rule on one species, O oxidation numbers
- 0062 — calc: log K = nΔE°/0.06
- 0063 — nucleophile / electrophile / Lewis acid / carbocation stability
- 0064 — tf: pKa + pKb = 14
- 0065 — intensive vs extensive quantities
- 0066 — calc: weak base pH by the quadratic (NH₃ 0.10 M → 11.12)
- 0067 — match: oxidation number of O (H₂O, H₂O₂, O₂, OF₂; all right-hand answers distinct)
- 0068 — calc: electrons exchanged (dichromate/Fe²⁺ → 6)
- 0069 — tf: activity ≠ concentration in concentrated solution
Total now 69 items.

## Errata added (where — error — correct version)
All from the written correction/statement text, none from tick marks; each has one callout where the topic is taught.
1. QCM 19 (corrigé, e) — Ce²⁺ given as [Xe] 4f² 6s² (58 e⁻, the neutral atom's count) — Ce²⁺ would be [Xe] 4f²; usual ions are Ce³⁺/Ce⁴⁺. (error; callout §Classification)
2. QCM 26 (corrigé, c) — k(40 °C) computed as 4.67·10⁻⁴ s⁻¹ (larger than k at 50.5 °C), so the statement giving 4.67·10⁻⁶ s⁻¹ is not accepted — Arrhenius gives 1.46·10⁻⁵ × e^(−1.138) = 4.68·10⁻⁶ s⁻¹ (Python; regression of the book's data confirms k(50.5 °C) = 1.459·10⁻⁵ s⁻¹): c is correct. (key; callout §Cinétique 2)
3. QCM 33 (statement + correction) — ΔrG° = −272 kJ given, yet Kp ≈ 3 derived — −272 kJ gives K ≈ 5·10⁴⁷; K = 3 corresponds to −2.72 kJ (factor 100 in the data); qualitative conclusions unchanged. (inconsistency; callout §Thermochimie 4)

## Errata removed (where — why)
- none. All 14 existing entries re-checked against the source correction text and confirmed: QCM 6 (Zr/Lu valence — kept as imprecise, convention), 15 d, 16–17, 32 d, 34 d, 34 e, 39 c/d, 41 d, 41 e, 44 c (V ≥ 10 L → [HI] ≤ 0.113 mol·L⁻¹; Python x = 0.0532, n(HI) = 1.1336 mol), 45 c, 58 a/b (thiolate 79.9 % at pH 7.4 with pKa 6.8), 65 e, 66 c (½(7.1 + 12.9) = 10.0).

## Watch-list lines rejected (reason)
- none (phase2_watch.md and derived.md have no line for this slug).

## Open questions (location — options — recommendation)
- Book QCM 63 b and 67 b corrections — the weak-base formula is printed "pH = 7 − ½ (pKa − pC)" while the numbers given (9.85, 11) follow 7 + ½ (pKa − pC). Could be a real sign typo or a conversion artefact of the formula layout — recommendation: no erratum (symbol may be displaced); lesson already teaches the correct formula.
- Book QCM 49 d — the correction's own relation (K'₃ = K₃·10⁻⁷) seems to make the statement "K₃ = 10⁷ K'₃" true while the text says it is false, but the primes are lost in the conversion — recommendation: no erratum, not used in items.
- Book QCM 64 / 70 — correction uses pKa₂ 10.4 and pH 7.4 (statement: 10.2, pH 7) and QCM 70 option c reads 10.9 while the correction keeps pH 10.8 (10.846 by Python) — minor, conclusions unchanged — recommendation: leave.
- Book QCM 29 — 6·10⁻³ × e^(−1.65 × 0.25) = 3.97·10⁻³ mol·L⁻¹, printed 3.9·10⁻³ (truncation); the intended option is still the closest — recommendation: leave.

## Third pass (blind solve of all new/reworded items)
solved: 18 — disagreements: 1
### Answer changes (id — BEFORE → AFTER quoted exactly — reason)
none
### Items reworded for clarity (id — why)
- paces-qcm-01-0055 — option 2 (2 R–SH → R–S–S–R + 2 H⁺ + 2 e⁻) is an oxidation half-equation, so « réactions d'oxydoréduction » could reasonably include it. Stem reworded to ask for « bilans complets de réaction d'oxydoréduction (oxydant et réducteur tous deux présents, sans électron libre) » (fr/en/de) and why[2] sharpened; answer [0, 4] unchanged.
### Open questions
none
