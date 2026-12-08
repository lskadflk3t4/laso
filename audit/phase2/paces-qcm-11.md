# paces-qcm-11
checked: 16 items solved independently (5 qcm, 3 tf, 1 card, 1 match, 7 calc; match shuffled before solving), 7 calcs recomputed + 9 lesson/erratum numbers recomputed in Python (molar volume at 0 °C and 37 °C, π of 1 osmol·L⁻¹ at 0 °C, Nernst 61 mV, NaCl worked example, plasma 0.56/1.86, QCM 6 333→303 K, QCM 12 1.4 vs 2.8, QCM 20 mole fraction 0.042), plus every book numeric answer (QCM 5, 7, 8, 14, 16–23, 27, 32).

## Answer-key changes   (for EACH: item id, question in a few words, BEFORE → AFTER quoted exactly, reason)
- No key disagreed with my blind answers (16/16 matched). The keys below changed only because the items were rewritten with new options for originality (see Content fixes):
- 0001 (states of matter, now "substance fills the flask and is compressible") — `"correct": [0, 2]` → `"correct": [0, 1, 4]` — new options.
- 0006 (real gas vs ideal gas, now Van der Waals comparison) — `"correct": [0, 3]` → `"correct": [0, 1, 2, 4]` — new options.
- 0015 (Nernst, now numeric scenario 61 mV) — `"correct": [0, 2, 3]` → `"correct": [0, 1]` — new options.
- 0003, 0007, 0016 rewritten as tf: answer stays `false`.

## Calculation fixes
- none (0004 98.4 atm, 0005 79.8 mmHg, 0008 8.92 × 10⁻³, 0009 0.5 osmol/L, 0011 1.116 °C, 0012 2.493 × 10⁵ Pa, 0014 5 L all correct; tol are relative, 0.02–0.03; lesson numbers correct)

## Content fixes (lesson / keypoints / explanations vs source)
- Lesson and keypoints match the source; no factual fix needed.
- Rewritten for originality (same id/type/course point, new angle):
  - 0001 — options 0/1 were book QCM 10 a/b reworded; now a "compressible substance filling its flask" deduction.
  - 0003 — was book QCM 24 b reversed; now dry ice (CO₂, triple point ≈ 5 atm) at 1 atm.
  - 0006 — options mirrored QCM 9 (b, d, e) and QCM 28 (a, e); now a Van der Waals a/b comparison.
  - 0007 — was QCM 11 d (flow dimension L²·T⁻¹); now "velocity × length" vs velocity × area.
  - 0013 (card) — front was the same question as QCM 15; now asks the sign of µ − µ₀ when a < 1.
  - 0015 — options mirrored QCM 30 a–e; now a numeric scenario (divalent ion, ratio 100, equal concentrations, higher T).
  - 0016 — was QCM 31 b (plasma 40 % of body weight); now plasma vs interstitial volume in a 70 kg adult.
- `derived: true` + clause "Réponse déduite du cours (pas de corrigé dans le livre)." (fr/en/de) added to: 0002, 0003, 0004, 0005, 0006, 0008, 0009, 0011, 0012, 0014, 0015, 0016 and new items 0017–0023, 0025–0027 (own numeric examples or points with no written correction). Not derived: 0001, 0007, 0010 (osmolarity/ionarity rules as in corrections 18–19, 32), 0013, 0024 (corrections 9, 10, 11, 15 state them).
- Note: 0010 has no `derived` flag although its numbers are own; its rule is the one written in corrections 18–19 — left as is.
- CO₂ triple point "≈ 5 atm" (0003) is from memory (5.1 atm), not verified online; stable physical constant.

## Translation fixes
- none (fr/en/de of lesson, errata and items agree; de terms checked: Resublimation, Massenanteil, Stoffmengenanteil, Binnendruck, Kovolumen)

## Coverage (items added: id — topic)
- 0017 — constant-volume heating, kelvin trap (QCM 6 topic)
- 0018 — mass-concentration unit conversions g·L⁻¹ / kg·m⁻³ / g·m⁻³ (QCM 8 topic)
- 0019 — mole fraction using density (solvent mass = solution mass − solute) (QCM 20 topic)
- 0020 — titre pondéral (QCM 13 topic)
- 0021 — osmolality from a freezing point (QCM 22 topic)
- 0022 — molality of an electrolyte from a freezing point (QCM 21 topic)
- 0023 — osmotic pressure of a strong electrolyte at 37 °C (QCM 23 topic)
- 0024 — ideal vs real fluid, real fluid at rest, flow conversion (QCM 11 topic)
- 0025 — fluid compartments of a 70 kg adult (QCM 31 topic)
- 0026 — evaporation vs boiling, boiling point at altitude, liquefaction (QCM 25 topic)
- 0027 — molar volume at 37 °C (QCM 24 e topic)

## Errata added (where — error — correct version)
- none new. The three existing errata were verified against the written correction text and kept unchanged (each has exactly one matching callout):
  - QCM 6 c — correction says halving °C halves P — at constant V, P ∝ T in K: 333 → 303 K gives ≈ 0.91 atm (key).
  - QCM 12 — stem gives 1.4 osmol·L⁻¹ but correction doubles it to 2.8 → 5.21 °C — with 1.4 osmol·L⁻¹ |Δθ| = 2.60 °C (inconsistency).
  - QCM 20 — correction uses 1000 g of water → 0.008 — with ρ = 1.048: 262 g solution, 207 g water, x ≈ 0.042 (key).

## Errata removed (where — why)
- none

## Watch-list lines rejected (reason)
- none (no lines for paces-qcm-11 in phase2_watch.md or derived.md)

## Open questions (location — options — recommendation)
- QCM 5 correction — the picture-text formula writes glucose as "C5H12O6" (glucose is C6H12O6); it appears only in a garbled picture-text block, so it may be OCR. Options: add an "error" erratum, or ignore. Recommendation: ignore (OCR-uncertain; does not change the result).
- QCM 21 correction — justifies taking molality = molarity "because 1 L of water weighs 1 kg", although the solution density (1.033) is given; the density-exact molarity is 0.795 mol·L⁻¹, which is the book's chosen answer anyway. Recommendation: no erratum (answer right, justification only approximate).
- QCM 29 — labelled albumin is physiologically a plasma marker, but the stem explicitly gives the concentration "per litre of blood", so the book's blood volume = 4 L is consistent with its own data. Recommendation: no erratum; item 0014 already teaches "check whether the concentration is in plasma or blood".

## Third pass (blind solve of all new/reworded items)
solved: 17 — disagreements: 0
### Answer changes (id — BEFORE → AFTER quoted exactly — reason)
none
### Items reworded for clarity (id — why)
none
### Open questions
none
