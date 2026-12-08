# biocell-favro-03
checked: 28 items solved independently (blind, match/order shuffled; all 28 stored keys agreed with my answers) + 3 new items, 1 calc recomputed

## Answer-key changes
No stored key was wrong. The keys below changed only because the item was rewritten in place for originality (it mirrored one of the book's own QCMs, "Formule concours" Q1–16). Each one has a new stem and new options, keeps its id and type, and tests the same course point.
- 0001 (filaments by diameter; mirrored QCM 1): `"correct": [0, 1, 3]` → `"correct": [0, 2, 3]`
- 0003 (actin in a fibroblast; mirrored QCM 2): `[0, 2, 3]` → `[0, 2, 4]`
- 0009 (sarcomere: CapZ/tropomodulin ends, bands; mirrored QCM 7): `[0, 2, 4]` → `[0, 1, 3]`
- 0011 (resting fibre, low Ca²⁺; mirrored QCM 8): `[0, 2, 4]` → `[0, 2]`
- 0012 (comparing myosins; mirrored QCM 6): `[0, 1, 3]` → `[0, 1, 4]`
- 0014 (MT dynamics: GTP cap, treadmilling; mirrored QCM 9/10): `[0, 1, 4]` → `[0, 1, 2, 5]`
- 0015 (drug mechanisms on MT; same five options as QCM 11): `[0, 1, 2]` → `[0, 4]`
- 0019 (interphase centrosome; mirrored QCM 12): `[0, 1]` → `[0, 1, 3]`
- 0021 (sperm axoneme; mirrored QCM 13): `[0, 1, 2]` → `[0, 2, 3]`
- 0022 (Golgi→membrane vesicle transport; mirrored QCM 14): `[0, 1, 3]` → `[0, 1, 4]`
- 0025 (IF vs MT; mirrored QCM 15): `[0, 3, 4]` → `[0, 2]`
- 0027 (GFAP; same proposition as QCM 16 E): `"answer": false` → `"answer": true` (new statement: Schwann cells express GFAP)
- The rewrites of 0005 (thymosin; mirrored QCM 3 D) and 0016 (colchicine shortening; same as QCM 10 E → now about taxol) kept their keys (`false` and `true`). 0006 (microvillus; mirrored QCM 5) kept `[0, 1, 2]` with new options.
- 0004 match: it repeated QCM 4 (the same 5 agents with the same 5 effects). Rewritten so that agents are matched to their mode of action (6 pairs, cytochalasin replaced by ARP2/3). Before this fix, two right-hand answers were the same in meaning: "Bloque la polymérisation en se fixant à l'extrémité +" (cytochalasin) and "Bloque la croissance rapide (extrémité +)" (CapZ).
- 0020 match: "9 triplets, pas de paire centrale" (centriole) also fits the basal body. The right-hand answers for centriole, basal body and cytoplasmic MT now use position and role, so each pair has only one possible match.
- Marked `derived: true` + clause (fr/en/de): 0009 (A/I bands, H zone), 0016, 0018 (own numeric example), 0022, 0023.

## Calculation fixes
- none. I recomputed 0018: (1.6 − 0.4) × 5 = 6 µm. The stored answer is 6, with tol 0.01 (relative), and all the numbers in the steps are right.

## Content fixes (lesson / keypoints / explanations vs source)
- §3 myosins: the lesson said all myosins walk toward the + end. It now says "most, including I, II and V". This is the lesson's own overgeneralisation: myosin VI walks the other way.
- §5 centriole paragraph: the A–C link now joins A of one triplet to C of the neighbouring triplet. Before, it said "of a triplet", which matched the erratum it was supposed to correct.
- §5: one erratum callout covered two errata (spindle in S phase, A–C linker). I split it into two callouts, each placed where its topic is taught.
- §8 IF families: the gene count now gives the book's ~50 and the current ~70 in humans.
- 13 items were rewritten for originality (listed above).

## Translation fixes
- §4 formula `expr` contained the French word "tubuline", but this string is the same in all languages. It now reads "1 MT = 13 PF ; 1 PF = n × (α–β)", with a PF entry added to the legend in fr/en/de.
- 0025 de stem: fixed the punctuation and grammar.

## Coverage (items added)
- 0029 — spectrin–actin network of the red blood cell (tf)
- 0030 — IF classes I–VI and conservation of their genes (qcm; the book's table was not tested by any item)
- 0031 — the actin cortex as a barrier during exocytosis, and gelsolin (card)

## Errata added
- §19 + Corrigé QCM 6 D — the book says myosins I and V have one head — myosin V is a two-headed dimer (it is non-filamentous, but it has two heads). kind error.
- §21 radial spokes — the book says they are made of "uncharacterised proteins" — this is outdated: about 20 radial-spoke proteins (RSPs) are known. kind imprecise.
- §24 recap — the book says the IF gene family has ~50 members — humans have ~70 IF genes. kind imprecise. I checked this online: Wikipedia "Intermediate filament" says "about 70 different human genes", and the search also found the Human IF Database paper (Szeverenyi 2008). The figure of >50 keratin genes is from memory.
- The existing myosin-phosphorylation erratum now also cites Corrigé QCM 7 B, which marks as true that the sarcomere's thick filaments are made of phosphorylated myosin II. Its callout was extended to match.

## Errata removed
- none. I checked all 8 existing errata against the source and kept them: ERM C-terminal/FERM; B tubule 9→10–11 pf; spindle vs centrosome duplication; A–C linker; myosin phosphorylation; thymosin sequesters G-actin; HPV E6/E7 and cervix; lamins absent in yeast and plants (QCM 16 A key).

## Watch-list lines rejected
- none. There are no lines for this slug in phase2_watch.md or derived.md.

## Open questions
- Corrigé QCM 13 B marks "un doublet central" for the axoneme's central pair as true. Strictly speaking, the central pair is two separate complete MTs, not a doublet. Option: add an "imprecise" erratum. Recommendation: leave it, because "doublet central" is common loose usage in French courses, and the lesson already teaches "2 MT centraux complets".
- The book gives actin as ~20 % of protein in muscle cells. Some textbooks say ~10 %. I kept the book's figure because I could not settle it from the source.

## Third pass (blind solve of all new/reworded items)
solved: 19 — disagreements: 0
### Answer changes (id — BEFORE → AFTER quoted exactly — reason)
- none
### Items reworded for clarity (id — why)
- none
### Open questions
- none
