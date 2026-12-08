# biophysique-22
checked: 42 items solved independently (qcm/tf/order/match solved blind, order/match shuffled; cards checked), 17 calcs recomputed (+1 added) plus lesson numbers: os/tissue μ ratios, fog 0.12 DO → 24 %, PDS/PDL examples, HU scale, 22-2 exact contrast 0.0130

## Answer-key changes
- none (all 42 stored keys matched my blind answers). One option was rewritten because its content was outdated:
  - biophysique-22-0040 (risks and protection), option D: "Hors urgence, on examine une femme en âge de procréer dans les 10 jours suivant les règles." → "Avant un examen exposant le pelvis, on s’assure qu’une femme en âge de procréer n’est pas enceinte." Key unchanged (true). Its `why` now points to the new ten-day-rule erratum.

## Calculation fixes
- none. All item calcs are correct: 0002 = 2.25, 0004 = 10 mA·s, 0005 = 0.444, 0007 = 13.5 %, 0008 = 0.075, 0009 = 0.067, 0019 = 6.0 cm, 0020 = 12 %, 0022 = 75.9 %, 0023 = 0.3 mm, 0028 = 0.25, 0031 = 60 HU, 0032 = 0.247 cm⁻¹, 0035 = 64 800, 0038 = 0.204 mSv, 0039 = 5.4 mSv.

## Content fixes (lesson / keypoints / explanations vs source)
- SVG "Agrandissement et pénombre" (large-focus panel): the rays did not pass through the object's edges. They are redrawn with exact geometry (focus ends → object edges → film), and the right "pénombre" label now sits under the right penumbra.
- §8 generations table, "Actuels" row: now marked "selon le livre … (voir l’erratum)".
- §9 protection tree: the ten-day-rule leaf now teaches the current practice (rule out pregnancy) and keeps the book's statement in brackets.

## Translation fixes
- none needed. An automated check found no fr/en/de number mismatches beyond decimal-format artefacts, and spot checks showed the meaning matches.

## Coverage (items added: id — topic)
- biophysique-22-0043 — CT principle ln(I₀/I) = ∫μ dl, windowing (narrow vs 0–1000 HU), scatter, superposition
- biophysique-22-0044 — film grain size vs sensitivity
- biophysique-22-0045 — reading plain films: edge images, end-on bronchus ring, silhouette sign
- biophysique-22-0046 — calc: flux ∝ i·U² with combined kV and mA change (= 2.16)
- biophysique-22-0047 — a uniform interposed layer leaves radiant contrast unchanged in theory, but scatter lowers it
- biophysique-22-0048 — staff radiation protection (extremity limit, scatter, direct beam, dosimeter, interventional)
- biophysique-22-0049 — Nobel 1979 Hounsfield/Cormack (derived; the book says 1980)
- biophysique-22-0050 — card: why characteristic radiation matters little

## Errata added (where — error — correct version)
- § Contraste de l’image radiante vs § Origine du contraste (inconsistency). The book says hard rays (100–130 kV) are used especially for bone radiographs, while its own classification gives soft rays for small bones, 60–70 kV for large bones and hard rays for the chest. Correct version: keep the classification; high voltage is mainly for the chest. Callout added in §2.
- § Tomodensitométrie, Systèmes de détection (error/outdated). The book describes current scanners as several complete fixed detector rings with a rotating tube, up to 64 rows, 750 ms per rotation and mostly xenon detectors. Correct version: multi-row scanners use third-generation geometry, with the detector arc rotating with the tube. Current figures are up to 256–320 rows, rotation about 0.25–0.35 s, and solid-state detectors. Callout added in §8.
  - The third-generation geometry was checked online: a Philips "Development of CT imaging" PDF says third-generation CTs are standard today.
  - The row counts, rotation times and detector type are from memory, not checked online.
- § Risques pour les patients (imprecise/outdated). The book says that, outside emergencies, women of childbearing age should be examined within 10 days after menstruation. Correct version: this ten-day rule has been abandoned for most examinations (ICRP 84) in favour of the 28-day rule and asking about possible pregnancy. Some departments keep the ten-day rule for high-dose pelvic examinations. Checked online on the IAEA "Radiation protection of pregnant women in radiology" page; the ICRP 84 attribution is from memory. Callout added in §9.
- Two existing errata had no callout, so callouts were added where the topic is taught:
  - Corrigé 22-1 (lead screen, low-energy photons are the most attenuated): callout in §0.
  - Corrigé 22-2 (approximate contrast formula cited under the wrong equation number): callout in §1.

## Errata removed (where — why)
- none. All 6 existing errata were checked and kept:
  - kV/keV and voltage-range inconsistency: a real conflict in the source; Ex. 22-4 gives 75 keV for 125 kV, against the one-third rule.
  - Bone "Z moyen 20" vs effective Z ≈ 13–14: correct.
  - Nobel 1980 → 1979: correct (from memory, well established).
  - PDL example 0.02 × 45 × 0.017 = 0.0153, not 0.15: verified in Python. EPDL values match the usual mSv/(mGy·cm) coefficients (from memory), so 900 mGy·cm × 0.017 ≈ 15 mSv.
  - Corrigé 22-1 reasoning (the text sentence is unambiguous, not OCR noise).
  - Corrigé 22-2 equation-number slip.

## Watch-list lines rejected (reason)
- none (no lines for this slug in phase2_watch.md or derived.md)

## Open questions (location — options — recommendation)
- Ex. 22-1 worked answer: the OCR shows the transmission law as "e–yE 3", which could be the book's e^(−yE³) (physically wrong) or a garbled e^(−y/E³). The erratum is based only on the plain-text sentence about which photons are attenuated, not on the formula. Recommendation: leave as is.

## Third pass (blind solve of all new/reworded items)
solved: 8 — disagreements: 1
### Answer changes (id — BEFORE → AFTER quoted exactly — reason)
none
### Items reworded for clarity (id — why)
- biophysique-22-0045 — option 1 said « fin anneau clair »; in French radiology « clair » means radiolucent (dark), while the book says « mince anneau blanc ». Reworded to « fin anneau blanc (opaque) » (fr/en/de) and why updated; answer [0, 1, 3, 4] unchanged.
### Open questions
none
