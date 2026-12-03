# physio-39
checked: 59 items solved independently (45 qcm/tf/calc keyed blind + 14 order/match/card checked against source), 13 calcs recomputed (9 existing + 4 added) plus all lesson worked numbers (Starling pressures, Na⁺ load, free-water example, H⁺ excretion, protein load, TmG, FF)

Note: the source chapter has no QCMs/exercises of its own (self-assessment is online only), so there is no written correction to match; every key was checked against the chapter text.

## Answer-key changes   (for EACH: item id, question in a few words, BEFORE → AFTER quoted exactly, reason)
- none (all 36 qcm/tf keys and 9 calc answers matched my blind answers)

## Calculation fixes
- physio-39-0024 (Ts = U×V̇ − DFG×P): BEFORE prompt "urine 40 mg/mL", answer `0`, steps "Excrété = 40 × 1,5 = 60 mg/min ; filtré = 120 × 0,5 = 60 mg/min ; Ts = 60 − 60 = 0." → AFTER prompt "urine 24 mg/mL", answer `-24`, steps "Excrété = 24 × 1,5 = 36 mg/min ; filtré = 120 × 0,5 = 60 mg/min ; Ts = 36 − 60 = −24 mg/min." Reason: an answer of exactly 0 cannot work with a relative tolerance (tol 0.02 × 0 = 0) and the prompt announced "negative = reabsorption"; explanation rewritten accordingly (clearance 72 mL/min, 40 % reabsorbed).
- Lesson S3 Starling formula note: efferent end "(58 + 0,3) − (20 + 35) ≈ 4 mmHg" → "≈ 3–4 mmHg (0,49 kPa)" (the mmHg arithmetic gives 3.3; the book's "about 4" comes from 0.49 kPa = 3.7 mmHg).
- All other calc items and lesson numbers recomputed in Python: correct.

## Content fixes (lesson / keypoints / explanations vs source)
- S0 composition table: plasma pH "7,35–7,4" → "7,35–7,45" (book value kept in an erratum callout).
- S3 size/charge paragraph: albumin "dix fois moins [que l'hémoglobine]" → "≈ 0,5 %, soit environ 6 fois moins que l'hémoglobine" and "passe environ 5 fois mieux" → "5 à 6 fois mieux" (Phase 1 had copied the book's two contradictory ratios; table 39.2 gives 0.03 vs ≈ 0.005). Item 0013 why[0] aligned.
- S12 micturition paragraph: "le parasympathique … relâche les deux sphincters" → parasympathetic relaxes the internal sphincter; the external one relaxes when the somatic pudendal nerves fall silent (Phase 1 had carried over the book's error).
- S13 age scale: label "45 ans" (value 88 %, a value the book does not give) → "45 ans (un peu moins de 90 %)" — the book only says "less than 90 %".
- Explanations of the 9 Phase 1 calc items (0014, 0016, 0020, 0022, 0024, 0026, 0033, 0044, 0050): added the clause "Réponse déduite des formules du cours (exemple chiffré original, pas de corrigé dans le livre)." (fr/en/de); `derived: true` kept.

## Translation fixes
- S9 formula: expr contained French words ("H⁺ libres excrétés = … mmol/j") although expr is shared by all languages → language-neutral "n(H⁺) = [H⁺] × V = …" with trilingual symbol legend.
- S8 thick-limb SVG: hard-coded French text "Na⁺ (pompe)" inside the drawing → label key `pump` (fr/en/de).
- S3 and S5 formulas use the French symbols DFG / DPR in expr while en/de text says GFR / RPF → added DFG and DPR entries to the `where` legends (fr/en/de).
- German and English lesson read against the French: no meaning differences found; automatic number comparison fr/en/de over the whole file: no mismatch.

## Coverage (items added: id — topic)
- physio-39-0060 — micropuncture (principle, protein-free capsular fluid, oil drops, superficial nephrons only) [qcm]
- physio-39-0061 — protein-bound dye: maximum share removable by filtration alone (free fraction × filtration fraction) [calc]
- physio-39-0062 — filtration coefficient Kf = GFR / Pf [calc]
- physio-39-0063 — saturated PAH secretion (TmPAH) from excreted minus filtered [calc]
- physio-39-0064 — positive free-water clearance after a water load [calc]
- physio-39-0065 — proximal chloride reabsorption and H⁺-coupled peptide uptake [qcm]
- physio-39-0066 — urothelium, uroplakins, ureter peristalsis and anti-reflux course, detrusor [qcm]
- physio-39-0067 — ANP inhibits renin secretion [tf]
- physio-39-0068 — definition and formula of renal clearance [card]
All original (own stems and numbers; the book's worked examples use other values). Item count is now 68 (Phase 1 cap was 60; check_doc does not enforce it).

## Errata added (where — error — correct version)
- §39.1 / table 39.1 — normal plasma pH given as 7.35–7.4 — reference range is 7.35–7.45 (imprecise; from general knowledge, not checked online).
- Key-terms list (renal circulation) and caption of fig. 39.6 — renal artery divides into "interlobulaires" arteries — interlobar arteries, as the chapter text says; interlobular = cortical radial, after the arcuate arteries (inconsistency).
- Fig. 39.9 caption — fluid reabsorption all along the "glomerular" capillaries — peritubular capillaries reabsorb; glomerular capillaries filter (error).
- §39.4 — albumin called the smallest plasma protein — most abundant, but smaller ones exist (β₂-microglobulin, RBP, transthyretin) (imprecise; from general knowledge).
- §39.4 vs table 39.2 — albumin permeability "one tenth" of haemoglobin's, then haemoglobin "5 times" easier — table gives 0.03 vs ≈ 0.005, about 6-fold (inconsistency).
- Fig. 39.18 caption — proximal apical Cl⁻/anion exchanger named AE1 — AE1 is the basolateral Cl⁻/HCO₃⁻ exchanger of type A intercalated cells (as fig. 39.25 says); the proximal apical exchanger is an SLC26 protein (imprecise; from general knowledge).
- §39.5 — high PTH increases phosphate "secretion" — no tubular secretion; reabsorption falls, excretion rises (imprecise).
- §39.8 factor list and §39.8 summary — thin AND thick ascending limbs actively transport NaCl — §39.6 says the thin ascending limb does not pump NaCl; active transport starts in the thick limb (inconsistency).
- §39.4 vs §39.8 — ADH threshold 290 mOsmol/kg in one place, 285 in others — keep ≈ 285–290 (inconsistency).
- §39.9 innervation — parasympathetic fibres control the external sphincter via the pudendal nerves — pudendal nerves are somatic motor, voluntary (error; the book itself says "voluntary" a few lines earlier and in fig. 39.33).
- §39.9 text vs summary — micturition contractions above ≈ 0.3 kPa vs ≈ 250 Pa; low-pressure phase up to 150–250 mL vs 200–300 mL — keep 0.25–0.3 kPa and 150–250 mL (inconsistency).
Each has a matching `erratum` callout in the section where the point is taught (S0, S2 ×2, S3 [two errata in one callout], S7 ×2, S10, S11, S12 ×2).

## Watch-list lines rejected (reason)
- none — all six physio-39 lines of phase2_watch.md confirmed (the albumin line recorded as "imprecise").
- derived.md lines (0014, 0016, 0020, 0022, 0024, 0026, 0033, 0044, 0050): confirmed as own numeric examples; none reuses the book's numbers.

## Open questions (location — options — recommendation)
- S3 "en 1921, Wearn et Richards" — the book dates the first micropuncture proof to 1921; from memory the classic paper is Wearn & Richards, Am J Physiol 1924 (work begun in the early 1920s). An online search returned no usable text, so not verified. Options: keep 1921 as in the book / change to 1924 with an erratum. Recommendation: verify, then add an erratum if 1924 is confirmed; left as in the book for now.
- S12 guarding reflexes: lesson says "when pressure rises, the brainstem sends impulses that prevent voiding". The book's sentence is self-contradictory as translated (brainstem impulses "inhibit the guarding reflexes and avoid micturition"). Options: keep (consistent with the book's later statement that brainstem input inhibits the spinal reflexes during storage) / rewrite as "the brainstem lifts the guarding reflexes to allow voiding". Recommendation: keep.
- Box 39.5 of the book says plasma flow in experiment 2 is "60 % of normal"; 347/625 = 56 %. Not taught in the lesson, so no erratum recorded. Recommendation: ignore.
- §39.4 of the book prints the filtered load with the unit mg·ml⁻¹ (should be mg·min⁻¹); it sits next to OCR-converted formula images, so it may be a conversion artefact. Not recorded.
- Book's summary/key terms say urine output is markedly reduced in chronic as well as acute renal failure (in practice output is often preserved until late chronic disease), and give urine pH ranges that differ slightly between text, table 39.1 and box 39.1. Lesson is cautious on both; not recorded as errata. Recommendation: leave.

## Third pass (blind solve of all new/reworded items)
solved: 9 — disagreements: 0
### Answer changes (id — BEFORE → AFTER quoted exactly — reason)
none
### Items reworded for clarity (id — why)
none
### Open questions
none
