# biophysique-05
checked: 51 items solved independently (qcm/tf/card blind, match and order shuffled), 16 calcs recomputed in Python (0002 52.5 cm; 0012 8.78 g/L; 0016 323; 0018 0.9375; 0019 282; 0022 2; 0026 0; 0027 6; 0032 48; 0033 172.8; 0035 40; 0042 100; 0047 0.25; 0048 90 → 100 after rewrite; 0049 1.53; 0051 165), plus 5 new calcs. All tol values are relative and fine (0.01–0.05). Lesson numbers recomputed: RT/ρg = 26.3 cm per mOsm/L at 37 °C; 9 g/L NaCl → 7.6 atm / ≈ 78 m water ("≈ 75 m" is fine); 0.54/1.86 = 290, 290/310 = 0.94; 0.3 g/L × 170 L = 51 g/d; book exercises 5-1 (h = 8.74 cm, 0.36 and 0.385 mOsm/L, 9.2 cmH₂O), 5-2 (88 µm³, 135 µm², r' 3.28 µm, 148 µm³, 178 ≈ 180 mOsm/L, 80 × 24 = 1 920 cmH₂O ≈ 1.9 atm), 5-3 (39 × 10⁻¹⁵ m³/s, 15.7 × 10⁻⁹ m², 0.81 × 10⁻⁶ mm³/s, 3.8 %, 1 119 L/d), 5-4 (qP 201.6, cs 86.7, Πe 23.3, Πs 36.9, Kf 50/12 = 4.17, not 4.35).
## Answer-key changes
- none. All 51 stored keys matched my blind answers.
- 0005 (three osmotic set-ups, match): two right-hand answers were near-equivalent (PHASE2_PRE rule 6). The key is unchanged. Rights BEFORE "Osmolalités égales, pas de ΔP" / "Concentrations égalisées, ni osmose ni ΔP" → AFTER "Volumes modifiés, osmolalités égalisées, pas de ΔP" / "Les solutés passent : pas d’osmose, volumes et pressions inchangés".
- 0046 (GFR methods, match): two rights were identical ("Clairance de l’inuline" twice). Rewritten as 3 pairs: "Méthode de référence, exige une perfusion intraveineuse continue" → inulin; "Recueil des urines de 24 h, puis U·V/P" → measured creatinine clearance; "Créatininémie seule + âge, sexe, poids" → estimation formula. The prompt was reworded to match.
- 0028 (oedema causes, match): the rights "Pression hydrostatique capillaire ↑" and "Œdème aigu du poumon par pression ↑" overlapped. They are now "… ↑ en amont d’un obstacle veineux" and "Pression capillaire pulmonaire ↑ (œdème aigu du poumon)". The key is unchanged.
- 0037 (glomerular events, order): the steps "Π rejoint ΔP" and "P_eff = 0" happen at the same moment, so their order was arbitrary. They are merged into one step, and a separate "Sortie : Π_s = ΔP, sans aucune inversion" step was added at the end (still 5 steps).
- 0030 (oedema volume, qcm): the stem asked "why…", but option 3 (weight gain > 10 kg) is a fact, not a reason. Stem BEFORE "Pourquoi le volume des œdèmes peut-il dépasser largement le volume plasmatique, sans pour autant croître indéfiniment ?" → AFTER "À propos du volume des œdèmes généralisés, quelles affirmations sont exactes ?". why[3] was expanded. The key [0,1,3] is unchanged.
- 0048 (originality): 90 → 150 µm³ → 180 mOsm/L → 90 mmol/L was the book's exercise 5-2 with rounded numbers. It now uses 92 → 138 µm³ → 200 mOsm/L. Answer BEFORE 90 → AFTER 100 mmol/L. 0049 follows it: the sphere is now 200 mOsm/L in NaCl at 70 mmol/L, which still gives Δc = 60 and 1.53 atm, so the answer is unchanged.
## Calculation fixes
- none (no wrong stored value; 0048 changed only because of originality, see above)
## Content fixes (lesson / keypoints / explanations vs source)
- §Filtration glomérulaire scale: mixed units (125 and 110 mL/min beside "2 mL/s", which drew a misleading tiny bar). Replaced with the normal values and the book's IR thresholds (125/110 man, 110/95 woman, mL/min per 1.73 m²).
- Keypoint 9: "filtre … sans jamais réabsorber" could be read as "no tubular reabsorption". It now says that filtration never reverses along the glomerular capillary (at worst P_eff = 0).
- Dutrochet SVG: the Q_D/Q_F arrows sat outside the reservoir. They now cross the membrane.
- Starling SVG: the "ΔP" label sat on the line. It was moved below it.
- 21 items flagged `derived: true` with the explanation clause in fr/en/de: all 21 calc items (own numbers, no worked answer in the book) and 0008 (own-number version of the book's volume reasoning).
## Translation fixes
- §Déterminants: "épithélium urinaire" was "urinary epithelium" / "Harnepithel" (the German means urothelium). Now en "epithelium on the urinary side (podocytes of Bowman’s capsule)", de "Epithel auf der Harnseite (Podozyten der Bowman-Kapsel)".
## Coverage (items added)
- 0052 — real osmometer: the rise is limited by dilution (quadratic, own numbers; exercise 5-1 point)
- 0053 — osmometer closed at the top by a membrane does not overflow (tf; exercise 5-1 point 3)
- 0054 — MCV from haematocrit and red-cell count (calc; exercise 5-2 point 1)
- 0055 — fraction of plasma that detours through the interstitium is < 5 %, so Π is constant (calc; exercise 5-3 point 3)
- 0056 — empirical oncotic pressure formula Π = 0.163c + 0.003c² (calc; exercise 5-4 point 2)
## Errata added
- §Osmolalité plasmatique (QCM 5-5/5-6 answers): the existing entry had no callout. Added the erratum callout in §7: Δϑ/1.86 is the osmotic activity, not the osmolality.
- §Applications chiffrées (exercises 5-1/5-2 answers, 24 cmH₂O per mOsm/L): the existing entry had no callout. Added the callout in §17 and corrected the fix wording. The old wording said "24 corresponds to ≈ 20 °C"; recomputed, 24 cm corresponds to ≈ 10 °C (20 °C gives 24.8). At 37 °C, exercise 5-1 gives h ≈ 9.2 cm instead of 8.75, and exercise 5-2 gives ≈ 2 100 cmH₂O.
- No new errata entries. All 8 errata now have exactly one callout.
## Errata removed
- none. I checked all 8 against the source:
  - fig. 5-1B reference (should be 5-2B): confirmed in the text (RBC paragraph). Kept.
  - "capillaire glomérulaire" in the oedema paragraph (should be systemic): confirmed. Kept.
  - filtration fraction 25–30 % (human ≈ 20 %): confirmed in the text. Kept as imprecise.
  - sign of q_UF switching between −LH·S·Peff, +Kf[…] and −Kf[…]: confirmed in three places. Kept.
  - IR definition < 110/95 mL/min against the clinical CKD definition (GFR < 60 mL/min/1.73 m² or kidney-damage markers for > 3 months; G2 = 60–89): kept. VERIFIED online (KDIGO 2024 CKD guideline, web search).
  - QCM 5-5/5-6 Δϑ/1.86 called osmolality: kept, callout added.
  - 24 cmH₂O per mOsm/L in exercises 5-1/5-2: kept, wording fixed, callout added.
  - exercise 5-4 (statement 60/50 nL/min against solution 50/40; Kf 4.35 against 50/12 = 4.17): confirmed. Kept.
## Watch-list lines rejected
- none (no lines for biophysique-05; the general line "recompute ALL calc items" was applied)
## Open questions
- Source scope: `05-opening.md` and the first lines of `05.md` hold the END of chapter 4 (electrodiffusion, selective membranes, total current, QCM 4-1…4-5, exercises 4-1…4-3). Lines 704–747 of `05.md` hold the START of chapter 6 (Donnan). Neither is chapter 5 material, and I did not add them here. Recommendation: make sure biophysique-04 and biophysique-06 cover them.
- Source minor slips I did not log as errata: the exercise 5-3 answer refers to "figure 4-9B/C" (it means 5-8B/C); the exercise 5-4 statement says "voir Chapitre 5" for protein charge (it means chapter 6, Donnan); the exercise 5-4 answer writes "π = 1 − ce/cs" for τ; the RBC table 5-I is garbled by the conversion. Options: add as "inconsistency" errata, or leave them out. Recommendation: leave them out (cross-references and symbols, no effect on meaning for the student).

## Third pass (blind solve of all new/reworded items)
solved: 12 — disagreements: 0
### Answer changes (id — BEFORE → AFTER quoted exactly — reason)
- none
### Items reworded for clarity (id — why)
- none
### Open questions
- none
