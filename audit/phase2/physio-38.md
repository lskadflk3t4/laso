# physio-38
checked: 38 items solved independently (28 Phase 1 items keyed blind before looking at the stored answers — qcm/tf/calc, plus order and match solved from shuffled lists, cards checked against source; 10 added items re-verified), 8 calcs recomputed (5 existing + 3 added) plus all lesson worked numbers (1.5 L/min → 500 W, 245 mL/min, 2.9 × 80 W, MET/kJ/W table, Fick 5 × 46 = 230 mL/min, 4.6 mL/dL, flow shares)

Note: the source chapter has no QCMs/exercises of its own (self-assessment is online only), so there is no written correction to match; every key was checked against the chapter text.

## Answer-key changes   (for EACH: item id, question in a few words, BEFORE → AFTER quoted exactly, reason)
- physio-38-0006 (match, hormones ↔ metabolic action): BEFORE pairs "Adrénaline → Glycogénolyse hépatique et musculaire", "Cortisol → Néoglucogenèse et lipolyse", "Hormone de croissance → Lipolyse et néoglucogenèse" → AFTER pairs "Glycogénolyse → Réserves de sucre du muscle et du foie découpées en glucose, sous l'effet de l'adrénaline", "Néoglucogenèse → Glucose neuf fabriqué par le foie à partir de précurseurs non glucidiques, quand l'effort dure", "Lipolyse → Triglycérides scindés, libérant des acides gras libres à oxyder", "Glycolyse anaérobie → ATP produit vite sans O₂, avec formation d'acide lactique". Reason: the right-hand sides for cortisol and growth hormone were the same answer in a different word order, so the match could not be solved unambiguously (the source gives both hormones the same two actions). Rewritten in place, same course point (fuel mobilisation), same id and type.
- All other qcm/tf/order/match keys (20 items) matched my blind answers.

## Calculation fixes
- physio-38-0018 (O₂ extracted per litre of blood): BEFORE prompt "Au repos, contenu artériel 19,8 mL/dL et veineux mêlé 15,2 mL/dL", answer `46` mL/L → AFTER prompt "Pendant un effort soutenu … 20,4 mL d'O₂/dL … 7,9 mL/dL", answer `125` mL/L, steps and explanation rewritten (extraction ≈ 61 % vs ≈ 23 % at rest). Reason: originality rule — the item reused the book's own worked numbers (19.8 / 15.2 / 4.6); the arithmetic itself was correct. `derived: true` added.
- 0001 (1260 mL/min), 0002 (400 W), 0015 (2.8 L/min), 0025 (105 mL): recomputed in Python, correct; tol 0.02 relative is suitable for all.

## Content fixes (lesson / keypoints / explanations vs source)
- S0 MET paragraph: added the correct conversion of the walking example (≈ 230 W = ≈ 13.9 kJ/min ≈ 3.3 kcal/min) next to the new erratum callout.
- S1 fuel paragraph: "surtout … des glucides, un peu des graisses" → carbohydrate first, supplemented by fat whose share grows in prolonged moderate exercise (book statement kept in an erratum callout).
- S4 ventilation paragraph: "la décharge du sinus carotidien" (carried over from the book) → discharge of the carotid chemoreceptors (fibres of the carotid sinus nerve); book wording kept in an erratum callout.
- Explanations of calc items 0001, 0002, 0015, 0025 (and rewritten 0018): added the clause "Réponse déduite des formules du cours (exemple chiffré original, pas de corrigé dans le livre)." (fr/en/de); `derived: true` kept/added. Item 0006 explanation rewritten with the "derived from the course" clause.
- Everything else in lesson, keypoints and summary compared with the source: numbers, thresholds and names agree (40 % / 20–30 %, 75 → 3000 mL/min, 18.9–20.93 kJ/L, 3.5 mL/kg/min, 4 and 8 MET limits, 3.5 L/min V̇O₂max example, 30 s / 15 min / 60 min recovery, 5 → 25 L/min, 15–20 % → 80 %, splanchnic and renal flows, 40 % V̇O₂max plateau, 300/150 mmHg = 40/20 kPa, 6–8 → 100 L/min, 19.8 / 15.2 mL/dL, 46 mmHg, 20–25 → > 35 L/min, 50–55 vs 90 L/min at 40/min).

## Translation fixes
- S0 formula: expr contained French words ("Puissance métabolique … équivalent énergétique") and a French symbol name although expr is shared by all languages → language-neutral "P (W) ≈ V̇O₂ (L/min) × EE (kJ/L) × 1000 / 60" with a trilingual legend (P, V̇O₂, EE).
- S2 formula Q̇ = FC × VES: the en/de legend and note use HR/SV/EDV/ESV while expr uses the French symbols → legend now spells out the correspondence in each language (HR/HF, SV, EDV − ESV; VTD − VTS in French).
- S5 timeline: `date` strings were French words ("début", "ensuite", "long terme") shown in all languages → "1", "2", "3", with the stage word moved into the trilingual text.
- physio-38-0008 (de): options 0, 1 and 4 used the pronoun "Sie/sie" for "der O₂-Verbrauch" → "Er/er".
- English and German lesson read in full against the French: no other meaning differences; automatic fr/en/de number comparison over the whole file: no mismatch (two hits are German number words).

## Coverage (items added: id — topic)
- physio-38-0029 — converting watts to kcal/min (the point where the book's own conversion is wrong) [calc]
- physio-38-0030 — rhythmic contraction: cyclic perfusion, muscle pump, venous valves, metabolic vasodilatation [qcm]
- physio-38-0031 — O₂ deficit versus O₂ debt [card]
- physio-38-0032 — trained subject: ventilation = rate × tidal volume [calc]
- physio-38-0033 — candidate signals for exercise hyperpnoea (breath-by-breath oscillations, K⁺, PaCO₂ resetting, limb afferents) [qcm]
- physio-38-0034 — Bohr effect in active muscle [tf]
- physio-38-0035 — skeletal muscle at rest vs maximal exercise (mass share, O₂ share, flow share, ×40) [qcm]
- physio-38-0036 — resting metabolism × MET × time → energy of a session [calc]
- physio-38-0037 — factors limiting performance (ATP supply, small myoglobin store, lactate, motivation) [qcm]
- physio-38-0038 — 3-month modest activity programme in sedentary subjects [tf]
All original (own stems and numbers; the book's worked examples use other values). Item count is now 38.

## Errata added (where — error — correct version)
- §38.2, MET example (walking at 4 km/h) — 230 W given as "about 1.4 kcal/min" — 230 W = 13.8 kJ/min ≈ 3.3 kcal/min; only the watt value is right (error; recomputed in Python). Callout in S0.
- Key-terms list (metabolism) and §38.3 — fat said to make only a small contribution in prolonged exercise — true for brief intense effort; in long low-to-moderate exercise fatty-acid oxidation supplies a large and growing share (imprecise; from general physiology knowledge, from memory, not checked online). Callout in S1.
- §38.5, definition of phase 3 — steady state said to be reached only once exercise gets to its maximal stable capacity — it is reached only if exercise does not exceed the highest sustainable intensity, as the book's next sentence implies (imprecise; probably a translation slip). Callout in S4.
- §38.5, control of ventilation — breath-synchronous discharge attributed to "the carotid sinus" — carotid-body chemoreceptors (fibres of the carotid sinus nerve); the sinus itself carries baroreceptors (imprecise). Callout in S4.

## Watch-list lines rejected (reason)
- none — the single physio-38 line of phase2_watch.md (230 W ≈ 1.4 kcal/min) is confirmed and recorded.
- derived.md lines (0001, 0002, 0015, 0025): confirmed as own numeric examples; none reuses the book's numbers.

## Open questions (location — options — recommendation)
- S1 scale "aerobic share by duration" (15 % / 45 % / 70 % / 95 %): the book gives only a figure (garbled OCR) with no numbers; Phase 1 values are indicative and already labelled as such in a tip callout. Classic Åstrand–Rodahl tables give roughly 15 % / 30–35 % / 70 % / 98 %; more recent estimates put 1 min nearer 45–50 %. Options: keep / change the 1-min bar to ≈ 35 %. Recommendation: keep (labelled as order of magnitude).
- §38.3: the book says the O₂ debt "corresponds to" the deficit incurred at the start. Recovery O₂ uptake normally exceeds the initial deficit (the book itself mentions hours of raised V̇O₂ after long exercise). Not recorded as an erratum because the lesson does not state an equality; item 0009's explanation says the debt "repays" the deficit. Recommendation: leave.
- S5: "cartilage becomes thicker and more pliable" follows the book; not independently verified. Recommendation: leave.

## Third pass (blind solve of all new/reworded items)
solved: 12 — disagreements: 0
### Answer changes (id — BEFORE → AFTER quoted exactly — reason)
none
### Items reworded for clarity (id — why)
none
### Open questions
none
