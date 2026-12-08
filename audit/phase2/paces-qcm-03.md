# paces-qcm-03
checked: 60 items solved independently (46 qcm/tf/calc solved blind, 8 match/order solved blind from shuffled lists, 6 cards read) before the coverage additions; 7 calcs recomputed in Python (0014, 0018, 0040, 0041, 0042, 0043, new 0069), plus the lesson's worked numbers (alanine pI 6.1, 1 UI = 16.7 nkat, 1 nkat = 0.06 UI, QCM 211/221 figures used in errata).

## Answer-key changes   (for EACH: item id, question in a few words, BEFORE → AFTER quoted exactly, reason)
- none for error reasons: all 60 stored keys matched my blind answers. Keys changed only because items were rewritten for originality (see "Rewritten for originality" below, where each BEFORE → AFTER is listed).

## Rewritten for originality (same id/type/course point; new stem, options, why, explain in fr/en/de)
These items reworded propositions of the book's QCMs (118, 128, 134, 138, 143, 145, 147, 159, 161, 166, 169, 173, 178, 182, 185, 188, 189, 192, 197, 198, 199, 200, 203, 206, 208, 209, 210, 214, 218, 221, 224, 226, 228, 236, 237, 238).
- 0001 option 0 "Le fructose est un cétohexose." → "Le fructose porte sa fonction carbonyle sur le C2." (key unchanged [0,2,4])
- 0004 mutarotation G1P→G6P → "Le glucose-1-phosphate peut subir une mutarotation." answer false → false
- 0005 option 4 "L’acide hyaluronique est hydrophobe." → "…riche en charges négatives, retient beaucoup d’eau." correct [0,2] → [0,2,4]
- 0007 stachyose (same exercise pattern as QCM 136) → new options (anomeric C, α-galactosidase, internal Gal methylation, β-fructosidase gives reducing trisaccharide, Glc methylation) correct [1,2,4] → [1,2,3]
- 0009 "Les lectines … liaisons covalentes" (false) → "Une lectine … se détache si l’on ajoute en excès le sucre libre" true
- 0011 "Quels acides aminés portent un hydroxyle" → "Sur quels acides aminés une kinase peut-elle greffer un phosphate" [0,1,2] → [0,1,2]
- 0012 "Tous les acides aminés protéinogènes possèdent un carbone α asymétrique" false → "La glycine n’a pas d’énantiomère…" true
- 0013 Met/Cys propositions → CNBr + disulfide peptide scenario, correct [0,2] → [0,1]
- 0024 "Qu’ont en commun SM et PC" → products of complete hydrolysis, [0,3] → [0,1,4]
- 0025 "liaison ester" false → "fixé sur l’azote du C2 de la sphingosine" true
- 0026 sphingolipidoses (QCM 159) → Gaucher case, [0,2] → [0,1,2]
- 0027 cholesterol (QCM 166/169) → new options, [0,1] → [0,1,4]
- 0028 lipoproteins (QCM 158/204) → new options, [0,1,4] → [0,1]
- 0029 "Après un repas … lipase hormonosensible activée" false → adrenaline in fasting activates HSL, true
- 0031 α-helix (QCM 189) → 18-residue segment, [0,3] → [0,1,3]
- 0032 polar residues in membrane (QCM 188e) → Leu→Lys substitution in a TM segment, false → false
- 0034 Hb/Mb (QCM 198/199) → new options, [0,2] → [0,1]
- 0035 prion point mutation (false) → same primary structure, different α/β content (true)
- 0036 option 3 "solubilité de Z maximale à pH 6" → "En SDS-PAGE, Z migre le plus loin", [0,2] → [0,2,3]
- 0037 insulin receptor / Ig (QCM 192/197) → new options, [0,2,4] → [0,2,3]
- 0038 enzyme generalities (QCM 206/226) → A ⇌ B with K = 10 scenario, [0,3] → [0,2]
- 0044 option 3 "efficacité = Km/kcat" → "à très faible [S], Q convertit plus vite que P", [0,1] → [0,1,3]
- 0046 Eadie-Hofstee non-competitive (QCM 218c, false) → competitive inhibitor makes line less steep (true)
- 0047 allostery (QCM 210/214/225) → K-system enzyme with activator, [0,2] → [0,2,4]
- 0049 pepsinogen (QCM 209d) → trypsin cannot return to inactive form, true → true
- 0051 vitamins (QCM 208/228) → strict vegan case, [0,2] → [0,2,3]
- 0054 ASAT (QCM 224) → ASAT/MDH coupled assay, [0,2] → [0,1,4]
- 0057 ketone bodies (QCM 236/237) → several days of fasting, [0,3,4] → [0,1,4]
- 0058 insulin pathways (QCM 238) → enzymes/processes one hour after a meal, [0,2,4] → [0,2,3]
- 0059 RBC glycolysis (QCM 237e) → lactate even with oxygen, true → true

## Calculation fixes
- none (all 6 stored calc answers, tolerances, units and step numbers confirmed by Python).

## Content fixes (lesson / keypoints / explanations vs source)
- S0 heterosides: amygdalin aglycone "un cyanhydrate du benzaldéhyde" → "la cyanhydrine du benzaldéhyde (mandélonitrile)" (fr wrong term; en/de now name mandelonitrile too).
- Split the combined erratum callouts (QCM 152+233 and QCM 188+195) so every erratum has exactly one callout; added callouts for the 13 errata that had none (133, 137, 139, 147, 159, 169, 170/181, 172, 201, 219, 229, 230, 239).
- `derived: true` + explanation clause (fr/en/de) added to 21 existing items whose answer is not settled by the book's written corrections (own examples, calcs with invented numbers, general-knowledge points): 0006, 0007, 0009, 0014, 0015, 0016, 0017, 0018, 0022, 0032, 0036, 0039, 0040, 0041, 0042, 0043, 0044, 0054, 0055, 0056, 0060; and on new items 0061, 0062, 0063, 0067, 0069, 0070.
- 0026 and 0051 explanations now point to the related errata (QCM 159, 228).

## Translation fixes
- S4 QCM 207 erratum callout: en/de lacked the result "6 µmol/L" given in fr — added. (Numbers in all fr/en/de strings compared by script; no other mismatch.)

## Coverage (items added: id — topic)
- 0061 — acetylcholine: ester, acetylcholinesterase anionic/esteratic sites (QCM 147, 227e)
- 0062 — match: ghrelin, angiotensin II, insulin, glucagon, glutathione (QCM 190, 191)
- 0063 — conditions for measuring initial velocity (QCM 219, 220, 230)
- 0064 — Koshland induced fit (QCM 227b)
- 0065 — choosing a separation method: affinity, ultrafiltration, gel filtration, SDS vs ion exchange (QCM 202, 205)
- 0066 — ribozymes: not all catalysts are proteins (QCM 206e, 213a)
- 0067 — lipid rafts depend on cholesterol (QCM 174)
- 0068 — doubling enzyme: Vmax = kcat·[E]t, Km/kcat/K unchanged (QCM 222)
- 0069 — calc: energy stored as triglycerides vs glycogen, 67.5× (QCM 173b)
- 0070 — order: Phe → Tyr → DOPA → dopamine → noradrenaline → adrenaline (QCM 150, 152)

## Errata added (where — error — correct version)
- QCM 120 / 128 — "α-dextrine" = two glucoses α1→6 and also the enzyme cutting α1→6 — limit dextrins are branched oligosaccharides; enzyme is α-dextrinase (isomaltase) (imprecise)
- QCM 155 b — arginine most basic because guanidinium "binds 3 protons", "pKb 12.5" — binds one proton; charge delocalisation; 12.5 is the side-chain pKa; item false (key)
- QCM 162 d/e — Δ15 desaturase makes "dilinoleic" acid — makes α-linolenic acid (imprecise)
- QCM 165 a (merged into existing 165 entry) — VLDL said to be 88 % triglycerides like chylomicrons — VLDL ≈ 50–60 % (imprecise part of an existing error entry)
- QCM 169 d (merged into existing 169 entry) — cholic acid OH at 3, 8, 12 — 3, 7, 12
- QCM 184 b/e — ionic anchoring of LPL via Arg/Lys declared false; LPL action "gives chylomicrons and VLDL" — anchoring to heparan sulphate by basic residues is real; LPL turns them into remnants/IDL (key)
- QCM 195 d (merged into existing 195 entry) — total hydrolysis said to cut disulphide bridges (performic acid cited) — hydrolysis cuts peptide bonds only, cystine released; separate oxidation/reduction needed
- QCM 201 b (merged into existing 201 entry) — dalton = exactly the mass of an H atom — 1/12 of ¹²C; H = 1.008 Da
- QCM 217 c — oxyanion stabilised by one H bond — two (Gly 193, Ser 195 N–H); oxyanion hole pre-exists (imprecise)
- QCM 221 d — rejects "enzyme 2 highest affinity" because KM2 < KM3 — real reason KM1 < KM2 (inconsistency)
- QCM 229 a (merged into existing 229 entry) — flavins carry electrons by reducing ribitol phosphate — isoalloxazine ring
- QCM 232 d — CoA said not to contain an adenine nucleotide — 3′-phospho-ADP is one (imprecise)
- Kind of QCM 147 entry changed imprecise → key (the book rejects a true item).
All 35 errata now have exactly one matching callout in the section where the topic is taught.

## Errata removed (where — why)
- none. All 28 pre-existing errata were checked against the written correction text (not tick marks) and kept: each rests on an explicit sentence of the correction (e.g. QCM 139 "La proposition e. est fausse", QCM 207 "Km … égale à la moitié de la vitesse maximale", QCM 230 "une mole … en une minute").

## Watch-list lines rejected (reason)
- none (no watch-list or derived.md line for this slug)

## Open questions (location — options — recommendation)
- QCM 153 (key c = 2, 3, 4 from tick marks only) — proposition 4 "isoleucine is needed to form haemoglobin" is doubtful: human HbA α and β chains contain no isoleucine. Options: erratum or leave. Recommendation: leave (tick-mark-based, rule forbids); lesson and items do not teach it.
- QCM 154 (key a = 1, 4, 6 from tick marks) — proposition 6 "histamine is a carboxylated histidine" is false (decarboxylated; the book's own QCM 156 correction says so); d (1, 4, 5) would be right. Recommendation: leave (tick marks only); lesson teaches decarboxylation.
- QCM 168 (key e from tick marks) — PGE3 derives from EPA (option a), not arachidonic acid. Recommendation: leave; lesson/keypoint teach EPA → series 3.
- QCM 177 — oleic acid called "essentiel" is also false besides b, so two options are false in a single-answer question; French "essentiel" vs "indispensable" nuance may explain it. Recommendation: leave.
- QCM 206 a — correction text garbled ("Le catalyseur apparaît dans les produits … Il n'est pas consommé"); cannot tell whether the book accepts "enzymes appear in the products". Recommendation: leave; item 0038 teaches that the enzyme is regenerated.
- QCM 192 d (serum IgA as J-linked dimers) and 197 c (receptor dimerises on binding) are ticked true but are doubtful (serum IgA mostly monomeric; insulin receptor is a preformed α₂β₂). Tick marks only. Recommendation: leave; lesson states the correct facts.
- QCM 184 b — I recorded it as an erratum (kind key) because LPL heparin-binding clusters are Lys/Arg; if the coordinator prefers a stricter reading of the book (vessel wall vs endothelium), downgrade to imprecise.
- Unit string "UI" in calc 0042/0043 is shown in en/de too (en would be "IU"); the schema has a single unit string. Recommendation: accept.

## Third pass (blind solve of all new/reworded items)
solved: 40 — disagreements: 0
### Answer changes (id — BEFORE → AFTER quoted exactly — reason)
- none
### Items reworded for clarity (id — why)
- none
### Open questions
- none
