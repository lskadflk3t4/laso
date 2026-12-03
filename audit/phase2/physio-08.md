# physio-08
checked: 58 items solved independently (29 qcm, 12 tf, 5 calc, 6 match and 6 order solved blind with shuffled steps/right-hand sides; 2 cards read against the source), 5 calcs recomputed in Python + lesson numbers recomputed (4 cm sarcomere example: 16 000 sarcomeres, 8 mm, 16 cm/s; book's 1 cm example; bladder sphere: C = 28.7 cm at 400 mL, 6.19 cm at 4 mL, 78 % shortening, 0.7³ = 0.343 → 137 mL)

## Answer-key changes   (for EACH: item id, question in a few words, BEFORE → AFTER quoted exactly, reason)
- none (57 of 58 stored keys matched my blind answers; the only disagreement, order item 0042, was an ambiguous starting point in the prompt, not a wrong key — see Content fixes). The book has no written corrections (self-test is online only).

## Calculation fixes
- none (0020 = 3.5 s, 0032 = 150 W, 0033 = 22.5 %, 0035 = 12 cm/s, 0059 = 12.5 % all reproduce; tol 0.02 and units fine; every number in the steps checked)

## Content fixes (lesson / keypoints / explanations vs source)
- Phase 1 had silently corrected eight source statements (lesson text was right but the book's version was invisible, errata list empty). Each now has an `erratum` callout next to the teaching text plus a `lesson.errata` entry (see Errata).
- S12 tree + list (genetic myopathies, 4th group): label "Déficits enzymatiques / Enzyme deficiencies / Enzymdefekte" → "Troubles métaboliques / Metabolic disorders / Stoffwechselstörungen", tree leaf now "McArdle (enzyme), hyperthermie maligne (canal RyR1)" — malignant hyperthermia is a RyR1 channel defect, not an enzyme deficiency (book's grouping kept visible in an erratum callout).
- S5 svg (length–tension curve): the plateau was drawn at ≈ 2.14–2.37 µm while the tick label and caption say 2.0–2.25 µm; polyline redrawn to scale (zero at 1.27, knee at 1.65, plateau 2.0–2.25, zero at 3.65 µm), first tick relabelled 1,5 → 1,27, two text labels moved off the curve, caption mentions the 1.27 µm onset. The 1.27 µm value is the classic Gordon–Huxley–Julian figure, from memory (the book's figure text is garbled OCR).
- Item 0042 (order, SA-node cycle): prompt said "starting at the end of an action potential", which allows putting the K⁺ repolarisation step first (my blind order) or last (stored order). Prompt now "starting from the moment the membrane has just been repolarised (most negative potential)"; stored order unchanged.
- Items 0004, 0020, 0032, 0033, 0035, 0056, 0059: explanation now ends with the "answer derived from the course (no worked answer in the book)" clause in fr/en/de; `derived: true` kept. 0056 also points to the erratum (book says the kinase is dephosphorylated).

## Translation fixes
- Three formula `expr` strings contained French words and so showed French in EN/DE: S6 "phosphocréatine + ADP + H⁺ ⇌ créatine + ATP" → "PCr + ADP + H⁺ ⇌ Cr + ATP" (legend PCr, Cr, CK in three languages); S10 "Rendement (%) = 100 × travail réalisé / énergie dépensée…" → "η (%) = 100 × W / E" (legend η, W, E); S11 "v(muscle) = N(sarcomères en série) × Δl(sarcomère) / t" → "v = N × Δl / t" (legend v added).
- Otherwise none. Method: automatic comparison of every number in all fr/en/de strings (no real mismatch), full read of the French lesson and items, read of the German lesson (strings truncated at ~330–420 characters), English only spot-checked. No meaning differences found.

## Coverage (items added: id — topic)
- none (document is already at the 60-item maximum; every source section has items). Not drilled, only taught in the lesson: myoepithelium, autonomic varicosities, reverse stress relaxation.
- Originality: the book's questions are online only; its two worked examples (1 cm muscle / 4 000 sarcomeres; 400 mL bladder) are not mirrored — items 0035 and 0059 and the lesson example use other numbers.

## Errata added (where — error — correct version)
- §8.3 E/C coupling — SR Ca²⁺ channels called voltage-gated — voltage sensor is the T-tubule DHPR, mechanically coupled to RyR1 (not voltage-gated). kind imprecise. (watch-list line confirmed)
- §8.4 power/velocity — muscle said to "shorten isometrically" — isometric = tension without shortening. kind imprecise. (new)
- §8.4 cross-section — ≈ 60 N·cm⁻² called maximal "isotonic" force — maximal force is isometric (book's own force–velocity curve). kind imprecise. Value itself kept: it matches the classic ultrasound measurement of elbow-flexor strength per cross-section (≈ 6.3 kg/cm², from memory), so I did not flag the number. (watch-list line confirmed for the wording only)
- Box 8.2 — hyperkalaemic periodic paralysis mutation placed "in the neuromuscular junction" — skeletal-muscle sarcolemmal Na⁺ channel Nav1.4 / SCN4A. kind imprecise. (confirmed; from memory)
- Box 8.2 — malignant hyperthermia grouped under specific enzyme deficiencies — RyR1 is a Ca²⁺ channel, so it is a channelopathy. kind imprecise. (new)
- §8.5 AV-node bullet — AV-node action potential given a rapid upstroke — slow Ca²⁺-dependent upstroke, like the SA node. kind error. (confirmed)
- Key-terms list (cardiac) — "descente" of the SA-node AP slow and Ca²⁺-driven — it is the upstroke (as §8.5 itself says). kind error. (confirmed)
- §8.6 uterus — myometrium described as the muscular layer of the inner surface — inner layer is the endometrium; myometrium is the middle muscular layer. kind imprecise. (confirmed)
- §8.6 relaxation — phosphatase said to dephosphorylate MLCK — myosin light-chain phosphatase dephosphorylates the light chains; the kinase just inactivates when Ca²⁺–calmodulin falls. kind error. (confirmed)
- §8.6 bladder calculation — 30 % shortening → content reduced by about 70 %, about 120 mL left — cube law gives 0.7³ ≈ 34 % ≈ 137 mL (reduction ≈ 66 %). kind imprecise. (confirmed)

## Watch-list lines rejected (reason)
- none rejected. For the §8.4 line, only the "isotonic" wording is recorded as an erratum; the "value also high" remark was not turned into an erratum (see above). All 7 derived.md lines confirmed.

## Open questions (location — options — recommendation)
- Box 8.3, phase 2 — the book lists IK1 among the outward K⁺ currents activated during the plateau; in standard electrophysiology IK1 conducts little at plateau potentials and contributes to late phase 3 and rest. The lesson table (S14) follows the book. Options: leave / add an "imprecise" erratum. Recommendation: leave (too fine for first year).
- §8.6 — smooth-muscle action potentials of bladder and ureter said to depend on Na⁺ entry "as in skeletal muscle"; much of the literature describes mainly Ca²⁺-dependent action potentials there. Lesson and item 0057 do not test this point. Recommendation: leave, do not add a question on it.
- §8.4 summary / key terms — type 2 fibres said to "fatigue quickly" without distinguishing 2A (fairly fatigue-resistant in the body text). The lesson teaches the 2A/2B distinction. Recommendation: leave, no erratum.
- §8.3 — ATP concentration "about 3 mmol/L" is on the low side of usual textbook values (≈ 5–8 mmol/kg); kept as the book states. Recommendation: leave.

## Third pass (blind solve of all new/reworded items)
solved: 1 (0042, reworded prompt; no new items) — disagreements: 0
### Answer changes (id — BEFORE → AFTER quoted exactly — reason)
- none

## Third pass (blind solve of all new/reworded items)
solved: 1 — disagreements: 0
### Answer changes (id — BEFORE → AFTER quoted exactly — reason)
- none
### Items reworded for clarity (id — why)
- none
### Open questions
- none
