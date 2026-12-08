# biophysique-28
checked: 38 items solved independently (35 qcm/tf/order/match/calc + 3 cards checked), 13 calcs recomputed (11 item calcs incl. new 0030 and 0040, the 23 Gy tumour example, book ex. 28-1: F₀ = 2^(5/4)·F₂, A ≈ 2.31·M·D/F₂ — book's 2.3 correct; 3-beam 1.2× example)

Blind-solve diff: 0 mismatches.

## Answer-key changes
- biophysique-28-0030 (calc, extrapolated initial thyroid uptake F₀) — rewritten for originality: it used the book's own exercise 28-1 assumptions (Tₑ = 4 d, F₂₄ = 2·F₂). Answer BEFORE `59.5` (%, tol 0.03; F₂ = 25 %) → AFTER `50.5` (%, tol 0.02; Tₑ = 6 d, measured F₂₄ = 45 %, F₀ = 45 × 2^(1/6)).

## Calculation fixes
- none (0003 = 31.1 Gy, 0009 = 0.826, 0011 = 1.8 Gy, 0013 = 45 Gy, 0016 = 6.25 %, 0029 = 220 MBq, 0034 = 259 MBq all correct)

## Content fixes (lesson / keypoints / explanations vs source)
- S10: the worked "simplified formula" paragraph reproduced the book's exercise 28-1 (same assumptions and result) → replaced with an original example (Tₑ ≈ 6 d, F₀ ≈ 1.12 × F₂₄), fr/en/de.
- S9 paragraph, keypoint and summary line: "all unsealed-source radionuclides act through β⁻" → "almost all … (exception: α emitters of alpha-immunotherapy)", with erratum callout.
- S11 table, alpha-immunotherapy "Results" cell: "used successfully" → book's claim kept visible + "clinical-trial results, not routine", with erratum callout.
- S2 hadron table: ETOILE cell updated (announced, never built), with erratum callout.
- 0026 (tf, Ir-192 half-life 74 days): `derived: true` + derived clause added (book prints 74 years).

## Translation fixes
- none

## Coverage (items added: id — topic)
- biophysique-28-0039 — qcm, non-selective unsealed-source uses (pleural colloids, endolymphatic lipiodol) vs selective ones
- biophysique-28-0040 — calc, treatment duration (N − 1) × T
- biophysique-28-0041 — tf, not all unsealed-source radionuclides are β⁻ emitters (derived: true; tests the inconsistency erratum)
- biophysique-28-0042 — qcm, optimal fractionation rhythm

## Errata added (where — error — correct version)
- § Hadronthérapie — ETOILE carbon-ion centre "in development", only Japan/Germany cited — outdated: ETOILE was never built; carbon-ion centres also in Italy, Austria, China (imprecise; verified online: Reflets de la physique 2015 says ETOILE "n'a pas été réalisé" and lists CNAO Italy, China; Austria from memory).
- § Action biologique (CPSNS) vs § Alpha-immunothérapie — "all act through β⁻" — ²¹³Bi acts through α (inconsistency).
- § Alpha-immunothérapie — "used successfully for lymphomas and leukaemias" — experimental, early-phase trials, not routine (imprecise; from memory).
- Callouts fixed for pre-existing errata: the single callout covering both Ir-192 and I-125 split into two; missing callouts added for Cs-137 (S8) and the Table 28-II title (S9). Every erratum now has exactly one callout (8/8).

## Errata removed (where — why)
- none. All 5 pre-existing errata verified: Ir-192 "74 ans" (table 28-I, clean table) — error confirmed (73.8 d); I-125 listed as β — confirmed (electron capture); Cs-137 27 y — confirmed imprecise (30.1 y); protons cited as high-LET with no oxygen effect — confirmed (therapeutic protons are low LET, RBE ≈ 1.1); Table 28-II titled "sources scellées" while describing unsealed sources — confirmed.

## Watch-list lines rejected (reason)
- none (no lines for this slug in phase2_watch.md or derived.md)

## Open questions (location — options — recommendation)
- Table 28-II, period row — the converted table gives I-131 "8,61" d and Er-169 "0,54" d (true values 8.02 d and 9.4 d); the other rows of this table are visibly garbled by the conversion (e.g. "411,71", "11,11"), so these may be OCR artefacts rather than book errors. Options: (a) add errata for both values; (b) leave as is. Lesson currently teaches the correct values (8.0 d, 9.4 d) without an erratum. Recommendation: (b) unless someone checks the printed page.

## Third pass (blind solve of all new/reworded items)
solved: 5 — disagreements: 0
### Answer changes (id — BEFORE → AFTER quoted exactly — reason)
none
### Items reworded for clarity (id — why)
none
### Open questions
none
