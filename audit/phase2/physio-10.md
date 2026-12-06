# physio-10
checked: 52 items solved independently (20 qcm, 14 tf, 1 calc, 7 match and 5 order solved blind with shuffled steps/right-hand sides; 5 cards read against the source); the 6 new or reworded items (0023, 0042, 0053–0056) were then solved blind with a new shuffle: 0 disagreements. 1 calc recomputed in Python (0008: 0.8/20 − 0.8/100 s = 40 − 8 = 32 ms; tol 0.02 relative = ±0.64 ms, fine). The lesson has no formulas or worked examples; its numbers (6–2 000 fibres, 2–12 intrafusal fibres, 3–6 µm / 15–30 m·s⁻¹ vs 15–20 µm / 70–120 m·s⁻¹, 10–15 fibres per tendon organ, ~250 ms, ~80 % / ~40 % / ~3 %, ~800 ms, ~15 million Purkinje cells, 12–24 months) were checked against the source, and an automatic fr/en/de number comparison found 0 mismatches.

## Answer-key changes   (for EACH: item id, question in a few words, BEFORE → AFTER quoted exactly, reason)
- none. All 46 stored keys (qcm/tf/calc/order/match) matched my blind answers. The book has no written corrections (its self-test is online only).
- 0023 (match, signs ↔ lesion type) was rewritten because two pairs had the same right-hand answer. The course point stays the same. Pairs BEFORE: "Hyperréflexie et Babinski positif" → "Motoneurone supérieur"; "Fasciculations et amyotrophie" → "Motoneurone inférieur"; "Paralysie spastique sans fonte musculaire" → "Motoneurone supérieur"; "Réflexes tendineux faibles ou absents, perte du tonus" → "Motoneurone inférieur". Pairs AFTER: "Hyperréflexie, spasticité, Babinski positif" → "Lésion du motoneurone supérieur (cortex moteur, faisceau corticospinal)"; "Fasciculations, amyotrophie, réflexes faibles ou absents" → "Lésion du motoneurone inférieur (corne ventrale)"; "Aréflexie et paralysie flasque juste après une section médullaire" → "Choc spinal"; "Perte de la proprioception d’un côté, de la douleur et de la température de l’autre" → "Hémisection de la moelle". The prompt is now "Associez chaque tableau clinique à la lésion qui l’explique." and the explanation was updated (fr/en/de).

## Calculation fixes
- none (0008 = 32 ms reproduces; unit and tol fine; every number in the steps checked).
- 0008 (`derived: true`): the explanation now ends with "Réponse déduite du cours (pas de corrigé dans le livre)." in fr/en/de.

## Content fixes (lesson / keypoints / explanations vs source)
- Phase 1 had silently corrected several source statements (tectum, crossing pattern, upper/lower motor neuron label, Fig. 10.21 relay, intention-tremor timing), so the book’s version was invisible and the errata list was empty. Each now has an `erratum` callout plus a `lesson.errata` entry (see Errata). Two statements had been copied over uncorrected and are now fixed in the teaching text:
  - S8 posture paragraph: "(étudiés chez l’animal décérébré, privé de cortex)" → "(… dont le tronc cérébral est sectionné au niveau du mésencéphale)" (en/de matching).
  - S9 motor-areas table, SMA row: "Aire motrice supplémentaire (SMA, MII, aires 6 et 8) | En avant de la zone prémotrice" → "(SMA, MII ; partie médiale de l’aire 6) | Face médiale et bord supérieur de l’hémisphère, au-dessus du cortex prémoteur".
- S7 tip callout: it said only that axial and limb pathways are "separate". It now also gives the correct crossing pattern (reticulo-/vestibulospinal mostly uncrossed, rubrospinal crossed).
- Item 0042 (order, spinocerebellar path to the motor cortex): step "Noyau profond (dentelé)" → "Noyau cérébelleux profond (p. ex. interposé)". Spinocerebellar input reaches the vermis and intermediate zone, whose output goes through the fastigial and interposed nuclei (as the book’s Fig. 10.18/10.21 captions say). The dentate nucleus serves the lateral hemisphere. The stored order is unchanged. The explanation was rewritten to say this.
- Item 0033 explanation: "Ces réflexes ont été analysés chez l’animal décérébré" also covered the vestibular and neck reflexes, which the source does not say. It now reads "Les réactions déclenchées par la pression plantaire ont été analysées chez l’animal décérébré ; vestibule et cou ajoutent leurs propres réflexes."
- Item 0055 (new) stem: changed from "voies descendantes extrapyramidales" to "voies motrices descendantes", because option 0 counts all five regions of origin, including the cortex.

## Translation fixes
- Timelines used French-only `date` strings, so French showed in EN/DE. The validator only allows a plain string here, so the dates are now language-neutral. S6: "Immédiat/Semaines/Ensuite" → "①/②/③", with the timing moved into the trilingual text ("Immédiatement / Au fil des semaines / Ensuite"). S9: "> 120 ans / 1930s / Aujourd’hui" → "< 1900 / 1930–1940 / ≥ 1990", and the first event text now says "more than 120 years before the book". "< 1900" follows from the book’s "more than 120 years" (2019 edition), not from an outside date.
- DE grammar: 0002 explain "Es ist … sie kann" → "Er ist … er kann" (der Reflex); 0038 explain "Sie folgt" → "Er folgt" (der Jackson-Marsch).
- Method: I read the full French, English and German lesson and all items in all three languages, plus ran an automatic number comparison (0 mismatches). No other meaning differences found.

## Coverage (items added: id — topic)
- 0053 — deep cerebellar nuclei: lateral→medial position, fastigial and dentate projections, mixed excitatory/inhibitory input (qcm)
- 0054 — spinal lesion above T12: spastic (not flaccid) paralysis once spinal shock is over (tf)
- 0055 — origins of the descending pathways (4 brainstem + cortex), tectum = dorsal midbrain, crossing pattern of reticulo-/vestibulo-/tectospinal tracts (qcm; teaches the corrected version of the crossing erratum)
- 0056 — two inverted somatotopic maps in the cerebellar cortex (tf)
- Originality: the book’s self-test questions are online only, so there was nothing to compare against. The calc uses its own numbers, and no item mirrors a book example.

## Errata added (where — error — correct version)
- §10.6 (pointer to box 10.1) — both corticospinal-tract damage and spinal motor-neuron damage are labelled "lower motor neuron lesions" — the first is an upper motor neuron lesion (box 10.1 itself makes the distinction correctly). kind inconsistency.
- §10.7 tectospinal tracts — tectum called the roof of the fourth ventricle — it is the roof of the midbrain, behind the aqueduct (the book says "dorsal part of the midbrain" earlier in the same section). kind error.
- §10.7 end of the extrapyramidal section — axial pathways said to be largely crossed and limb pathways uncrossed — it is the reverse (reticulo-/vestibulospinal mostly uncrossed, rubrospinal crossed), as the book itself describes tract by tract; only the tectospinal tract is a crossed axial pathway. kind inconsistency.
- §10.8 foot pressure receptors — decerebrate animal defined as one whose cortex has been removed — that is decortication; decerebration is a brainstem transection at midbrain level. kind imprecise. (from memory, standard neurophysiology)
- §10.9 three motor regions, point 3 — SMA placed in front of the premotor area and given areas 6 and 8 — SMA is the medial part of area 6, on the medial surface and upper edge of the hemisphere above the premotor cortex; area 8 is mainly the frontal eye field. kind imprecise. (from memory, standard neuroanatomy)
- Fig. 10.21 caption (a printed caption, not OCR picture text) — called "afferent connections" and routes dentate/interposed output through the ventrobasal thalamic nucleus — the figure shows cerebellar outputs, and the relay to the motor cortex is the ventrolateral nucleus (VL), as the chapter text (§10.9) says. kind inconsistency.
- §10.10 — intention tremor said to precede goal-directed movements — it appears during the movement and increases near the target; it is absent at rest. kind imprecise.

## Watch-list lines rejected (reason)
- none: phase2_watch.md and derived.md have no physio-10 lines. All 7 errata are new findings.

## Open questions (location — options — recommendation)
- §10.3 muscle spindle size — the book gives a capsule of ≈ 1.5 mm length and ≈ 0.5 mm maximum diameter. Many textbooks give several mm in length (≈ 3–10 mm) and a smaller diameter. Lesson and items follow the book (no item tests the size). Options: leave / add an "imprecise" erratum after checking a reference. Recommendation: leave unless a reference is checked (from memory only).
- §10.11 nigrostriatal dopamine described as "mainly inhibitory" on striatal neurons. That is the older simplification: dopamine excites the direct (D1) pathway and inhibits the indirect (D2) pathway, and the net effect makes movement easier. The lesson already hedges ("effet décrit comme surtout inhibiteur") and no item tests it. Recommendation: leave, or add a one-line tip on D1/D2 if the coordinator wants that depth.
- §10.7 — the book says corticospinal lesions in humans cause relatively few obvious deficits (hand weakness + Babinski), while box 10.1 describes upper motor neuron lesions as spastic paralysis. The difference is a pure pyramidal lesion vs a capsular/cortical lesion that also damages extrapyramidal fibres. The lesson gives both, as the book does. Recommendation: leave; a "tip" callout could explain the difference.
- §10.10 — the vestibular-like syndrome (vertigo, standing difficulty, staggering gait) is attributed to "posterior cerebellum" lesions. Classically this is the flocculonodular lobe (vestibulocerebellum). The lesson keeps "cervelet postérieur". Recommendation: low priority; could add "(lobe floculonodulaire)".
- §10.7 — "≈ 40 % of corticospinal fibres from the motor cortex": classic texts give ≈ 30 % from M1 (and ≈ 30 % from premotor/SMA). This depends on whether "motor cortex" includes area 6. The lesson and item 0028 follow the book. Recommendation: leave.
- §10.10 — flocculus and nodulus said to project to the lateral vestibular nucleus (Deiters). The lateral nucleus mainly receives from the vermis; the flocculonodular lobe projects mostly to the medial/superior nuclei. This is too fine for first year. Recommendation: leave.
- Facts that may have changed since printing: none relied on or added (no epidemiological figures, laws or guidelines).

## Third pass (blind solve of all new/reworded items)
solved: 6 — disagreements: 0
### Answer changes (id — BEFORE → AFTER quoted exactly — reason)
- none
### Items reworded for clarity (id — why)
- none
### Open questions
- none
