# paces-qcm-42
checked: 60 items solved independently (58 qcm/tf/order/match/calc answered blind then diffed, 2 cards read against the source; 57/58 matched), plus the 24 new items re-solved after writing; 7 calcs recomputed (5 existing + 2 new) and the lesson's worked numbers (half-life scale, 87.5 % / 97 %, 245 L, 5–10 h)

## Answer-key changes
- paces-qcm-42-0040 — E = 0.8, hepatic blood flow falls. BEFORE `"correct": [1, 2, 3]` with options 2 "la biodisponibilité orale augmente." and 3 "l'aire sous la courbe augmente." → AFTER `"correct": [1, 2]` with option 2 "après une dose intraveineuse, l'aire sous la courbe augmente." (true) and option 3 "la biodisponibilité orale augmente nettement." (false). Reason: the item copied the book's QCM 186 correction, which is self-contradictory (E said to stay 0.8 yet F said to rise; hepatic F = 1 − E). Clearance ↓ and IV AUC ↑ are the safe points; oral F does not rise. why[0] also corrected (E does not fall; it tends to rise slightly, it is not "fixed at 0.8"). Marked derived, erratum referenced.

## Calculation fixes
- none (0015 = 75 %, 0034 = 40 %, 0035 = 40 L, 0042 = 30 mg, 0043 = 6.93 h all confirmed with Python; tol and units fine)

## Content fixes (lesson / keypoints / explanations vs source)
- §Élimination et clairance, worked example E = 0.8: rewritten (previously repeated the book's "E unchanged, so oral bioavailability and AUC rise").
- §Variabilité, last sentence: "an inflammatory syndrome is not a classic factor" replaced by the correct statement (α1-acid glycoprotein ↑, albumin ↓, CYP ↓); the book's claim is kept visible in an erratum callout.
- §Voies d'administration, trap callout: it said "IV does not accelerate bioavailability", which contradicts the written correction of QCM 149/161 (statement counted true); now says IV bioavailability is complete and immediate and that the book accepts the wording.
- §Canaux, table row lindane: main recognised mechanism (GABA-A chloride channel block) added, book's ATPase claim kept visible.
- §Règles de prescription, midwife row: single narcotic allowed (injectable morphine 10 mg, max two ampoules per patient) added — checked on the Ordre des sages-femmes list of prescribable medicines (ordre-sages-femmes.fr).
- Formula blocks made language-neutral (they contained French words in all three languages): F = (AUC(x) × D(IV)) / (AUC(IV) × D(x)); Cl(R) = Cl(F) + Cl(S) − Cl(Ra); Cl = Q × E; RR = I(E+) / I(E−), with legends added.
- 0056: stem "est, par définition, un effet" → "est un effet" (option "to be reported by a doctor" is true but is a consequence, not a definition criterion); why[3] reworded. Key unchanged.
- Derived clause added to the explanations of 0008, 0010, 0012, 0015, 0022, 0034, 0035, 0042, 0043 (fr/en/de); `derived: true` kept. 0040 newly marked derived.
- Lesson gaps filled from the source: French market figures + pharmacy margin, pharmacy monopoly and TFR code (§Économie); homeopathic medicines (§Statut); mineral/vitamin deficiency–excess table (§Molécules actives).

## Translation fixes
- none needed in the text (numbers compared automatically across fr/en/de for every string; the remaining differences are formatting only: "8 000 / 8,000", "ordre 1 / first-order"). Medical terms in EN/DE spot-read for sections 4, 7, 8, 10, 13, 15, 16, 17: consistent.

## Coverage (items added: id — topic)
- 0061 — GABA, GABA-A/GABA-B, benzodiazepine site
- 0062 — Na+/K+-ATPase stoichiometry
- 0063 — IV route and parenteral preparations
- 0064 — phase I / phase II enzymes (UGT, sulfotransferases, CYP3A4)
- 0065 — parameters describing elimination
- 0066 — aspirin effects
- 0067 — zolpidem / benzodiazepine prescription limits and properties
- 0068 — tramadol status
- 0069 — diabetes treatment (insulin, glibenclamide)
- 0070 — Vd of 3.5 L/kg (derived; book correction wrong)
- 0071 — repeated dosing, short half-life, steady state
- 0072 — one-compartment model
- 0073 — bioavailability
- 0074 — calc: renal clearance (derived, own numbers)
- 0075 — calc: relative risk (derived, own numbers)
- 0076 — types of adverse effects, unexpected effect
- 0077 — prescriber responsibility, OTC, hospital prescription
- 0078 — medicine vs cosmetic vs food supplement
- 0079 — match: aneugenic / clastogenic / mutagenic / Ames test
- 0080 — clinical trials and pharmacovigilance
- 0081 — RCP (SmPC)
- 0082 — antibiotic resistance and good use
- 0083 — semi-log plot of first-order elimination
- 0084 — midwives and narcotics (derived; book correction wrong)
Note: the document now has 84 items (Phase 1 guideline was max 60; the validator has no upper limit).

## Errata added (where — error — correct version)
All from the written correction text, none from tick marks. Each has a matching erratum callout in its section.
1. QCM 138 a — loop diuretics said to block Na+/Cl− cotransport — Na+-K+-2Cl− (book says so in mock exam 1 Q33); Na+/Cl− = thiazides. (inconsistency)
2. QCM 183 d — digoxin said to inhibit a "Na+/H+ ATPase" — Na+/K+-ATPase (as in QCM 123). (error)
3. Mock exam 1 Q12 — GDP on Gα "phosphorylated" to GTP — GDP/GTP exchange. (error)
4. Mock exam 2 Q55 b — benzodiazepine called a GABA-A "agonist" — positive allosteric modulator on a distinct site (as Q68 says). (imprecise)
5. QCM 128 d — lindane mechanism given as ATPase / K+ channel inhibition — main mechanism is GABA-A chloride channel block; QCM answer unchanged. (imprecise)
6. QCM 145 a — "binding to plasma proteins is irreversible" called true while the explanation says reversible — statement is false. (key)
7. QCM 126 — "orthostérique" used for the ligand binding at a different site — that is allosteric; also "antagoniste inverse" for inverse agonist. (error)
8. QCM 118 — heart receptors given as adrenergic only — M2 receptors omitted; muscarinic agonists/antagonists also change heart rate. (imprecise)
9. QCM 185 — Vd of 3.5 L/kg treated as 3.5 L (plasma-confined, protein-bound) — ≈ 245 L, i.e. tissue uptake; L vs L/kg confusion. (key)
10. Mock exam 2 Q70 — "CYP2A4" metabolises > 50 % of drugs; UGTs called cytosolic then reticular — CYP3A4; UGTs are ER enzymes. (error)
11. QCM 186 c/d — E unchanged yet absolute bioavailability increases — incompatible (F = 1 − E). (inconsistency)
12. QCM 195 c — half-life longer in newborns "and the reverse in the elderly" — also longer in the elderly (mock exam 3 Q94 says elimination falls with age). (inconsistency)
13. Mock exam 3 Q118 d — inflammation said not to change drug concentrations — it does; QCM 206 lists it among comorbidities. (inconsistency)
14. QCM 169 — aspirin anti-inflammatory/analgesic/antipyretic "from 100 mg" — usual dose ranges given. (imprecise)
15. QCM 221 e — patent protects for 10 years — 20 years from filing (QCM 224, mock exam 2 Q80). (inconsistency)
16. QCM 215 b — "NR" expanded as "non renouvelable" and counted true — NR = non remboursable. (imprecise)
17. QCM 216 c — narcotic prescribing said not to concern midwives — the official list includes injectable morphine 10 mg, two ampoules max. (key)

## Watch-list lines rejected (reason)
- none (phase2_watch.md has no line for this slug). derived.md lines for 0008, 0010, 0012, 0015, 0022, 0034, 0035, 0042, 0043 all confirmed.

## Open questions (location — options — recommendation)
- 0056 option 3 / book QCM 238 d ("serious effect = to be reported to the CRPV") — keep as correct (true statement, matches the book's ticks and the correction of QCM 242) or make it false as "not a definition criterion" — recommendation: keep; the stem no longer says "by definition".
- Lesson §Tolérance: "substitution treatments are never injectable" follows the book (mock exam 3 Q82); long-acting injectable buprenorphine now exists — recommendation: leave unless the coordinator wants an "outdated" note.
- Lesson §Économie: "ANSM replaced Afssaps at the end of 2011" follows the book (law of December 2011; the agency actually started in 2012, which the book also says elsewhere) — recommendation: leave.
- Book QCM 220 correction gives hospital 20 % / pharmacy 17 % / wholesaler 63 % of the market, which is not a coherent split — not used in the lesson; no erratum recorded because the intended meaning is unclear.

## Second pass
blind-checked: 24 added items (0061–0084: 14 qcm, 7 tf, 2 calc recomputed in Python, 1 match) — disagreements: 0
### Answer changes (id — BEFORE → AFTER quoted — reason)
- none from the blind check. (The 37 items rewritten for originality below have new stems/options and therefore new keys; no stored answer was found wrong.)
### Rewritten for originality (ids)
37 qcm items whose stem + options followed one book QCM (4–5 of its propositions, same or shuffled order), each replaced in place by a scenario / comparison / numeric angle with own options, why and explain in fr/en/de; id, type, chapter, level, derived flag kept:
- 0001 (was QCM 138), 0003 (134 + 114), 0004 (115), 0006 (140), 0007 (131), 0009 (125), 0013 (194), 0014 (205), 0017 (145), 0018 (136), 0019 (126), 0022 (118, still derived), 0023 (120), 0024 (146), 0025 (142), 0026 (147), 0028 (166 + 150), 0029 (153), 0033 (152), 0036 (193), 0037 (155), 0040 (186, still derived, own numbers E = 0.9 / 0.1, Q = 90 L/h), 0041 (167), 0044 (195), 0047 (170), 0054 (121), 0056 (238), 0058 (243 + 245), 0061 (122), 0064 (151), 0065 (160), 0066 (169), 0067 (182 + 172), 0069 (179), 0072 (201), 0073 (203), 0081 (246/247).
- Numbers in the new items recomputed: 0036 (700 L / 70 kg = 10 L/kg), 0040 (81 and 9 L/h), 0041 (0.10 × 120 = 12 mL/min; × 60 = 6), 0044 (4 t½ → 6.25 %, 2 t½ → 25 %), 0065 (k = 0.2 h⁻¹, t½ ≈ 3.47 h), 0072 (80 → 40 → 20 → 10 mg/L), 0073 (30/120 = 25 %).
- Left as is (judged original enough): 0011 and 0071 (3 facts shared with QCM 127 / 191 but different truth values, own scenario and own options); 0048, 0053, 0055, 0063, 0076, 0077 (each option set is assembled from 3 or more different book QCMs, at most 2 propositions from any one); all tf items (single facts).
### Open questions
- 0011, 0071, 0048, 0053, 0055, 0063, 0076, 0077: mosaic items — every option can be traced to some book proposition, though no single book QCM is mirrored. Recommendation: accept; rewrite only if the coordinator wants a stricter originality standard.
- New items use standard first-year facts that the lesson does not state explicitly: NSAID raises lithium level (0047, was already in the old item), irreversible acetylation of platelet COX by aspirin (0013, 0066), filtration clearance = free fraction × GFR (0041). Recommendation: keep.

## Third pass (blind solve of all new/reworded items)
solved: 52 — disagreements: 0
### Answer changes (id — BEFORE → AFTER quoted exactly — reason)
none
### Items reworded for clarity (id — why)
none
### Open questions
none blocking. Mild wording notes from the blind solve (answers agreed, nothing changed): paces-qcm-42-0080 option « Le double aveugle supprime le biais d'évaluation » — "supprime" is strong ("limite" would be safer); paces-qcm-42-0019 option « Seul, Z ne déclenche aucune réponse » assumes a pure antagonist; paces-qcm-42-0068 (tramadol) and paces-qcm-42-0067 (zolpidem) rest on current French rules (tramadol: liste I with secure prescription, not a stupéfiant; hypnotics 4 weeks max).
