# physio-32
checked: 22 items solved independently (9 qcm, 6 tf, 3 match and 1 order solved blind with shuffled options, + 3 cards read against the source; all stored keys agree), 5 calcs recomputed with Python (+ lesson worked examples: BTPS 1.075 ≈ 1.08 L, STPD 0.898 ≈ 0.90 L, Henry O₂ 0.225 × 13.3 ≈ 3 mL, CO₂ 30.6 mL → 1.37 mmol/L — all OK; book's own examples 1.103 L, 0.89 L, 27.2 mL, 1.2 mmol/L and the kPa/mmHg pairs of table 32.1 also recomputed, consistent)

## Answer-key changes   (for EACH: item id, question in a few words, BEFORE → AFTER quoted exactly, reason)
- none (the 0007 answer changed only because its numbers were replaced, see Calculation fixes)

## Calculation fixes
- physio-32-0007 (BTPS conversion): not wrong (0.552 confirmed), but its data (20 °C, PH₂O 2.0 kPa) sat too close to the book's own worked example (1 L, 20 °C, 100 kPa, 2 kPa). Rewritten in place with new numbers: 0.60 L, 18 °C, PB 99 kPa, PH₂O 1.5 kPa → answer `0.552` → `0.672` (0.60 × 310/291 × 97.5/92.8 = 0.6715); steps and "about 12 % larger" updated fr/en/de.
- 0008 1.78 (1.785), 0010 2.7, 0011 1.14, 0013 0.85 confirmed; tolerances fine.

## Content fixes (lesson / keypoints / explanations vs source)
- §6 upper airways paragraph: "communicates with the larynx through the glottis" replaced by "opens below into the laryngeal inlet, guarded by the epiglottis" (fr/en/de); the book's wording is kept visible in a new erratum callout.
- §7 svg (bronchial wall): three leader lines started in the wrong place (adventitia leader started outside the drawing; "smooth muscle" leader ended in the epithelium ring). Start points moved into the correct rings.
- §5 formula block: expr contained French words ("éliminé", "absorbé") shown in all languages → `R = V̇CO₂ / V̇O₂` with trilingual symbol legend.
- The 5 `derived` calc items (0007, 0008, 0010, 0011, 0013): added "Réponse déduite du cours (pas de corrigé dans le livre)." to explain (fr/en/de). The chapter prints no QCMs or exercises (self-test is online only), so there is no book key to compare with.

## Translation fixes
- §1 symbols table (de): "Leitfähigkeit" (conductivity) → "Leitwert (Conductance)" for conductance G.

## Coverage (items added: id — topic)
- physio-32-0028 — non-respiratory lung functions vs internal respiration (qcm)
- physio-32-0029 — Dalton: PO₂ of humidified inspired air at PB 95 kPa (calc, own numbers)
- physio-32-0030 — ambient PH₂O from relative humidity (calc, own numbers)
- physio-32-0031 — airway segments ↔ generation numbers (match)
- physio-32-0032 — upper airways: turbinates, olfactory epithelium, larynx, trachea = lower airway (qcm)
- physio-32-0033 — Graham's law, square-root dependence (tf; erratum topic)
- physio-32-0034 — cartilage and smooth muscle along the tree, incl. alveolar ducts (qcm; erratum topic)
- physio-32-0035 — pleurae, pleural fluid, effusion vs pneumothorax, mediastinum (qcm)
- physio-32-0036 — tachykinins, vagal afferents, α receptors, vagal effects on vessels/mucus (qcm)
- physio-32-0037 — solubility ranking N₂ < O₂ < CO₂ (order)
- physio-32-0038 — extent of the bronchial circulation (card)

## Errata added (where — error — correct version)
Each has a matching erratum callout in the section where the topic is taught.
- §32.2 Graham's law — diffusion rate "inversely proportional to molecular mass" — inversely proportional to the square root of molar mass. kind imprecise (watch list, confirmed)
- §32.2 gas flow — gases and liquids "are both liquids" — both are fluids (mistranslation). kind error (not on the watch list)
- §32.2 Avogadro's number 6.0232 × 10²³ — old value; 6.02214076 × 10²³ mol⁻¹ (exact since the 2019 SI). kind imprecise (not on the watch list; value from memory, not checked online)
- §32.2 / Box 32.2 / Table 32.1 — saturated vapour pressure at 37 °C given as 6.2, 6 and 6.3 kPa — 47 mmHg = 6.27 kPa ≈ 6.3. kind inconsistency (not on the watch list)
- §32.3 pharynx–larynx — opening guarded by the epiglottis called "glottis" — it is the laryngeal inlet; the glottis is the vocal-fold level inside the larynx. kind imprecise (not on the watch list)
- §32.3 text vs Table 32.2 — bronchioles = generations 12–19 (text) vs 12–15 + terminal 16 + respiratory 17–19 (table). kind inconsistency (watch list, confirmed; table version taught)
- §32.3 text vs Table 32.2 — smooth muscle present down to alveolar ducts (text) vs "0" for ducts (table) — text is right. kind inconsistency (not on the watch list)
- §32.3 "pores de Köhn" — spelling is Kohn. kind imprecise (watch list, confirmed as a minor spelling erratum)
- §32.3 pleurae said to join at the apex and base of the lungs — they are continuous at the hilum / pulmonary ligament. kind error (not on the watch list)
- §32.3 pleural fluid drained by lymphatics under the visceral pleura — current view: mainly via lymphatic stomata of the parietal pleura. kind imprecise (not on the watch list; from memory — a web search returned relevant sources (StatPearls, ERJ review) but no readable text, so not verified online)

## Watch-list lines rejected (reason)
- none (all three physio-32 lines confirmed)

## Open questions (location — options — recommendation)
- Box 32.2, STPD worked example — the book says "same ambient temperature and pressure as the previous example" (which was 20 °C = 293 K), but the formula image appears to use 298 K and gives 0.89 L (with 293 K it would be 0.90 L). The numbers exist only inside a `<!-- picture text -->` block (garbled OCR), so no erratum was recorded. Options: (a) genuine slip in the book (298 instead of 293), (b) OCR artefact. Recommendation: check the printed page 529; if it prints 298, add an erratum (kind inconsistency) with a callout after the STPD formula in section 4 of the lesson.
- Box 32.2 title says "BTPS → STPD" while its content converts ATP → BTPS and ATP → STPD; purely a heading issue, not recorded.
- §32.2 respiratory quotient — the book uses "quotient respiratoire (R)" for the ratio measured at the mouth and "quotient respiratoire métabolique (QR)" for the tissue value (English: respiratory exchange ratio vs respiratory quotient). Left as is, since French usage accepts both; no erratum.
- Facts possibly dated: Avogadro constant and pleural drainage, as stated above (both from memory).

## Third pass (blind solve of all new/reworded items)
solved: 11 — disagreements: 1
### Answer changes (id — BEFORE → AFTER quoted exactly — reason)
- physio-32-0029 — answer unchanged (18.6 kPa); tolerance `"tol": 0.02` → `"tol": 0.1` — the exact product 0.21 × 88.8 = 18.648 kPa fell outside the stored tolerance, so an unrounded (or 18.65) answer was marked wrong. Steps now show "= 18,648 ≈ 18,6 kPa" (fr/en/de).
### Items reworded for clarity (id — why)
- none
### Open questions
- physio-32-0007 — the prompt does not give PH₂O at 37 °C (the book itself uses 6.2, 6 and 6.3 kPa); with 6.3 the result is 0.672 L and the stored answer agrees within tolerance, so left unchanged.
- (coordinator) physio-32-0029: tolerance restored to 0.02 — the app applies tol as a relative margin, so 18.648 is accepted; the blind-check script had wrongly treated it as absolute (script fixed).
- (coordinator) physio-32-0007: prompt now gives PH₂O at 37 °C (6.2 kPa), which the BTPS conversion needs; answer 0.672 L unchanged.
