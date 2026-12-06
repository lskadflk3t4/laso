# physio-16
checked: 16 items solved independently (5 qcm, 5 tf incl. 0016, 3 match, 2 order — match/order shuffled and solved blind; 1 card read against source) + 7 new/reworded items re-solved blind (0 disagreements); 0 existing calcs, 1 new calc + 1 lesson number pair recomputed in Python (lateral canal 30° + 60° backward tilt = 90°, 90 − 30 = 60)

## Answer-key changes   (for EACH: item id, question in a few words, BEFORE → AFTER quoted exactly, reason)
- physio-16-0008 (qcm, vestibular nystagmus), option 0 rewritten; key unchanged.
  BEFORE: option 0 "La phase lente est un mouvement de poursuite." — correct: [0, 1, 3]
  AFTER: option 0 "La phase lente est commandée par le réflexe vestibulo-oculaire et persiste dans l’obscurité." — correct: [0, 1, 3]
  Reason: the old option was "true" only by the book's caption wording; physiologically the slow phase is the VOR's compensatory movement, not smooth pursuit (see erratum 1). why[0] and explain updated; `derived: true` + derived clause added.
- physio-16-0010 (match, situation → vestibular sensor): two pairs of identical right-hand answers ("Canaux semi-circulaires" ×2, "Utricule / saccule" ×2).
  BEFORE: prompt "Associez chaque situation à l’organe qui la détecte surtout." — pairs "Tourner la tête pour dire « non »" → "Canaux semi-circulaires"; "Rester la tête penchée sur un livre" → "Utricule / saccule"; "Démarrage d’une voiture en ligne droite" → "Utricule / saccule"; "Pirouette d’une danseuse" → "Canaux semi-circulaires"
  AFTER: prompt "Associez chaque situation au capteur vestibulaire qu’elle stimule surtout." — pairs "Tourner la tête pour dire « non »" → "Canaux horizontaux (latéraux)"; "Hocher la tête pour dire « oui »" → "Canaux verticaux (antérieurs et postérieurs)"; "Démarrage d’une voiture en ligne droite" → "Macule de l’utricule (horizontale)"; "Démarrage d’un ascenseur vers le haut" → "Macule du saccule (verticale)"
  Reason: duplicate right-hand answers made the match ambiguous. Same course point (rotation → canals in its plane; linear acceleration → macula in its plane). Explain rewritten, derived clause added (derived.md line for 0010 confirmed: everyday examples chosen by the author, principle in source).

## Calculation fixes
- none (no calc items before this pass; lesson numbers 30°, 60°, ~3×, ~20 s, ~half of cases checked against source)

## Content fixes (lesson / keypoints / explanations vs source)
- S3 otolith paragraph: "membrane about three times denser than endolymph" (fr/en; de had no reference) → "crystals roughly triple the membrane's density" (source: otoconia increase the membrane's density about threefold).
- S2 nystagmus paragraph, nystagmus SVG label, keypoint + summary line: slow phase "pursuit" → "compensatory slow phase driven by the VOR"; book's wording kept in an erratum callout (S2).
- S5 disorders table: Ménière mechanism "overproduction of endolymph" → "excess endolymph (endolymphatic hydrops)"; labyrinthitis row header no longer lists "vestibular neuritis" as a synonym. Book statements kept in two erratum callouts after the table.
- Items 0008, 0010: explanations updated (see above).

## Translation fixes
- S2 nystagmus paragraph: de lacked the final sentence "Ces épreuves servent en clinique" → added "Solche Tests werden klinisch eingesetzt."
- S3 otolith paragraph: fr/en compared density with endolymph, de did not → all three now say the same (density roughly tripled).
- French, English and German of the whole lesson and all items read in full; no other meaning differences.

## Coverage (items added: id — topic)
- 0017 — calc: backward head tilt for the caloric test (90° − 30° = 60°) — derived (own reasoning on course numbers)
- 0018 — tf: tilting platform / continuous head-position signal from utricle & saccule, not canals
- 0019 — qcm: unilateral vestibular lesion (vertigo definition, spontaneous nystagmus, compensation, vs bilateral, baseline imbalance)
- 0020 — tf: isolated vestibular neuritis spares hearing — derived (general knowledge, supports erratum 3)
- 0021 — tf: any rotation stimulates at least one canal pair

## Errata added (where — error — correct version)
- Fig. 16.6 caption / §16.3 — slow phase of vestibular nystagmus called a "pursuit movement" — it is the VOR's compensatory movement (persists in darkness/eyes closed); smooth pursuit is a separate system needing a moving target. kind imprecise. From memory (standard oculomotor physiology), not verified online.
- §16.6 Ménière — attributed to overproduction of endolymph — lesion is endolymphatic hydrops; cause not established, defective resorption by the endolymphatic sac favoured over simple overproduction. kind imprecise. From memory, not verified online.
- §16.6 labyrinthitis — presented as a synonym of otitis interna and vestibular neuritis — vestibular neuritis is distinct (vestibular nerve, vertigo without hearing loss); labyrinthitis involves the labyrinth with hearing impairment. kind error. From memory, not verified online.

## Watch-list lines rejected (reason)
- none (no physio-16 lines in phase2_watch.md; the single derived.md line, 0010, confirmed)

## Open questions (location — options — recommendation)
- §16.4 macular polarity (utricle: outer zone excited towards centre, central zone opposite; saccule: towards edges) — the book's simplification of striola-based polarity; standard texts describe utricular hair cells as facing the striola and saccular ones facing away. Kept as printed (consistent with the standard pattern at this level), no erratum. Recommendation: no change.
- §16.6 caloric test — book mentions only warm water; clinically warm and cold irrigations are compared (ice water for brain-death testing). Not wrong as stated, so no erratum; could be added as a tip if wanted.
- §16.5 — book mentions only the lateral vestibulospinal tract (the medial tract also exists). Omission, not an error; left as is.

## Third pass (blind solve of all new/reworded items)
solved: 7 — disagreements: 0
### Answer changes (id — BEFORE → AFTER quoted exactly — reason)
- none
### Items reworded for clarity (id — why)
- none
### Open questions
- none (physio-16-0017 recomputed in Python: 90 − 30 = 60°, agrees)
