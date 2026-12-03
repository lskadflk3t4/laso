# physio-40
checked: 60 items solved independently (45 qcm/tf/calc keyed blind + 15 order/match/card checked against the source), 8 calcs recomputed (7 existing + 1 added) plus all lesson worked numbers (water-load example, minimal urine volume, Pc and Pf example, daily balance, 99 % reabsorption)

Note: the source chapter has no QCMs/exercises of its own (self-assessment is online only), so there is no written correction to match; every key was checked against the chapter text.

## Answer-key changes   (for EACH: item id, question in a few words, BEFORE → AFTER quoted exactly, reason)
- none (all 38 qcm/tf keys and 7 calc answers matched my blind answers)
- physio-40-0033 (match situation ↔ type of shock): not a key change, but two pairs had the identical right-hand text "Choc obstructif"; the app grades a match by pair index, so a correct pick of the "other" identical label was marked wrong. BEFORE right = "Choc obstructif" (pairs 1 and 5) → AFTER "Choc obstructif (remplissage du cœur gêné)" (tamponade) and "Choc obstructif (retour veineux vers le cœur gauche bloqué)" (pulmonary embolism), fr/en/de.

## Calculation fixes
- none. Recomputed in Python: 0003 (3 l), 0004 (27 l), 0007 (276.19), 0011 (700 ml), 0035 (780 ml), 0039 (26.4 mmHg), 0040 (11 mmHg), new 0062 (8 mmHg); lesson numbers 254 / 277 mOsm/kg, 0.75 l/day, Pc 22.8 → 27.6 mmHg, Pf 10.8 → 15.6 mmHg: all correct, tolerances and units fine.

## Content fixes (lesson / keypoints / explanations vs source)
- S2 daily balance paragraph, keypoint 6 and summary line 6: "un adulte de 70 kg doit boire au moins environ 1,75 l/j" → 1.75–1.8 l/day is the total unavoidable output (≈ 700 ml urine + ≈ 1 100 ml skin/lungs/faeces), i.e. the minimal water supply from all sources (drinks + food + metabolic water). Phase 1 had turned the book's "consume 1.75 l" into "drink 1.75 l", which the book's own table contradicts (see erratum).
- S11 periodic paralyses: "canaux ioniques de la jonction neuromusculaire et du muscle squelettique" → "de la membrane de la fibre musculaire squelettique"; channel table now says "Naᵥ1.4 (sarcolemme)". The book's wording is kept visible in an erratum callout.
- Derived items: added the clause "Réponse déduite des formules du cours (exemple chiffré original, pas de corrigé dans le livre)." to 0003, 0004, 0007, 0011, 0035, 0039, 0040 and "Réponse déduite du cours et des connaissances générales (pas de corrigé dans le livre)." to 0033, 0054, 0060 (fr/en/de); `derived: true` kept.
- Diuretics SVG (S9): labels overlapped the nephron outline and the potassium-sparing label ran past the right edge of the drawing → labels re-anchored, potassium-sparing label split in two keys (`ks`, new `sp`). Two-boundaries SVG (S1): "Pc" and "πp" sat on the dashed capillary wall → moved beside it. No change of content.
- Everything else in the lesson, keypoints and summary was compared with the source line by line: numbers, names and thresholds agree.

## Translation fixes
- Three formula `expr` strings (shared by all languages) contained French words: "V = Q injectée / C équilibre" → "V = Q / C"; "Osm finale = Osm initiale × V initial / (V initial + V ajouté)" → "Osm₂ = Osm₁ × V₁ / (V₁ + ΔV)"; "V urine min = charge osmotique / Uosm max" → "V min = n osm / U max", each with a trilingual symbol legend.
- S6 timeline: `date` labels were French words shown in every language ("minutes", "heures", "jours", "≤ 2 semaines", "semaines") → "min", "h", "24–36 h", "2–7 d", "≤ 14 d", "> 14 d".
- German S6 (list item 3, recovery paragraph) and S7 (burns): "EZV" (defined in the chapter as effective circulating volume) was used where fr/en say extracellular volume → "EZF-Volumen".
- English and German lesson and items read against the French; automatic number comparison fr/en/de over the whole file: no mismatch.

## Coverage (items added: id — topic)
- physio-40-0061 — plasma sodium landmarks (normal range, severe hyponatraemia, frequency in hospital, relative vs absolute sodium deficit) [qcm]
- physio-40-0062 — share of a venous pressure rise transmitted to the capillary (ΔPc = ΔPv × 4/5) [calc, derived]
- physio-40-0063 — class IV hypovolaemic shock (> 40 % loss) versus class II picture [qcm]
- physio-40-0064 — daily internal water turnover (gut 7–8 l, 180 l filtered, > 99 % reabsorbed) [qcm]
- physio-40-0065 — Hartmann's solution, plasma substitutes, haematocrit in burns vs acute bleeding, angiotensin antagonists delay recovery [qcm]
- physio-40-0066 — only about half of the ≈ 8 l filtered per day returns as lymph [tf]
- physio-40-0067 — potassium: intracellular store, membrane potential, emergency thresholds, K⁺ content of gastric juice vs stools [qcm]
All original (own stems and numbers). Item count is now 67 (Phase 1 cap was 60; check_doc does not enforce it).

## Errata added (where — error — correct version)
- §40.2 water-load example — 1 l into 14 l ECF at 285 said to give 270 mOsm/kg, and the fall after spreading through 43 l said to be only 2 mOsm/kg — 285 × 14/15 = 266; 285 × 42/43 ≈ 278, a fall of ≈ 7 mOsm/kg (error).
- §40.3 minimal intake — "at least 1.75 l of water must be consumed per day" — by the book's own table 1.75–1.8 l is the total minimal output; metabolic water covers ≈ 500 ml, so drinks + food need only ≈ 1.3 l (imprecise).
- Box 40.2 worked example — Pf at Pc 3.73 kPa printed as "1.9 kPa (18 mmHg)" — 2.43 kPa ≈ 18 mmHg; the kPa figure was copied from the first case (error).
- §40.7 sodium — hyponatraemia < 130 and hypernatraemia > 150 with a normal range of 135–145 — usual definitions < 135 and > 145 mmol/l (imprecise; from general knowledge, not checked online).
- §40.7 hypernatraemia, last sentence — "little appetite for water in hypovolaemic hypernatraemia (hypervolaemic hypernatraemia)" — self-contradictory; thirst is normally intense and is absent only when the osmoreceptors are lost or the patient cannot drink (inconsistency).
- §40.7 potassium — normal 3.5–4.5 but hyperkalaemia only > 5.0 — usual reference range 3.5–5.0 mmol/l (inconsistency; from general knowledge).
- §40.7 periodic paralyses — Naᵥ1.4 "found at the neuromuscular junction" — it is the sodium channel of the whole skeletal muscle fibre membrane (sarcolemma, T tubules) (imprecise; from general knowledge).
- §40.7 hypermagnesaemia — symptoms "obvious above 1.2 mmol/l" — signs usually appear only above about 2 mmol/l (imprecise; from memory — one web search returned link titles only, no usable text, so NOT verified online).
Each has a matching `erratum` callout where the point is taught (S1, S2, S8, S10 ×2, S11 ×2, S12).

## Watch-list lines rejected (reason)
- none — all six physio-40 lines of phase2_watch.md confirmed and recorded as errata (the Naᵥ1.4 line as "imprecise").
- derived.md lines (0003, 0004, 0007, 0011, 0033, 0035, 0039, 0040, 0054, 0060): confirmed; none reuses the book's numbers.

## Open questions (location — options — recommendation)
- S12 hypermagnesaemia erratum: the ≈ 2 mmol/l symptom threshold is from memory and could not be verified online in this run. Options: keep / soften to "well above the normal range" / drop. Recommendation: keep after a quick check against a clinical reference.
- S4 salt appetite: the book says animals seek salt "quand ils manquent de nourriture" (when short of food); the lesson says salt-deprived animals seek salt, which is what makes physiological sense and is probably what the original English meant. Not recorded as an erratum because it rests on a guess about the translation. Options: leave / add an "imprecise" erratum. Recommendation: leave.
- S11 intracellular K⁺ "≈ 100 mmol/l": the lesson keeps the book's figure (with "selon le type cellulaire"); most references give ≈ 140–150 mmol/l for muscle. The book hedges it, so no erratum. Recommendation: leave, or add "(souvent ≈ 140–150 dans le muscle)".
- §40.5 summary of the book says fainting occurs beyond 20–30 % loss while the text says about 20 %; the lesson teaches ≈ 20 %. Too minor for an erratum. Recommendation: ignore.
- Box 40.1 class II: the book attributes the raised diastolic pressure to tachycardia (usually explained by vasoconstriction). The lesson only states "diastolique ↑" without the cause. Recommendation: leave.

## Third pass (blind solve of all new/reworded items)
solved: 8 — disagreements: 1
### Answer changes (id — BEFORE → AFTER quoted exactly — reason)
- none (physio-40-0066: blind answer true vs stored false; §40.6 of the source says about half of the ≈ 8 l is reabsorbed by the circulation in tissues or lymph nodes and the rest returns as lymph → stored false is right; the blind solver assumed the "all filtrate goes to lymphatics" view, under which half is still reabsorbed in the nodes, so false holds either way; case (a))
### Items reworded for clarity (id — why)
- none
### Open questions
- none
