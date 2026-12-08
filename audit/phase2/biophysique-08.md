# biophysique-08
checked: 50 items solved independently (qcm/tf/card blind, order and match shuffled; all 50 Phase-1 keys matched my blind answers), 7 calcs recomputed in Python (0018 0.2; 0025 1.1; 0028 −0.6; 0037 49.11 → −30 after rewrite; 0038 66.59; 0041 75; 0042 0.26). All tol values are relative (0.02) and fine. Lesson numbers recomputed: 2√3/3 = 1.155; √3 ≈ 1.73 (+70 %); aVx = 1.5·Vx; PR 0.12–0.20 s = 3–5 mm at 25 mm/s; FC = 1 500/RR(mm). Book corrections recomputed: exercise 8-3 (tan β = √3 → 60.0°, 2/√3 → 49.1°), and the full sign table of exercise 8-3 Q3 (12 rows × 6 leads, all correct). QCM 8-1/8-2 keys are consistent with the text.

## Answer-key changes   (for EACH: item id, question in a few words, BEFORE → AFTER quoted exactly, reason)
- No key disagreed with my blind solving. The keys below changed only because the item was rewritten for originality:
- 0029 electrode swap — BEFORE stem "Un étudiant inverse les électrodes des deux poignets…", options D1/aVF/V4/D2/aVL, `"correct": [1, 2]` → AFTER left arm ↔ left leg swap (L ↔ F), options "D1 shows normal D2 / D3 inverted / aVR shows normal aVL / aVF shows normal aVL / precordials altered", `"correct": [0, 1, 3]`. The old item mirrored QCM 8-1 (same arm swap, same "which lead stays identical" propositions).
- 0012 reentry (order): step 3 "Il descend par la voie A seule" → "Il ne descend donc que par la voie A". This makes the causal order after "B, encore réfractaire, le bloque" unambiguous. The order is unchanged.

## Calculation fixes
- 0037 (originality): it reproduced exercise 8-3 Q2 (equal areas in D1 and aVF → 49°). It now asks for equal positive areas in D1 and aVL: BEFORE `"answer": 49.1` → AFTER `"answer": -30` (recomputed: √3·cos(−30°) = 1.5·cos 0° = 1.5). No stored value was wrong.

## Content fixes (lesson / keypoints / explanations vs source)
- §11 exam callout: it gave the book's exercise 8-3 results (60° with VF, 49° with aVF). It is replaced by an own example: D1 +2 mm and VF +3 mm → 68.9° (naive reading 56.3°); D1 +2 mm and aVF +3 mm → 60.0°. Same teaching point (coefficients √3k / k / 1.5k).
- 0044 explanation: now says that PR stays normal but the ventricle on the blocked side is activated late (matches the new erratum).
- `derived: true` + clause (fr/en/de) on 10 items: all 7 calcs (own numbers), 0029 and 0051 (own applications), and 0010 (its "what we say today" part — If/HCN, ivabradine — is general knowledge, not in the book).

## Translation fixes
- none needed. I compared numbers across fr/en/de by script; the remaining differences are ordinals ("1er degré" / "I. Grades") and wording ("darüber"). New strings were written in all three languages.

## Coverage (items added: id — topic)
- 0051 — qcm: R in D1 + QS in aVF → axis 0° to −90°, two projections needed to place the axis (QCM 8-2 / exercise 8-3 points, own scenario without the pacemaker trace)

## Errata added (where — error — correct version)
- § Troubles de la conduction (blocs de branche) (new, imprecise) — the book says a single bundle-branch block usually does not delay ventricular contraction — AV conduction is not delayed (normal PR), but the ventricle on the blocked side is activated late through the myocardium (qRs ≥ 0.12 s if complete, dyssynchrony). Callout in §12. From standard cardiology knowledge (memory, not searched online).
- Exercice 8-1, corrigé (existing entry, verified: the source writes "r1²" twice): it had no callout. Added the erratum callout in §6 next to the dipole formula.
- Kept and verified with their existing callouts: plateau near VNa (imprecise; plateau ≈ 0 mV, L-type Ca²⁺ vs K⁺), diastolic depolarisation by ↓PK only (imprecise; If/HCN + Ca²⁺), β-blocker figure reference 8-4 vs 8-3 (source line confirmed), "Wolff-Parkinson" + right-ventricle legend, sinus node listed among AV-block sites, P wave positive in D3, Bailey/Bayley spelling (Bayley is the correct name of the hexaxial system).
- All 9 errata now have exactly one erratum callout.

## Errata removed (where — why)
- none

## Watch-list lines rejected (reason)
- none for biophysique-08. The generic "calc items not flagged derived" line was confirmed and handled.

## Open questions (location — options — recommendation)
- §14 (chapter 9 opening, which sits in the 08 source file): the book gives "≈ 130 deaths/year (mean 1968–1993)" in its introduction and "≈ 140/year" in its incidence section. Both are reported as stated. These are dated figures from different periods, so this may not be a real inconsistency. Options: (a) leave as is, (b) add an inconsistency erratum. Recommendation: (a). I did not check current figures online. Biophysique-09 should handle them if it covers this section too; the coordinator may also want to avoid duplicating this content between 08 and 09.
- §13 LVH "shifts the axis towards −90°": left axis deviation in LVH is usually modest (marked deviation points more to left anterior hemiblock). This is the course's simplification and is kept without an erratum. Recommendation: leave.

## Third pass (blind solve of all new/reworded items)
solved: 4 — disagreements: 0
### Answer changes (id — BEFORE → AFTER quoted exactly — reason)
- none
### Items reworded for clarity (id — why)
- none
### Open questions
- none
