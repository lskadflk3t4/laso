# physio-33
checked: 22 items solved independently (9 qcm, 7 tf, 2 order, 2 match, + 2 cards read against source; all keys agree), 9 calcs recomputed (+ Laplace 2T/r lesson example: 2×0.070/50 µm = 2.8 kPa ≈ 3 kPa OK; unit conversions kPa/cmH₂O/mmHg OK)

## Answer-key changes   (for EACH: item id, question in a few words, BEFORE → AFTER quoted exactly, reason)
- none

## Calculation fixes
- none (0001 6.3, 0003 2.0, 0004 4.8, 0011 0.9, 0012 1.25, 0017 0.3, 0019 2.5, 0022 50, 0025 0.8 all confirmed with Python; tolerances fine)

## Content fixes (lesson / keypoints / explanations vs source)
- §5 (pressures during the cycle) svg: volume curve returned to baseline at END of inspiration and alveolar pressure went negative then positive within inspiration, flat in expiration. Redrawn: volume peaks at end-inspiration and falls during expiration; PA negative throughout inspiration, positive throughout expiration, zero at both ends (label moved to avoid overlap).
- §11 flow–volume svg: fibrosis curve ended at the normal RV; source says RV is decreased in fibrosis → curve now ends beyond the normal RV mark; caption clarified (fr/en/de).
- §7 resistance svg: tick label "4" moved under the generation-4 marker.
- §10 PEF paragraph: "falls in obstructive, not in restrictive" softened to "little affected, or only in proportion to loss of volume" (book contradicts itself, see errata) (fr/en/de).
- §11 first paragraph: "60–70 % of VC" (a blend of text and figure legend) → "about 70 % of VC" as in the text; Poiseuille reminder now states both R ∝ 1/r⁴ and flow ∝ r⁴ (fr/en/de). Item 0024 why[1] aligned.
- §11 phase-4 paragraph: reworded causal chain (apices received less O₂ → N₂ less diluted) (fr/en/de).
- The 9 `derived` calc items: added "Réponse déduite du cours (pas de corrigé dans le livre)." to explain (fr/en/de). The chapter has no printed QCMs/exercises (self-test is online only), so there is no book key to compare with and no originality conflict.

## Translation fixes
- none

## Coverage (items added: id — topic)
- physio-33-0032 — resting respiratory rate by age (qcm)
- physio-33-0033 — TLC from VT + IRV + FRC (calc, own numbers)
- physio-33-0034 — definition of IRV (card; erratum topic)
- physio-33-0035 — Starling balance and absence of pleural fluid (tf)
- physio-33-0036 — relaxation volume, lung vs chest-wall recoil (qcm)
- physio-33-0037 — Poiseuille, radius halved → resistance ×16 (calc; erratum topic)
- physio-33-0038 — phase 4 gas richer in N₂ (tf; erratum topic)
- physio-33-0039 — ventilatory tests ↔ what they measure (match)
- physio-33-0040 — normal values: MVV by age/sex, FEV₁ at 60, PEF unit, female VC (qcm)
- physio-33-0041 — rapid shallow breathing: rate, not tidal volume, raises resistive work (tf; erratum topic)
- physio-33-0042 — surfactant molecular orientation and hysteresis (qcm)

## Errata added (where — error — correct version)
- §33.2 + its summary — IRV defined relative to "vital capacity" — relative to TLC (as in the book's own Box 33.1). kind imprecise
- Key-concepts list — most airway resistance in the upper airways — text says upper airways ≈ 1/3, tracheobronchial tree 2/3. kind inconsistency
- §33.4 (around fig. 33.8) — extra resistive work with shallower breaths attributed to "increase in tidal volume" — it is the increase in rate; tidal volume falls. kind error (not on the watch list)
- §33.5 PEF — "not decreased in restrictive disease" vs "peak flow reduced in fibrosis" a few paragraphs later. kind inconsistency
- §33.5 Poiseuille reminder — flow "inversely" proportional to r⁴ — flow ∝ r⁴, resistance ∝ 1/r⁴. kind error
- §33.5 text vs legend of fig. 33.12 — effort independence below ~70 % of VC vs 60–70 % of TLC. kind inconsistency (not on the watch list)
- §33.5 closing volume — apical gas said to have a LOWER N₂ content, yet used to explain the rise — higher N₂ content. kind error
Each has a matching erratum callout in the section where the topic is taught.

## Watch-list lines rejected (reason)
- Box 33.1 equations "CPT = CRE + CI" and "CV = CI + CRF": they exist only inside `<!-- picture text -->` blocks (equations rendered as images, OCR). Per the physiology rule, no erratum recorded from picture text alone ("CRE" is almost certainly OCR for CRF). The lesson teaches the correct relations (CPT = CRF + CI; CV = CI + VRE). See open question.

## Open questions (location — options — recommendation)
- Box 33.1 equation [5], OCR reads "CV = CI + CRF" — (a) genuine misprint in the book (CI + CRF is the TLC; correct is CV = CI + VRE), (b) OCR artefact. An OCR confusion VRE→CRF is unlikely, so (a) is probable, but it cannot be confirmed from the text file. Recommendation: check the printed page 540; if it really prints CV = CI + CRF, add an erratum (kind error) with a callout after the equation list in section 2.
- Facts possibly dated: none relied on; no current values added (nothing verified online, nothing needed).

## Third pass (blind solve of all new/reworded items)
solved: 10 — disagreements: 0
### Answer changes (id — BEFORE → AFTER quoted exactly — reason)
none
### Items reworded for clarity (id — why)
none
### Open questions
none
