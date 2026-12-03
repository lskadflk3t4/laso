# physio-05
checked: 56 items solved independently (26 qcm, 7 tf, 13 calc, 5 match, 6 order ordered blind; 2 cards read against source), 13 existing calcs + 3 lesson numbers recomputed in Python (table 5.1 ratios and Nernst values, Nernst example −89 mV, RT/F at 37 °C); 2 new calcs computed

## Answer-key changes   (for EACH: item id, question in a few words, BEFORE → AFTER quoted exactly, reason)
- none (all 56 stored keys matched my blind answers; the book has no written corrections — its self-test is online only)

## Calculation fixes
- none (all 13 calc answers, tolerances and step numbers reproduce: −88.97, 61.48, 132.2, −64.02, 2×10⁵, 2×10⁶, 4×10⁶, 7.398, 15 000, −82.41, +49.46, 2.5×10¹¹)

## Content fixes (lesson / keypoints / explanations vs source)
- S1 Nernst formula legend: F "≈ 96 487 C·mol⁻¹" → "≈ 96 485 C·mol⁻¹ (≈ 96 500)"; Phase 1 had silently repaired the book's "96,487" — now an erratum callout shows the book's value.
- S2 aquaporins: "at least nine types" now attributed to the book, with "(13 are now known, AQP0–AQP12)"; item 0010 why[2] likewise. Current figure from memory (standard; the web search I ran returned only titles, no usable text).
- S3 timeline: date labels were three-language strings ("Début || Start || Beginn", "1 h 30 || 1.5 h || 1,5 h") → neutral "t = 0", "t = 1,5 h", "t = 3 h", "t = 6 h".
- S8 trap callout: removed the sentence about the −40 to −90 mV summary range (moved into a proper erratum callout placed after it).
- Keypoints + summary: resting potential "(−40 à −90 mV)" → "(≈ −35 à −90 mV selon la cellule)" (fr/en/de), consistent with the hepatocyte value taught.
- S10 table, diffusion row: thyroid hormones removed from the "crosses the bilayer directly" row (see erratum; book statement kept visible in the callout).
- S13: neutrophils + macrophages "together form the reticuloendothelial system" → "(the latter, with monocytes, make up the reticuloendothelial system)"; book statement kept in an erratum callout.
- S13 exam callout: "about 10¹¹" → "on the order of 10¹¹ … (1 % of ≈ 2.5 × 10¹³ red cells would give ≈ 2.5 × 10¹¹)" so it no longer conflicts with item 0054. Adult red-cell count from memory.
- Item 0013 explanation: "thousands to hundreds of thousands of times faster" → "about ten thousand to a million times" (10⁸ vs 10⁴…10²).
- Items 0004, 0005, 0006, 0007, 0013, 0017, 0018, 0023, 0027, 0032, 0041, 0042, 0054: explanation now ends with the "answer derived from the course (no worked answer in the book)" clause; `derived: true` kept.

## Translation fixes
- none (fr/en/de compared block by block and item by item; no meaning differences found)

## Coverage (items added: id — topic)
- 0057 — Goldman equation properties (permeability weighting, Cl⁻ inversion, PNa/PK at rest vs peak, reduces to Nernst)
- 0058 — calc: [H⁺]i expected at electrochemical equilibrium at −90 mV (shows the "about ten times" claim) — derived
- 0059 — calc: driving force on Na⁺ = Em − ENa — derived
- 0060 — fate of the vesicle after fusion, compensatory endocytosis / pinocytosis, fluid-phase vs receptor
(document is now at the 60-item maximum)

## Errata added (where — error — correct version)
- §5.1 introduction — after contrasting the two fluids, "celui-ci" (grammatically the extracellular fluid) is said to be rich in K⁺, poor in Na⁺/Cl⁻ — it is the intracellular fluid (table 5.1). kind imprecise.
- Box 5.1 — Faraday constant printed "96,487 C mol⁻¹" (decimal comma) — ≈ 96 485 C·mol⁻¹; only this fits RT/F = 26.7 mV. kind error.
- §5.1 vs §5.4 summary / key-concept list — membrane potential range −35…−90 mV vs −40…−90 mV — about −35 to −90 mV (book's own hepatocyte ≈ −35 mV). kind inconsistency.
- §5.5 — thyroid hormones listed with steroids as secreted by simple diffusion — T3/T4 cross membranes via carriers (MCT8 etc.). kind imprecise. From memory; web search returned supporting review/JCI titles only (no text read).
- §5.5 phagocytosis — neutrophils and macrophages said to form the reticuloendothelial system together — RES / mononuclear phagocyte system = monocytes + tissue macrophages; neutrophils are not part of it. kind imprecise.

## Watch-list lines rejected (reason)
- none (no physio-05 lines in phase2_watch.md; the 13 derived.md lines were confirmed and now carry the derived clause)

## Open questions (location — options — recommendation)
- S6 / §5.3 mitochondrial Ca²⁺ uptake — the book attributes high-affinity/low-capacity uptake to a presumed Ca²⁺/H⁺ antiport and low-affinity/high-capacity uptake to a uniporter. Current literature makes the uniporter (MCU) the main uptake route and treats Ca²⁺/H⁺ exchange mostly as an efflux pathway (a high-affinity uptake role via Letm1 has been proposed but is disputed). Options: leave as taught / add an "imprecise" erratum. Recommendation: leave (the book hedges with "supposed to be").
- S9 flow / §5.4 secretory-cell example — the book says the resting potential is near EK "about −70 mV", while table 5.1 gives EK = −97 mV (muscle). Different cell types, so not recorded as an erratum; the lesson says "rest ≈ −70 mV" without calling it EK. Recommendation: leave.
- Fig. 5.2 caption — says symports use ion gradients for secondary active transport, whereas the text also (correctly) describes antiports (Na⁺/H⁺, Na⁺/Ca²⁺) as secondary active. Not recorded (caption is not wrong, only incomplete). Recommendation: leave.

## Third pass (blind solve of all new/reworded items)
solved: 4 — disagreements: 0
### Answer changes (id — BEFORE → AFTER quoted exactly — reason)
- none
### Items reworded for clarity (id — why)
- none
### Open questions
- none
