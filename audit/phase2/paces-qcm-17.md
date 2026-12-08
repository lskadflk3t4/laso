# paces-qcm-17
checked: 25 items solved independently (18 existing solved blind before reading keys: 9 qcm, 2 tf, 1 card read, 1 match shuffled, 6 calc; plus the 7 added items), 11 calcs recomputed in Python (0002 11.997 kPa; 0004 185.2 mmHg; 0007 50 cm/s; 0010 3998 Pa; 0011 6; 0012 1250; 0020 1.25 m/s; 0021 1.0 m/s; 0024 1350; 0025 3 cm; 0009 0.8⁴ = 0.41 / ×2.44) plus every lesson number (capillary example 159.9 Pa = 1.20 mmHg, Pitot 2 m/s, catheter 0.4 m/s, oil U-tube 10.8 / 1.2 cm, posture svg 30 / 90 / 75 mmHg, 101325/760 = 133.3 Pa) and the book's own figures (QCM 148, 155, 157, 160, 161 recomputed: all consistent).

Note: the unit file holds only the corrections; the book's statements (QCM 137–164) were read in the raw book (lines ~28870–29237) for the originality and errata checks.

## Answer-key changes   (for EACH: item id, question in a few words, BEFORE → AFTER quoted exactly, reason)
- No stored key was wrong: all 18 blind answers matched the stored keys.
- Keys changed only because items were rewritten for originality (new options, new key):
  - 0003 (pressures in a fluid → water-tank scenario): "correct": [0, 1, 3] → [0, 1, 3] (same indices, new options).
  - 0006 (Bernoulli → terms of the equation): "correct": [0, 2, 4] → [0, 1, 3].
  - 0008 (coronary dilatation → pipe widening 2 → 6 cm²): "correct": [0, 1, 4] → [0, 1, 4] (same indices, new options).
  - 0009 (Poiseuille segment → arteriole radius 20 → 16 µm): "correct": [0, 2] → [0, 1, 3].
  - 0014 (viscosity → whole-blood sample in a viscometer): "correct": [0, 1, 3] → [0, 1, 2, 3].
  - 0016 (occlusion risk → reading the tension-radius diagram): "correct": [0, 2] → [0, 1, 2].

## Calculation fixes
- none (all calc answers, relative `tol` 0.01–0.03, units and step numbers correct)

## Content fixes (lesson / keypoints / explanations vs source)
- Originality (items): 0003 mirrored QCM 140 (+139c, 150a); 0006 mirrored QCM 143 (+142e); 0008 mirrored QCM 159 (same coronary-dilatation stem and four propositions); 0009 mirrored QCM 141 (same artery segment, L, r/2 → ÷8 trap, viscosity, power); 0014 mirrored QCM 156 (+162d); 0016 mirrored QCM 151 (same stem and the same five causes). All rewritten in place, same id/type/course point, own scenario and numbers.
- Originality (lesson): S4 worked example used the book's QCM 146 numbers (limit 1 L/min, 3 L/min → Re 6000) → now 0.8 L/min and 2 L/min → Re 5000. S5 list used QCM 163's numbers (20 s⁻¹, 40 and 35 Pa·s → 800 / 700 Pa) → now 25 s⁻¹, 12 and 8 Pa·s → 300 / 200 Pa.
- S1: added the mean-arterial-pressure formula PAM ≈ PD + (PS − PD)/3 with an own example (150/90 → 110 mmHg); the book's corrections for QCM 158 and 160 rely on it and items 0005 used it without the lesson teaching it.
- S6: wall elasticity curve now also named "courbe de Hooke", the term used in the corrections of QCM 149 and 151.
- Formula blocks: French words removed from the language-neutral `expr` ("= constante" → "= const."; "Puissance dissipée = ΔP × Q" → "P_diss = ΔP × Q" with a trilingual legend entry).
- Derived flags: `derived: true` + the fr/en/de clause added to 0001–0016 (own numbers / own scenarios / general knowledge; 0016's clause says the book's key is wrong, see erratum). 0017 (Laplace card) and 0018 (match of laws) left underived: settled by the corrections of QCM 140, 141, 143, 147.

## Translation fixes
- none (fr/en/de compared string by string; numbers compared by script across the three languages)

## Coverage (items added: id — topic)
- 0019 — fluid types: gas compressibility, heat release in real-fluid flow, real fluid at rest treated as perfect, flow-rate unit (QCM 139)
- 0020 — calc: continuity equation in a narrowing, velocity from diameters (QCM 142/143/150)
- 0021 — calc: Pitot probe v = √(2 g Δh) (QCM 144)
- 0022 — elastic properties of arteries: energy storage, ageing, pulmonary artery vs aorta, Laplace T ∝ r (QCM 147)
- 0023 — stenosis with a perfect fluid: velocity, kinetic and lateral pressure, flow, Bernoulli not Poiseuille (QCM 152)
- 0024 — calc: Reynolds number in a stenosis and murmur on exertion (QCM 157)
- 0025 — calc: U-tube with two immiscible liquids (QCM 161)

## Errata added (where — error — correct version)
- none new.
- Existing errata verified against the written correction text: QCM 138 (imprecise: 101 360 Pa and "1,013 Pa" → 101 325 Pa, 1.013 bar) kept; QCM 152 c (imprecise: Poiseuille invoked for an ideal fluid → Bernoulli + continuity) kept; QCM 151 d kept, kind "error" → "key" (the correction marks the proposition true); QCM 149 e kept, kind "imprecise" → "key" and claim/fix reworded (the correction marks false a proposition that is true: higher ΔP gives a larger equilibrium radius); QCM 142 reworded (see below). Each remaining erratum has exactly one callout (S0, S2 ×2, S6 shared callout for 149 + 151).

## Errata removed (where — why)
- QCM 142 d part (entry and callout trimmed; the b part stays): the correction calls "incompressible fluid ⇒ constant density" false because density can vary with temperature, and itself notes that some courses teach it as constant. That is a defensible nuance (incompressible = density independent of pressure), not a clear error. Entry "where" now "QCM 142, corrigé b".

## Watch-list lines rejected (reason)
- none (no watch-list or derived.md line for this slug)

## Open questions (location — options — recommendation)
- Item 0013 (limit flow 2 L/min, then 6 and 1 L/min) follows the same scheme as book QCM 146 (limit flow, multiples of it) with different numbers and partly different propositions. Options: keep, or rewrite around velocity/diameter. Recommendation: keep.
- QCM 163 (rheology): by the book's own definitions both liquids are shear-thickening (proposition b true), but the tick marks seem to give d only and the correction text is silent on b (its explanation of the stress comparison is labelled "a", a displaced letter). Per the PACES rule no erratum was recorded. Recommendation: leave.
- QCM 154 correction writes ΔP = 1000 × 10 × 5 = 4500 Pa (should be × 0.45); likely conversion loss of "0,4". Not recorded as an erratum. Recommendation: leave.
- No `outdated` kind exists; none needed here.

## Third pass (blind solve of all new/reworded items)
solved: 13 — disagreements: 0
### Answer changes (id — BEFORE → AFTER quoted exactly — reason)
- none
### Items reworded for clarity (id — why)
- none
### Open questions
- none
