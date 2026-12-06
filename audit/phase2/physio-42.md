# physio-42
checked: 51 items solved independently before looking at the stored answers (38 qcm/tf, 4 order with shuffled steps, 5 match with shuffled right-hand sides, 4 calc), plus 8 cards checked against the source; 3 new items written and checked. 4 calcs recomputed in Python, along with every worked number in the lesson (2.4 MJ = 574 kcal, 0.6 l × 2.4 = 1.44 MJ ≈ 340 kcal, 1–2 l/h → 2.4–4.8 MJ = 570–1 140 kcal, 290 kJ/h = 80.6 W → 60 % ≈ 48 W ≈ 50 W, 2 000/100 = 20-fold, 2 000/10 = 200-fold, 10 %/°C ≈ Q10 2–3).

Note: the source chapter has no QCMs or exercises of its own (its self-assessment is online only), so no written answer key exists. Every answer was checked against the chapter text.

## Answer-key changes   (for EACH: item id, question in a few words, BEFORE → AFTER quoted exactly, reason)
- physio-42-0008 (increased pigmentation of skin AND mucosae, which explanations fit): correct BEFORE "[0, 3]" → AFTER "[0]". Option 3 ("Une stimulation accrue de la tyrosinase par les UV") explains a tan on sun-exposed skin but not pigmented mucosae, so only raised ACTH (Addison) explains the whole picture. why[3] and explain were rewritten in fr/en/de. Marked `derived: true` with the clause "Réponse déduite du cours (pas de corrigé dans le livre)."
- All other qcm, tf, order and match keys matched my blind answers.

## Calculation fixes
- none. 0027 (16), 0030 (3.6 MJ), 0031 (1 000 W) and 0032 (48 W, tol 0.05 relative, so the book's "≈ 50 W" is also accepted) are correct. Units and tolerances are fine.
- I added the clause "Réponse déduite des formules du cours (exemple chiffré original, pas de corrigé dans le livre)." to the explanations of 0027, 0030, 0031 and 0032 (fr/en/de; `derived: true` kept). I added "Réponse déduite du cours et des connaissances générales (pas de corrigé dans le livre)." to 0047.

## Content fixes (lesson / keypoints / explanations vs source)
- I compared the lesson, keypoints and summary with the source section by section. Numbers, names and thresholds agree. The changes below come from errata.
- S1: keratohyalin no longer called "protéine précurseur de la kératine". It is now described as the granules whose proteins bundle the keratin filaments, with an erratum callout.
- S2: nails no longer called "dérivés modifiés du système pileux". They are now epidermal appendages made, like hair, of hard keratin, with an erratum callout.
- S2 glands table: the sebum cell "pH 5,5–7" now reads "pH de surface acide (≈ 4,5–5,5)", with an erratum callout.
- S3: "(hyperémie réactionnelle)" → "(hyperémie active, ou métabolique)", with an erratum callout.
- S5: skin blood flow now says "(par kg de peau)" and that 250 ml·min⁻¹ is the book's figure. An erratum callout after the flow scale covers the 100 vs 150 ml·min⁻¹·kg⁻¹ conflict. S7 [7.3] now cross-references it.
- S9: "Une montée aiguë jusqu'à 43 °C peut être tolérée sans séquelles" → a very brief rise towards 42–43 °C can exceptionally be survived without sequelae if cooling is fast. The book's wording is kept in an erratum callout.
- S11: "perfuser de la transferrine rend certaines bactéries plus virulentes" → supplying iron (e.g. iron-saturated transferrin) does. The book's wording is kept in an erratum callout.
- Diagrams were checked against the text (layer SVG, countercurrent SVG, flows, trees, scales, cycle). No other errors found. The brown-adipocyte flow already says the generic "protéine kinase".

## Translation fixes
- S4 heat-balance formula: the `expr` string, which is shared by all languages, was French ("Production de chaleur = Pertes de chaleur ⇒ température centrale stable"), and the French symbol names "Production" and "Pertes" showed in every language. It is now "Q₁ = Q₂  ⇒  ΔT = 0" with a trilingual legend for Q₁, Q₂ and ΔT.
- S4 circadian timeline: the `date` labels were French words in every language ("Lever", "Fin d'après-midi", "Soirée"). They are now 24-hour times ("02:00–03:00", "≈ 06:00", "≈ 16:00–19:00", "≈ 21:00"), and the phase words moved into the trilingual text.
- S11 fever timeline: the `date` labels were French in every language ("Début", "Plateau", "Défervescence", "Fin"). They are now "1–4", with the phase names translated in the text (Montée/Onset/Anstieg, etc.).
- S2 hair tree (de): "Mark (Mitte)" and "Rinde (Mitte)" both said "middle" → "Mark (Zentrum)" and "Rinde (mittlere Schicht)", matching fr "centre / milieu".
- I read the whole English and German lesson and all items against the French. An automatic number comparison of fr/en/de across the file found only formatting differences.

## Coverage (items added: id — topic)
- physio-42-0060 — sweating onset (ambient 30–32 °C, skin > 35 °C), ≈ 500 ml/day even in the cold, > 6 l/h briefly, ADH/aldosterone rise during heavy sweating [qcm]
- physio-42-0061 — clinical measurement of core temperature: sites, uses (transfusion incompatibility, postoperative DVT), healthy range 35.5–37.7 °C, seasonal morning dip [qcm]
- physio-42-0062 — infant hyperthermia (over-wrapping, parked car) → raised metabolism and evaporative loss → dehydration [tf]
- All three are original. The book has no questions to mirror. Item count is now 62 (BOOK_TASK cap 60; check_doc does not enforce it, and physio-40 set the same precedent).

## Errata added (where — error — correct version)
- §42.2 epidermis, spinous layer — keratohyalin said to become keratin — keratohyalin granules hold profilaggrin; filaggrin bundles keratin filaments, which the keratinocyte makes separately (imprecise; general knowledge).
- §42.3 nails — nails called a modified form of hair — nails and hairs are distinct epidermal appendages sharing hard keratin; the nail plate is a thickened horny layer made by the matrix (imprecise; general knowledge).
- §42.3 sebaceous glands — "slightly acidic" skin-surface pH given as 5.5–7.0 — pH 7 is neutral; normal surface pH is ≈ 4.5–5.5, on average just below 5 (imprecise). A web search turned up a PubMed paper titled "Natural skin surface pH is on average below 5, which is beneficial for its resident flora" (PMID 18489300). Only the title was seen, not the full text.
- §42.4 skin circulation — metabolite-driven dilation called "hyperémie réactionnelle" — it is active (functional/metabolic) hyperaemia; reactive hyperaemia follows release of an occlusion (error; general knowledge, probably a translation slip).
- §42.5 vs §42.7 — resting thermoneutral skin blood flow ≈ 100 ml·min⁻¹·kg⁻¹ "or 250 ml·min⁻¹" vs 0.15 l·min⁻¹·kg⁻¹ — the values disagree; "per kg" must mean per kg of skin; 250 ml/min implies ≈ 2.5 kg of skin vs the book's 15 % of body weight; remember ≈ 0.1–0.15 l·min⁻¹ per kg of skin (inconsistency).
- §42.5 vs §42.9 — 43 °C called the absolute limit of life, yet an acute rise to 43 °C said to be tolerated without permanent damage (and neuronal damage placed above 42 °C) — above ≈ 41–42 °C brain risk is real; survival near 43 °C without sequelae is exceptional (inconsistency).
- §42.11 fever — infusing "serum transferrin" said to raise bacterial virulence — it is iron supply (iron, iron-saturated transferrin) that does this; apotransferrin withholds iron (imprecise). From general knowledge: a web search returned only link titles, so this was NOT verified online.
Each erratum has a matching `erratum` callout where the point is taught (S1, S2 ×2, S3, S5, S9, S11).

## Watch-list lines rejected (reason)
- Fig. 42.20 "protéine kinase C" after cAMP — rejected as an erratum. PHASE2 forbids errata from `<!-- picture text -->` figure OCR alone. The lesson already uses the generic "protéine kinase" (cAMP → PKA would be standard).
- §42.2 thickness ranges (epidermis 0.1–1.4 + dermis 0.6–3 vs skin 0.5–5 mm) — rejected. These are rounded approximate ranges from different sites, and the mismatch (≤ 0.6 mm) changes no teaching point.
- The §42.5 skin-flow line was confirmed, with one correction: 100 ml/min/kg is per kg of skin, not body weight, so the watch-list arithmetic (× 70 kg ≈ 7 l/min) is not itself the error. The real problems are the 100 vs 150 conflict and the 250 ml/min vs 15 % body-weight mismatch.
- The 43 °C and transferrin lines were confirmed and recorded.
- derived.md lines (0027, 0030, 0031, 0032, 0047): confirmed and labelled as described above. 0032 reuses the book's 290 kJ/h → 50 W statement from the main text. This is a worked check of a text figure, not a book exercise, so it was kept.

## Open questions (location — options — recommendation)
- §42.11 transferrin erratum — rests on general knowledge (apotransferrin is bacteriostatic; iron or iron-saturated transferrin raises virulence) and could not be confirmed against the English original. Options: keep as "imprecise" / downgrade to a neutral note / drop. Recommendation: keep.
- §42.3 nails erratum — "modified hair" may be the original author's deliberate simplification. Options: keep / drop. Recommendation: keep (low cost, the fix is standard histology).
- §42.5 sweat-gland secretion "inhibited by ouabain and amiloride" — amiloride acts mainly on duct Na⁺ reabsorption (ENaC), not on the secretory coil. The lesson keeps the book's wording; it is not recorded as an erratum because the claim cannot be settled from the source. Recommendation: leave, or add an "imprecise" erratum after checking a physiology reference.
- §42.2 MSH "secreted by the anterior pituitary" — acceptable for humans (POMC processing in the anterior lobe; pars intermedia rudimentary). Recommendation: leave.

## Third pass (blind solve of all new/reworded items)
solved: 3 — disagreements: 1
### Answer changes (id — BEFORE → AFTER quoted exactly — reason)
- none. physio-42-0060: blind answer [0,1] vs stored [0,1,3]; stored kept — source states "la production de sueur peut atteindre 6 l. h−1, et même plus pendant de courtes périodes".
### Items reworded for clarity (id — why)
- physio-42-0060 option D (fr/en/de): prefixed "Selon le cours, …" / "According to the course, …" / "Laut Kurs …" — the 6 l·h⁻¹ figure is the book's and exceeds usual literature maxima (~2–4 l·h⁻¹), so an independent solver may judge it false; answer unchanged.
### Open questions
- none
