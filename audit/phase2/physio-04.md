# physio-04
checked: 58 items solved independently (30 qcm, 10 tf and 6 calc answered blind and diffed by script; 6 match and 6 order checked pair by pair / step by step against the source; the 2 cards read against the source), 6 calcs recomputed in Python (62.5, 4 h, 2²³ = 8 388 608, 6.25 %, 15, 5 rounds) plus the lesson's yield numbers (palmitate 8×10 + 7×4 − 2 = 106; per 2-C unit 4 + 10 = 14 = 13 ATP + 1 GTP; glucose ≈ 30)

## Answer-key changes   (for EACH: item id, question in a few words, BEFORE → AFTER quoted exactly, reason)
- none (all stored keys matched my blind answers; the book has no written corrections — its self-test is online only)

## Calculation fixes
- none (all six calc answers, tolerances, units and step numbers reproduce)

## Content fixes (lesson / keypoints / explanations vs source)
- S2 membrane-protein list: extrinsic proteins "link the cell to the matrix or neighbouring cells" → "help anchor … (as relays of the adhesion proteins, which are transmembrane)"; book statement kept in an erratum callout.
- S2 bilayer svg redrawn: the old drawing had three head groups with no tails or inner leaflet, the "hydrophobic core" label outside the core and leaflet labels on top of the tails. New drawing: continuous bilayer, glycolipid in the outer leaflet only, intrinsic protein spanning, extrinsic protein at the cytoplasmic surface with its hydrophobic anchor; caption extended accordingly.
- S3 nucleolus paragraph: granular zone "holding mature ribosomes" → "ribosomal subunits in the last stages of maturation"; book statement kept in an erratum callout.
- S4 mitochondrion svg: the label "ADNmt" was hard-coded French inside the drawing for all three languages → proper label (ADNmt / mtDNA / mtDNA).
- S6 axoneme svg redrawn: the legend named dynein arms that were not drawn and no legend line pointed at anything → nine dynein arms drawn between neighbouring doublets, leader lines added.
- S8 germ-layer tree, endoderm: "Endocrine system, auditory system, bladder" → "Some endocrine glands (thyroid, parathyroids, pancreas), epithelium of the auditory tube and tympanic cavity, bladder" + erratum callout. From memory (standard embryology), not looked up online.
- S8 cord-blood bullet: "cells" → "stem cells (mainly haematopoietic)" + erratum callout. From memory, not looked up online.
- S10 epithelium intro: Phase 1 had written "endothelium (blood vessels, and according to the book also the lining of the brain's fluid-filled spaces)" → teaching text now "endothelium (blood vessels)", book statement moved to an erratum callout.
- S12 glycolysis paragraph: "producing extra ATP" → "producing about 3 more ATP according to the book" (figure given by the source, missing from the lesson).
- S12 ATP-yield scale: palmitate bar (106) was labelled as a course value; label now says the book gives "more than 100" and 106 is the computed value.
- S12 fatty-acid paragraph: Phase 1 had silently turned the book's "per carbon unit" into "per two-carbon unit" with "according to the book" → teaching text now gives the breakdown (4 + 10) and the book's wording is shown in an erratum callout.
- Item 0001 option 0: "several tens of centimetres" → "about 30 cm" (source: up to 30 cm); why[0] adjusted.
- Item 0002 why[3] (fr only): grammar typo "Phospholipide anioniques" fixed.
- Item 0006 option 2 + why[2]: reworded to "take part in anchoring" with a note that integrins/cadherins are transmembrane; key unchanged (true); marked derived.
- Item 0010 option 2 + why[2]: "the pars granulosa contains mature ribosomes" → "…contains ribosomal particles in the last stages of maturation", why explains the book's wording; key unchanged (true).
- Item 0035 why[2] and item 0038 why[3]: notes added pointing to the two errata (cord blood; bivalent = 4 chromatids, not 4 chromosomes).
- Items 0006, 0007, 0010, 0032, 0041, 0042, 0044, 0052, 0056, 0057, 0059: explanation now ends with the "answer derived from the course (no worked answer in the book)" clause (fr/en/de); `derived: true` kept/added.

## Translation fixes
- S3 chromatin paragraph (de): "am Mitosespindel" → "an die Mitosespindel" (gender).
- otherwise none (fr/en/de compared for the whole lesson in fr and de, lesson paragraphs in en, all items in fr and de; a script confirmed identical numbers in every trilingual string)

## Coverage (items added: id — topic)
- none (the document is already at the 60-item maximum; every source section has items: introduction 1, membrane 6, nucleus 3, organelles 7, cytoskeleton 4, motility 4, cycle/mitosis 7, stem cells 3, meiosis 6, epithelia 5, classification/glands 4, metabolism 10. The chapter has no QCMs or exercises of its own, so there is nothing to mirror.)

## Errata added (where — error — correct version)
- §4.2 membrane proteins vs §4.5 — proteins linking the cell to matrix/neighbours listed as extrinsic — adhesion proteins (integrins, cadherins) are transmembrane, as §4.5 itself says [inconsistency]
- §4.2 nucleolus — pars granulosa made of mature ribosomes — it holds the 40S and 60S subunits, exported separately and joined only in the cytoplasm [imprecise; from memory]
- §4.2 microtubules — "long neuronal cells (called axons)" — an axon is a process of a neuron, not a cell [imprecise]
- Box 4.1 endoderm — gives rise to "the endocrine system" and "the auditory system" — only thyroid, parathyroids, endocrine pancreas; only the epithelium of the auditory tube and tympanic cavity [imprecise; from memory]
- Box 4.1 cord blood — umbilical cord contains embryonic stem cells — mainly haematopoietic (plus some mesenchymal) neonatal stem cells, multipotent, not embryonic [error; from memory]
- §4.4 zygotene — bivalent = complex of four chromosomes — two homologous chromosomes = four chromatids [error]
- §4.4 X/Y — after division I daughters have "two X or two Y chromosomes" — one X or one Y made of two sister chromatids [imprecise]
- §4.4 X/Y — pairing placed "during spermiogenesis" — meiosis belongs to spermatogenesis (spermatocytes); spermiogenesis is the post-meiotic maturation of spermatids [error]
- §4.5 introduction — lining of the brain's fluid spaces called endothelium — it is the ependyma, as the book itself says further on [inconsistency]
- §4.6 β-oxidation — 13 ATP + 1 GTP "per carbon unit" — per two-carbon unit, as in the caption of fig. 4.16 [imprecise]
- §4.6 ketogenic amino acids — carbon skeleton oxidised "by β-oxidation" — own catabolic pathways ending in acetyl-CoA / acetoacetyl-CoA [imprecise]

## Watch-list lines rejected (reason)
- none (no physio-04 lines in phase2_watch.md; the 10 derived.md lines were confirmed and now carry the derived clause)

## Open questions (location — options — recommendation)
- S4 exam callout + item 0016 / §4.2 Tay-Sachs — the book says death "usually before age 3"; my recollection is that the infantile form is usually fatal by about 4–5 years. A web search returned only page titles, no readable text, so this is unverified. Options: leave / add an "imprecise" erratum. Recommendation: leave as taught until someone checks a reference.
- S7 cycle diagram / §4.4 — the book calls S phase "generally short" yet gives it 10–20 h, longer than its own G2 (1–12 h) and M (1–2 h); typical textbook S phase is nearer 6–10 h. The lesson gives the durations without the word "short". Options: leave / inconsistency erratum. Recommendation: leave (wording, not a wrong fact).
- S12 / §4.6 — the book says "the F1 subcomplex makes ATP by moving protons down their gradient"; strictly the protons pass through F0 and F1 is the catalytic part. The lesson and item 0055 already say it correctly ("F0/F1 lets protons flow back, F1 makes ATP"). Not recorded as an erratum because the book hedges with "in essence". Recommendation: leave.
- Captions of fig. 4.12 (pseudostratified called panel "(iv)" where figure and text use "(vi)"; panels "(c) and (d)" for (b) and (c)) and fig. 4.15 ("FADH" for FADH₂) — real slips in the caption text, but of no use to a reader of the lesson, which does not reproduce the figures. Not recorded. Recommendation: leave.
- S1 scale / §4.2 — mitochondrial diameter "about 0.2 μm" (book) is at the low end; 0.5–1 μm is more usual. Kept as the book's value. Recommendation: leave.

## Third pass (blind solve of all new/reworded items)
solved: 15 (includes the 12 match/order items of extra-physio-04.json) — disagreements: 0
### Answer changes (id — BEFORE → AFTER quoted exactly — reason)
- none
### Items reworded for clarity (id — why)
- none
### Open questions
- physio-04-0023 (order, cell crawling): agreed with the key, but the place of "Hydrolyse lente de l'ATP dans le filament" relative to "Fixation au substrat, traction" is not fixed by biology (both follow polymerisation); solved by guess. Possible rewording, not done.
- physio-04-0006 option 3 (extrinsic proteins anchoring the cell to the extracellular matrix): agreed with the key, but hesitated — matrix anchoring is usually ascribed to integrins (intrinsic). Not changed.
