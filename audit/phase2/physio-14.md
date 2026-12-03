# physio-14
checked: 49 items solved independently (18 qcm, 14 tf, 8 match, 5 order, 4 calc — match/order shuffled by script and solved blind; + 5 cards read against source), 4 existing calcs + 2 new calcs + 9 lesson numbers recomputed in Python (4π lm = 12.57; 3 cd × 4π = 37.70 lm; 1 mL = 10/π = 3.183 cd/m²; candela 4π/683 W = 18.40 mW; 1/0.017 m = 58.8 D; (8/2)² = 16; 1/0.25 = 4 D; 1/0.020 − 58.8 = −8.8 D; 43 + 17 = 60; 30 − 17 = 13 D; box 14.2 examples 62.5 − 58.8 = 3.7 and 55.6 − 58.8 = −3.2/−3.3)

## Answer-key changes   (for EACH: item id, question in a few words, BEFORE → AFTER quoted exactly, reason)
- none (all 49 stored keys matched my blind answers; this textbook chapter has no QCMs or written corrections)
- 0030 (pituitary tumour on mid-chiasm): key unchanged `[0, 1]`, but option 1 reworded — BEFORE "une « vision en tunnel »" → AFTER "une atteinte des fibres venues des deux rétines nasales" (still true), why[1] and explanation adapted; reason: "tunnel vision" as a synonym of bitemporal hemianopia is now an erratum (see below).

## Calculation fixes
- none (0003 37.7 lm, 0021 16, 0023 4 D, 0024 −8.8 D reproduce; tolerances are relative and fine: 0024 tol 0.03 also accepts −8.82 from 1/0.017)

## Content fixes (lesson / keypoints / explanations vs source)
- S3 glaucoma treatment table: row "Prostaglandin analogues, α2 agonists | comparable pressure-lowering effects" split into "Prostaglandin analogues | increase aqueous outflow (uveoscleral route)" and "α2 agonists | reduce production (and slightly improve outflow)" (fr/en/de); book statement kept in an erratum callout. From memory (standard pharmacology), not verified online.
- S5 first paragraph: "sees sharply down to about 25 cm (near point)" → "down to a very close point, the near point (25 cm according to the book; in fact closer, see note)" (fr/en/de).
- S5 power paragraph: "the lens can therefore add 14–15 D" (does not follow from 17 → 30 D) → "about 13 D (14–15 D according to the book)" (fr/en/de); item 0025 why[3] aligned.
- S6 lesion table: chiasm row "Bitemporal hemianopia ('tunnel vision')" → "Bitemporal hemianopia (loss of both temporal fields)" (fr/en/de).
- Items 0003, 0018, 0023, 0024 (all 4 derived.md lines confirmed): explanation now ends with "Réponse déduite du cours (pas de corrigé dans le livre)." (fr/en/de); `derived: true` kept.

## Translation fixes
- none (French, English and German lesson read in full; all three agree, medical terms correct)

## Coverage (items added: id — topic)
- 0055 — calc: correcting lens for a too-short (hyperopic) eye, own numbers (16.5 mm → +1.8 D) — derived
- 0056 — calc: near point from amplitude of accommodation (8 D → 12.5 cm) — derived
- 0057 — qcm: mechanisms of pressure-lowering drugs (β-blocker, prostaglandin analogue, pilocarpine, acetazolamide) — derived (prostaglandin mechanism from general knowledge)
- 0058 — tf: presbyopia, near point recedes — derived (supports the erratum)
- 0059 — match: Young / Maxwell / Hering / Ishihara and their contributions
- 0060 — qcm: dazzle reflex pathway (retina/optic nerve in, VII/orbicularis out, >99 % blocked, menace reflex)
- Document is now at the 60-item maximum. No source QCMs exist for this unit, so no originality conflicts.

## Errata added (where — error — correct version)
- Box 14.1 — reflected light said to be measured in lux; lux defined as "illumination of a light per m²" — lux = light received by a surface (1 lm/m²); reflected light is described by luminance. kind imprecise.
- §14.3 glaucoma drugs — prostaglandin analogues said to act like β-blockers (less production) — they increase (uveoscleral) outflow; α2 agonists do reduce production. kind imprecise. From memory, not verified online.
- §14.3 dazzle reflex / fig. 14.7 legend — text sends collaterals to the oculomotor nuclei, legend uses the facial motor nucleus — efferent is VII → orbicularis oculi (legend right). kind inconsistency. (watch-list line confirmed)
- §14.4 near point — 25 cm near point for a young adult vs 13–15 D of accommodation — near point = 1/amplitude ≈ 7–8 cm; 25 cm needs only 4 D (conventional reading distance). kind inconsistency.
- Box 14.2 — "an eye with a focal length of 59 D" then computed with 58.8 D — dioptres measure power, not focal length. kind imprecise.
- §14.4 / summary / key-terms list — 60 D total and 17 D lens vs 58 D and 15 D; gain "14 or 15 D" vs 17 → 30 D — different roundings; taught 60 / 43 / 17 → 30 (gain ≈ 13 D). kind inconsistency. (watch-list line confirmed)
- §14.4 presbyopia — nearest focus point "decreases"; presbyopia called age-related hyperopia — amplitude decreases, near-point distance increases; presbyopia is not hyperopia. kind error. (watch-list line confirmed)
- Box 14.3 — "tunnel vision" given as synonym of bitemporal hemianopia — bitemporal hemianopia = loss of both temporal half-fields; tunnel vision = concentric constriction. kind imprecise. From memory.
- Fig. 14.16 legend — "11-trans-retinal" — all-trans-retinal (as in the text and the figure). kind error. (watch-list line confirmed; it is in the printed caption, not in a picture-text block)

## Watch-list lines rejected (reason)
- none (all 4 lines confirmed)

## Open questions (location — options — recommendation)
- S10 last paragraph and item 0054 (tf, stored true): the book says a lesion of nerve III is the most common cause of paralytic strabismus and that VI palsy is less common. Clinical series usually rank VI (or IV in children) as the most frequent isolated ocular motor palsy. Options: (a) keep as the book says; (b) add an erratum and flip/reword 0054. One web search was inconclusive (titles only), my recollection is from memory, so nothing was changed. Recommendation: reword 0054 to test only "III supplies most extraocular muscles" unless someone verifies the epidemiology.
- S10 muscle table, oblique muscles ("superior oblique: diagonal movement, down and in"): follows the book's sentence on IV palsy; anatomically the superior oblique depresses, abducts and intorts, its depressing action being strongest when the eye is adducted. Left as is (figure 14.24b is garbled OCR); recommendation: no change.
- S3: the book calls iridectomy "surgical removal of the iris" (in fact a piece of it; today usually laser iridotomy) and equates the corneal surface with the conjunctiva; the lesson already avoids both wordings. Not recorded as errata (minor); recommendation: leave.

## Third pass (blind solve of all new/reworded items)
solved: 7 — disagreements: 0
### Answer changes (id — BEFORE → AFTER quoted exactly — reason)
none
### Items reworded for clarity (id — why)
none
### Open questions
none
