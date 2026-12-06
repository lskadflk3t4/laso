# physio-35
checked: 22 items solved independently before looking at the key (6 qcm, 8 tf, 3 order, 2 match; order steps and match right-hand sides shuffled by script), 2 cards read against the source; 1 calc recomputed in Python (0016: 7 × 3 = 21 L/min, tol 0.01 relative → 20.79–21.21, OK) plus every number in the lesson (mmHg↔kPa: 159 → 21.2, 60 → 8.0, 40 → 5.33, 100 → 13.3, 200 → 26.7, 760 → 101.3; gas mixtures sum to 100 %; 20 L·kg⁻¹·min⁻¹ = 2 000 mL/100 g/min; PIO₂ air 0.2095 × 760 = 159 mmHg). The source has no answer key of its own (self-assessment is online only), so every key was checked against the course text. Source read in full (305 lines, to the end); lesson, keypoints and items read in full in fr, en and de; the four SVGs checked against the text. All 22 blind answers matched the stored keys. No match item has duplicate or equivalent right-hand answers.

## Answer-key changes   (for EACH: item id, question in a few words, BEFORE → AFTER quoted exactly, reason)
- none (all 22 stored keys matched my blind answers)

## Calculation fixes
- none (0016 = 21 L/min confirmed). Derived clause appended to its explanation (fr "Réponse déduite du cours (exemple chiffré original, pas de corrigé dans le livre).", en/de likewise); `derived: true` kept (derived.md line confirmed).

## Content fixes (lesson / keypoints / explanations vs source)
- §6 "Schéma général du contrôle de la ventilation" SVG: the blood-gas feedback line ("PaCO₂, PaO₂, pH en retour") ended at the box labelled "Étirement (−)", and the chemoreceptor box received no feedback. Swapped the two labels (data-k "chemo" ↔ "str") so the blood-gas feedback now goes to the chemoreceptors; both boxes still feed the generator.
- 5 erratum callouts added where the topics are taught (see Errata). Phase 1 had silently taught C3–C5, premotor DRG/VRG neurons, automatic eupnoea and "trachea, bronchi, bronchioles" without recording the book's wording; the teaching text is kept and the book's statements are now visible in the callouts.

## Translation fixes
- §4 Hering–Breuer paragraph (de): "Er wirkt vor allem bei Belastung" stated as fact, while fr "interviendrait" / en "would act" (source: "on pense que…") are hedged → "Er wirkt vermutlich vor allem bei Belastung".

## Coverage (items added: id — topic)
- physio-35-0023 — qcm: deflation reflex (shortens expiration, newborn FRC), abdominal pain → apnoea, prolonged pain → rapid shallow breathing (false option: slow and deep), water in larynx → prolonged apnoea (no item covered pain, deflation reflex or laryngeal apnoea)
- physio-35-0024 — tf: DRG neurons are premotor, not the motor neurons of the diaphragm (derived; reinforces erratum 2)
- physio-35-0025 — qcm: carotid-body interactions (CO₂ response ↑ in acidosis / ↓ in alkalosis, hypercapnia amplifies hypoxic response, little adaptation, pure O₂ reduces firing)
- physio-35-0026 — tf: eupnoea is automatic, not voluntary (derived; reinforces erratum 3)

## Errata added (where — error — correct version)
- §35.2, caption of fig. 35.1 — phrenic nerves from C5–C7 — C3–C5 (mainly C4), as the book's own text says [inconsistency]
- §35.2 DRG/VRG (and section summary) — neurons of both groups called "motor neurons of the upper airways" — they are premotor ("upper respiratory motor") medullary neurons driving spinal motor neurons via bulbospinal fibres, as the next paragraph says; only the nucleus ambiguus part of the VRG supplies larynx/pharynx [imprecise]
- §35.2 summary — eupnoea "under voluntary control" — automatic (book's own text), only modifiable voluntarily [inconsistency]
- §35.3 Hering–Breuer — trachea, bronchi and bronchioles called "upper airways" — upper airways = nose, pharynx, larynx; the stretch receptors are in tracheobronchial smooth muscle [imprecise]
- §35.3, caption of fig. 35.3 (cough) — glottis closed by vagal "afferents" — closure is motor, via vagal efferents (laryngeal nerve); afferents carry the irritant signal [imprecise] (caption prose, not the OCR picture-text block)

## Watch-list lines rejected (reason)
- none (all three phase2_watch.md lines for physio-35 confirmed and recorded as errata 1–3; the derived.md line for 0016 confirmed)

## Open questions (location — options — recommendation)
- §35.5 summary, "a modest reduction (< 5 %) of the partial pressure of oxygen has little effect" — unclear what the 5 % refers to (the book's own example, 15 % O₂ instead of 21 %, is a 6-point drop in FIO₂ and ~30 % drop in PO₂ and still has little effect) — options: leave / add an "imprecise" erratum — recommendation: leave (the lesson teaches the 8 kPa threshold and the 15 % O₂ example, not the "< 5 %").
- §35.4 carotid body size "about 7 × 5 mm" (kept in the lesson) — anatomy texts usually give a few mm (from memory, not verified online) — recommendation: leave, no erratum.
- Caption of fig. 35.6b, "normal pH (7.35)" — normal arterial pH is 7.40 (7.35 is the lower limit); experimental figure value, not used in the lesson — recommendation: no erratum.
- Caption of fig. 35.11, "6.5 kPa (50 mmHg)" — 50 mmHg = 6.7 kPa; rounding only — recommendation: no erratum.

## Third pass (blind solve of all new/reworded items)
solved: 4 — disagreements: 0
### Answer changes (id — BEFORE → AFTER quoted exactly — reason)
- none
### Items reworded for clarity (id — why)
- none
### Open questions
- none (blind-solve doubt on physio-35-0023 opt 4 « apnée prolongée » settled by source : « Si de l'eau est aspirée dans le larynx, il se produit une apnée prolongée » → stored True correct; note source summary line « eupnée est sous contrôle volontaire » contradicts main text (automatic) — physio-35-0026 follows main text, stored False)
