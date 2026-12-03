# physio-47
checked: 33 items solved independently before unhiding the key (11 qcm = 55 options judged one by one, 12 tf, 10 calc) + 5 order and 4 match re-derived blind, 5 cards read; 10 existing calcs + 4 new calcs + all lesson worked numbers recomputed in Python (surface-area examples 60 kg/165 cm and 70 kg/180 cm, kcal↔kJ pairs, W↔kJ/min, daily-expenditure table, fever %, box 47.1 grams, source tables 47.1 and 47.3)

## Answer-key changes   (for EACH: item id, question in a few words, BEFORE → AFTER quoted exactly, reason)
- none (all stored keys matched my blind answers; the book prints no corrections for this chapter, its self-test questions are online only)

## Calculation fixes
- none (all answers, tolerances, units and step numbers recompute correctly; 0019 gives 1.6588 m², stored 1.66, tol 2 %)

## Content fixes (lesson / keypoints / explanations vs source)
- S8 puberty timeline: Phase 1 had merged several rows of the book's puberty table under wrong age ranges (boy's pubic hair 10–15 and penile growth 11–15 shown as "11–16"; growth spurt/musculature 12–16 shown as "12–17"). Rebuilt as 9 events with the source ranges (8–13, 8–14, 10–14, 10–15, 10–16, 11–15, 11–16, 12–16, 12–17).
- S6: added the three oestrogen effects that open the chapter-48 fragment and were missing from the lesson (mood/behaviour, proliferation of mammary ducts, maintenance of the skeleton) as a short heading + list.
- S4 factor table, exercise row: "marche lente ≈ 3 × le sommeil" → "≈ 2,5 à 3 × le sommeil" (book text says ≈ 3×, its own table gives 195 W vs 77 W = 2.5×; see erratum).
- 11 derived items (0004, 0006, 0011, 0012, 0013, 0019, 0024, 0025, 0026, 0039, 0047): explanation now ends with the "answer derived from the course, own numerical example, no worked answer in the book" clause (fr/en/de); `derived: true` kept. 0047 points to the FSH/LH erratum instead.
- Phase 1 had recorded 0 errata although its own notes listed 8 source problems; 8 errata + 8 matching erratum callouts added (below).

## Translation fixes
- S3 age paragraph (de): broken sentence "Beim Mann verdoppelt sich der Fettanteil zwischen 20 und 55 Jahren mehr als." → "Beim Mann steigt der Fettanteil zwischen 20 und 55 Jahren auf mehr als das Doppelte."
- Item 0034 (de) options 0–3: "Sie macht / Sie senkt / Sie erhöht / Sie macht" → "Es …" (das Progesteron).

## Coverage (items added: id — topic)
- 0048 — orders of magnitude of daily metabolism (360 L O₂, 7 500 kJ, ≈ 90 W)
- 0049 — energy-balance equation, daily swings of stores, direct calorimetry vs post-absorptive simplification
- 0050 — calc: V̇O₂ from a bell-spirometer trace (own numbers)
- 0051 — calc: daily basal expenditure from BMR per m² per hour and surface area
- 0052 — calc: grams of protein from an energy share given in kcal (unit trap, counterpart of 0026)
- 0053 — calc: kJ/min → W
- 0054 — power cost of everyday activities and occupations (table 47.2/47.3 notions)
- 0055 — fever mechanism and size of effect, starvation adaptation, order of reserves, basal need for 1.8 m²
- 0056 — menstruation (trigger, day 1, duration and blood loss, spiral arteries, secretory = luteal)
- 0057 — follicular phase control (FSH before LH, theca/granulosa receptors, hormone-independent pre-antral phase, oestradiol peak value)
- 0058 — male puberty (ages, testosterone adult level ≈ 17 y, epiphyseal fusion, testes before penis)
- 0059 — match: pubertal event ↔ main hormone
- 0060 — spermatogenesis vs spermiogenesis, alkaline secretions, extra-uterine oestrogen effects, site of fertilisation
All 13 are original (own stems, options and numbers); none reuses the book's worked examples (70 kg/1.8 m surface, box 47.1 day, 78 mm/6 min trace). Document is now at the 60-item maximum.

## Errata added (where — error — correct version)
- Table 47.1 — dried fig listed at 65 kcal/100 g — that is fresh fig; dried ≈ 250 kcal (≈ 1 050 kJ) (error). Value from memory (standard food-composition figure, not a time-dependent fact; not checked online).
- Table 47.1 — kcal and kJ columns disagree for carrots (40 kcal / 137 kJ) and barley (347 kcal / 1 148 kJ) — should be 167 kJ and 1 453 kJ (inconsistency; found in this audit, not on the watch list)
- §47.5 — metabolism related to body surface "because the heat produced is proportional to surface" — it is heat loss that depends on surface; the BMR–surface link is an empirical approximation (imprecise)
- §47.5 — child's fast reactions, syntheses and growth said to need a "moderate" amount of energy — inconsistent with a BMR almost double that of the elderly; these processes are costly (inconsistency)
- §47.6 / table 47.3 — slow walking 4.2 km/h and ≈ 3× sleeping in the text vs 3.2 km/h and 195 W vs 77 W (≈ 2.5×) in the table (inconsistency)
- Box 47.1 — fat and protein grams written as kJ ÷ 9.3 and kJ ÷ 4.1 (kcal/g factors) — the printed results 97 g and 74 g correspond to ÷ 39 and ÷ 17 kJ/g (error)
- Ch. 48 key-terms list — menarche "about 13" vs ≈ 12 years (10–16) in the chapter text (inconsistency)
- Ch. 48 key-terms list — FSH and LH called "hypothalamic" gonadotrophins — anterior pituitary; the hypothalamic hormone is GnRH (error)
Each has a matching erratum callout in the section where the point is taught (S2 ×2, S3 ×2, S4 ×2, S8, S9); none rests on picture-text OCR.

## Watch-list lines rejected (reason)
- "§47.5 body-surface example — log₁₀ 180 written 3,255; 18 856 vs ≈ 18 864 cm²": rejected. The worked line exists only inside a `<!-- picture text -->` block (visibly garbled: "0,,425×1,,84"), so the digit cannot be trusted; the 18 856 vs 18 864 difference is just rounding of the logs (antilog of the printed 4.2755 = 18 858).
- The note that most of chapter 48 is missing is a conversion gap, not a book error: no erratum.

## Open questions (location — options — recommendation)
- S1, BMR conditions "usually seated … thermoneutral, about 20 °C" (taken from the source §47.3) — most references measure BMR lying down and place thermoneutrality at ≈ 20–25 °C for a lightly clothed subject (higher unclothed). Options: (a) leave as the book states, (b) add an "imprecise" erratum. Recommendation: (a) leave; the book's wording is a simplification, not clearly wrong.
- Table 47.3 row "washing, dressing": 230 W printed with 13.4 kJ/min (230 W = 13.8 kJ/min). Not taught in the lesson and only a 3 % discrepancy; not recorded as an erratum. Recommendation: leave.
- Item 0039 is typed `calc` but is really recall of the ≈ 36 h delay (kept, id and type must not change). Recommendation: leave, or let the coordinator retag it as a card later.

## Third pass (blind solve of all new/reworded items)
solved: 14 — disagreements: 1
### Answer changes (id — BEFORE → AFTER quoted exactly — reason)
- none
### Items reworded for clarity (id — why)
- none
### Open questions
- none. Note: physio-47-0054 option 4 (sedentary work ≈ 8 MJ/day) — I judged it false from general knowledge (many references give ≈ 10 MJ); the source §47.6 states ≈ 8.25 MJ (≈ 2 000 kcal), so the stored answer [0,2,3] is right per the chapter and was left unchanged.
