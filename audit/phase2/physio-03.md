# physio-03
checked: 32 items solved independently before looking at the key (13 qcm, 8 tf, 8 match, 3 order), 4 cards read against the source, 9 calc items + 8 lesson figures recomputed in Python (10 calcs with the added 0053). The source has no questions or answer key of its own (self-assessment is online only), so every key was checked against the course text and general knowledge.

## Answer-key changes   (for EACH: item id, question in a few words, BEFORE → AFTER quoted exactly, reason)
- none (all stored keys matched my blind answers; 0010 option 4 was ambiguous and was reworded, key unchanged — see Content fixes)

## Calculation fixes
- none (0004 48 L, 0007 3000 mL, 0008 15 L, 0009 12 L, 0017 n=14, 0025 8000, 0033 16, 0040 3.2 million, 0041 4096 all confirmed; lesson figures 28+10.4+2.8+0.8 = 42 L, 28/42 = 67 %, 2.8/42 = 6.7 %, composition sums to 100 %, 4³ = 64 confirmed)

## Content fixes (lesson / keypoints / explanations vs source)
- S0 p1 + summary[0]: minerals now stated "from most to least abundant: Ca, P, K, Na" (Phase 1 had "the book lists…" in the lesson and repeated the book's wrong "ordre croissant" in the French summary; en/de summary did not carry it). Erratum added.
- S3 isomerism paragraph: "Tous les glucides naturels sont de la série D ; … D-glucose, ou dextrose" → "presque tous … appelé dextrose parce qu'il dévie la lumière polarisée vers la droite". Erratum added.
- S9 timeline: "1989 Lancement" / "2000 Séquence complète" (book's dates, taken over silently) → 1990 official launch, 2000 first draft announced (published 2001), 2003 declared complete; book's dates kept visible in the erratum callout. PCR entry date "Années 1980" (a French string shown in all three languages) → "1983" with the book's "in the 1980s" in the text.
- S9 gene count: "≈ 19 000 à 23 000" (Phase 1 had silently merged the book's two contradictory figures) → "≈ 19 000 à 20 000 gènes codant des protéines" + inconsistency erratum; summary line updated the same way.
- S9 LDL sentence: vague "protéine … (liée aux LDL)" → "récepteur des LDL"; erratum added (book calls LDL itself the clearing protein).
- S7 codon table: Phase 1 had silently written "Histidine" for CAU/CAC; kept, erratum callout now shows the book's "Histamine" and the "transcription" slip in the legend.
- Formula blocks: expr of the dilution formula was French words displayed in all languages ("Volume = (quantité injectée − …)") → "V = (Q − E) ÷ C" with a trilingual legend; codon formula "nombre de codons = 4³ = 64" → "4³ = 4 × 4 × 4 = 64".
- Item 0010: stem asked for "qualities of a marker" while option 4 ("allow its urinary loss to be corrected") is not a property of the marker. Stem changed to "Concernant un marqueur…", options turned into full statements, option 4 now "the amount lost in urine must be subtracted before calculating". Key [0, 2, 4] unchanged.
- Item 0011 (match): the right-hand label "Volume plasmatique" appeared twice (Evans blue and labelled albumin), which makes a matching exercise ambiguous. Evans blue and albumin merged into one left entry; fourth pair is now "no marker of its own: total water − extracellular volume → intracellular volume".
- Item 0012 why[4]: "série D" → "à de rares exceptions près, de la série D" (consistent with the new erratum).
- Derived items 0004, 0006, 0007, 0008, 0009, 0022, 0025, 0033, 0034, 0041: explanation now says the answer is derived (own numerical example / course + general knowledge, no answer key in the book); `derived: true` kept.

## Translation fixes
- Item 0022 why[2] (de): "ihre Seitenkette" → "seine Seitenkette" (das Glycin).
- Summary[0] en/de did not match fr (fr said "par ordre croissant", en/de just "listed by the book") — all three rewritten identically.

## Coverage (items added: id — topic)
- 0046 — main elements, order of the minerals, definition of organic, body composition figures
- 0047 — reading the code table: CAU = histidine, not histamine
- 0048 — translation: tRNA specificity, anticodon, stop codon ends translation, ribosome make-up and step size
- 0049 — non-protein amino acids (β-alanine, GABA, ornithine, creatine)
- 0050 — base / nucleoside / nucleotide naming (thymidine = thymine + deoxyribose), NAD/FAD vs cAMP
- 0051 — structural lipids: glycerophospholipid naming, ceramide, cerebroside has no glycerol, micelle orientation
- 0052 — human genome figures (3.2 Gb, 99.9 %, exons 1.5–2 %, gene count, completion date)
- 0053 — plasma volume from body weight (own numbers)
- 0054 — LDL vs LDL receptor
All are original (`source: gen`); 0046–0048, 0050–0054 carry `derived: true` with the clause in the explanation.

## Errata added (where — error — correct version)
- §3.1 — Ca, P, K, Na said to be in increasing order of abundance — it is decreasing order (Ca most abundant).
- §3.3 — all natural carbohydrates D, glucose "therefore" called dextrose — exceptions exist (L-fucose); dextrose = dextrorotatory, D/L is configuration (imprecise).
- §3.3 glycolipids — sugar chain on the "glycerol residue of a sphingosine lipid" — sphingolipids have no glycerol; sugar is on ceramide (as the book's own §3.4 says).
- §3.6 nucleosides — "thymine + ribose = thymidine" — thymidine = thymine + deoxyribose.
- Fig. 3.15 caption — hydrogen bonds between "adenosine" and thymine — adenine (base), not the nucleoside (imprecise).
- Table 3.3 — CAU/CAC = "Histamine" — histidine.
- Table 3.3 legend — stop codons signal the "transcription" process — translation.
- §3.6 vs box 3.2 — 23 000 genes vs 19 000 coding genes — inconsistency; current estimate ≈ 19 000–20 000 protein-coding genes.
- Box 3.2 — HGP "began 1989, completed 2000" — official launch 1990, draft 2000 (published 2001), declared complete 2003 (imprecise).
- Box 3.2 — LDL described as a protein that removes lipoprotein complexes from blood — LDL is the lipoprotein; the LDL receptor removes it.
Each has a matching erratum callout (S0, S3, S4, S6, S7 ×2 topics in two callouts, S9 ×3).
Facts that could have changed since printing: HGP dates (1990 / 2000–2001 / 2003) and the ≈ 19 000–20 000 protein-coding gene estimate are from memory; one WebSearch was run but returned only link titles (genome.gov timeline pages), so they are not verified online.

## Watch-list lines rejected (reason)
- "figure créatinine vs créatine": the label "Créatinine" only appears inside a `<!-- picture text -->` block of Fig. 3.11 (garbled OCR); the body text says creatine. Not recorded, per the rule on figure text. The other four watch-list lines were confirmed and recorded.

## Open questions (location — options — recommendation)
- Box 3.2, LDL mutation "serine in place of asparagine": I could not confirm from the source or from memory which specific variant the book means (it may refer to a variant of apolipoprotein B or of the LDL receptor). Options: keep the book's amino-acid change as is (current state) / drop the residue names. Recommendation: keep; the erratum already corrects the LDL vs receptor confusion.
- Source §3.1 says "about 70 %" water in lean mass, §3.2 says "about 73 %". Both are kept in the lesson (S0 and S1) without an erratum since both are given as approximations. Options: leave / add an inconsistency erratum. Recommendation: leave.
- Source §3.5 (key-terms list) says all natural amino acids are L; the lesson only claims this for protein amino acids, which is correct. Not recorded as an erratum; could be added as "imprecise" if wanted.

## Third pass (blind solve of all new/reworded items)
solved: 11 — disagreements: 0
### Answer changes (id — BEFORE → AFTER quoted exactly — reason)
- none
### Items reworded for clarity (id — why)
- none
### Open questions
- none
