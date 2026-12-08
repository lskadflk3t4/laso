# biocell-favro-10
checked: 13 items solved independently (qcm/tf/order/match; order and match shuffled; card 0007 checked; all blind answers matched the stored keys), 3 calcs recomputed with Python (0003: 8 × 2 = 16; 0004: 1/24 = 4.17 %, tol 0.02 relative OK; 0005: 24 − 11 − 4 − 1 = 8 h, consistent with the book's 23 h interphase); lesson numbers re-checked (scale: 0.5 h / 12 h / 24 h / 1 yr = 8760 h; DNA table 46/92, 2Q/4Q)

## Answer-key changes
- No stored key was wrong.
- Keys changed only because items were rewritten in place for originality (they mirrored the book's QCMs 1, 2, 3, 4, 7, 8, 9, 10). New stem and options, same course point:
  - 0001 (cell cycle phases/durations; mirrored QCM 1) BEFORE "correct": [0, 3, 4] → AFTER [0, 2, 3] (fibroblast 24 h vs hepatocyte 1 yr scenario); derived added
  - 0002 (chromosome / DNA counts; mirrored QCM 2) BEFORE [0, 2] → AFTER [0, 2, 3] (metaphase cell vs daughter cell in G1); derived added
  - 0006 (interphase; mirrored QCM 3) BEFORE [1, 2] → AFTER [0, 1] (cell just leaving S phase)
  - 0008 (centrosome; mirrored QCM 4) BEFORE [0, 2, 3] → AFTER [0, 2, 3] (labelled old centrioles traced into metaphase); derived added; level 2 → 3
  - 0011 (condensation; mirrored QCM 7) BEFORE [0, 2, 3, 4] → AFTER [0, 1, 3] (MPF kinase blocked in late G2); derived added; level 2 → 3
  - 0012 (spindle/kinetochores; mirrored QCM 8 A–E) BEFORE [0, 3] → AFTER [0, 1, 3] (molecule/structure → role pairs)
  - 0015 tf (mirrored QCM 10D) BEFORE "answer": false ("sister chromatids linked to the same centrosome") → AFTER true ("kinetochores of sister chromatids face opposite poles")
  - 0016 (anaphase; mirrored QCM 9 B–D) BEFORE [1, 2, 4] → AFTER [0, 1, 2] (poison blocking kinetochore-MT depolymerisation); derived added; level 2 → 3
  - 0017 (end of mitosis; mirrored QCM 10 A, C, E) BEFORE [0, 2, 4] → AFTER [0, 1, 4] (phosphatases blocked after MPF inactivation); derived added; level 2 → 3

## Calculation fixes
- none

## Content fixes (lesson / keypoints / explanations vs source)
- §0 DNA table: column "DNA molecules" → "nuclear DNA molecules" (goes with the new mtDNA erratum).
- Missing erratum callout added for the existing contractile-ring entry (§8, after the telophase paragraph).

## Translation fixes
- §3 timeline: the `date` fields ("Prométaphase", "Métaphase", "Télophase", "Fin") are shown untranslated in EN/DE. Changed to neutral "G2/M", "1"–"6", with the phase name moved into the trilingual text.

## Coverage (items added: id — topic)
- 0018 — card: topoisomerase II role and location (book QCM 7E topic)
- 0019 — qcm: cytokinesis (transient actin–myosin ring, midbody, karyokinesis first) (book QCM 9E/10A–B topics)
- 0020 — tf: two consequences of nuclear-envelope breakdown (spindle-stabilising nuclear factors)
- 0021 — order: centrosome cycle G1 → S → G2 → M
- 0022 — tf: metaphase chromosome ≈ 50× shorter than the interphase fibre
- 0023 — match: separase / condensin / cohesin / lamins → role

## Errata added (where — error — correct version)
- Fiche 83 §3 + corrigés QCM 2C/2D — 46 DNA molecules in G1 / 92 in G2 for a human cell — true for nuclear DNA only; the cell also holds hundreds to thousands of mtDNA copies. Callout in §0. (from memory, standard knowledge)
- Kept and re-checked: cohesin "shortens the chromosome axis" (error: it is condensin's job); cohesin "set up in S" (imprecise: loaded from telophase/G1, cohesion established in S); myosin "activated by dephosphorylation" (imprecise: activated by RLC phosphorylation; only the removal of the inhibitory Cdk1 phosphorylation is a dephosphorylation); contractile ring "set up in telophase" (imprecise: assembly starts in anaphase). Now 5 errata, each with exactly one callout.

## Errata removed (where — why)
- none

## Watch-list lines rejected (reason)
- none (no lines for this slug in phase2_watch.md or derived.md)

## Open questions (location — options — recommendation)
- Fiche 83 §1: mitosis is said to have 6 phases including cytokinesis, but the book's own remark says karyokinesis (= mitosis proper) precedes cytokinesis. Strictly, M phase = mitosis + cytokinesis. Options: leave / add an "imprecise" erratum. Recommendation: leave (common French teaching convention, and the exams use it).
- Fiche 87 §1c: condensin said to be cytoplasmic in interphase. That is true of condensin I only; condensin II is nuclear. Options: leave / erratum. Recommendation: leave (the book does not distinguish the two condensins at this level).
- Fiche 83 §2: S phase 10–12 h in a cultured human cell (textbooks often give ~8 h). Options: leave / erratum. Recommendation: leave (cell-line dependent, not checked online).

## Third pass (blind solve of all new/reworded items)
solved: 14 — disagreements: 1
### Answer changes (id — BEFORE → AFTER quoted exactly — reason)
- none (biocell-favro-10-0022: stored answer `true` kept; the source, l. 390, says "chromosome métaphasique (50 fois plus court)")
### Items reworded for clarity (id — why)
- biocell-favro-10-0022 — the compaction factor (×50) is specific to the course; other textbooks give different ratios (e.g. ~10 000× vs naked DNA, ~200× vs 30 nm fibre), so the statement now starts with "D'après le cours / According to the course / Laut Kurs" and the explanation says where the figure comes from (fr/en/de). Answer unchanged (true).
### Open questions
- none
