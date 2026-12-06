# physio-19
checked: 38 items solved independently (17 qcm, 8 tf, 5 match, 5 order, 3 calc — match/order shuffled by script and solved blind; 3 cards read against the source), 3 calcs + 6 lesson numbers recomputed in Python (0019 18 400; 0029 100/480 = 20.83 %; 0036 24/0.8 = 30 cycles = 744 h = 31 calendar days; 0.90 × 0.95 + 0.10 × 0.70 = 92.5 % left-sided speech; table 19.1 ratios 85.5/90 = 95 %, 7/10 = 70 %, 1.5/10 = 15 %, totals 92.5 / 6.0; 25-h cycle × 28 days = 28 h ≈ 1 day lost)

## Answer-key changes   (for EACH: item id, question in a few words, BEFORE → AFTER quoted exactly, reason)
- none (all 38 stored keys matched my blind answers except the calc below, where the stored key stays but the question was ambiguous; this chapter has no QCMs or written corrections — only an online self-test)

## Calculation fixes
- 0036 (free-running 24.8 h cycle, time to fall one day behind). Answer kept 30, tol 0.03. The prompt asked for "days of isolation", which a student can read as calendar days: 30 cycles × 24.8 h = 744 h = 31 calendar days, and 31 is outside the 3 % margin, so a correct answer was marked wrong.
  - prompt BEFORE: "Un sujet isolé de tout repère a un cycle veille-sommeil spontané de 24,8 h. Combien de jours d’isolement faut-il pour qu’il soit décalé d’un jour complet (24 h) par rapport au calendrier ?" — answer 30, unit "jours"
  - prompt AFTER: "Un sujet isolé de tout repère a un cycle veille-sommeil spontané de 24,8 h. Combien de cycles veille-sommeil (jours « subjectifs ») lui faut-il pour avoir pris un jour complet (24 h) de retard sur le calendrier ?" — answer 30, unit "" (the unit field is not translated; "jours" was showing in EN/DE)
  - steps now also give 30 × 24.8 = 744 h = 31 calendar days (fr/en/de).

## Content fixes (lesson / keypoints / explanations vs source)
- S1 Gage paragraph: "ouvrier des mines" → "contremaître sur un chantier de chemin de fer" (fr/en/de); book's "ingénieur minier" kept in an erratum callout. From memory (standard history), not verified online.
- S3 occipital paragraph and tree: "lésion de V1 → cécité" → blindness in the opposite half-field, total only if both V1 are destroyed; item 0009 right-hand answer "Cécité" → "Cécité de l’hémichamp opposé" (pairing unchanged). Erratum added. From memory.
- S5 conduction aphasia (paragraph, aphasia table row, trap callout): now taught as fluent speech + preserved comprehension + impaired repetition with phonemic paraphasias; book's description kept in an erratum callout. From memory (standard neurology).
- S10 DSIP sentence: "isolated from the CSF of sleep-deprived animals" → "isolated from cerebral venous blood of rabbits in induced sleep"; erratum added. Verified online (Wikipedia "Delta-sleep-inducing peptide": cerebral venous blood of rabbits in induced sleep, Schoenenberger–Monnier group, nonapeptide). The "factor S from goat CSF" mention is from memory.
- S11 sleep-disorder tree and paragraph: restless legs and nocturnal myoclonus split into two entries; apnoea now "mainly in light NREM and REM sleep". Two errata added. From memory.
- S12 free-running period paragraph: "close to 25 h" → "slightly over 24 h; early isolation studies gave ≈ 25 h, modern controlled-light measurements ≈ 24.2 h". Verified online (Czeisler et al. 1999, Science, NASA NTRS abstract: 24.18 h; earlier ~25 h estimates attributed to light exposure). Item 0037 option 1 "dure environ 25 h" → "dure un peu plus de 24 h" (still true; key unchanged), why[1] updated.
- Item 0031 explanation: "noradrénaline → REM" now flagged as the book's simplified, since-revised model (matches new erratum).
- Items 0010, 0019, 0023, 0029, 0036 (all 5 derived.md lines confirmed: own scenario / own numbers / general addition): explanation now ends with "Réponse déduite du cours (pas de corrigé dans le livre)." (fr/en/de); `derived: true` set/kept.
- Lesson S12.4 / cycle already taught the CLOCK–BMAL1 protein heterodimer (Phase 1 had silently corrected the book); erratum callout now added so the book's statement stays visible.
- Lesson S10.4 already spelled Moruzzi / W. R. Hess (silent correction in Phase 1); erratum callout added.
- SVGs checked (crossed control, lobes, hemineglect clock, visual pathways with nasal fibres crossing, language areas with frontal pole on the left, hypnogram): consistent with the text, no change.

## Translation fixes
- S1.1 (de): "Sie bilden den größten Teil der Hirnrinde" (= "most of the cortex") → "den größten Lappen der Hirnrinde" (fr "la plus grande division"); same fix in item 0003 option 0 (de) "der größte Teil" → "der größte Lappen".
- FR, EN and DE lesson and all items read in full; digits compared automatically across fr/en/de for 821 strings: only formatting differences (XIX vs 19., thousands separators). No other meaning differences found.

## Coverage (items added: id — topic)
- 0042 — qcm: pineal gland / melatonin (serotonin precursor, light inhibits, SCN–sympathetic route, seasonal affective disorder, light therapy)
- 0043 — qcm: generalised seizure subtypes (atonic, myoclonic, tonic, no focal onset, post-ictal stupor)
- 0044 — qcm: EEG recording (10–150 μV, 10–20 system with 21 electrodes, spontaneous activity, factors, muscle artefact)
- 0045 — qcm: split-brain emotional reaction, left-hand stereognosis, right-hemisphere spatial skill
- 0046 — tf: modern free-running period ≈ 24.2 h, not > 25 h — derived (general knowledge; supports erratum)
- 0047 — tf: conduction aphasia = repetition deficit — derived (general knowledge; supports erratum)
- 0048 — tf: CLOCK and BMAL1 are proteins forming the transcription factor — derived (general knowledge; supports erratum)
- 0049 — tf: supplementary motor area stimulation (syllable repetition) and no lasting aphasia after lesion

## Errata added (where — error — correct version)
- §19.2 Cortex frontal — Gage called a mining engineer — railway construction foreman (Vermont, 1848). imprecise. From memory.
- §19.2 Lobes occipitaux — any V1 lesion → total blindness — one V1: contralateral homonymous hemianopia; total cortical blindness needs bilateral damage. imprecise. From memory.
- §19.3 / résumé — conduction aphasia described as Wernicke-like meaningless speech with intact comprehension, repetition not mentioned — defining sign is impaired repetition with phonemic paraphasias; speech usually meaningful. imprecise. From memory.
- Liste des termes clés vs §19.3 — nuances of spoken language attributed to the parietal lobe vs posterior right hemisphere in the text — keep the text's version. inconsistency (watch line confirmed).
- §19.4 text vs tableau 19.2 — delta amplitude 100–120 vs 100–150 μV — orders of magnitude; chapter keeps 100–150 μV. inconsistency (watch line confirmed).
- §19.4 / tableau 19.2 — beta 20–50 Hz — usual clinical band ≈ 13–30 Hz, gamma > 30 Hz; book leaves 12–20 Hz unnamed; limits vary by textbook. imprecise (watch line confirmed). From memory.
- Légende fig. 19.9 — REM EEG said to appear "during deep sleep" — REM is a distinct state following deep slow-wave sleep. imprecise (watch line confirmed).
- §19.5 — "G. Morruzi", "R. Hess" — Giuseppe Moruzzi (with Magoun, 1949), Walter Rudolf Hess (Nobel 1949). error. From memory.
- §19.5 — locus coeruleus noradrenergic activity triggers REM — outdated: LC/raphe fall silent in REM; REM generated by pontine cholinergic/glutamatergic neurons. imprecise. From memory (consistent with the book's own reading list, Brown et al. 2012).
- §19.5 — DSIP isolated from CSF of sleep-deprived animals — from cerebral venous blood of rabbits in induced sleep (Monnier/Schoenenberger, 1970s). imprecise. Verified online.
- §19.5 Troubles du sommeil — apnoea during deep sleep — mainly light NREM and REM, rarer in deep sleep. imprecise. From memory.
- §19.5 Troubles du sommeil — restless limbs syndrome equated with nocturnal myoclonus — two distinct (often associated) disorders. imprecise. From memory.
- §19.6 — free-running period ≈ 25 h — ≈ 24.2 h under controlled light (Czeisler 1999). imprecise. Verified online.
- §19.6 — CLOCK gene binds BMAL1 gene to form a complex coding a TF; cryptochrome inhibits CLOCK production — CLOCK and BMAL1 proteins form the heterodimeric TF; PER–CRY inhibit its activity. error (watch line confirmed).

## Watch-list lines rejected (reason)
- none (all 5 physio-19 lines confirmed and recorded as errata)

## Open questions (location — options — recommendation)
- Fig. 19.5 caption — says the right-hand image ("chapeau") is ignored in the spoken answer, while the text puts CHAPEAU in the LEFT visual field. Options: (a) caption error (droite ↔ gauche), (b) "right" refers to a viewpoint not stated. The figure itself is garbled OCR, so it cannot settle this. Recommendation: no erratum; the lesson follows the text (left field → right hemisphere → not spoken).
- §19.4 Wada test — the book's "quelques secondes ou plusieurs minutes, selon que la parole est localisée ou pas du côté injecté" can be read in respective order (seconds if speech is on that side), which would be backwards. The lesson teaches the physiological reading (long arrest = speech hemisphere). Recommendation: no erratum (wording ambiguous rather than wrong).

## Third pass (blind solve of all new/reworded items)
solved: 12 — disagreements: 0
### Answer changes (id — BEFORE → AFTER quoted exactly — reason)
none
### Items reworded for clarity (id — why)
none
### Open questions
none
