# physio-37
checked: 28 items solved independently (19 qcm/tf, 2 match and 2 order solved shuffled/blind, 5 cards reviewed against the source; 5 calcs re-solved before looking), 5 calcs recomputed + 2 added, plus all lesson worked numbers (alveolar gas example 74.6 / 83.7 mmHg, factor 1.14, 25 m → 3.5 atm / 0.73 atm, snorkel 450 / 350 mL, table 37.1 unit conversions, 1200 kPa vs 130 m)

## Answer-key changes   (for EACH: item id, question in a few words, BEFORE → AFTER quoted exactly, reason)
- none (all 23 stored keys/orders/pairings matched my blind answers; the book has no written corrections — its self-test is online only)

## Calculation fixes
- none (0002 74.13 mmHg, 0007 68.47 mmHg, 0016 4.5 atm, 0017 1.05 atm, 0022 3.22 L/min and "4.9 L/min without snorkel" all confirmed in Python; tol 0.02 relative is suitable for each)

## Content fixes (lesson / keypoints / explanations vs source)
- §6 depth formula: `expr` was French-only ("P(totale, atm) = 1 + profondeur (m) / 10", sym "profondeur") although expr is shared by all languages → "P (atm) = 1 + d / 10" with trilingual legend for P and d.
- §5 acclimatisation timeline: `date` strings were French ("1 sem.", "sem.", "long séjour") in a non-translated field → neutral "≈ 24 h", "≈ 7 d", "> 7 d", "≫ 7 d".
- §7 nitrogen narcosis: fr "L'air n'est donc utilisé qu'au-dessus de 50 m" (ambiguous: reads as deeper/higher) → "qu'à moins de 50 m de profondeur".
- Derived clause appended (fr/en/de) to the explanation of the 5 existing derived calc items (0002, 0007, 0016, 0017, 0022: own numeric example) and of 0014 (sea-level ≈ 20 mL/dL is general knowledge).
- Phase 1 had no errata although it silently worked around two watch-list points; 5 errata + matching callouts added (below). Teaching text otherwise agreed with the source (numbers, thresholds, table 37.1 values, Everest II figures all checked).

## Translation fixes
- 0008 explain: en/de omitted "extraction ↑" present in fr → added ("extraction ↑" / "Ausschöpfung ↑").
- §7 narcosis de: "Luft wird daher nur oberhalb 50 m geatmet" → "nur in weniger als 50 m Tiefe" (same ambiguity as fr).
- Rest of lesson en/de read in full: no meaning differences found.

## Coverage (items added: id — topic)
- physio-37-0029 — qcm: severe acute hypoxia (weakness → paralysis at PAO₂ < 2.5 kPa ≈ 6000 m → unconsciousness; cabin rupture)
- physio-37-0030 — qcm: cardiovascular chemoreflex in acute hypoxia (vasoconstriction, output and pressure up)
- physio-37-0031 — tf: 2,3-DPG right shift is not the Bohr effect (derived; reinforces erratum)
- physio-37-0032 — calc: O₂ percentage needed for PO₂ 0.5 atm at 190 m (own numbers, derived; fraction vs partial pressure)
- physio-37-0033 — qcm: nitrogen narcosis vs HPNS (symptoms, compression rate, occurs on heliox)
- physio-37-0034 — tf: barotrauma, not decompression sickness, is the commonest occupational disorder
- physio-37-0035 — qcm: scuba (demand valve, rebreather/soda lime, ≤ 30 m, mobility)
- physio-37-0036 — calc: lung gas volume at 20 m in a breath-hold dive, Boyle's law (own numbers, derived)
- physio-37-0037 — qcm: acetazolamide (carbonic anhydrase, bicarbonate excretion, started the day before, not a substitute for descent)
- physio-37-0038 — tf: alveolar PCO₂ stays nearly constant under pressure; O₂ and N₂ are the problem (Henry)
- physio-37-0039 — qcm: breath-hold dive (breaking point = PaCO₂, pressure doubles at 10 m, O₂ content barely rises, selective vasoconstriction, brain strictly aerobic)

## Errata added (where — error — correct version)
- §37.2 intro vs key-terms list — acute hypoxia "minutes or hours" vs "hours to days"; chronic "residents/acclimatised" vs "days to weeks" — definitions do not coincide; acute = before acclimatisation, chronic = prolonged stay [inconsistency]
- Table 37.1, Everest North Col — 45 kPa (355 mmHg) — 355 mmHg = 47.3 kPa; 45 kPa = 338 mmHg [inconsistency]
- §37.2 acclimatisation — rightward shift by 2,3-DPG labelled "effet Bohr" — Bohr effect = CO₂/pH; 2,3-DPG is a separate right-shifting factor [imprecise; watch list confirmed]
- §37.3 HPNS — O₂ "fraction" kept around 50 kPa — it is the partial pressure PO₂ that is kept at 50 kPa (0.5 atm) [imprecise; watch list confirmed]
- §37.3 HPNS — 1200 kPa said to correspond to ≈ 130 m — by the chapter's own rule 130 m = 14 atm ≈ 1420 kPa; 1200 kPa ≈ 110 m [inconsistency]

## Watch-list lines rejected (reason)
- none (both confirmed)

## Open questions (location — options — recommendation)
- Table 37.1 North Col — which unit is the misprint (45 kPa or 355 mmHg)? The source cannot settle it; the lesson's scale bar keeps the book's 45 kPa and the callout shows both — recommendation: leave.
- §37.2 altitude zones — book uses 1500–3000 / 3000–5500 / > 5500 m; many mountain-medicine sources put the first boundary at 3500 m (from memory, not verified online) — recommendation: keep the book's convention, no erratum.
- §37.2 acetazolamide — book advises it when gaining > 400 m between two nights above 3000 m; current guidelines commonly quote > 500 m/day (from memory, not verified online) — recommendation: keep the book's figure (0011 tests it as "the course's" indication); the coordinator may want a note.
- §37.3 "hyperoxie modérée … 100–150 kPa" (kept in lesson) — 100–150 kPa of O₂ is at or above 1 atm of pure oxygen, which is hardly "moderate"; could be intended as such by the authors — recommendation: leave, no erratum.
- §8 SVG caption says remaining output is reserved for "brain and heart"; the source names only the brain (heart is standard general knowledge) — recommendation: leave.

## Third pass (blind solve of all new/reworded items)
solved: 11 — disagreements: 0
### Answer changes (id — BEFORE → AFTER quoted exactly — reason)
none
### Items reworded for clarity (id — why)
none
### Open questions
none
