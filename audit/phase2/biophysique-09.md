# biophysique-09
checked: 16 items solved independently (6 qcm, 4 tf, 2 order, 2 match, 2 card checked) — all 19 Phase-1 keys agreed with my blind answers; 3 calcs recomputed (+ 1 new) plus 4 worked numbers in the lesson (110 mA, 147 mA, 200×0.4 = 80 mA, density example)

## Answer-key changes
- biophysique-09-0001 (rewritten for originality, see Content fixes) — correct "[0, 3, 4]" → "[0, 1, 4]" (new options; old ones mirrored book QCM 9-1).
- biophysique-09-0018 (rewritten for originality) — correct "[4]" → "[1, 2]" (new options; old ones mirrored book QCM 9-3 a–c and 9-2e).
- biophysique-09-0014 (options 0 and 1 rewritten for originality) — correct "[1, 2, 4]" → "[0, 1, 2, 4]" (new option 0 "DC needs ~90–120 mA to match 30 mA at 50 Hz" is true).
- biophysique-09-0010 (statement rewritten for originality) — answer "False" → "True" (new statement: hand-to-hand, F = 0.4, is less fibrillogenic than the reference path).
- No key was wrong in the Phase-1 version.

## Calculation fixes
- none (0005 = 100 mA, 0006 = 20 J, 0009 = 60 mA, lesson examples 110 / 146.7 mA and 200 × 0.4 = 80 mA all correct; tol 0.02 relative OK). Calc items 0005, 0006, 0009 flagged `derived: true` with the fr/en/de clause (invented numbers, no book correction).

## Content fixes (lesson / keypoints / explanations vs source)
- Originality rewrites (same id/type/point, new stem/options): 0001 (now definitions + French statistics: 0.15 % / 3 % fatal, 3–4 % of burn admissions, male predominance, lightning ~11/yr), 0018 (now first aid: insulating object, defibrillation by specialised team, burns centre, muscle effects stop with current, metal umbrella), 0014 options 0–1 (DC ×3–4 numeric, HF thermal), 0004 option 0 (220 V total resistance 1–2 kΩ instead of the book's "skin > 1 MΩ" proposition), 0008 option 0 (descending limb of T instead of the book's "QRS" proposition), 0010 (F = 0.4 angle instead of the book's hand-hand vs hand-foot proposition).
- Callout for 130 vs 140 deaths turned from `tip` (which invented an explanation "different reference periods") into an `erratum` callout with matching entry.
- Electroporation "paroi" callout: kind `tip` → `erratum` (it had an errata entry but no erratum callout).
- QCM 9-3e callout: the `trap` callout turned into the `erratum` callout for that entry (entry had no erratum callout).
- Heart-current-factor table: added the missing "both hands → feet" row (1; book prints 1.5), which the erratum already mentioned.

## Translation fixes
- none (en/de checked against fr; terminology correct).

## Coverage (items added: id — topic)
- biophysique-09-0020 — voltage categories (≤ 50 V / 50–1000 V / > 1000 V), 230 vs 400 V, lightning characteristics
- biophysique-09-0021 — clinical severity ladder of electrisation (order)
- biophysique-09-0022 — current density j = I/S vs 70 mA/mm² charring threshold (calc, derived)
- biophysique-09-0023 — heart-current factor F per path (match; reference row avoided because of the table erratum)
- biophysique-09-0024 — sequelae: neurological sequelae mainly upper limbs (tf)

## Errata added (where — error — correct version)
- Chapter opening / § Incidence globale — ~130 deaths/yr then ~140 deaths/yr (excl. lightning), not reconciled — inconsistency; remember 130–140/yr.
- § Différents aspects cliniques — "choc cardiogénique par hypovolémie" — shock from volume loss is hypovolaemic; cardiogenic = pump failure (imprecise).
- Existing erratum "Correction QCM 9-3e": kind changed `key` → `imprecise` (the key "false" is right; only the justification is badly worded); fix text reworded.

## Errata removed (where — why)
- none. Verified and kept: skin 1 Ω vs correction 1 kΩ (inconsistency); Table 9-II F = 1.5 for the reference path left hand–feet and both hands–feet (IEC 60479-1 gives 1.0; from memory, not checked online); fig. 9-2 legend swapping hyper-/hypo-excitability of RRP and supernormal period (error); QCM 9-3e justification (imprecise); "paroi" for cell membrane (imprecise).

## Watch-list lines rejected (reason)
- none for this slug (only the general line "recompute all biophysique calc items" — done).

## Open questions (location — options — recommendation)
- Table 9-II F = 1.5 for left hand–feet: could be a conversion (OCR "1,0" → "1,5") rather than a printing error — options: keep as `error` / downgrade to `inconsistency` / drop. Recommendation: keep (the text itself defines this path as the reference, so the printed value contradicts it either way).

## Third pass (blind solve of all new/reworded items)
solved: 11 — disagreements: 1
### Answer changes (id — BEFORE → AFTER quoted exactly — reason)
- none
### Items reworded for clarity (id — why)
- biophysique-09-0018 — option B ("La défibrillation (choc électrique externe) est réalisée par une équipe spécialisée, comme les pompiers ou le SAMU.") follows the book, but the rule has changed: in France any bystander may now use an AED (DAE). Option B now starts "Selon le livre, …" (fr/en/de); why[1] and explain mention the current rule. Answer [1, 2] unchanged.
### Open questions
- none
