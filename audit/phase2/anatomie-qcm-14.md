# anatomie-qcm-14
checked: 13 items solved independently (blind, match/order shuffled; all 13 stored keys agreed with my answers) + 12 new items, 0 calcs recomputed (no calc items and no numbers to compute in the lesson)

## Answer-key changes
No stored key was wrong. The keys below changed only because the item was rewritten in place for originality: it repeated propositions from the book's own QCMs (Crâne Q1–Q11, Face Q1–Q8) in other words. Each one keeps its id and type, tests the same course point and has a new stem and new options.
- 0001 (newborn skull: bregma/lambda, fontanelles; mirrored Crâne Q1 B/C/D + Q2 A/D): `"correct": [0, 3]` → `"correct": [0, 1, 4]`; level 1 → 2
- 0002 (lateral fontanelles; mirrored Crâne Q2 C): `"answer": false` → `"answer": true` (new statement: the fontanelle behind the ear is the asterional one)
- 0003 (middle meningeal bleed; mirrored Crâne Q3 C): `"answer": true` → `"answer": false` (new statement: after a temporal fracture, blood from the foramen spinosum artery collects beneath the dura)
- 0004 (skull bones and their features; mirrored Crâne Q4 D, Q5 E, Q6 A/C, Q8 E): `[0, 2]` → `[0, 1, 4]`
- 0006 (posterior fossa; mirrored Crâne Q10 B/E, Q11 B/D, Q9 E): `[0, 1, 2, 4]` → `[0, 1, 3]` (now: what a fracture through the jugular foramen and hypoglossal canal puts at risk)
- 0009 (facial bones; mirrored Face Q1 A/C, Q2 A/B, Q3 C): `[1, 2, 4]` → `[0, 1, 2]` (now: bony palate and nasal septum)
- 0010 (nasolacrimal duct; mirrored Face Q6 D): `"answer": false` → `"answer": true`
- 0011 (mandible; mirrored Face Q7 B/C/E, Q8 C): `[0, 3, 4]` → `[0, 2, 3]` (now: dental anaesthesia angle)
- Marked `derived: true` + clause (fr/en/de): 0001, 0002, 0006, 0009, 0011 (rewritten), 0005 (VI and jugular-foramen nerves not named in the book), 0007 (the book gives no front-to-back order); new items 0018, 0019, 0023.

## Calculation fixes
- none (no calc items)

## Content fixes (lesson / keypoints / explanations vs source)
- §Face "Fosses nasales et sinus": the paragraph said that all four sinuses drain into the meatuses. It now says the sphenoidal sinus opens higher, above the superior concha (sphenoethmoidal recess). fr/en/de.
- Erratum callouts were combined (one callout per section listed 2–5 errata). I split them into 11 single callouts, each one where its topic is taught: metopic suture (after the sutures table), fontanelle count (after the fontanelle list), petrous part (temporal), optic canal (base and openings), mandible (after the facial bones tree), maxilla, pyramidal process, vomer, zygomatic faces, nasal bone (after the facial bones table), conchae (after the nasal cavity paragraph; it used to sit in the cranial bones section).
- 8 items were rewritten for originality (listed above).

## Translation fixes
- 0010 de: the relative clause referred to "Nasenhöhle" instead of the concha. Rewritten.

## Coverage (items added)
- 0014 — match: skull bone ↔ landmark (supraorbital notch, crista galli, pterygoid processes, styloid, foramen magnum, temporal lines)
- 0015 — tf: frontal squama = forehead, horizontal part = orbital roof
- 0016 — qcm: path of VII through the internal acoustic meatus; petrous part ≠ squamous part
- 0017 — card: how the ethmoid is built around the cribriform plate
- 0018 — qcm: contents of the middle cranial fossa (derived)
- 0019 — order: conchae and meatuses from top to bottom (derived)
- 0020 — card: zygomatic bone (faces, processes) and masseter
- 0021 — qcm: nasal bone (4 borders, articulations) and lacrimal bone
- 0022 — card: infraorbital nerve (branch of V2) and foramen
- 0023 — tf: sphenopalatine notch of the palatine (derived)
- 0024 — tf: nerve openings are in the base, not the calvaria
- 0025 — tf: vomer and mandible are the only unpaired facial bones

## Errata added
- Face QCM 1 B — the book keys as true that the vomer articulates with the ethmoid's perpendicular plate "and the vomer" — a bone cannot articulate with itself; the partner meant is the sphenoid. kind error.
- Face, correction of QCM 4 A — the correction gives the cheek bone an "orbitaire" face and an "orbitale" face (the same face twice) — its three faces are lateral (skin), orbital and temporal. kind inconsistency.
- Existing errata reworded or extended:
  - Crâne QCM 5 C: the fix now says that the ethmoid carries two conchae and that there are three on each side.
  - Optic canal erratum: "where" now reads "Crâne, QCM 10 A, 11 C et 11 E", because 11 C (the ophthalmic artery keyed as crossing the anterior fossa) rests on the same convention.
  - Face QCM 5 E (nasal bone, 3 borders, keyed true): kind changed from imprecise to key.
  - Face QCM 7 A (mandible "not unpaired", keyed false): kind changed from imprecise to key. The fix now notes that the book itself keys the vomer as one of the rare unpaired facial bones.

## Errata removed
- Face QCM 4 B (the zygomatic bone "also has a maxillary process") — removed. The book's statement (two processes, frontal and temporal) matches Terminologia Anatomica, where the zygomatic bone has only a frontal and a temporal process; its junction with the maxilla is a border or surface, not a named process. The "correction" was not well founded. Its part in the face callout was removed, and the lesson table already lists only the frontal and temporal processes.
- I checked the other 9 existing errata against the source and kept them: metopic ≠ sagittal (Q1 E key); 6 fontanelles, not 4 (Q2 B); conchae (Q5 C key); rocher = petrous part (Q8 A key); optic canal fossa (imprecise); maxilla pneumatic (Face Q2 A key: no justification given, and the maxilla does contain the maxillary sinus); pyramidal process belongs to the palatine (Face Q3 C key); nasal bone borders; mandible unpaired.

## Watch-list lines rejected
- none (this slug has no lines in phase2_watch.md or derived.md)

## Open questions
- Face, correction of QCM 2 C: the reason given for why "the frontal squama is horizontal" is false is "Processus maxillaire", which does not fit that proposition (the squama is vertical). The key (false) is right. Options: (a) leave it; (b) add an inconsistency erratum. Recommendation: (a). The answer is unaffected and the lesson already teaches that the squama is vertical.
- Facts used from memory, not checked online: fontanelle closure ages (≈ 2 months and ≈ 18 months, already in the lesson); TA processes of the zygomatic bone; drainage of the sphenoidal sinus.

## Third pass (blind solve of all new/reworded items)
solved: 17 — disagreements: 0
### Answer changes (id — BEFORE → AFTER quoted exactly — reason)
- none
### Items reworded for clarity (id — why)
- none
### Open questions
- none
