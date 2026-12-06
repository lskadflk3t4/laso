# physio-20
checked: 18 items solved independently before looking at the keys (8 qcm, 4 tf, 2 order, 2 match; order steps and match right-hand sides shuffled by script; 2 cards and 1 calc read against the source), 1 calc recomputed with Python (80 × 0.5^(60/20) = 10.0 ng/mL; relative tol 0.02 → accepted 9.8–10.2). All stored qcm/tf keys and both order/match solutions matched my independent answers. The book prints no QCMs/exercises for this chapter (self-assessment is online only), so there was nothing to mirror. Match items checked: no two identical or equivalent right-hand answers (including new 0019).

## Answer-key changes   (for EACH: item id, question in a few words, BEFORE → AFTER quoted exactly, reason)
- none

## Calculation fixes
- none (0014: answer 10, unit ng/mL, tol 0.02, steps "80 → 40 → 20 → 10 ng/mL" all correct; the lesson has no worked numeric examples)

## Content fixes (lesson / keypoints / explanations vs source)
- §Temporal organisation, svg "Profil circadien schématique du cortisol plasmatique": the time axis was non-linear (11 h → 17 h spanned 120 px, 17 h → 03 h only 110 px, 03 h → 08 h 130 px) and the "minimum ≈ 3 h" label sat on top of the curve. Redrawn with a linear 24 h axis (20 px/h, ticks 11:00 … 11:00, language-neutral), minimum dot at 03:00, peak dot at 08:00 (inside 7–9 h), labels clear of the curve; same labels/caption, checked by rendering (fr and de).
- Derived items now say so in the explanation (fr/en/de) and carry `"derived": true`: 0008 (albumin = low-affinity carrier and SHBG → testosterone/oestradiol are general knowledge; flag added), 0010 (carrier dissociation and protein-synthesis steps; derived.md line confirmed), 0014 (original numerical example; derived.md line confirmed).
- Lesson, keypoints, summary and all other explanations otherwise checked against the source: no unsupported numbers, names or definitions found.

## Translation fixes
- none (English and German of the lesson, keypoints, summary and all items read in full against the French; no difference in meaning found)

## Coverage (items added: id — topic)
- 0019 — non-classical endocrine organs: liver → hepcidin, platelets → PDGF, lymphocytes → interleukins, gut → secretin, pineal → melatonin (match)
- 0020 — circadian rhythms: ~24 h period, internal clock vs environmental cues, cortisol follows ACTH, sharp rise at waking (qcm)
- 0021 — thyroid hormones: amino-acid derivative yet protein-bound like steroids (tf)
- 0022 — TRH vs TSH ("hormone thyréotrope") naming/size/site, linked to the new erratum (tf, derived)

## Errata added (where — error — correct version)
- §20.2 (peptide sizes) and Table 20.1 — TRH called "hormone thyréotrope" — that name denotes pituitary TSH (thyréostimuline); TRH = thyrolibérine, the hypothalamic tripeptide (kind error; same error already recorded for physio-21). Erratum callout added in §Chemical nature, right after the hormone-families tree that teaches "TRH: 3 amino acids".

## Watch-list lines rejected (reason)
- none (phase2_watch.md has no physio-20 lines; both derived.md lines, 0010 and 0014, confirmed)

## Open questions (location — options — recommendation)
- §20.5 — cortisol nadir "around 3 a.m."; many sources put the nadir nearer midnight (≈ 23 h–2 h) — options: add an "imprecise" erratum or keep — recommendation: keep (the book's figure supports it, values vary between studies; not checked online).
- §20.4 — RIA "now available for all hormones" is dated (routine labs now mostly use non-radioactive immunometric assays and LC-MS/MS for steroids) — options: add an "imprecise" erratum or keep — recommendation: keep (not wrong as written; the book itself mentions chemiluminescence and GC-MS; from memory, not checked online).

## Third pass (blind solve of all new/reworded items)
solved: 4 — disagreements: 0
### Answer changes (id — BEFORE → AFTER quoted exactly — reason)
- none
### Items reworded for clarity (id — why)
- none
### Open questions
- none
