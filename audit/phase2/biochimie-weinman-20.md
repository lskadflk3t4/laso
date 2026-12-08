# biochimie-weinman-20
checked: 17 items solved independently (order/match shuffled; 15 non-card items, 2 cards checked), 2 calcs recomputed (0002: 4² = 16; 0008: 51×2 + 50×2 = 202; lesson 4³ = 64 and 4 high-energy bonds/peptide bond rechecked)
## Answer-key changes
- none (all stored keys matched my blind answers)
- 0001 option 1 reworded, key unchanged (still false): "Un même codon peut coder deux aminoacides différents selon la cellule." → "Dans le code standard, un même codon de sens peut désigner deux aminoacides différents." Reason: "depending on the cell" is partly true (variant codes in mitochondria / some organisms, e.g. AUA, CUG), so the distractor was arguably correct.
## Calculation fixes
- 0008 (ATP/GTP bonds for a 51-residue peptide): tol 0.01 → 0. A relative 1 % margin on 202 accepted 200 and 204, exactly the two classic wrong answers (4×50, 4×51). Unit "liaisons" (French in all languages) → "" (the prompt already says "bonds").
## Content fixes (lesson / keypoints / explanations vs source)
- Lesson, keypoints, summary checked against the whole source: no meaning-changing errors found.
- 0002, 0008, 0013, 0015 flagged derived: true + explanation clause fr/en/de (doublet-code arithmetic, energy-cost calculation, E site in eukaryotes contradicts the book, mRNA cap not a post-translational modification). The source has no QCMs or answer keys.
## Translation fixes
- 0008 unit (see above). No other FR/EN/DE mismatches found.
## Coverage (items added)
- 0018 — eukaryotic vs bacterial translation (80S, no Shine-Dalgarno, end-binding initiation proteins, single eRF-1, Met vs fMet)
- 0019 — levels of regulation of protein amount (transcription, mRNA decay, translation, protein degradation)
- 0020 — direction of translation (mRNA 5′→3′, chain N→C), tf
## Errata added
- none
## Errata removed
- none. Both existing errata verified and kept, each with exactly one callout: (1) Élongation — book says eukaryotic ribosomes have no E site → 80S ribosomes do have an E site (error; from memory, well established); (2) Terminaison — RF-3 "no known function" and the three RFs dissociate the ribosome → RF-3 is a GTPase recycling RF-1/RF-2; subunit splitting mainly RRF + EF-G (imprecise/outdated; from memory).
## Watch-list lines rejected
- none (no lines for this slug in phase2_watch.md or derived.md)
## Open questions
- none
- (coordinator) 0008 tol 0 → 0.004: the app treats tol 0 as the 2 % default, so 0 would have widened the margin; 0.004 accepts 201.2–202.8 and rejects 200/204.

## Third pass (blind solve of all new/reworded items)
solved: 5 — disagreements: 0
### Answer changes (id — BEFORE → AFTER quoted exactly — reason)
- none
### Items reworded for clarity (id — why)
- none
### Open questions
- none. (Remark, not an open question: 20-0008 accepted 202 = 51×2 + 50×2 as the stored steps explain; the "4 bonds per residue" convention would give 204, outside tol 0.004, but the prompt's "au minimum … en négligeant l’initiation" makes 202 the intended answer.)
