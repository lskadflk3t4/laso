# physio-49
checked: 52 items solved independently (22 qcm, 12 tf, 5 order, 6 match, 7 calc → all stored keys/sequences reproduced; 6 cards read against source), 7 calcs recomputed in Python (plus lesson numbers: all mmHg↔kPa pairs, compliance and diffusing-capacity unit pairs of table 50.1, 1.34 × Hb × SaO₂, ventilation per kg, HbF/HbA curve coordinates in the SVG)

## Answer-key changes   (for EACH: item id, question in a few words, BEFORE → AFTER quoted exactly, reason)
- none (all 34 stored qcm/tf keys, 7 calc answers and all order/match sequences matched my independent answers)

## Calculation fixes
- none in items (100; 44; 14.1 [exact 14.12, within tol 0.03]; 560; 150; 600; 4 all confirmed, tolerances/units fine).
- Lesson: the book's kPa equivalents repeated in §2 (2,5/1 kPa; 9/6 kPa) are loosely rounded (exact 2.7/0.7 and 9.3/5.3) → kept visible, erratum callout added (see errata 2).

## Content fixes (lesson / keypoints / explanations vs source)
- Timelines §2, §3, §9, §14: the `date` strings were French in all three languages ("16 SA", "Terme", "≈ 7 ans", "Vie fœtale", "Naissance", "≈ 40 j", "2ᵉ–3ᵉ trimestre") and "SA" (semaines d'aménorrhée) misrepresented the book's "weeks of gestation". Replaced by language-neutral dates (S16, ≈ S40, ≈ 7 a, I/II/III, day numbers) with the legend in the trilingual title and the words moved into the trilingual event text.
- Item 0007 (fr steps): "16 SA", "20–25 SA" → "16 semaines de gestation", "20–25 semaines" (en/de already said weeks).
- §3 lung fluid: parenthesis "(le livre l'attribue aux cellules de type I)" moved into an erratum callout; teaching text now simply "épithélium pulmonaire".
- §6 surfactant composition: "(le livre cite surtout la lécithine et la sphingomyéline)" → "(surtout de la lécithine, c.-à-d. des phosphatidylcholines)" + erratum callout.
- §6 prevention bullet: "corticoïde (cortisol) … surfactant en aérosol" → synthetic corticosteroid (betamethasone/dexamethasone) and intratracheal exogenous surfactant; book's wording kept in an erratum callout. Item 0021 explanation aligned.
- §8 ductus venosus paragraph: now says "the book's text attributes…" + erratum callout on the text/summary contradiction.
- §8 patent foramen ovale bullet: reworded (left→right shunt explains the raised RV output; "blue baby" labelled as the book's addition) + erratum callout. Item 0033 pair 2 relabelled "selon le livre" and its explanation given a one-clause warning (pairing unchanged).
- Item 0015 (match): right-hand values "≈ 20 mmHg" (aortic PaO₂) and "≈ 18–20 mmHg" (P50) were practically indistinguishable → each right side now carries a discriminating detail (kPa value / comparison with HbA / "highest in the fetus"). Pairing unchanged.
- Items 0005, 0008, 0013, 0024, 0025, 0038, 0039 (derived:true): added "Exemple chiffré original (pas de corrigé dans le livre)." (fr/en/de). Items 0030, 0047, 0057 (derived:true): added a one-clause statement of what was derived (general anatomy / cAMP step from figure + general knowledge / 'female by default' principle).
- Note: the source unit contains no QCMs or exercises (self-assessment is online only), so no item can mirror a book question; no originality rewrites needed.

## Translation fixes
- §13 first paragraph: en/de lacked "46 chromosomes" present in fr → added.
- §14 table, Müllerian duct (de): "oberes Vaginaldrittel" (upper third — more specific than fr/en and the source) → "oberer Teil der Vagina".
- Timeline dates (see Content fixes) were untranslated French in en/de.
- Numbers compared automatically across fr/en/de for all 930 strings: no other mismatch; medical terms read in full for the German lesson and skimmed for the English one.

## Coverage (items added: id — topic)
- physio-49-0059 — qcm: single umbilical vein, 20–50 % through the ductus venosus, rest via portal vein, drains into IVC, persistence never reported
- physio-49-0060 — calc: pressure change from neonatal compliance (ΔP = ΔV / C, own numbers 20 ml and 5 ml/cmH₂O → 4 cmH₂O)
- Stopped at 60 items (BOOK_TASK maximum). Taught in the lesson but not drilled separately: neonatal stool pattern, germ-cell migration route, the day-by-day genital timeline (from a figure only), XXX/XXXX karyotypes.

## Errata added (where — error — correct version)
1. §50.2 text vs fig. 50.1/key terms — "the umbilical veins" (plural) — one umbilical vein, two arteries (inconsistency).
2. §50.2 — kPa equivalents 20/5 = 2.5/1, 70/40 = 9/6, 50 = 7 kPa — exact 2.7/0.7, 9.3/5.3, 6.7 kPa (imprecise; recomputed).
3. §50.2 — lung fluid secreted by type I alveolar cells "covering the capillaries" — secreted by the lung epithelium as a whole (active Cl⁻ secretion); type I cells line the alveoli, endothelium lines capillaries (imprecise; from memory, standard physiology). [watch-list, confirmed]
4. §50.3 — lecithin and sphingomyelin as the most important surfactants — DPPC (a lecithin) + phosphatidylglycerol + SP-A–D; sphingomyelin is minor, reference of the L/S ratio (imprecise; from memory). [watch-list, confirmed]
5. §50.3 — "cortisol" to the mother, surfactant "by aerosol" — betamethasone/dexamethasone (VERIFIED ONLINE, en.wikipedia.org "Antenatal steroid": common agents are dexamethasone and betamethasone, both cross the placenta); intratracheal instillation of surfactant and placental inactivation of cortisol are from memory (imprecise).
6. Table 50.1 — O₂ diffusing capacity 0.6 / 6 ml·s⁻¹·kPa⁻¹ vs 2.5 / 25 ml·min⁻¹·mmHg⁻¹ — the lines differ by a factor ≈ 2 (exact conversion 0.31 / 3.1); mmHg values are the classic ones (inconsistency; recomputed).
7. §50.4 vs summary/key terms — ductus venosus closes through umbilical vessel constriction (text) vs PO₂-driven vasoconstriction (summary) (inconsistency). [watch-list, confirmed]
8. §50.4 — patent foramen ovale gives both raised RV output and "blue baby syndrome" — an isolated interatrial communication shunts left→right after birth (no cyanosis); cyanosis needs right→left shunting; small PFO of ≈ 25 % needs no surgery (imprecise; from memory).
9. §50.5 — adrenaline and noradrenaline "also called epinephrine and noradrenaline" — epinephrine and norepinephrine (error, name slip).

## Watch-list lines rejected (reason)
- §50.4 "FO and PDA each ≈ 15–20 % of congenital heart defects vs usual 5–10 %": rejected. VERIFIED ONLINE — the AHA 2021 Heart Disease & Stroke Statistical Update fact sheet (congenital cardiovascular defects, 2002 US prevalence data) gives ASD 18.8 % and PDA 14.2 % of defects, so the book's range is defensible. Lesson keeps "le livre estime… 15 à 20 %" without erratum.
- derived.md lines 0005/0008/0013/0024/0025/0038/0039 (own numeric examples), 0030, 0047, 0057: all confirmed and now stated in the explanations.

## Open questions (location — options — recommendation)
- Pulmonary share of flow: §50.2 says 15–25 % of right-ventricular output, the §50.2 summary 20 % of RV output, §50.4 "no more than 20 % of cardiac output" (different denominator). Lesson §1 uses 15–25 % of RV output and §8 "at most 20 % of cardiac output". Options: erratum (inconsistency) / leave. Recommendation: leave — the figures are compatible approximations.
- Fetal aortic PaO₂: ≈ 20 mmHg (2.6 kPa) in §50.2 vs "normal PaO₂ 3.0 kPa (≈ 23 mmHg)" at term in §50.3. Both kept in the lesson (§4 and §7) as approximate values. Recommendation: no erratum.
- Key terms say central chemoreceptors are active "towards mid-gestation" whereas the text says from the onset of fetal breathing movements (week 10); key terms say glucose reabsorption is "comparable" to the adult's relative to GFR whereas the text says Tm (GFR-corrected) and threshold are higher. Lesson follows the body text. Recommendation: leave, or add two small "inconsistency" errata if the coordinator wants every text/key-term mismatch recorded.
- Fig. 50.9 label "Protéine kinase C" (cAMP activates protein kinase A): figure OCR text only, so no erratum per the rules; the lesson flow does not name the kinase.
- Brown fat "≈ 200 g" in a 3.3 kg newborn (≈ 6 % of body mass) is at the top of usual estimates (2–5 %); kept as the book's figure. Recommendation: leave.
- Fig. 50.6 caption says RA pressure exceeds LA pressure "although" the lungs are not functional (clearly "as long as") — translation slip, no teaching impact, not recorded.

## Third pass (blind solve of all new/reworded items)
solved: 4 (0059, 0060 new; 0015, 0033 reworded matches) — disagreements: 0

## Third pass (blind solve of all new/reworded items)
solved: 5 — disagreements: 0
### Answer changes (id — BEFORE → AFTER quoted exactly — reason)
- none
### Items reworded for clarity (id — why)
- none
### Open questions
- none
