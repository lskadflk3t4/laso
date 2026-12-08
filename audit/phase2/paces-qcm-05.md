# paces-qcm-05
checked: 60 items solved independently (25 qcm option by option, 8 tf, 4 match, 4 order, 14 calc, 5 cards reviewed); all 60 stored answers matched mine. 14 calcs recomputed in Python, plus 2 new calcs and about 25 lesson/erratum numbers (ΔfH(H₂O₂) −188, λ ≤ 91 nm, phosphate buffer pH 7.02, NaHS 10, cocaine 9.85, E°' −0.19/−0.32 V, ΔG°' −25.09 kJ, His pI 7.585, fumaric/maleic −858/−844, Kc(HI) 54.76, HI-addition equilibrium 0.0153/0.1134 M, H₂O₂ k 0.46 h⁻¹ and t½ 90 min, barbiturate HA/A⁻ 1.58 and pH 7.30, Rb 75 %, peptide 1430 Da). All correct.
## Answer-key changes   (for EACH: item id, question in a few words, BEFORE → AFTER quoted exactly, reason)
- No key was wrong. The keys below changed only because the items were rewritten for originality (see Content fixes). Each new stem was solved again without looking at the key:
  - 0006 periodic trends (now Li/F/K): "correct": [0, 2, 3] → [0, 1, 3]
  - 0007 hybridisation (options 3–4 replaced): [0, 2, 3] → [0, 2, 4]
  - 0009 tf (now triple vs double bond length): "answer": false → true
  - 0010 (now H₂O vs H₂S boiling points): [0, 2, 4] → [0, 1, 4]
  - 0017 (now hyperventilating patient): [0, 1, 3] → [0, 1, 4]
  - 0019 tf (now numeric acetate buffer dilution): false → true
  - 0020 (now Zn/Cu²⁺ cell): [0, 1, 4] → [0, 2, 4]
  - 0027 tartaric acid (options 1 and 4 replaced): [0, 2, 3] → [0, 2, 3, 4]
  - 0034 (option 2 "7 kDa" replaced by "net charge ≈ −2"): [0, 1] → [0, 1, 2]
  - 0035 (now Bohr effect in exercising muscle): [0, 2, 3] → [0, 2, 3]
  - 0037 (now pore mutagenesis): [0, 2, 3] → [0, 2, 3]
  - 0038 tf (now "S1 keeps ATPase + actin binding"): false → true
  - 0041 (now lipid identified from hydrolysis products): [0, 2, 4] → [0, 1, 4]
  - 0043 tf (now testosterone vs oestradiol ring A): true → true
  - 0044 (now fasting hepatocyte): [0, 2, 3] → [0, 2, 3]
  - 0045 (now isolated mitochondria on succinate): [0, 2, 3] → [0, 1, 2]
  - 0047 (now enzymes active after a meal): [0, 2, 3] → [0, 1, 3]
  - 0049 tf (now Cori cycle): false → true
  - 0050 (now 20-bp fragment with 12 G–C): [0, 2, 4] → [0, 1, 2]
  - 0053 (now telomerase in cancer line vs fibroblast): [0, 1, 4] → [0, 1, 4]
  - 0054 (now template 3'-TACGGATTC-5'): [0, 2, 3] → [0, 1, 4]
  - 0056 (now GU donor-site mutation): [0, 1, 3] → [0, 1, 3]
  - 0060 (now cDNA cloning + Sanger): [0, 2, 4] → [0, 1, 3]
## Calculation fixes
- none. All 14 calc answers, tolerances (relative, 0.01–0.03), units and worked steps were correct. The 14 calc items with made-up numbers (0005, 0011, 0012, 0014, 0015, 0016, 0018, 0021, 0022, 0024, 0025, 0033, 0051, 0059) were not flagged as derived. They are now `derived: true` with the clause "Exemple chiffré original ; réponse calculée d'après le cours (pas de corrigé dans le livre)" in fr/en/de.
## Content fixes (lesson / keypoints / explanations vs source)
- Originality: 23 items were rewritten in place (same id, same type, same course point, new angle and new options). Each one repeated the propositions of a book QCM: 0006 (book Q9/66/70), 0007 (Q8/65), 0009 (Q123e), 0010 (Q124), 0017 (Q77/78), 0019 (Q79d/e), 0020 (Q15/82), 0027 (Q18/20), 0034 (Q95/97 mass option), 0035 (Q99/96d), 0037 (Q36), 0038 (Q35e), 0041 (Q106/161/164), 0043 (Q107), 0044 (Q48/49), 0045 (Q47/44e), 0047 (Q37/91), 0049 (Q49e), 0050 (Q51), 0053 (Q112), 0054 (Q111/120/170), 0056 (Q174/55b), 0060 (Q113/55). I judged these original and left them as they are: 0002, 0003, 0013, 0026, 0029–0033, 0039, 0040, 0046, 0057.
- Derived flags: added `derived: true` and the clause "Réponse déduite du cours (pas de corrigé dans le livre)." in fr/en/de to 0001, 0004, 0023, 0032 (Lys–Pro resistance), 0036, 0039 (trehalose), 0048, 0055 and the rewritten 0009, 0010, 0019, 0020, 0035, 0037, 0043, 0044, 0045, 0049, 0053, 0054, 0056. 0050 has the calc clause. 0017 and 0068 have the shorter "Réponse déduite du cours." because the book does have a (wrong) correction there, which the explanation names.
- §Organisation du génome: "Environ 21 000 gènes" → "Environ 20 000 gènes (21 000 selon le livre)" in fr/en/de. Current estimate ≈ 19–20 000 protein-coding genes; from memory, not checked online.
- §Acides aminés, erratum callout on peptide analysis: now has 4 points. Added point (4): Gln is deamidated to Glu by 6 N HCl.
- New erratum callouts were added where each topic is taught: §Thermochimie (after the Le Chatelier table, HI addition), §Oxydoréduction (end, K' and pH), §Chimie organique (after the radical-substitution erratum, alkane/alkene mix-up), §Influx nerveux (after the flow, tropomyosin).
- Erratum kinds corrected to "key" where the book's verdict on a proposition is wrong: QCM 29b, 98, 162d, 163e, 167. Erratum "QCM 29 b et e" was split in two (b and e) so that each erratum has exactly one callout (§3.8 and §3.12).
## Translation fixes
- none needed. I compared the numbers across fr/en/de automatically: no mismatches except number formatting. I also spot-read the errata, callouts and new items in en/de.
## Coverage (items added: id — topic)
- paces-qcm-05-0061 — match: lipoproteins/apo C-II and their roles [book Q50, 89]
- paces-qcm-05-0062 — calc: temperature at which ΔrG° changes sign (400 K, derived) [Q88, 141]
- paces-qcm-05-0063 — calc: ionisation energy of H from n = 3 (1.51 eV, derived) [Q10]
- paces-qcm-05-0064 — qcm: identifying a LINE element, repeated sequences [Q105, 179, 180]
- paces-qcm-05-0065 — match: microRNA, CG methylation, nuclear receptor, general TFs, zinc finger [Q52, 56, 57, 111, 115, 116]
- paces-qcm-05-0066 — order: eukaryotic translation initiation [Q60, 178]
- paces-qcm-05-0067 — card: why GAGs hold water [Q102, 158]
- paces-qcm-05-0068 — tf: apparent K of pyruvate/lactate is larger at pH 7 than at pH 10 (derived, see erratum) [Q126e]
- paces-qcm-05-0069 — tf: myasthenia = receptor internalisation [Q36]
## Errata added (where — error — correct version)
- Concours 1, QCM 26 (items a, d; inconsistency) — the correction treats item a (alkene halogenation) as if it were about alkanes and marks it false, and justifies item d (alkane in alcohol → ether) with a bromonium ion — as printed, a is true and d false.
- Concours 1, QCM 29 item e (key; split from the old b+e erratum) — p(Z) = f(Z)·P₀ with P₀ the initial pressure — the total pressure at equilibrium is P₀(n₀+2x)/n₀.
- Concours 1, QCM 33 (imprecise) — troponin and tropomyosin said to dissociate from actin — they stay bound; tropomyosin slides in the groove.
- Concours 2, QCM 71 item e (key) — "adding HI shifts the equilibrium in direction 2" marked false although the same text says direction 2 consumes HI (and Q72's own calculation shifts it that way) — the statement is true.
- Concours 2, QCM 95 statement 5 (error) — the 6 N HCl hydrolysate is said to contain Gln — Gln is deamidated to Glu (Trp destroyed).
- Concours 3, QCM 126 item e (key) — K at fixed pH said to be larger at pH 10 than at pH 7 — K' = K·[H⁺] is about 10³ times larger at pH 7 (ΔE°' 0.13 → 0.04 V); the statement is true.
## Errata removed (where — why)
- none. I checked all 28 existing errata against the written correction text and against established science, and all 28 hold. One was split (QCM 29 b/e) and five kinds were changed to "key" (see above). Notes:
  - QCM 9 Br 4p⁶: the exponents in this OCR pattern are reliable elsewhere (Sb 5p³), so this is kept as a book typo.
  - QCM 74: the NH₃ + CH₃COOH buffer capacity at pH 7 ≈ 7×10⁻⁴ mol·L⁻¹ per pH unit, against ≈ 0.03 for the phosphate mixtures, so "very weak" holds.
  - QCM 99 CO/O₂: 25 000 is for free haem and ≈ 200–250 for Hb, from textbook knowledge.
## Watch-list lines rejected (reason)
- none. No line in phase2_watch.md or derived.md names paces-qcm-05. The general watch line "recompute ALL calc items" was applied.
## Open questions (location — options — recommendation)
- QCM 99 statement 3 (book: without 2,3-BPG haemoglobin loses cooperativity; the correction says "diminue la coopérativité") — stripped Hb stays clearly cooperative (Hill n ≈ 2.5–3). Options: add an "imprecise" erratum, or leave it. Recommendation: leave. No item or lesson text relies on it, and the answer options of the QCM only work if 3 is true.
- QCM 155c ("l'anomérie est due à la mutarotation") — this is also false, but the "single false statement" key picks only d. The written correction does not discuss c, so I recorded no erratum. The lesson §10.1 already teaches the correct causality.
- QCM 47 — the tick marks give d (2,3,5), but the written correction supports cyanide on Fe³⁺ (statement 4), which gives e (2,4,5). This rests on tick marks only, so no erratum. The lesson teaches CN⁻ on Fe³⁺ and CO on Fe²⁺.
- QCM 72e — [I₂] = 0.0153 M lies in the stated range, so e is true, but the tick marks omit e. Tick marks only, so no erratum.
- QCM 130 — the justifications for items c and d are swapped under the labels (the "2 unpaired electrons" text sits under d). Likely a conversion or label artefact. Not recorded.
- QCM 102c — the book says GAGs are not water-soluble ("retiennent l'eau"). This is debatable (they are highly hydrophilic and form gels). Left as is; item 0067 teaches hydration.
- QCM 147 — the correction's arithmetic line contains "2 × 200" for 2 × ΔfH(A) = 2 × 100, but the final +350 is right. A typo with no effect on the answer, so not recorded.
- QCM 105b — the correction says exons are "> 5 %". The real figure is ≈ 1.5–3 %, but the symbol may be a conversion artefact, so it was left out.
- I did not verify any fact online. The gene-number update (≈ 20 000) and the CO/O₂ ratio are from memory.

## Third pass (blind solve of all new/reworded items)
solved: 31 — disagreements: 0
### Answer changes (id — BEFORE → AFTER quoted exactly — reason)
- none
### Items reworded for clarity (id — why)
- none
### Open questions
- none
