# physio-01
checked: 36 items solved independently before looking at the key (19 qcm, 10 tf, 3 order, 7 match; order steps and match right-hand sides shuffled), 3 cards read against the source; 1 calc recomputed in Python (0024: 1 kg/day × 45 days = 45 kg, tol 0.02 relative → ±0.9 kg OK) plus the lesson figure 1 kg/day × 30 = 30 kg/month. The source has no answer key of its own (self-assessment is online only), so every key was checked against the course text and general knowledge. Both SVGs rendered and checked (planes; negative-feedback loop). Lesson read in full in fr, en and de.

## Answer-key changes   (for EACH: item id, question in a few words, BEFORE → AFTER quoted exactly, reason)
- none (all 36 stored keys matched my blind answers)
- physio-01-0022 option 0 (homeostasis history): key unchanged (true) but option reworded because of the new Cannon erratum. BEFORE "Le terme a été créé par Walter Cannon en 1932." / why "Vrai." → AFTER "Le mot a été forgé par Walter Cannon, qui l’a popularisé en 1932." / why "Vrai : Cannon a créé le mot dès 1926 et l’a popularisé en 1932 (le livre date l’invention de 1932)." Item now `derived: true` with the derived clause.

## Calculation fixes
- none (0024 = 45 kg confirmed)

## Content fixes (lesson / keypoints / explanations vs source)
- §4 timeline: "1932 Walter Cannon forge le mot" → "1926 … forge le mot" + new event "1932 Cannon popularise le concept (The Wisdom of the Body)"; erratum callout added after the timeline. Keypoint 8 changed the same way ("Cannon, 1932" → "forgé par Cannon en 1926 et popularisé en 1932").
- Phase 1 had silently corrected two book wordings without recording them: table 1.1 "Médian" (definition and examples are those of médial) → lesson says "Médial"; ventral cavity "cage thoracique" → lesson says "cavité thoracique". Teaching text kept; erratum callouts added next to the table and next to the cavity tree.
- §2 anatomical position: erratum callout added after the mnemonic (supination/pronation for lying postures is a dated usage); summary line "Supination = couché sur le dos ; pronation = couché sur le ventre." → "Couché sur le dos = décubitus dorsal (« supination » dans le livre) ; couché sur le ventre = décubitus ventral (« pronation »)." (en/de likewise).
- Derived clause ("Réponse déduite du cours (et des connaissances générales) (pas de corrigé dans le livre).", fr/en/de) appended to the explanations of 0015, 0024, 0032 (derived.md lines confirmed) and 0022; `derived: true` kept/added.

## Translation fixes
- Keypoint 7 (de): "Dorsale Höhle = Schädel- + Wirbelkanal" (read as "Schädelkanal") → "Schädelhöhle + Wirbelkanal".

## Coverage (items added: id — topic)
- physio-01-0040 — order: levels of organisation cell → tissue → organ → system → organism (learning objective had no item)
- physio-01-0041 — qcm: interactions between systems (kidney failure → arrhythmia), CO₂ via pulmonary artery, kidneys remove non-volatile waste, nervous/endocrine integration
- physio-01-0042 — tf: médial vs médian (derived; reinforces erratum)
- physio-01-0043 — qcm: electron microscopy (heavy metal), serial sections/3D, fluorescent antibodies, fixation vs staining

## Errata added (where — error — correct version)
- §1.3 anatomical position — lying on the back/front called "supination"/"pronation" — dated usage (CNRTL marks this sense obsolete; verified online); today these words mainly name forearm rotations, lying postures = décubitus dorsal/ventral (supine/prone) [imprecise]
- §1.3 table 1.1 — term labelled "Médian" with the definition/examples of medial ("bord médian du rein") — "médial"; "médian" = lying in the median plane [imprecise]
- §1.3 body cavities — ventral cavity made of the "cage thoracique" — thoracic cavity (the book's own fig. 1.3 says so); the rib cage is the bony wall [imprecise]
- §1.5 homeostasis — Cannon coined the word in 1932 — coined 1926 (developed 1929); 1932 = The Wisdom of the Body, which popularised it [imprecise; verified online: Wikipedia "Homeostasis" gives 1926; Wikipedia "Walter Bradford Cannon" dates the book to 1932; the 1929 paper (Physiological Reviews) is from memory]

## Watch-list lines rejected (reason)
- none (phase2_watch.md has no physio-01 lines; the three derived.md lines 0015, 0024, 0032 were confirmed)

## Open questions (location — options — recommendation)
- §1.5 Claude Bernard "1857" (kept) — sources date the milieu intérieur idea anywhere from 1849/1854–57 lectures to 1865/1878 publications — recommendation: leave, convention-dependent, no erratum.
- §1.2 paraffin section thickness "10–20 μm" (kept in lesson flow and summary) — routine paraffin sections for light microscopy are usually ~3–10 μm; 10–20 μm is more typical of cryostat sections — recommendation: leave (technique-dependent), or add an "imprecise" erratum if the coordinator wants it.
- §1.3 table 1.1 efferent example "vessels carrying blood away from the hypothalamus" (not used in the lesson) — likely the hypophyseal portal vessels; odd but not clearly wrong — recommendation: no erratum.
- §1.4 the question "Comment les aliments sont-ils ingérés ?" is listed among the respiratory-system questions (belongs to digestion; possibly a layout/conversion slip) — not taught under respiration in the lesson — recommendation: no erratum.

## Third pass (blind solve of all new/reworded items)
solved: 5 — disagreements: 0
### Answer changes (id — BEFORE → AFTER quoted exactly — reason)
None.
### Items reworded for clarity (id — why)
None.
### Open questions
None.
