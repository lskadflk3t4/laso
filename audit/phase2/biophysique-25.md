# biophysique-25
checked: 41 items solved independently (order and match solved from shuffled printouts with keys hidden; all 41 stored keys matched), 11 calcs recomputed in Python (+2 new calcs), plus the lesson numbers (TOF 500 ps → 7.5 cm and 2 mm → 13.3 ps, 410 nm → 3.0 eV, 140 keV / 4 500 → 31 eV, 2/μ at 140 keV, PET/gamma-camera sensitivity ratio, half-lives in hours) and the book's own corrections of exercises 25-1 to 25-7
## Answer-key changes
- none. All 41 stored keys matched my blind answers.
- 0013 was rewritten for originality (see Content fixes), so its key changed with the new options: BEFORE `"correct": [0, 1]` (I-131 with a low-energy collimator) → AFTER `"correct": [0, 1, 3]` (In-111, choice of collimator). This is a new question, not a fix of a wrong key.
## Calculation fixes
- none needed in items. All 11 calc answers, tol (relative) and steps were correct: 0008 5 GBq; 0010 0.875 cm; 0015 144 keV; 0016 49.8° (stored 50, tol 0.04); 0019 8.73 mm (stored 8.7); 0020 5 %; 0021 2 × 10⁻⁴; 0023 50 ms; 0030 100 MBq; 0036 6 cm; 0037 3.5; 0039 4 h.
- Lesson §TEP temps de vol (formula note): « Pour 2 mm il faudrait environ 15 ps » → « environ 13 ps (le livre arrondit à 15 ps) » (2 × 0.002 / 3 × 10⁸ = 13.3 ps). fr/en/de.
- Book corrections recomputed: Ex 25-1 (x = 0.140 / 1.06 cm, t = 0.043 / 0.52 cm) OK; Ex 25-3 wrong (existing erratum, confirmed); Ex 25-4 (1.09 × 10⁻³, 4.2 × 10⁻⁴) OK; Ex 25-5 (cos θ = 0.594, 53.5°) OK; Ex 25-6 (1.35 × 10⁻⁴; the OCR lost the minus sign) OK.
## Content fixes (lesson / keypoints / explanations vs source)
- Item 0013 mirrored the book's exercise 25-2 (I-131 imaged with a low-energy collimator). Rewritten in place (same id, type, course point): choosing a collimator for In-111 (171/245 keV). Options: medium-energy class; septal penetration with LE; "LE geometric efficiency too low" (false); ME septa about 1 mm thick. Key [0, 1, 3].
- §¹⁸FDG (10.3): the lesson repeated the book's imprecise description ("a 2-deoxyglucose in which a hydroxyl was replaced by ¹⁸F"). Now: glucose whose C-2 hydroxyl is replaced by ¹⁸F, full name 2-[¹⁸F]fluoro-2-deoxy-D-glucose. A new erratum callout keeps the book's wording visible.
- §¹⁸FDG (10.5): "sensitivity and specificity are high" → "sensitivity excellent; specificity good but not absolute (see box)". A new erratum callout was added.
- §Radioprotection scale (13.4): title now says the values come from the book's table (Tl-201 erratum below).
- Missing callout: the existing erratum "Corrigé exercice 25-3" had no matching `erratum` callout. Added one in §Collimateur, after the reading of the formulas.
- `derived: true` + explanation clause added to: all 12 calc items (0008, 0010, 0015, 0016, 0019, 0020, 0021, 0023, 0030, 0036, 0037, 0039; « Exemple numérique original, résultat calculé (pas de corrigé dans le livre). ») and to the reasoning items 0013, 0022 (narrow window → more noise), 0029 (FDG order: entry by glucose transporters is not in the source) (« Réponse déduite du cours (pas de corrigé dans le livre). »). Plus the new items 0042, 0043, 0045.
## Translation fixes
- §Protection des patients (13.2), de: « das Hundertfache » → « ein Mehrhundertfaches der Dosis » (fr: « plusieurs centaines de fois »).
- Automatic number comparison fr/en/de over the whole document: no other mismatch. I read the German lesson in full; it was otherwise faithful.
## Coverage (items added: id — topic)
- 0042 — calc: septal thickness to stop 95 % of oblique photons (topic of exercise 25-1; own geometry, μ = 25 cm⁻¹, l = 3 cm, d = 0.15 cm → 0.124 mm)
- 0043 — calc: geometric efficiency of a hexagonal-hole parallel collimator (topic of exercise 25-4; own values → 4.0 × 10⁻⁴)
- 0044 — match: acquisition types (static with preset count, whole-body scan, dynamic sequence with ROI, SPECT)
- 0045 — qcm: positron range vs kinetic energy and its effect on PET resolution (Table 25-III)
- 0046 — tf: staff monitoring includes internal-contamination checks (thyroid counts, urine, whole-body counting)
- The other exercises were already covered with own numbers: 25-2 → 0013, 25-3 → 0010, 25-5 → 0016, 25-6 → 0021, 25-7 → 0026.
## Errata added (where — error — correct version)
- § Émetteurs de positons et ¹⁸FDG — the book names the tracer "18-fluoro-2-déoxyglucose" and says it is 2-DG with an OH replaced by ¹⁸F — "18" is the mass number; 2-DG has no OH on C-2; correct: 2-[¹⁸F]fluoro-2-deoxy-D-glucose, i.e. glucose with the C-2 OH replaced by ¹⁸F. kind imprecise. From memory (standard nomenclature).
- § ¹⁸FDG indications — "high specificity" for tumour tissue — FDG is also taken up by inflammation/infection (macrophages, granulomas, post-treatment changes), so specificity is clearly lower than sensitivity. kind imprecise. From memory (standard nuclear-medicine knowledge).
- Tableau 25-V (Tl-201 myocardium) — about 6 mSv whole-body for 100 MBq — current effective-dose estimates are ≈ 0.14–0.22 mSv/MBq, i.e. 14–22 mSv for 100 MBq. kind imprecise (outdated). Checked online: hps.org "Ask the Experts" Q10393 gives 40.7 mSv for 185 MBq (≈ 0.22 mSv/MBq). The 0.14 mSv/MBq value (ICRP 128) is from memory.
## Errata verified (kept)
- § TEP, "10 000 times more sensitive" (inconsistency) — confirmed: by the book's own figures (1/2 000 vs ≈ 10 %) the ratio is ≈ 200. Kept.
- Corrigé exercice 25-3 (key) — confirmed by computation: the book states 1/μ = 0.047 cm but uses 0.47 cm (0.9 / 1.06 = 0.85; 3.6 / 1.06 = 3.4). The correct values are 0.47 cm and 1.89 cm. Kept; its missing callout was added.
- § Semi-conducteurs, "tellure de cadmium" → tellurure de cadmium (imprecise) — correct. Kept.
## Errata removed (where — why)
- none
## Watch-list lines rejected (reason)
- none. The only relevant line ("Pre-Phase-1 calc items with invented numbers not flagged derived: … biophysique-*") was confirmed and fixed: all calc items were recomputed and flagged derived.
## Open questions (location — options — recommendation)
- § Gammacaméra, "inventée par Hal Anger (1953)" — Anger's camera with a photomultiplier array is usually dated 1957 (checked online: Wikipedia "Hal Anger"). His earlier pinhole camera with a scintillating screen and film dates from about 1952–53. Options: (1) add an "imprecise" erratum (1953 → 1957); (2) leave it as is. Recommendation: (1) only if the coordinator wants dates checked strictly. I left the lesson as it is.
- Tableau 25-V (I-123 thyroid) — the book gives 0.03 mSv whole-body together with a 14 mGy thyroid dose. With a tissue weighting factor of 0.04–0.05, the thyroid alone would give ≈ 0.6–0.7 mSv effective dose. The column may mean whole-body absorbed dose, not effective dose. Options: erratum (inconsistency) or leave it. Recommendation: leave it, because the column's meaning is ambiguous.
- § Détecteur, count rate with 20 % loss: the source text is garbled ("100 00000 s⁻¹"). The lesson leaves this value out. Recommendation: leave it out.
- § Protection du personnel, "classé en catégorie A" — current French practice often classifies nuclear-medicine staff as category B, depending on the expected dose. This is from memory and was not checked. The lesson keeps the book's statement. Recommendation: leave it, or check against current French rules before changing it.

## Third pass (blind solve of all new/reworded items)
solved: 6 — disagreements: 0
### Answer changes (id — BEFORE → AFTER quoted exactly — reason)
none
### Items reworded for clarity (id — why)
none
### Open questions
none
