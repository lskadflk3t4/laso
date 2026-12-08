# paces-qcm-02
checked: 34 items solved independently (28 existing: 27 qcm/tf/order/match/calc answered blind from a script that hid keys and shuffled order/match steps, then diffed, plus 1 card read against the source — 28/28 matched; the 6 new items re-solved after writing), 1 calc recomputed (0012: 2⁴ = 16) plus the lesson's worked examples (4-ethyl-2-methylheptane locants, 3-hydroxybutanal, valine name, butan-2-yl propanoate, CIP priority list, 2-bromo-2-methylbutane achiral, meso diol from a Z alkene).

## Answer-key changes
No stored key was wrong. Keys changed only because items were rewritten in place for originality (same id/type/course point; see Content fixes):
- 0007 — electronic effects. BEFORE `"correct": [0, 1, 4]` ("Un groupe méthyle exerce un effet inductif donneur." / "Le chlore lié à un carbone sp² est −I mais +M." / "Le propène présente un effet mésomère." / "Les effets donneurs déstabilisent les carbocations." / "Le groupe –OCH₃ est donneur mésomère.") → AFTER `"correct": [0, 1, 2]` (methoxyethene: O is −I / O is +M / resonance form CH₂⁻…O⁺ / methyl on O is −M / no resonance form with one double bond). Reason: options were book QCM 83 b/e, 84 c and 100 c reworded.
- 0014 — optical activity. BEFORE `"correct": [0, 2]` ("Une substance dextrogyre a un pouvoir rotatoire spécifique positif." / "Un composé de configuration S est toujours lévogyre." / … / "Une molécule à deux carbones asymétriques est forcément optiquement active." / "La série D d'un sucre indique qu'il est dextrogyre.") → AFTER `"correct": [0, 1, 2]` (compound X, R, +12°: enantiomer −12° / racemate inactive / 75:25 → +6° / another R compound necessarily dextrorotatory / sign predictable by CIP). Reason: three options were book QCM 88 a, b, d reworded.
- 0018 — SN1. BEFORE `"correct": [0, 2, 3]` ((R)-3-chloro-3-méthylheptane in water: SN1 / "uniquement de configuration S" / carbocation / water nucleophile + solvent / rate ∝ [H₂O]) → AFTER `"correct": [0, 1, 3]` (tert-butyl chloride vs 1-chlorobutane: tertiary faster by SN1 / rate doubles with [RX] / racemic alcohol (false: no C*) / primary + conc. HO⁻ → SN2 / primary carbocation forms easily). Reason: same template as book QCM 104 (chiral 3-halo-3-methylalkane, SN1, product configuration).
- 0023 — SEAr. BEFORE `"correct": [0, 2, 3]` ("est une substitution." / "est une addition…" / "suit un mécanisme électrophile." / "utilise FeBr₃ comme acide de Lewis.") → AFTER `"correct": [0, 1, 2]` (aromatic sextet kept / FeBr₃ polarises Br–Br / ring is the nucleophile towards an electrophile / Br₂ adds to benzene like an alkene / by-product H₂). Reason: substitution/addition/electrophilic options mirrored book QCM 98.
- 0025 (order) — BEFORE "Cyclopentène > Addition de HBr : bromocyclopentane > Substitution par HO⁻ : cyclopentanol > Oxydation de l'alcool secondaire : cyclopentanone" → AFTER "Propène > Addition de HBr en présence de peroxyde : 1-bromopropane > Substitution par HO⁻ : propan-1-ol > Oxydation ménagée de l'alcool primaire : propanal". Reason: the old sequence was book QCM 111–113 (cyclohexene) with the ring size changed.
- 0026 — Grignard. BEFORE `"correct": [0, 1, 2]` (option 2 "Avant hydrolyse, on a un alcoolate.", option 4 "Le produit final possède un carbone asymétrique." false) → AFTER `"correct": [0, 1, 2, 4]` (option 2 "L'organomagnésien doit être préparé à l'abri de l'eau, qui le détruirait." true; option 4 "Avec la propanone au lieu de l'éthanal, on obtiendrait un alcool tertiaire." true). Reason: options 2 and 4 were book QCM 110 d/e reworded.
- 0027 — amines/amides. BEFORE `"correct": [0, 1, 4]` (generic: amine + anhydride → amide / LiAlH₄ / "Un amide ne peut pas être hydrolysé." / tertiary amine → imine / secondary → enamine) → AFTER `"correct": [0, 1, 3]` (diethylamine: + ethanoyl chloride → tertiary amide / LiAlH₄ → triethylamine / + propanone → imine (false, enamine) / secondary amine, nucleophile / amide strongly basic). Reason: options mirrored book QCM 99 d, 114 c, 115.

## Calculation fixes
- none (0012 = 16 confirmed; tol 0 appropriate for an integer).

## Content fixes (lesson / keypoints / explanations vs source)
- §Substitutions et éliminations: "tert-butoxide only does elimination" softened to "steers overwhelmingly towards elimination" (fr/en/de); same overstatement removed from 0020 why[2] and explanation.
- §Nomenclature: example CH₃–CCl=C(CH₃)–CHO (the book's own QCM 82 molecule) replaced by but-2-enal.
- §Alcools, carbonylés: flow "cyclopentene → bromocyclopentane → cyclopentanol → cyclopentanone" (book QCM 111–113 sequence with another ring) replaced by but-1-ene → 2-bromobutane (Markovnikov) → butan-2-ol → butanone.
- Originality rewrites (in place): 0005 option 1 (all-atoms-coplanar → H–C=O angle ≈ 109°, still false; mirrored book QCM 83 a), 0007, 0014, 0018, 0023, 0025, 0026 (options 2, 4), 0027, 0028 (card re-angled on the GAPDH active-site cysteine; same course point as book QCM 116, no longer the book's two propositions).
- Derived flags: `"derived": true` + clause "Réponse déduite du cours (pas de corrigé dans le livre)." (fr/en/de) on 23 existing items with own examples/numbers (all except 0003, 0006, 0009, 0019, 0022, which restate explicit statements of the book's corrections). New items 0029, 0030, 0031, 0033 derived with the generic clause; 0032 and 0034 derived with an erratum-specific clause.

## Translation fixes
- none needed (numbers compared automatically across fr/en/de; only word-vs-digit formatting differences). New and rewritten texts written in all three languages.

## Coverage (items added: id — topic)
- 0029 — Fischer projection conventions, D/L, flat drawing ≠ symmetry (book QCM 86, 93)
- 0030 — tf: Z/E assignment with CIP priorities (book QCM 90)
- 0031 — tf: Markovnikov orientation controlled by a +M oxygen (book QCM 100)
- 0032 — epoxide opening: basic vs acidic orientation, anti attack, ring strain (book QCM 117)
- 0033 — tf: reading R/S with the lowest-priority group in front (book QCM 91–93)
- 0034 — cis/trans vs Z/E, geometric isomers = diastereoisomers (book QCM 90)
Total now 34 items.

## Errata added (where — error — correct version)
1. QCM 90 (corrigé) — cis/trans said to be for rings only and Z/E for alkenes — cis/trans is also used for RCH=CHR' alkenes (cis-but-2-ene = Z); Z/E is the general system. (imprecise; callout in §Isomérie et stéréochimie after the Z/E paragraph). Taken from the written correction text.

## Errata removed (where — why)
- none. The 4 existing entries re-checked and kept, each with exactly one callout: QCM 80 (creatinine ring N conjugated, ring practically planar — book's VSEPR count ignores conjugation), QCM 103 and 105 (Zaitsev invoked for E > Z — Zaitsev is regioselectivity), QCM 106 (both numberings give {2,2,3,3}; first-cited prefix chloro gets the lowest locant → only the 2-chloro name), QCM 117 (acid-catalysed epoxide opening generally at the more substituted carbon).

## Watch-list lines rejected (reason)
- none (phase2_watch.md and derived.md have no line for this slug).

## Open questions (location — options — recommendation)
- Book QCM 103 d — the correction states that with potassium tert-butoxide "only" compound 30 forms (the Zaitsev E alkene). With a bulky base, elimination dominates but the less substituted (Hofmann) alkene is often favoured; the structure of 30 is only in a figure lost in the conversion — recommendation: no erratum; lesson and 0020 now say "elimination strongly favoured" without claiming exclusivity.
- Book QCM 99 correction writes "C ≡ O" for the amide carbonyl — likely a conversion artefact of "=" — recommendation: ignore.

## Third pass (blind solve of all new/reworded items)
solved: 14 — disagreements: 0
### Answer changes (id — BEFORE → AFTER quoted exactly — reason)
- none
### Items reworded for clarity (id — why)
- none
### Open questions
- none
