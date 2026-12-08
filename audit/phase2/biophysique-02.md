# biophysique-02
checked: 43 items solved independently (19 qcm, 10 tf, 6 match, 4 order solved blind with shuffled order/pairs, 4 cards checked), 17 calcs recomputed in Python (+2 new calcs computed)

## Answer-key changes
- none from the independent check (all 39 blind qcm/tf/match/order answers and all 17 calc answers matched the stored keys).
- Keys changed only because items were rewritten (originality / match ambiguity):
  - 0049 (mirrored book QCM 2-4: heart failure, effective hypovolaemia, oedema, hyponatraemia, no K disorder) → decompensated cirrhosis with low resistance. BEFORE `correct: [0,1]` on "A) Son stock sodé est en excès. B) Son stock hydrique est en excès." → AFTER `correct: [0,1]` on "A) Le rein retient du sodium parce que les barorécepteurs perçoivent une pression basse. B) L'hyponatrémie traduit une rétention d'eau secondaire (soif, ADH)." (C–E false).
  - 0055 (mirrored book QCM 2-3: effect of isotonic NaCl on the two compartments, same option set) → 2 L of NaCl 9 g/L in a healthy subject. BEFORE `correct: [0,1,2]` on "A) Elle augmente le volume extracellulaire. B) Elle ne change pas le sodium molal du plasma. C) Elle peut élever légèrement la natrémie mesurée." → AFTER `correct: [0,1,2]` on "A) Elle a reçu environ 308 mmol de sodium. B) Le secteur extracellulaire gagne environ 2 L d'eau. C) Sa tonicité reste pratiquement inchangée." (D, E false).
  - 0047 (hyponatraemia ↔ extracellular state) right-hand answers "secteur extracellulaire normal" and "volumes normaux, poids stable" were equivalent → BEFORE "Hyponatrémie de dilution → secteur extracellulaire normal; … déplétion potassique compensée → volumes normaux, poids stable" → AFTER "Hyponatrémie de dilution → secteur extracellulaire normal, cellules hyperhydratées, poids augmenté; … déplétion potassique compensée → cellules et secteur extracellulaire de volume normal, poids stable". Pairing unchanged.
  - 0010 right-hand answer for K⁺ "plus de 95 % des osmoles efficaces cellulaires" → "principales osmoles efficaces intracellulaires" (see K⁺ erratum). Pairing unchanged.

## Calculation fixes
- none. All 17 calcs correct (answer, unit, relative tol, steps): 0004 282, 0009 12, 0017 145, 0021 28 L, 0022 130, 0037 127.3, 0038 27.5 L, 0039 1.27 L, 0042 3 kg, 0044 420 mmol, 0045 2.5 L, 0048 −400, 0054 144, 0056 2 L, 0057 40 L, 0058 115, 0059 360.
- Lesson numbers recomputed, all correct: 280/40 → 147 (vs 157.5); Edelman 5600/40 = 140 → 130; Pitts +4 L (127.3; 27.5/16.5 L; initial 110.5), +300 mmol (147.5; 23.73/16.27 L; theoretical 160), −10 % K⁺ with normal Vi 25/Ve 15 (262.5/2 = 131.25; 24/16 L); 126 → Vi 30 L, Δm −252; NaCl dilution 201.6/1.4 = 144, 201.6/1.31 = 153.9; tracer 680/40 = 17, Ve0 15, 45 L; glucose 800 mmol (300, 22.4 L, 45.5, 127.3; then 115, −400); K-depletion case (32.8 L, 17.2 L, −600, −240, ΔK −360); meningitis follow-up (160 × 34.8/37.6 ≈ 148).
- Source corrections recomputed (QCM 2-1…2-13, exercises 2-1…2-7): results correct (QCM 2-8 V0 = 32.1 L; ex. 2-4 Vi0 22.6, ΔV 2.83, Δm ≈ 300; ex. 2-6 23.0 L, 28.2, 131.8, 125, −240; ex. 2-7 1.12, 0.82, −675, −270, −405).

## Content fixes (lesson / keypoints / explanations vs source)
- §0 hypothesis-b paragraph and §1 "côté cellulaire" paragraph: "K⁺ plus de 95 % des cations" replaced by "de loin le cation majoritaire (≈ 85 % d'après le tableau du ch. 1 ; le livre dit > 95 %)" fr/en/de (erratum added).
- §0 solute table row "Glucose sans insuline" → "Glucose en carence d'insuline (muscle, graisse) | non (dans les tissus insulinodépendants)"; 0001 why D nuanced (erratum added).
- §12 meningitis erratum callout/entry: the book's wording is "revient vers la normale" (not "redevient normale"); paraphrase corrected fr/en/de.
- §8 Pitts SVG captions for the Na⁺ and K⁺ cases now state the normal volumes used (Vi 25 L, Ve 15 L), so the labels (24/16 L, 131.2) can be checked.
- Originality rewrites 0049 and 0055 (see above), derived added.
- Derived flag + clause added: all 17 calcs (calc clause) and 0034, 0049, 0055 (course-derived clause).

## Translation fixes
- German §0 hypothesis-b sentence and German meningitis callout updated together with fr/en (above). Automatic fr/en/de number comparison: only thousands-separator differences and one wording difference without numbers (0011 why B).

## Coverage (items added)
- 0061 — natriuretic taken by a healthy subject: transient cell overhydration, normal natraemia after the water loop, extracellular dehydration, not fat loss (book QCM 2-10…2-13 notions, own scenario and propositions)
- 0062 — minimum weight gain of an oedematous hyponatraemic patient from Δm = Δ(cV) > 0 (book QCM 2-6 notion, own numbers)
- 0063 — water to give in a pure water deficit (hypernatraemia 155, c·Vi constant) (book exercise 2-4 notion, own numbers)

## Errata added (where — error — correct version)
- § Osmolalité efficace (Intérêt 1) / Déterminants — K⁺ said to be > 95 % of intracellular cations — the book's own ch. 1 table (K 160, Na 10, Mg 19, Ca 2 mmol/L water) gives ≈ 84 % (75 % of mEq); K⁺ still dominant (inconsistency; from the book's own numbers).
- Exercices 2-4 et 2-6 — insulin "makes the cell membrane permeable to glucose", no cell uptake without it — only GLUT4 uptake (muscle, fat) is insulin-dependent; brain, red cells, liver, kidney take glucose without insulin; the "glucose effective without insulin" model remains a good approximation (imprecise; standard physiology, from memory).

## Errata verified and kept (pre-Phase-1 rule)
- Natraemia significance, first link: book says hyperproteinaemia/hyperlipaemia *increase* the plasma aqueous fraction → they decrease it (kept; meaning-changing).
- Correction ex. 2-2 Q3–4 restarts from total osmolality 285 although urea was raised to 7 mmol/L (287) → volumes unchanged (kept; verified by recomputation).
- Correction ex. 2-4 Q3: natraemia said to rise and return towards normal vs admission → it falls (160 → ≈ 148 with unchanged Na store) (kept; wording of the claim corrected).

## Errata removed (where — why)
- Réponses aux QCM, QCM 2-7 ("140/32 = 1,06") — trivial typo, result and key correct, and very likely a conversion artefact (lost digit in a garbled paragraph); not meaning-changing. Entry and §12 callout removed.

## Watch-list lines rejected
- none. phase2_watch.md line on pre-Phase-1 biophysique calcs confirmed and fixed (all calcs recomputed and flagged derived). No biophysique-02 lines in derived.md.

## Open questions
- The source unit ends with the start of chapter 3 (acid–base: water dissociation, pH, Ka) that the lesson does not teach (belongs to biophysique-03). Recommendation: leave as is.
- The book cites "(assertion 3)" where "assertion 5" is meant in the large-sodium-deficit remarks; lesson already uses assertion 5. Not logged as erratum (cross-reference slip). Recommendation: leave.

## Third pass (blind solve of all new/reworded items)
solved: 7 — disagreements: 0
### Answer changes (id — BEFORE → AFTER quoted exactly — reason)
- none
### Items reworded for clarity (id — why)
- none
### Open questions
- none
