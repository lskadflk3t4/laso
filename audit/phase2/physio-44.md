# physio-44
checked: 53 items solved independently (31 qcm, 7 tf, 7 match, 4 order — match/order shuffled; 4 calcs re-solved) + 7 cards reviewed; 4 calcs recomputed in Python (0024 = 0.5, 0030 = 90.9 → 91 %, 0042 = 60 µmol, 0049 = 9.9 L) plus the lesson's worked numbers (aspirin ion trapping 10⁻² / 99 % / ≈ 3 160; teeth 32 = 4 types, 16 per jaw, 20 milk teeth; salivary shares 25 + 70 + 5 %; small-bowel lengths 0.25 + 1.5 + 2.5 m ≈ 4 m; water inputs 9.25 L vs 9–10 L, absorbed 7.4–10 L; faeces 30–50 + 70–100 = 100–150 g, scale 85 + 40 = 125 g; BER 20 s → 3/min; 0.6 kPa = 4.5 mmHg; H⁺ gradient pH 1 vs 7.4 ≈ 2.5 × 10⁶)

Note: this chapter has no QCMs/exercises in the source (self-assessment is online only), so every answer is derived from the course text; no item could mirror a book question, and no worked example in the book has numbers that an item reuses.

## Answer-key changes   (for EACH: item id, question in a few words, BEFORE → AFTER quoted exactly, reason)
- none (all 53 stored keys matched my blind answers)

## Calculation fixes
- physio-44-0049 (water balance) explain: "Plus de 99 % de l'eau entrant dans la lumière est réabsorbée" → "Environ 99 % … (9,9 sur 10 L)" (fr/en/de): 9.9/10 is exactly 99 %, not more. Answer 9.9 L, tol 0.01 unchanged.
- All other answers/tolerances/units verified (relative tol: 0030 accepts 89.2–92.8, no distractor value inside).

## Content fixes (lesson / keypoints / explanations vs source)
- physio-44-0038 (match): two right-hand answers were both "Trypsine" (chymotrypsinogen and procolipase). 4th pair replaced: "Procolipase → Trypsine" → "α-amylase pancréatique → Aucun activateur : sécrétée déjà active"; prompt now "Associez chaque enzyme (ou son précurseur) à ce qui l'active"; explain updated. Same course point (activation cascade), all right-hand answers distinct.
- physio-44-0014 option 4: "Après gastrectomie totale, la B12 doit être donnée par voie intramusculaire" (why: "la voie orale ne marche plus") → "… des injections intramusculaires de B12 à vie compensent la perte du facteur intrinsèque"; why notes high-dose oral B12 is also used. Key unchanged (true). Reason: "doit" / "oral route no longer works" overstated.
- physio-44-0020 (match): left "Ranitidine" → "Cimétidine" (ranitidine suspended in the EU since 2020, see errata); explain notes it. physio-44-0009 explain: "(ranitidine, oméprazole)" → "(anti-H2, oméprazole)".
- physio-44-0015 option 4 fr spelling "renouvelent" → "renouvellent".
- Lesson §3 (swallowing) paragraph: soft palate now raised by the levator veli palatini with the superior constrictor closing from behind (book's version kept in an erratum callout).
- Lesson §13 aqueous component: "légèrement hypertonique" → isotonic with plasma in the teaching text; the trap callout no longer repeats "slightly hypertonic"; book statement kept in an erratum callout.
- Lesson §3 GORD treatment, §7 drug table: ranitidine and the one-week triple therapy flagged as outdated (table cells reworded, erratum callout added).
- Lesson §18 coeliac table: "(blé, seigle, avoine, orge)" → "(blé, seigle, orge ; l'avoine pure est le plus souvent tolérée)".
- Phase 1 had silently corrected four book errors (left coeliac artery, epiglottis wording, Laplace relation, "duodenal cells" for fat absorption) and turned the housekeeping mix-up into a plain trap callout: errata + erratum callouts added (trap callout in §19 converted to erratum).
- Derived clause ("Réponse déduite du cours (pas de corrigé dans le livre).", fr/en/de) appended to the 4 existing derived items (0024, 0030, 0042, 0049) and to new derived items 0062, 0067.

## Translation fixes
- none needed (lesson, keypoints, summary and all items read in fr/en/de; medical terms agree, numbers identical). New/edited strings written in all three languages.

## Coverage (items added: id — topic)
- physio-44-0061 — qcm: stomach volume, three muscle layers, circular-layer thickness, cardiac glands, gastric arteries (coeliac trunk)
- physio-44-0062 — tf: Laplace — at equal pressure, tension rises with radius (reinforces erratum; derived)
- physio-44-0063 — qcm: villus piston/pendular movements, 6-day renewal, methotrexate, ileocolic sphincter
- physio-44-0064 — qcm: innervation of the large intestine and anal sphincters
- physio-44-0065 — tf: gastric juice Na⁺/H⁺ vs secretion rate, K⁺ and hypokalaemia
- physio-44-0066 — qcm: salivary flow rates (0.5 → 7 mL/min), pH 6.2 → 7.4, always hypotonic, minor glands
- physio-44-0067 — tf: housekeeping contractions ≠ colonic mass movements (reinforces erratum; derived)
- physio-44-0068 — qcm: fat (≈ 80 g/d, jejunum), bile-salt recycling, short-chain FA, vitamin C, fat-soluble vitamins
- physio-44-0069 — tf: pepsins are endopeptidases active below pH 3

## Errata added (where — error — correct version)
- §44.3 gastric blood supply — gastric arteries from a "left coeliac artery" — coeliac trunk (left gastric) + common hepatic + splenic [error; watch list confirmed]
- §44.2 swallowing — epiglottis covers "the opening of the nasopharynx into the trachea" — it covers the laryngeal inlet; the soft palate closes the nasopharynx [error; watch list confirmed]
- §44.2 swallowing — superior constrictor lifts the soft palate — levator veli palatini raises it, superior constrictor seals from behind and starts peristalsis [imprecise; not on watch list; general anatomy from memory]
- §44.6 storage function — "at a given pressure, wall tension falls with radius" — inverted: T = P·r/2; at given tension, P = 2T/r falls with radius [error; not on watch list; recomputed]
- §44.9 aqueous component — duct fluid "slightly hypertonic" — pancreatic juice is classically isotonic with plasma at all flow rates [imprecise; watch list confirmed for this half; from memory, not checked online]
- §44.11 rectum vs fig. 44.40 caption — sympathetic contracts (text) vs relaxes (caption) the internal sphincter — text is right [inconsistency; watch list confirmed; the caption is a real caption, not OCR picture text]
- Key terms, large intestine — "housekeeping contractions" several times a day in the colon — that is the small-bowel MMC; colon = mass movements [error; watch list confirmed]
- §44.10 fats — micelle lipids diffuse "into duodenal cells" while fat absorption is mainly jejunal — enterocytes, mainly jejunal [inconsistency; watch list confirmed]
- §44.2 / §44.5 — ranitidine presented as a current H2 antagonist — EMA recommended suspension of all ranitidine medicines in the EU on 30 April 2020 (NDMA) [imprecise/outdated; VERIFIED ONLINE, EMA news page "Suspension of ranitidine medicines in the EU", 2026-12-06]
- §44.5 — H. pylori triple therapy with one week of PPI — Maastricht VI/Florence 2022: 14-day regimens; clarithromycin triple only if resistance < 15 %, else bismuth quadruple or concomitant [imprecise/outdated; VERIFIED ONLINE, PMC10502504 table summarising Maastricht VI, 2026-12-06]
- §44.10 coeliac disease — oats listed with wheat, rye, barley — oats contain avenin; pure uncontaminated oats are tolerated by most patients [imprecise; VERIFIED ONLINE, Coeliac UK "Oats" page, 2026-12-06]
Each has a matching erratum callout in the section where the topic is taught (§3 ×2, §4, §7 (one callout for ranitidine + H. pylori), §8, §13, §16, §18, §19, §20).

## Watch-list lines rejected (reason)
- §44.4 acid formation, OH⁻ "combines with carbonic acid" to give HCO₃⁻ — rejected: OH⁻ + H₂CO₃ → HCO₃⁻ + H₂O is chemically correct and has the same net result as OH⁻ + CO₂ (carbonic anhydrase); the lesson's wording is fine, no erratum.
- §44.5 cephalic phase "up to 30 %" vs fig. 44.15 "≈ 35 %" — rejected: the 35 % exists only inside a `<!-- picture text -->` OCR block, and PHASE2 forbids errata from figure OCR alone; the lesson teaches "up to ≈ 30 %, variable" as in the text.
- derived.md lines (0024, 0030, 0042, 0049) confirmed: own numeric examples, now carry the derived clause.

## Open questions (location — options — recommendation)
- §44.9 basal pancreatic HCO₃⁻ "80–100 mmol/L" (watch-list second half) — several textbooks give lower basal values (well under 80 mmol/L at low flow), but the figures vary between sources and species and the book's numbers are internally consistent (80–100 basal vs ≈ 140 maximal) — options: keep / add an "imprecise" erratum — recommendation: keep as is (lesson teaches the book value), unless the coordinator has a reference value.
- §44.8 MMC period "every 70–90 min" — many sources give ≈ 90–120 min — recommendation: keep (book value, used in KP8 and items 0035), no erratum.
- §44.3 vitamin B12 after gastrectomy — book: lifelong IM injections; today high-dose oral B12 is also used — handled in the 0014 why; recommendation: no erratum (the book's statement is not wrong).

## Third pass (blind solve of all new/reworded items)
solved: 13 — disagreements: 0
### Answer changes (id — BEFORE → AFTER quoted exactly — reason)
- none
### Items reworded for clarity (id — why)
- none
### Open questions
- none
