# biophysique-23
checked: 34 items solved independently (10 qcm, 3 tf, 3 card, 1 order, 4 match, 13 calc). All 34 Phase-1 keys matched my blind answers. 13 calcs recomputed with Python, plus 2 new ones, plus every worked number in the lesson and the book's corrections (Larmor 42.6 MHz/T, Boltzmann ratio 1.0000066 at 1 T, 25 ns / 2×10⁶ oscillations, runners 0.99⁶⁰ = 0.547 ≈ 55 %, D = 77–2560 s, 8 cm/256 = 0.31 mm, ex. 23-1 to 23-5: 176 neV, 0.129, 467 ms, 60.8 ms, 2.59×10⁶ cycles).

## Answer-key changes
- biophysique-23-0007 (rewritten for originality: the old statement mirrored book exercise 23-2, about temperature and signal). Statement was "Une augmentation de la température de l'échantillon augmente l'intensité du signal RMN." → now "À température égale, un aimant de 3 T donne une aimantation d'équilibre M₀ environ deux fois plus grande… ; à champ égal, refroidir l'échantillon augmente M₀." Answer "False" → "True".
- biophysique-23-0018 (rewritten for originality: it used the same ratios as book exercise 23-3, delay/T1 = 0.5 and delay/T2* = 0.5, and so gave the same result). Answer "0.129" → "0.374" (new data: T1 = 800 ms, 200 ms, T2* = 25 ms, 10 ms). tol 0.04 → 0.03.
- biophysique-23-0032 (statement rewritten because of the ATP erratum). "un effort musculaire fait monter le pic du phosphate inorganique et baisser ceux de l'ATP" (key True, which followed the book's error) → "le pic de la phosphocréatine baisse et celui du phosphate inorganique monte, tandis que les pics de l'ATP restent à peu près stables". Key is still True.
- biophysique-23-0033 option 0: "Le pacemaker est une contre-indication formelle." → "Un pacemaker classique (non compatible IRM) contre-indique l'examen." Key is unchanged, [0, 1, 3, 4].
- No Phase-1 key was wrong.

## Calculation fixes
- none. All Phase-1 calc answers, tolerances and steps are correct. 0018 changed for originality only (see above).
- Marked `derived: true` with the fr/en/de clause: 0002, 0004, 0005, 0010, 0011, 0017, 0018, 0019, 0020, 0024, 0025, 0026, 0029 (these use made-up numbers and have no worked answer in the book), and 0032 (general knowledge). Explanation of 0017 now says the STIR/fat-suppression remark is outside the book.

## Content fixes (lesson / keypoints / explanations vs source)
- §Relaxation table: changed "eau liquide ≈ 250 ms" to "eau pure / LCR : de l'ordre de la seconde" and added an erratum callout.
- §Spectrométrie: the teaching text now says that PCr falls, Pi rises and ATP stays almost constant, and an erratum callout was added.
- §Risques: the pacemaker row now says "contraindication for a conventional pacemaker; MR-conditional models exist", and an erratum callout was added. The advantages/drawbacks table, keypoint 14, summary line 14 and card 0034 now say "pacemaker non compatible IRM".
- §Appareil: added an erratum callout saying the 0.5–4 T field range is outdated.
- Added an erratum callout for "Corrigé 23-3" (the entry existed but had no callout) next to the IR formula.

## Translation fixes
- none (en/de checked against fr for all items and the lesson blocks I edited; terminology is correct).

## Coverage (items added: id — topic)
- biophysique-23-0035 — number of precession turns during TE (the second part of book exercise 23-5 had no item; new numbers: 1.5 T, 20 ms → 1.28×10⁶) (calc, derived)
- biophysique-23-0036 — Boltzmann population excess at 3 T, 310 K ≈ 19.8 ppm (calc, derived)

## Errata added (where — error — correct version)
- § Relaxation transversale — liquid water T2 ≈ 250 ms — pure water T2 ≈ 2–3 s, CSF ≈ 1–2 s; a few hundred ms is the value for tissue water (imprecise; from memory).
- § Spectrométrie RMN in vivo — the ATP peaks fall during exercise — PCr falls, Pi rises, ATP stays nearly constant (error; established physiology, a web search was consistent with this).
- § Risques / Conclusion — every pacemaker is an absolute contraindication — outdated: MR-conditional pacemakers since 2011 (imprecise/outdated; checked online: FDA approved Medtronic's MR-conditional pacemaker in Feb 2011).
- § Réalisation du champ principal — fields of 0.5–4 T — outdated: 1.5/3 T is now routine and 7 T has been cleared for clinical use since 2017 (checked online: FDA cleared Siemens Magnetom Terra in Oct 2017).
- Existing "Corrigé 23-3" entry: kind changed from `key` to `inconsistency` (the final key 0.129 is right; only the intermediate 0.123 is a typo for 0.213), the fix text was reworded, and the missing callout was added.

## Errata removed (where — why)
- none. Checked and kept: FT linewidth ∝ T2 (it is ∝ 1/T2); 2·TE echo exponent 5TE/2T2 and "TR bref ainsi que T2"; white/grey matter water content swapped (Table 23-III); T1 at 2 T column inconsistent (Table 23-IV); gradient written as a transverse field with modulus √(B₀²+(ix)²); Corrigé 23-1 "400 000 times" (the real factor is 7.7×10⁷, recomputed).

## Watch-list lines rejected (reason)
- none (no lines for this slug in phase2_watch.md or derived.md).

## Open questions (location — options — recommendation)
- Table 23-I abundance column: the source has "100000" for ²³Na and "93000" for ³¹P (both are really 100 %). This is probably conversion noise, so I did not record an erratum. The lesson table does not give these abundances. Recommendation: leave as is.
- BOLD: the book says deoxy-Hb "increases B₀ locally". The lesson says "perturbs the local field", which is more accurate, and I added no erratum because the statement is loose but not false (paramagnetic = positive susceptibility). Options: leave it / add an `imprecise` erratum. Recommendation: leave it.

## Third pass (blind solve of all new/reworded items)
solved: 6 — disagreements: 0
### Answer changes (id — BEFORE → AFTER quoted exactly — reason)
none
### Items reworded for clarity (id — why)
none
### Open questions
none
