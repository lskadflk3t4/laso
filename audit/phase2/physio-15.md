# physio-15
checked: 34 items solved independently (16 qcm, 7 tf, 6 calc, 4 match, 3 order — match/order shuffled and solved blind; 5 cards read against source), 6 existing calcs + 7 lesson numbers recomputed in Python (λ at 1 kHz 0.343 m; 10 Pa → 114 dB; 5 Pa → 108 dB; 21 × 1.3 = 27.3 → 28.6 dB; 10·log(1/4) = −6.02 dB; 0.15 m / 340 m/s = 0.44 ms; air→water transmission with Z ratio 3600 = 0.11 %); 1 new calc computed

## Answer-key changes   (for EACH: item id, question in a few words, BEFORE → AFTER quoted exactly, reason)
- none (all 34 stored keys matched my blind answers; this textbook chapter has no QCMs or written corrections)

## Calculation fixes
- none (0002 0.68 m, 0003 40 dB SPL, 0004 67.96 → stored 68 within tol, 0014 20.8, 0026 66 dB, 0031 0.5 ms all reproduce)

## Content fixes (lesson / keypoints / explanations vs source)
- S0 dB formula: `expr` contained the French word "ou" in a language-neutral field → "dB SPL = 20 · log₁₀ (p / p₀) = 10 · log₁₀ (I / I₀)".
- S8 Rinne paragraph and Rinne flow (last step): "not heard on the mastoid → rather sensorineural" → "→ normal ear or, if the patient hears poorly, sensorineural" (fr/en/de); book statement kept in an erratum callout.
- S6 cortex paragraph: A I "mainly on the planum temporale" → "buried in the lateral fissure on the transverse temporal gyrus (Heschl's gyrus)"; item 0028 why[3] likewise; book caption kept in an erratum callout. From memory (standard neuroanatomy), not verified online.
- S8 sensorineural paragraph: acoustic neuroma "(proliferation of the nerve's Schwann cells) can compress the nerve" → "(vestibular schwannoma: benign Schwann-cell tumour of nerve VIII) can compress the cochlear nerve"; item 0035 why[4] likewise. From memory (standard), not verified online.
- Item 0025 (match): two pairs had the identical right-hand label "Intensité" (ambiguous for a matching widget) → "Intensité (à l'échelle d'une fibre)" / "Intensité (à l'échelle de la population)" (fr/en/de). Pairing unchanged.
- Items 0002, 0003, 0004, 0014, 0026, 0031 (own numeric examples, all 6 derived.md lines confirmed): explanation now ends with the "answer derived from the course (no worked answer in the book)" clause; `derived: true` kept.

## Translation fixes
- S1 muscle table, tensor tympani insertion: fr/en said "root of the malleus", de said "Hammerhals" (neck) → all three now "root (upper part) of the handle of the malleus" / "racine (partie haute) du manche du marteau" / "Wurzel (oberer Teil) des Hammergriffs".
- Numbers compared automatically across fr/en/de for all 687 strings: no mismatch. German and French lesson read in full, English spot-checked: no other meaning differences.

## Coverage (items added: id — topic)
- 0040 — qcm: healthy tympanic membrane at otoscopy (translucency, manubrium, three layers, umbo direction, outer epithelium)
- 0041 — tf: Rinne result in a normal ear (air > bone) — derived (general knowledge, supports the erratum)
- 0042 — calc: 2 Pa → 100 dB SPL — derived (own numbers)
- 0043 — qcm: management by degree of loss (hearing aid, anacusis, cochlear implant, minimal vs moderate, unilateral)
- 0044 — tf: air/water impedance mismatch (≈ 0.1 % transmitted, not half)

## Errata added (where — error — correct version)
- Box 15.1 / §15.2 — SPL expanded as "sonic pressure level" in the box but "sound pressure level" in the text — "sound pressure level". kind inconsistency.
- §15.4 tympanometry — probe said to emit a pure tone at different intensities and to give the compliance of the ear canal — probe tone is fixed, canal air pressure is varied; compliance is that of the eardrum/ossicular system. kind imprecise. From memory.
- Figure 15.13 caption — primary auditory cortex placed mainly on the planum temporale — A I is on Heschl's (transverse temporal) gyrus; planum temporale lies behind it (association cortex). kind imprecise. From memory.
- §15.6 hearing loss — loss said to be expressed "in dB SPL" — a difference of thresholds is in dB; clinically dB HL. kind imprecise.
- §15.6 Rinne test — fork not heard on the mastoid said to indicate probable sensorineural deafness — same result in a normal ear (positive Rinne); it only excludes a notable conductive loss. kind imprecise.
- §15.6 sensorineural loss — acoustic neuroma described as Schwann-cell overgrowth of the cochlear nerve — arises almost always from the vestibular part of nerve VIII (vestibular schwannoma), deafness by compression. kind imprecise.
- §15.3 / §15.4 / §15.6 figure references — text cites fig. 15.13b for presbycusis, 15.4 for the cochlear section, 15.5 for the pressure gain — correct figures are 15.14b, 15.5 and 15.4. kind inconsistency.

## Watch-list lines rejected (reason)
- none (no physio-15 lines in phase2_watch.md)

## Open questions (location — options — recommendation)
- Item 0033 option 4 (Rinne with a 35 dB air–bone gap: fork "heard again" on the mastoid) — kept true, consistent with the course's rule; clinically the tuning-fork Rinne reverses only from roughly 20–30 dB of gap, so 35 dB is safely above. No change recommended.
- S2 / summary: the book's "27-fold ≈ 29 dB" (21 × 1.3 = 27.3 → 28.6 dB) is kept as printed; rounding only, not an erratum.

## Third pass (blind solve of all new/reworded items)
solved: 6 — disagreements: 0
### Answer changes (id — BEFORE → AFTER quoted exactly — reason)
- none
### Items reworded for clarity (id — why)
- none
### Open questions
- none
