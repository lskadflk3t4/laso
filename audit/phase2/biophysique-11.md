# biophysique-11
checked: 44 items solved independently (order and match solved from shuffled printouts; all 44 stored keys matched), 14 calcs recomputed in Python (+2 new calcs), plus every number in the lesson (λ examples, octave/semitone/fifth in savarts, (3/2)¹², transmission factor 4q/(1+q)², 1.3 × 14 ≈ 18, dB rules table) and the book's own corrections (QCM 11-1 to 11-5, exercises 11-1 to 11-7)
## Answer-key changes
- none. All 44 stored keys matched my blind answers.
## Calculation fixes
- none needed in items. All 14 calc answers, tol and steps were correct (0004 0.085 m; 0006 1.617; 0009 57 dB; 0010 59.0; 0011 70; 0012 0.288 Pa; 0013 10; 0016 176 σ; 0017 523.3 Hz; 0023 5 Hz; 0028 29.4 dB; 0029 3.98 dB; 0030 56 dB; 0031 26).
- Lesson §Le capteur: the transmitted fraction with Z_air = 425 / Z_liq = 1.5 × 10⁶ was given as « environ 1,2 × 10⁻³ » → « environ 1,1 × 10⁻³ » (computed 1.13 × 10⁻³, −29.5 dB; the book's 1.2 × 10⁻³ comes from Z_air = 455). fr/en/de.
## Content fixes (lesson / keypoints / explanations vs source)
- §Impédance table: lung celerity « faible » → « ≈ 330 » (the value in the book's Table 11-I).
- §Anatomie: « Des voies efférentes sous-tendent des réflexes déclenchés par le son » was a silent correction of the book's « voies afférentes » → neutral « Les voies auditives participent aussi à des réflexes déclenchés par le son » (see Open questions).
- §Le capteur: the 30 dB stapedius attenuation at 4 000 Hz is now marked « d'après le livre » (new erratum).
- §Codage: the table row and paragraph on spread of excitation "towards the apex" and the Burton-effect explanation are now attributed to the book (new erratum).
- §Surdités: Ménière listed as vascular is now attributed to the book (new erratum).
- §Applications chiffrées: the worked example used the book's QCM 11-3 number (30 % transmitted → ≈ 5 dB, ≈ 24 dB) → own number 25 % → ≈ 6 dB, ≈ 23 dB (originality).
- Item 0036 (TF, "recruitment towards the apex explains the Burton effect", answer true) taught a book claim now flagged as wrong. Rewritten in place: "a loud sound widens the vibrating region, so more hair cells and fibres respond, which contributes to loudness coding". Answer stays true. Explanation mentions the erratum.
- Item 0041 (match): two right-hand answers were the same ("Transmission" twice) and "Perception (vasculaire)" was close to "Perception". Rewritten so every answer is unique: canal plug → conductive at the outer ear; otosclerosis → conductive at the middle ear; aminoglycosides → sensorineural, toxic origin; Ménière → sensorineural with vertigo attacks; acoustic neuroma → retrocochlear.
- `derived: true` + explanation clause added: all 16 calc items (« Exemple numérique original, résultat calculé (pas de corrigé dans le livre). ») and the reasoning QCMs 0040 and 0047 (« Réponse déduite du cours (pas de corrigé dans le livre). »).
- Errata callouts: the one callout that covered two errata (exercises 11-2 and 11-5) was split into two callouts, one for each erratum.
## Translation fixes
- none needed. fr/en/de agreed in meaning and numbers (automatic number comparison + reading en/de). All new or rewritten strings were written in all three languages together.
## Coverage (items added: id — topic)
- 0045 — calc: loudness in phons → acoustic intensity at 1 000 Hz (topic of exercise 11-6; own numbers)
- 0046 — calc: Pythagorean comma in savarts (topic of exercise 11-3: cycle of fifths vs equal temperament)
- 0047 — qcm: reading an audiogram of a mixed hearing loss, and the Weber test with a low and a high tuning fork (topic of exercise 11-7; own values and angle)
- 0048 — tf: stapedius reflex (latency, effect on the stapes). Had no item before.
## Errata added (where — error — correct version)
- §Rappel anatomique (organe de Corti) — the book says the tunnel of Corti is filled with a fluid close to endolymph — the cortilymph is perilymph-like (rich in Na⁺); endolymph stays above the reticular lamina. kind error. From memory (standard histology).
- §Oreille moyenne (réflexe stapédien) — ≈ 30 dB attenuation "at 4 000 Hz" — the reflex damps mainly low frequencies (below ≈ 1–2 kHz) and gives little protection at high frequencies. kind imprecise. From memory (classic physiology, e.g. Guyton).
- §Codage de la sonie (recrutement) — the book says that at high levels excitation spreads mainly towards the apex, and uses this to explain the Burton effect — excitation actually spreads towards the base (upward spread). The book's own masking statement agrees: a sound masks mainly higher sounds. So this explanation of the Burton effect is doubtful. kind inconsistency.
- §Explorations (conduction aérienne) — the book says sound is delivered and masking noise is emitted by a "microphone" — the device is an earphone; the book itself defines a microphone as a pressure sensor. kind imprecise.
- §Surdités de perception — the book lists Ménière's disease as vascular — it is now attributed to endolymphatic hydrops of debated cause. kind imprecise. Current view from memory, not checked online.
## Errata verified (kept)
- Unit kg·m⁻²·s⁻² → kg·m⁻²·s⁻¹: correct, kept.
- Air 330 m/s "at 37 °C": correct, kept (computed ≈ 353 m/s at 37 °C; the book's QCM uses 350).
- Fechner & Munson 1930 → Fletcher & Munson 1933: correct, kept.
- Bipolar cell synapsing with 10–20 hair cells: correct, kept (type I vs type II afferents).
- Two different stapedius-reflex thresholds: confirmed in the source (> 90 dB at 500 Hz vs ≈ 70 dB at 500 Hz–2 kHz), kept.
- Low-pass filters said to have a wider passband at the apex: kept (inconsistent with "low-pass"; the probable intended meaning is given).
- Microphonic amplitude "proportional to the dB level": kept (it is linear in pressure before saturation).
- Firing tied to OHCs: kept.
- Averaging "decreases" the signal-to-noise ratio: kept (it increases it, ≈ √N).
- Exercise 11-2 "15 phons" for 50 − 30: kept.
- Exercise 11-5 "harmonic 3 of G" for 1 536 Hz: kept.
## Errata removed (where — why)
- none
## Watch-list lines rejected (reason)
- none. The only relevant line ("Pre-Phase-1 calc items with invented numbers not flagged derived: … biophysique-*") was confirmed and fixed: all calc items were recomputed and flagged derived.
## Open questions (location — options — recommendation)
- §Rappel anatomique, auditory pathways — the book writes « certaines voies afférentes, transmettant des réflexes à point de départ auditif ». This probably means efferent or reflex pathways (stapedius reflex, olivocochlear system), but it could also mean afferent collaterals to reflex centres. Options: (1) erratum "afférentes → efférentes"; (2) neutral wording. Recommendation: (2), which is now applied, with no erratum.
- Same section — the book says the cochlear-nerve neurons relay in the medial geniculate body, with a third, thalamocortical neuron. It skips the brainstem relays (cochlear nuclei, superior olive, inferior colliculus). Options: add an "imprecise" erratum, or leave it. The lesson already says « après des relais ». Recommendation: leave it, because the wording is too ambiguous (the book's "third neuron" implies a second one).

## Third pass (blind solve of all new/reworded items)
solved: 6 — disagreements: 0
### Answer changes (id — BEFORE → AFTER quoted exactly — reason)
- none
### Items reworded for clarity (id — why)
- none
### Open questions
- none
