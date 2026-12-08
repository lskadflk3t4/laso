# biophysique-18
checked: 29 items solved independently before reading keys (13 qcm, 4 tf, 2 match shuffled, 2 order shuffled, 1 card read, 8 calc) — 0 disagreements with stored keys; 8 calcs recomputed in Python (0001 60 mSv; 0002 2.2 mSv; 0010 13.5 %; 0011 1.386 Gy; 0012 2.414 Gy; 0013 19.3 % → rewritten 39.9 %; 0027 1.095; 0028 40 → rewritten 100) plus new 0030 (19.4 %) and 0032 (4). Lesson numbers recomputed: 200 mSv × 0.19 → ×1.038; D₅₀ = D₀·ln2; ln n = Dq/D₀; W_T table sums to 1.00. Book's exercise corrections recomputed: 18-1 (rows 1–16 Gy ✓; "0.5 Gy" row = 5 Gy values ✗, already an erratum), 18-2 equations ✓, 18-3 1e6 × 10 × 2e-5 = 200 ✓.
No `-opening.md` file exists for unit 18 (checked).

## Answer-key changes   (for EACH: item id, question in a few words, BEFORE → AFTER quoted exactly, reason)
No stored key was wrong. Keys changed only because items were rewritten:
- 0013 (surviving fraction of a two-population mixture): "answer": 19.3 → 39.9. Rewritten for originality: equal parts D₀ = 1 / 4 Gy at 4 Gy is the book's exercise 18-1 (D₀ = 2 / 8 Gy at 8 Gy) scaled by ½, giving the same 0.193. Now 30 % A (D₀ = 1 Gy) + 70 % B (D₀ = 5 Gy) at 3 Gy.
- 0028 (naive LNT count): "answer": 40 → 100. Rewritten for originality (the book's exercise 18-3 uses the same 2 × 10⁻⁵/mSv coefficient and the same "naive" calculation): coefficient now 5 × 10⁻⁵ fatal cancer/mSv, 500 000 × 4 mSv, framed as a collective-dose figure; explanation now says such a figure is for comparing protection options, not a real number of cancers.
- 0017 (whole-body dose ↔ cause of death): left labels "≈ 4 Sv / ≈ 8 Sv / ≈ 20 Sv" → "≈ 4 Gy / ≈ 8 Gy / ≈ 20 Gy" (pairings unchanged), to match the existing erratum (deterministic effects in Gy).
- 0018 option 4: "La DL50/30 j de l’homme non traité est de l’ordre de 3 à 4,5 Sv." → "… 3 à 4,5 Gy au corps entier." (still correct; same reason). Key [0, 2, 4] unchanged.

## Calculation fixes
- none (answers, units and relative tol 0.002–0.02 all correct)

## Content fixes (lesson / keypoints / explanations vs source)
- Derived flags: `derived: true` + fr/en/de clause on calc 0001, 0002, 0010, 0011, 0012, 0013, 0027, 0028 (and new 0030, 0031, 0032). qcm/tf/match/order/card items left unflagged: each answer is an explicit statement of the course text.
- §Régulation du cycle cellulaire (lesson paragraph, fr/en/de): repeated the book's reversed cyclin/kinase relation ("cyclines activées par des kinases", "p53 inhibe les kinases des cyclines") → now "cyclins bind and activate cyclin-dependent kinases (CDK)" and "p53 (via p21) inhibits G1 cyclin–CDK complexes", with an erratum callout keeping the book's statement visible.
- Keypoint + summary line on whole-body irradiation gave numbers with no unit → "(doses en Gy ; le livre écrit Sv)" added (fr/en/de).
- 0029 why[0]: added that cohorts published after the book report a small excess (consistent with the new erratum).
- Rest of the lesson checked against the source section by section (dose quantities, W_R, W_T, radiolysis, OER, DNA lesion numbers, repair enzymes, bystander/instability/hormesis, cell death, survival-curve models and parameters, TEL/fractionation/dose rate/cycle/O₂, ARS table, Tokai-Mura, tissue compartments and repair, organ threshold table, embryo/fetus stages and thresholds, carcinogenesis, radio-induced cancers, epidemiology table): faithful.

## Translation fixes
- none (script comparison of all numbers across fr/en/de: only thousands-separator and "dizaine/ten" formatting differences; edited strings written in all three languages)

## Coverage (items added: id — topic)
- 0030 — calc: mixed-model survival with own parameters (D₀ 5 Gy, n 3, D_n 1.5 Gy, 3 Gy → 19.4 %) (exercise 18-2 theme)
- 0031 — qcm: reading the mixed-model parameters on the curve (initial slope 1/D₀, n, final slope 1/D₀ + 1/D_n, product not sum, low dose rate removes the shoulder)
- 0032 — calc: RBE from iso-effect doses (5 Gy reference vs 1.25 Gy neutrons → 4)
- 0033 — tf: radioiodine and the fetal thyroid (uptake only from the 3rd month)

## Errata added (where — error — correct version)
- § Régulation du cycle cellulaire — book: cyclins activated by a kinase; p53 inhibits "the kinases that activate cyclins" → cyclins bind/activate CDKs; p53 induces p21, which inhibits G1 cyclin–CDK complexes (error). Callout in section "Effets stochastiques", after the cell-cycle paragraph.
- § Quantification des effets stochastiques / faibles doses — book: no excess detectable below ≈ 100 mSv in adults; radiobiology "shows" linear extrapolation overestimates low-dose risk (and the exercise 18-3 correction calls LNT invalid) → the author's position, not a consensus; INWORKS (BMJ, Aug 2023; ≈ 310 000 nuclear workers FR/UK/US): solid-cancer mortality +52 % per Gy (90 % CI 27–77 %), per-Gy estimate about doubled when restricted to 0–100 mGy; ICRP keeps LNT for radiation protection (imprecise/outdated). Callout in the low-dose section. INWORKS figures verified online (IARC news release on the 2023 BMJ paper); "ICRP keeps LNT" is from memory.

## Errata removed (where — why)
- No whole entry removed. Part removed: the OER erratum also said the book calls the product of 2 HO• an "H₂O₂• radical". In the source this rests on a superscript radical dot ("H2O<sup>•</sup> 2", "H2O•2") that may be a displaced symbol from the conversion (it could be HO₂•), so that half was dropped from the entry and its callout. The 100 eV·µm⁻¹ → keV·µm⁻¹ part (plain text) is kept.
- Other existing errata verified against the source and kept: W_T = ICRP 60 values (ICRP 103 values in the fix are from memory); radiosensitivity minimum "in G1" (late S is classically most resistant); deterministic doses in Sv; cataract threshold 10–20 Gy vs ICRP 2011 ≈ 0.5 Gy (from memory); "lymphoid leukaemias not radio-induced" + strontium listed as α emitter (CLL only; ⁹⁰Sr is β⁻); exercise 18-1 correction (the "0.5 Gy" row holds the 5 Gy values: 0.0821/0.535/0.309 recomputed; mixture curve has no shoulder) — fix wording sharpened to say the printed values are the 5 Gy ones, and the MISSING callout for this erratum added in "Courbes de survie cellulaire" next to the paragraph on curves with a break. Now 9 errata ↔ 9 callouts.

## Watch-list lines rejected (reason)
- none for this slug specifically. General line "Pre-Phase-1 calc items … biophysique-* not flagged derived" confirmed and fixed.

## Open questions (location — options — recommendation)
- § Instabilité génétique — the source says it follows α irradiation or high low-LET doses (> 2 Gy) and in the same paragraph that it is maximal at 150–500 mGy; possibly the maximum refers to α only. Options: erratum (inconsistency) or leave as is. Recommendation: leave (lesson reproduces both statements; the source cannot settle it).
- § Survivants d’Hiroshima — ERR for solid-cancer death 0.19/Sv (95 % CI 0.03–0.37). From memory, the LSS reports ≈ 0.4–0.5 per Gy for solid cancer mortality (Ozasa 2012), so the book's value may come from a restricted dose range. Not verified online. Recommendation: verify before adding an erratum; items 0027/lesson use the book's value as "the course value".
- § Tokai-Mura — doses "9, 5 and 1 Gy" and "both died of their burns": commonly cited figures are ≈ 16–20, 6–10 and 1–4.5 GyEq, and the most exposed worker died of multi-organ failure. From memory, not verified. Recommendation: leave unless verified (the book's values may be physical Gy).
- § Régulation du cycle — "cyclins C, D, E" for G1→S (cyclin C is not a classic G1/S cyclin). Recommendation: leave (minor, not tested).

## Third pass (blind solve of all new/reworded items)
solved: 8 — disagreements: 0
### Answer changes (id — BEFORE → AFTER quoted exactly — reason)
none
### Items reworded for clarity (id — why)
none
### Open questions
none
